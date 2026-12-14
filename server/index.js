// Express server: serves the React site and a small JSON API backed by SQLite.
//   npm run build   -> builds the React site into dist/
//   npm start       -> runs this server on http://localhost:3000
import express from 'express'
import crypto from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { db } from './db.js'

const app = express()
const PORT = process.env.PORT || 3000
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const SESSION_COOKIE = 'selah_session'

// Prices live on the server so a visitor can't change what they pay.
const ROOMS = {
  'coastal-king': { rate: 320, capacity: 2 },
  'aegean-suite': { rate: 480, capacity: 3 },
  'pool-villa': { rate: 690, capacity: 2 },
}

app.use(express.json())

// helpers

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex')
  const hash = crypto.scryptSync(password, salt, 64).toString('hex')
  return `${salt}:${hash}`
}

function checkPassword(password, stored) {
  const [salt, hash] = stored.split(':')
  const attempt = crypto.scryptSync(password, salt, 64)
  return crypto.timingSafeEqual(attempt, Buffer.from(hash, 'hex'))
}

function readCookie(req, name) {
  const match = (req.headers.cookie || '').split(';').map((part) => part.trim().split('=')).find(([key]) => key === name)
  return match ? decodeURIComponent(match[1]) : null
}

function startSession(res, userId, remember) {
  const token = crypto.randomBytes(32).toString('hex')
  const days = remember ? 30 : 1
  const expires = new Date(Date.now() + days * 86_400_000)
  db.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)').run(token, userId, expires.toISOString())
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    ...(remember ? { expires } : {}), // without "remember me" it ends when the browser closes
  })
}

const publicUser = (user) => ({ username: user.username, name: user.name })

const toBooking = (row) => ({
  id: row.id,
  roomId: row.room_id,
  checkIn: row.check_in,
  checkOut: row.check_out,
  guests: row.guests,
  total: row.total,
  status: row.status,
  guestName: row.guest_name,
  email: row.email,
})

const isDate = (value) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
const nightsBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000)
const text = (value) => (typeof value === 'string' ? value.trim() : '')

// looks up the logged-in user from the session cookie (or null)
function currentUser(req) {
  const token = readCookie(req, SESSION_COOKIE)
  if (!token) return null
  return (
    db
      .prepare(
        `SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id
         WHERE sessions.token = ? AND sessions.expires_at > ?`,
      )
      .get(token, new Date().toISOString()) ?? null
  )
}

function requireUser(req, res, next) {
  const user = currentUser(req)
  if (!user) return res.status(401).json({ error: 'Please log in first.' })
  req.user = user
  next()
}

// demo account so the login can be tried right away.
if (!db.prepare('SELECT 1 FROM users WHERE username = ?').get('guest')) {
  db.prepare('INSERT INTO users (username, name, password_hash) VALUES (?, ?, ?)').run('guest', 'Demo Guest', hashPassword('selah2025'))
}

// auth routes

app.post('/api/signup', (req, res) => {
  const name = text(req.body.name)
  const username = text(req.body.username).toLowerCase()
  const password = String(req.body.password ?? '')

  if (!name) return res.status(400).json({ error: 'Please enter your name.' })
  if (!/^[a-z0-9_.-]{3,}$/.test(username)) return res.status(400).json({ error: 'Usernames need 3+ characters: letters, numbers, . _ or -' })
  if (password.length < 6) return res.status(400).json({ error: 'Passwords need at least 6 characters.' })
  if (db.prepare('SELECT 1 FROM users WHERE username = ?').get(username)) return res.status(409).json({ error: 'That username is taken.' })

  const result = db.prepare('INSERT INTO users (username, name, password_hash) VALUES (?, ?, ?)').run(username, name, hashPassword(password))
  startSession(res, result.lastInsertRowid, false)
  res.status(201).json({ user: { username, name } })
})

app.post('/api/login', (req, res) => {
  const username = text(req.body.username).toLowerCase()
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username)
  if (!user || !checkPassword(String(req.body.password ?? ''), user.password_hash)) {
    return res.status(401).json({ error: 'Incorrect username or password.' })
  }
  startSession(res, user.id, Boolean(req.body.remember))
  res.json({ user: publicUser(user) })
})

app.post('/api/logout', (req, res) => {
  const token = readCookie(req, SESSION_COOKIE)
  if (token) db.prepare('DELETE FROM sessions WHERE token = ?').run(token)
  res.clearCookie(SESSION_COOKIE)
  res.json({ ok: true })
})

app.get('/api/me', (req, res) => {
  const user = currentUser(req)
  res.json({ user: user ? publicUser(user) : null })
})

// for demo only: a real site would email a reset link instead of trusting the username.
app.post('/api/reset-password', (req, res) => {
  const username = text(req.body.username).toLowerCase()
  const password = String(req.body.password ?? '')
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username)
  if (!user) return res.status(404).json({ error: 'We couldn’t find that username.' })
  if (password.length < 6) return res.status(400).json({ error: 'Passwords need at least 6 characters.' })
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hashPassword(password), user.id)
  db.prepare('DELETE FROM sessions WHERE user_id = ?').run(user.id)
  res.json({ ok: true })
})

// booking routes

// dates already taken, for every room (no personal details).
app.get('/api/availability', (req, res) => {
  const rows = db.prepare("SELECT room_id, check_in, check_out FROM bookings WHERE status != 'Checked out'").all()
  res.json({ taken: rows.map((row) => ({ roomId: row.room_id, checkIn: row.check_in, checkOut: row.check_out })) })
})

// logged-in guest's own bookings.
app.get('/api/bookings', requireUser, (req, res) => {
  const rows = db.prepare('SELECT * FROM bookings WHERE user_id = ? ORDER BY check_in').all(req.user.id)
  res.json({ bookings: rows.map(toBooking) })
})

// anyone can book; if logged in, booking is linked to their account
app.post('/api/bookings', (req, res) => {
  const { roomId, checkIn, checkOut } = req.body
  const guests = Number(req.body.guests)
  const guest = req.body.guest ?? {}
  const room = ROOMS[roomId]

  if (!room) return res.status(400).json({ error: 'Unknown room.' })
  if (!isDate(checkIn) || !isDate(checkOut)) return res.status(400).json({ error: 'Choose your check-in and check-out dates.' })
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10) // allows for time zones
  if (checkIn < yesterday) return res.status(400).json({ error: 'Check-in can’t be in the past.' })
  const nights = nightsBetween(checkIn, checkOut)
  if (nights < 1 || nights > 30) return res.status(400).json({ error: 'Stays must be between 1 and 30 nights.' })
  if (!Number.isInteger(guests) || guests < 1 || guests > room.capacity) return res.status(400).json({ error: `This room sleeps up to ${room.capacity}.` })

  const required = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'postcode', 'country']
  if (required.some((field) => !text(guest[field]))) return res.status(400).json({ error: 'Please fill in all your details.' })
  if (!/^\S+@\S+\.\S+$/.test(text(guest.email))) return res.status(400).json({ error: 'Please enter a valid email.' })

  const clash = db
    .prepare("SELECT 1 FROM bookings WHERE room_id = ? AND status != 'Checked out' AND check_in < ? AND ? < check_out")
    .get(roomId, checkOut, checkIn)
  if (clash) return res.status(409).json({ error: 'Sorry — those dates were just booked. Please pick others.' })

  const id = `SLH-${crypto.randomInt(1000, 10000)}`
  const user = currentUser(req)
  const address = [guest.address, guest.city, guest.postcode, guest.country].map(text).join(', ')
  db.prepare(
    `INSERT INTO bookings (id, user_id, room_id, check_in, check_out, guests, total, guest_name, email, phone, address, requests)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    id,
    user?.id ?? null,
    roomId,
    checkIn,
    checkOut,
    guests,
    nights * room.rate,
    `${text(guest.firstName)} ${text(guest.lastName)}`,
    text(guest.email),
    text(guest.phone),
    address,
    text(guest.requests),
  )
  res.status(201).json({ booking: toBooking(db.prepare('SELECT * FROM bookings WHERE id = ?').get(id)) })
})

// check in / out.
app.patch('/api/bookings/:id', requireUser, (req, res) => {
  const { status } = req.body
  if (!['Checked in', 'Checked out'].includes(status)) return res.status(400).json({ error: 'Invalid status.' })
  const result = db.prepare('UPDATE bookings SET status = ? WHERE id = ? AND user_id = ?').run(status, req.params.id, req.user.id)
  if (!result.changes) return res.status(404).json({ error: 'Booking not found.' })
  res.json({ booking: toBooking(db.prepare('SELECT * FROM bookings WHERE id = ?').get(req.params.id)) })
})

// cancel
app.delete('/api/bookings/:id', requireUser, (req, res) => {
  const result = db.prepare("DELETE FROM bookings WHERE id = ? AND user_id = ? AND status = 'Confirmed'").run(req.params.id, req.user.id)
  if (!result.changes) return res.status(404).json({ error: 'Booking not found.' })
  res.json({ ok: true })
})

// contact form

app.post('/api/inquiries', (req, res) => {
  const fields = ['firstName', 'lastName', 'email', 'topic', 'message'].map((field) => text(req.body[field]))
  if (fields.some((value) => !value)) return res.status(400).json({ error: 'Please fill in every field.' })
  db.prepare('INSERT INTO inquiries (first_name, last_name, email, topic, message) VALUES (?, ?, ?, ?, ?)').run(...fields)
  res.status(201).json({ ok: true })
})

// react site

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }))
app.use(express.static(dist))
app.use((req, res) => res.sendFile(path.join(dist, 'index.html')))

app.listen(PORT, () => console.log(`Selah is running at http://localhost:${PORT}`))


