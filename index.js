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

