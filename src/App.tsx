import { FormEvent, ReactNode, useEffect, useState } from 'react'

const heroImage =
  'https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=85&w=1800'

// icons

type IconName =
  | 'arrow'
  | 'calendar'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'close'
  | 'eye'
  | 'guests'
  | 'gym'
  | 'mail'
  | 'map'
  | 'menu'
  | 'phone'
  | 'plane'
  | 'pool'
  | 'restaurant'
  | 'spa'
  | 'sparkle'
  | 'user'
  | 'wifi'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
    guests: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    gym: <><path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    map: <><path d="m9 18-6 3V6l6-3 6 3 6-3v15l-6 3-6-3Z" /><path d="M9 3v15M15 6v15" /></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" />,
    plane: <><path d="M22 2 11 13" /><path d="m22 2-7 20-4-9-9-4Z" /></>,
    pool: <><path d="M2 16c2 0 2 1.5 4 1.5S8 16 10 16s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5M2 20c2 0 2 1.5 4 1.5S8 20 10 20s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5M8 13V6a3 3 0 0 1 6 0M8 10h6" /></>,
    restaurant: <><path d="M6 3v18M3 3v5a3 3 0 0 0 6 0V3M17 3v18M17 3c3 2 4 6 0 10" /></>,
    spa: <><path d="M12 21c-5-2-7-6-7-10 4 0 6 2 7 5 1-3 3-5 7-5 0 4-2 8-7 10Z" /><path d="M12 16c-2-3-2-7 0-11 2 4 2 8 0 11Z" /></>,
    sparkle: <><path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5Z" /><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7Z" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a7 7 0 0 1 14 0v1" /></>,
    wifi: <><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" /><circle cx="12" cy="20" r=".6" fill="currentColor" /></>,
  }

  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      {paths[name]}
    </svg>
  )
}

function Button({
  children,
  className = '',
  disabled,
  onClick,
  type = 'button',
}: {
  children: ReactNode
  className?: string
  disabled?: boolean
  onClick?: () => void
  type?: 'button' | 'submit'
}) {
  return (
    <button className={`button ${className}`} disabled={disabled} onClick={onClick} type={type}>
      {children}
    </button>
  )
}

// data

type Room = {
  id: string
  name: string
  type: string
  image: string
  alt: string
  credit: string
  rate: number
  capacity: number
  beds: string
  size: string
  description: string
  features: string[]
}

const rooms: Room[] = [
  {
    id: 'coastal-king',
    name: 'Coastal King',
    type: 'ONE-BED ROOM',
    image: 'https://images.unsplash.com/photo-1789137599914-2f600f6b11ea?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200',
    alt: 'Sunlit neutral hotel bedroom with a king bed and sofa',
    credit: 'Clay Banks',
    rate: 320,
    capacity: 2,
    beds: '1 king bed',
    size: '32 m²',
    description: 'A calm, light-filled room with a king bed, a reading sofa and a window over the caldera.',
    features: ['Rain shower', 'Espresso machine', 'Blackout curtains', 'Garden view'],
  },
  {
    id: 'aegean-suite',
    name: 'Aegean Suite',
    type: 'SEA-VIEW SUITE',
    image: 'https://images.unsplash.com/photo-1664189767954-e4e605ae46da?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200',
    alt: 'Private hotel suite terrace overlooking the sea',
    credit: 'Robert Katzki',
    rate: 480,
    capacity: 3,
    beds: '1 king bed + daybed',
    size: '48 m²',
    description: 'A suite with a private terrace facing the Aegean, made for long breakfasts and slow sunsets.',
    features: ['Private sea-view terrace', 'Soaking tub', 'Separate lounge', 'Daybed for a third guest'],
  },
  {
    id: 'pool-villa',
    name: 'Selah Pool Villa',
    type: 'PRIVATE VILLA',
    image: 'https://images.unsplash.com/photo-1781455495352-f810d0901497?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200',
    alt: 'White cliffside villa with a private pool overlooking the ocean',
    credit: 'Anastase Maragos',
    rate: 690,
    capacity: 2,
    beds: '1 king bed',
    size: '65 m² + pool',
    description: 'A cliffside villa with its own plunge pool, an outdoor shower and complete privacy.',
    features: ['Private plunge pool', 'Outdoor shower', 'Host on call', 'Sunset terrace'],
  },
]

const facilities: { icon: IconName; title: string; detail: string; image: string; credit: string }[] = [
  {
    icon: 'pool',
    title: 'Infinity pool',
    detail: 'Heated year-round · 7am–9pm',
    image: 'https://images.unsplash.com/photo-1761926545961-252275b47a2a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900',
    credit: 'Aleksandr Galichkin',
  },
  {
    icon: 'spa',
    title: 'Wellness pavilion',
    detail: 'Sauna, steam room & daily yoga',
    image: 'https://images.unsplash.com/photo-1757940113920-69e3686438d3?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900',
    credit: 'Auroom Wellness',
  },
  {
    icon: 'restaurant',
    title: 'Island breakfast',
    detail: 'Seasonal breakfast served daily',
    image: 'https://images.unsplash.com/photo-1781456507315-b00848df005e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900',
    credit: 'Anastase Maragos',
  },
  {
    icon: 'gym',
    title: 'Movement studio',
    detail: 'Technogym equipment · Open 24/7',
    image: 'https://images.unsplash.com/photo-1740895307920-0ba63bffc1c9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900',
    credit: 'sati',
  },
  {
    icon: 'wifi',
    title: 'High-speed Wi-Fi',
    detail: 'Complimentary across the retreat',
    image: 'https://images.unsplash.com/photo-1609602126247-4ab7188b4aa1?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900',
    credit: 'Shai Pal',
  },
  {
    icon: 'plane',
    title: 'Arrival service',
    detail: 'Port transfer on stays of 3+ nights',
    image: 'https://images.unsplash.com/photo-1738068991917-56b839b2c352?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900',
    credit: 'Derek Nielsen',
  },
]

// storage + helpers

// The React site talks to the Express server in server/index.js, which keeps
// accounts, logins, bookings and contact messages in a SQLite database.

type User = { username: string; name: string }
type BookingStatus = 'Confirmed' | 'Checked in' | 'Checked out'
type Booking = {
  id: string
  roomId: string
  checkIn: string
  checkOut: string
  guests: number
  total: number
  status: BookingStatus
  guestName: string
  email: string
}
type Taken = { roomId: string; checkIn: string; checkOut: string } // dates already booked
type Search = { checkIn: string; checkOut: string; guests: number }

const DEMO_USER = { username: 'guest', password: 'selah2025' }

async function api<T>(url: string, options: { method?: string; body?: unknown } = {}): Promise<T> {
  const method = options.method ?? (options.body === undefined ? 'GET' : 'POST')
  try {
    const response = await fetch(url, {
      method,
      headers: options.body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    })
    if ((response.headers.get('content-type') ?? '').includes('application/json')) {
      const data = await response.json()
      if (!response.ok) throw new Error(data.error ?? 'Something went wrong. Please try again.')
      return data as T
    }
  } catch (error) {
    if (!(error instanceof TypeError)) throw error // TypeError = couldn't reach a server at all
  }
  return demoApi(url, method, (options.body ?? {}) as any) as T // no server 
}

//when there's no Express server (vercel), save data in this browser instead
function demoApi(url: string, method: string, body: any): any {
  const load = (key: string) => JSON.parse(localStorage.getItem(key) ?? '[]')
  const save = (key: string, value: unknown) => localStorage.setItem(key, JSON.stringify(value))
  const users = [{ username: 'guest', name: 'Demo Guest', password: 'selah2025' }, ...load('demo-users')]
  const bookings = load('demo-bookings')
  const me = users.find((u) => u.username === localStorage.getItem('demo-session'))
  const user = (u: any) => ({ user: { username: u.username, name: u.name } })
  const username = String(body.username ?? '').trim().toLowerCase()

  if (url === '/api/me') return me ? user(me) : { user: null }
  if (url === '/api/signup') {
    if (users.some((u) => u.username === username)) throw new Error('That username is taken.')
    save('demo-users', [...load('demo-users'), { username, name: body.name, password: body.password }])
    localStorage.setItem('demo-session', username)
    return user({ username, name: body.name })
  }
  if (url === '/api/login') {
    const found = users.find((u) => u.username === username && u.password === body.password)
    if (!found) throw new Error('Incorrect username or password.')
    localStorage.setItem('demo-session', found.username)
    return user(found)
  }
  if (url === '/api/logout') return localStorage.removeItem('demo-session'), {}
  if (url === '/api/reset-password') return save('demo-users', load('demo-users').map((u: any) => (u.username === username ? { ...u, password: body.password } : u))), {}
  if (url === '/api/availability') return { taken: bookings.filter((b: Booking) => b.status !== 'Checked out') }
  if (url === '/api/bookings' && method === 'GET') return { bookings: bookings.filter((b: any) => b.username === me?.username) }
  if (url === '/api/bookings') {
    const room = rooms.find((r) => r.id === body.roomId)!
    const booking = { id: `SLH-${Math.floor(1000 + Math.random() * 9000)}`, username: me?.username, roomId: body.roomId, checkIn: body.checkIn, checkOut: body.checkOut, guests: body.guests, total: nightsBetween(body.checkIn, body.checkOut) * room.rate, status: 'Confirmed', guestName: `${body.guest.firstName} ${body.guest.lastName}`, email: body.guest.email }
    save('demo-bookings', [...bookings, booking])
    return { booking }
  }
  const id = url.split('/').pop()
  if (method === 'DELETE') return save('demo-bookings', bookings.filter((b: Booking) => b.id !== id)), {}
  if (method === 'PATCH') return save('demo-bookings', bookings.map((b: Booking) => (b.id === id ? { ...b, status: body.status } : b))), {}
  return {} // contact form and anything else: pretend it was sent
}

const errorMessage = (error: unknown) => (error instanceof Error ? error.message : 'Something went wrong.')

function isoDate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

const todayIso = () => isoDate(new Date())

function addDays(iso: string, days: number) {
  const date = new Date(`${iso}T00:00`)
  date.setDate(date.getDate() + days)
  return isoDate(date)
}

function nightsBetween(checkIn: string, checkOut: string) {
  return Math.round((new Date(`${checkOut}T00:00`).getTime() - new Date(`${checkIn}T00:00`).getTime()) / 86_400_000)
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

const euro = (amount: number) => `€${amount.toLocaleString('en-US')}`
const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`

function validateStay(search: Search): string | null {
  if (!search.checkIn || !search.checkOut) return 'Choose your check-in and check-out dates.'
  if (search.checkIn < todayIso()) return 'Check-in can’t be in the past.'
  const nights = nightsBetween(search.checkIn, search.checkOut)
  if (nights < 1) return 'Check-out must be after check-in.'
  if (nights > 30) return 'Stays are limited to 30 nights.'
  return null
}

function roomProblem(room: Room, search: Search, taken: Taken[]): string | null {
  if (search.guests > room.capacity) return `Sleeps up to ${plural(room.capacity, 'guest')}`
  const clash = taken.some(
    (booking) => booking.roomId === room.id && booking.checkIn < search.checkOut && search.checkIn < booking.checkOut,
  )
  return clash ? 'Already booked for these dates' : null
}

// modal shell

function Modal({ title, onClose, wide, children }: { title: string; onClose: () => void; wide?: boolean; children: ReactNode }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // if the login screen is open on top, let it handle Escape first.
      if (event.key === 'Escape' && !document.querySelector('.login-page')) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div aria-label={title} aria-modal="true" className={`modal ${wide ? 'modal-wide' : ''}`} role="dialog">
        <button aria-label="Close" className="modal-close" onClick={onClose} type="button">
          <Icon name="close" size={18} />
        </button>
        {children}
      </div>
    </div>
  )
}

// login, signup, reset

type AuthMode = 'login' | 'signup' | 'reset'

const authCopy: Record<AuthMode, { title: string; accent: string; lead: string; submit: string }> = {
  login: {
    title: 'Welcome back',
    accent: 'to Selah.',
    lead: 'Sign in to view your reservation, check in online, and manage your stay.',
    submit: 'Login to your stay',
  },
  signup: {
    title: 'Create your',
    accent: 'guest account.',
    lead: 'An account lets you book rooms, check in before you arrive, and check out in one tap.',
    submit: 'Create account',
  },
  reset: {
    title: 'Reset your',
    accent: 'password.',
    lead: 'Enter your username and choose a new password.',
    submit: 'Update password',
  },
}

function LoginPage({
  mode,
  onClose,
  onContact,
  onLogin,
  onModeChange,
  onReset,
  onSignup,
}: {
  mode: AuthMode
  onClose: () => void
  onContact: () => void
  onLogin: (username: string, password: string, remember: boolean) => Promise<string | null>
  onModeChange: (mode: AuthMode) => void
  onReset: (username: string, password: string) => Promise<string | null>
  onSignup: (name: string, username: string, password: string) => Promise<string | null>
}) {
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const copy = authCopy[mode]

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const switchMode = (next: AuthMode) => {
    onModeChange(next)
    setError('')
    setNotice('')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const field = (name: string) => String(form.get(name) ?? '')
    setError('')
    setNotice('')

    if (mode !== 'login' && field('password') !== field('confirm')) {
      setError('Passwords don’t match.')
      return
    }

    setBusy(true)
    let result: string | null
    if (mode === 'login') {
      result = await onLogin(field('username'), field('password'), form.get('remember') === 'on')
    } else if (mode === 'signup') {
      result = await onSignup(field('name'), field('username'), field('password'))
    } else {
      result = await onReset(field('username'), field('password'))
      if (!result) {
        switchMode('login')
        setNotice('Password updated. You can log in now.')
      }
    }
    setBusy(false)
    if (result) setError(result)
  }

  return (
    <div className="login-page" role="dialog" aria-modal="true" aria-labelledby="login-title">
      <div className="login-visual">
        <div className="login-visual-shade" />
        <a className="login-brand" href="#" onClick={onClose}>
          <span className="brand-mark">S</span>
          <span>SELAH<small>COASTAL RETREAT</small></span>
        </a>
        <div className="login-quote">
          <span>YOUR STAY, IN ONE PLACE</span>
          <p>“A quieter way to arrive, stay, and remember.”</p>
        </div>
      </div>

      <div className="login-form-side">
        <button aria-label="Close guest login" className="login-close" onClick={onClose} type="button">
          <Icon name="close" size={20} />
        </button>
        <div className="login-form-wrap">
          <div className="auth-tabs" role="tablist" aria-label="Log in or sign up">
            <button aria-selected={mode !== 'signup'} className={mode !== 'signup' ? 'active' : ''} onClick={() => switchMode('login')} role="tab" type="button">Log in</button>
            <button aria-selected={mode === 'signup'} className={mode === 'signup' ? 'active' : ''} onClick={() => switchMode('signup')} role="tab" type="button">Sign up</button>
          </div>
          <span className="section-number">GUEST PORTAL</span>
          <h2 id="login-title">{copy.title}<br /><em>{copy.accent}</em></h2>
          <p>{copy.lead}</p>

          <form className="login-form" key={mode} onSubmit={handleSubmit}>
            {mode === 'signup' && (
              <label>
                Full name
                <input autoComplete="name" name="name" placeholder="Your name" required />
              </label>
            )}
            <label>
              Username
              <input autoComplete="username" name="username" placeholder="Enter your username" required />
            </label>
            <label>
              {mode === 'reset' ? 'New password' : 'Password'}
              <span className="password-field">
                <input
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  minLength={mode === 'login' ? undefined : 6}
                  name="password"
                  placeholder={mode === 'login' ? 'Enter your password' : 'At least 6 characters'}
                  required
                  type={showPassword ? 'text' : 'password'}
                />
                <button
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword(!showPassword)}
                  type="button"
                >
                  <Icon name="eye" size={18} />
                </button>
              </span>
            </label>
            {mode !== 'login' && (
              <label>
                Confirm password
                <input autoComplete="new-password" name="confirm" placeholder="Type it again" required type={showPassword ? 'text' : 'password'} />
              </label>
            )}

            {mode === 'login' && (
              <div className="login-options">
                <label><input name="remember" type="checkbox" /> <span>Remember me</span></label>
                <button onClick={() => switchMode('reset')} type="button">Forgot password?</button>
              </div>
            )}

            <Button className="login-submit" disabled={busy} type="submit">
              {busy ? 'One moment…' : copy.submit} <Icon name="arrow" size={17} />
            </Button>

            {error && <div className="form-message error" role="alert">{error}</div>}
            {notice && <div className="form-message" aria-live="polite"><Icon name="check" size={15} /> {notice}</div>}
          </form>

          <div className="login-switch">
            {mode === 'login' ? (
              <>New to Selah? <button onClick={() => switchMode('signup')} type="button">Create an account</button></>
            ) : (
              <>Already have an account? <button onClick={() => switchMode('login')} type="button">Log in</button></>
            )}
          </div>
          {mode === 'login' && (
            <p className="demo-hint">
              <Icon name="sparkle" size={13} /> Demo account: <strong>{DEMO_USER.username}</strong> / <strong>{DEMO_USER.password}</strong>
            </p>
          )}

          <div className="login-help">
            <span>Need a hand?</span>
            <button onClick={onContact} type="button">Contact guest services</button>
            <a href="mailto:stay@selahretreat.com">Email us</a>
          </div>
        </div>
        <div className="login-foot"><span>Private & secure</span><span>© 2026 Selah Retreat</span></div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Room details, booking, account                                      */
/* ------------------------------------------------------------------ */

function RoomDetails({ room, onBook, onClose }: { room: Room; onBook: () => void; onClose: () => void }) {
  return (
    <Modal onClose={onClose} title={room.name} wide>
      <div className="details-layout">
        <img alt={room.alt} className="details-image" src={room.image} />
        <div>
          <span className="section-number">{room.type}</span>
          <h2 className="modal-title">{room.name}</h2>
          <p className="modal-lead">{room.description}</p>
          <ul className="spec-list">
            <li><small>BEDS</small>{room.beds}</li>
            <li><small>SLEEPS</small>{plural(room.capacity, 'guest')}</li>
            <li><small>SIZE</small>{room.size}</li>
            <li><small>FROM</small>{euro(room.rate)} / night</li>
          </ul>
          <ul className="feature-list">
            {room.features.map((feature) => (
              <li key={feature}><Icon name="check" size={15} /> {feature}</li>
            ))}
          </ul>
          <Button className="modal-primary" onClick={onBook}>Book this room <Icon name="arrow" size={16} /></Button>
        </div>
      </div>
    </Modal>
  )
}

// range calendar

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

function monthCells(year: number, month: number): (string | null)[] {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7 // Monday first
  const count = new Date(year, month + 1, 0).getDate()
  const cells: (string | null)[] = Array(offset).fill(null)
  for (let day = 1; day <= count; day += 1) cells.push(isoDate(new Date(year, month, day)))
  return cells
}

function RangeCalendar({
  checkIn,
  checkOut,
  isBookedNight,
  onChange,
}: {
  checkIn: string
  checkOut: string
  isBookedNight: (date: string) => boolean
  onChange: (checkIn: string, checkOut: string) => void
}) {
  const today = todayIso()
  const [view, setView] = useState(() => {
    const start = new Date(`${checkIn || today}T00:00`)
    return { year: start.getFullYear(), month: start.getMonth() }
  })
  const [hover, setHover] = useState('')
  const pickingOut = Boolean(checkIn) && !checkOut

  // while choosing check-out, you can't stretch a stay across someone else's booking
  let limit = ''
  if (pickingOut) {
    for (let date = checkIn; date < addDays(checkIn, 60); date = addDays(date, 1)) {
      if (isBookedNight(date)) {
        limit = date
        break
      }
    }
  }

  const isDisabled = (date: string) => {
    if (date < today) return true
    if (pickingOut && date > checkIn) return Boolean(limit) && date > limit
    return isBookedNight(date)
  }

  const pick = (date: string) => {
    if (pickingOut && date > checkIn) onChange(checkIn, date)
    else onChange(date, '')
  }

  const rangeEnd = checkOut || (pickingOut && hover > checkIn ? hover : '')
  const now = new Date()
  const atFirstMonth = view.year === now.getFullYear() && view.month === now.getMonth()
  const shift = (step: number) =>
    setView(({ year, month }) => {
      const next = new Date(year, month + step, 1)
      return { year: next.getFullYear(), month: next.getMonth() }
    })

  const months = [0, 1].map((step) => {
    const date = new Date(view.year, view.month + step, 1)
    return { year: date.getFullYear(), month: date.getMonth(), label: date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) }
  })

  return (
    <div className="calendar" onMouseLeave={() => setHover('')}>
      <div className="calendar-nav">
        <button aria-label="Previous month" disabled={atFirstMonth} onClick={() => shift(-1)} type="button">
          <span className="flip"><Icon name="chevron" size={18} /></span>
        </button>
        <button aria-label="Next month" onClick={() => shift(1)} type="button">
          <Icon name="chevron" size={18} />
        </button>
      </div>
      <div className="calendar-months">
        {months.map(({ year, month, label }, index) => (
          <div className={`calendar-month ${index === 1 ? 'second' : ''}`} key={label}>
            <h4>{label}</h4>
            <div className="calendar-grid">
              {WEEKDAYS.map((day) => <span className="weekday" key={day}>{day}</span>)}
              {monthCells(year, month).map((date, cell) => {
                if (!date) return <span key={`blank-${cell}`} />
                const disabled = isDisabled(date)
                const classes = [
                  'day',
                  date === checkIn && 'start',
                  date === rangeEnd && 'end',
                  checkIn && rangeEnd && date > checkIn && date < rangeEnd && 'in-range',
                  date === today && 'today',
                  isBookedNight(date) && date >= today && 'booked',
                ]
                  .filter(Boolean)
                  .join(' ')
                return (
                  <button
                    aria-label={formatDate(date)}
                    aria-pressed={date === checkIn || date === checkOut}
                    className={classes}
                    disabled={disabled}
                    key={date}
                    onClick={() => pick(date)}
                    onMouseEnter={() => setHover(date)}
                    type="button"
                  >
                    {Number(date.slice(8))}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="calendar-legend">
        <span><i className="dot selected" /> Your stay</span>
        <span><i className="dot booked" /> Unavailable</span>
      </div>
    </div>
  )
}

/* ---- Booking flow: dates → guest details → confirmed ---- */

type GuestDetails = {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  postcode: string
  country: string
  requests: string
}

type BookingStep = 'dates' | 'details' | 'confirmed'

function BookingModal({
  onClose,
  onConfirm,
  onSearchChange,
  onViewStay,
  prefillName,
  room,
  search,
  signedIn,
  taken,
}: {
  onClose: () => void
  onConfirm: (stay: Search, guest: GuestDetails) => Promise<Booking>
  onSearchChange: (patch: Partial<Search>) => void
  onViewStay: () => void
  prefillName: string
  room: Room
  search: Search
  signedIn: boolean
  taken: Taken[]
}) {
  const [step, setStep] = useState<BookingStep>('dates')
  // start from the searched dates, unless they don't work for this room.
  const startClear = Boolean(validateStay(search) ?? roomProblem(room, { ...search, guests: 1 }, taken))
  const [checkIn, setCheckIn] = useState(startClear ? '' : search.checkIn)
  const [checkOut, setCheckOut] = useState(startClear ? '' : search.checkOut)
  const [guests, setGuests] = useState(Math.min(search.guests, room.capacity))
  const [confirmed, setConfirmed] = useState<Booking | null>(null)
  const [confirmedEmail, setConfirmedEmail] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const isBookedNight = (date: string) =>
    taken.some((booking) => booking.roomId === room.id && booking.checkIn <= date && date < booking.checkOut)

  const stay: Search = { checkIn, checkOut, guests }
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0
  const problem = !checkOut ? null : validateStay(stay) ?? roomProblem(room, stay, taken)
  const [first = '', ...rest] = prefillName.split(' ')

  const continueToDetails = () => {
    onSearchChange({ checkIn, checkOut, guests })
    setStep('details')
  }

  const submitDetails = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const field = (name: string) => String(form.get(name) ?? '').trim()
    const guest: GuestDetails = {
      firstName: field('firstName'),
      lastName: field('lastName'),
      email: field('email'),
      phone: field('phone'),
      address: field('address'),
      city: field('city'),
      postcode: field('postcode'),
      country: field('country'),
      requests: field('requests'),
    }
    setSubmitError('')
    setSubmitting(true)
    try {
      setConfirmed(await onConfirm(stay, guest))
      setConfirmedEmail(guest.email)
      setStep('confirmed')
    } catch (error) {
      setSubmitError(errorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  const steps: { id: BookingStep; label: string }[] = [
    { id: 'dates', label: 'Dates' },
    { id: 'details', label: 'Your details' },
    { id: 'confirmed', label: 'Confirmed' },
  ]
  const stepIndex = steps.findIndex((item) => item.id === step)

  return (
    <Modal onClose={onClose} title={`Book ${room.name}`} wide>
      <ol className="steps">
        {steps.map((item, index) => (
          <li className={index < stepIndex ? 'done' : index === stepIndex ? 'current' : ''} key={item.id}>
            <span>{index < stepIndex ? <Icon name="check" size={12} /> : index + 1}</span> {item.label}
          </li>
        ))}
      </ol>

      {step === 'dates' && (
        <>
          <span className="section-number">STEP 1 · CHOOSE YOUR DATES</span>
          <h2 className="modal-title">{room.name}</h2>
          <p className="modal-lead">
            {!checkIn ? 'Pick your check-in day.' : !checkOut ? 'Now pick your check-out day.' : `${formatDate(checkIn)} → ${formatDate(checkOut)}`}
          </p>

          <RangeCalendar
            checkIn={checkIn}
            checkOut={checkOut}
            isBookedNight={isBookedNight}
            onChange={(nextIn, nextOut) => {
              setCheckIn(nextIn)
              setCheckOut(nextOut)
            }}
          />

          <div className="booking-bar">
            <label>
              Guests
              <select onChange={(event) => setGuests(Number(event.target.value))} value={guests}>
                {Array.from({ length: room.capacity }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={count}>{plural(count, 'guest')}</option>
                ))}
              </select>
            </label>
            <div className="booking-bar-price">
              {problem ? (
                <span className="error-text">{problem}</span>
              ) : nights > 0 ? (
                <>
                  <span>{euro(room.rate)} × {plural(nights, 'night')}</span>
                  <strong>{euro(room.rate * nights)}</strong>
                </>
              ) : (
                <span className="muted">{euro(room.rate)} per night</span>
              )}
            </div>
            <Button className="modal-primary compact" disabled={!checkOut || Boolean(problem)} onClick={continueToDetails}>
              Confirm dates <Icon name="arrow" size={16} />
            </Button>
          </div>
        </>
      )}

      {step === 'details' && (
        <form className="details-form" onSubmit={submitDetails}>
          <span className="section-number">STEP 2 · YOUR DETAILS</span>
          <h2 className="modal-title">Who’s staying?</h2>
          <p className="stay-summary">
            <strong>{room.name}</strong> · {formatDate(checkIn)} → {formatDate(checkOut)} · {plural(nights, 'night')} · {plural(guests, 'guest')} · <strong>{euro(room.rate * nights)}</strong>
            <button className="link-button" onClick={() => setStep('dates')} type="button">Change dates</button>
          </p>

          <div className="details-grid">
            <label>First name<input autoComplete="given-name" defaultValue={first} name="firstName" required /></label>
            <label>Last name<input autoComplete="family-name" defaultValue={rest.join(' ')} name="lastName" required /></label>
            <label>Email<input autoComplete="email" name="email" placeholder="you@example.com" required type="email" /></label>
            <label>Phone<input autoComplete="tel" name="phone" placeholder="+1 555 123 4567" required type="tel" /></label>
            <label className="full">Street address<input autoComplete="street-address" name="address" placeholder="123 Main St, Apt 4" required /></label>
            <label>City<input autoComplete="address-level2" name="city" required /></label>
            <label>ZIP / Postal code<input autoComplete="postal-code" name="postcode" required /></label>
            <label className="full">
              Country
              <select autoComplete="country-name" defaultValue="United States" name="country" required>
                {['United States', 'Canada', 'United Kingdom', 'Greece', 'Germany', 'France', 'Japan', 'Australia', 'Other'].map((country) => (
                  <option key={country}>{country}</option>
                ))}
              </select>
            </label>
            <label className="full">Special requests <span className="optional">(optional)</span><textarea name="requests" placeholder="Late arrival, dietary needs, celebrations…" rows={3} /></label>
          </div>

          <p className="muted mock-note"><Icon name="sparkle" size={13} /> This is a demo booking — no payment is taken.</p>
          {submitError && <div className="form-message error" role="alert">{submitError}</div>}
          <div className="details-actions">
            <button className="link-button" onClick={() => setStep('dates')} type="button">Back</button>
            <Button className="modal-primary compact" disabled={submitting} type="submit">
              {submitting ? 'Booking…' : 'Confirm reservation'} <Icon name="arrow" size={16} />
            </Button>
          </div>
        </form>
      )}

      {step === 'confirmed' && confirmed && (
        <div className="confirm-state">
          <span className="confirm-icon"><Icon name="check" size={28} /></span>
          <small>RESERVATION {confirmed.id}</small>
          <h2 className="modal-title">Reservation confirmed.</h2>
          <p className="modal-lead">We’ve sent the details to <strong>{confirmedEmail}</strong>.</p>
          <dl className="confirm-summary">
            <div><dt>Room</dt><dd>{room.name}</dd></div>
            <div><dt>Check in</dt><dd>{formatDate(confirmed.checkIn)} · from 3pm</dd></div>
            <div><dt>Check out</dt><dd>{formatDate(confirmed.checkOut)} · by 11am</dd></div>
            <div><dt>Guests</dt><dd>{plural(confirmed.guests, 'guest')}</dd></div>
            <div><dt>Total</dt><dd>{euro(confirmed.total)}</dd></div>
          </dl>
          <div className="confirm-actions">
            {signedIn && <Button className="modal-primary compact" onClick={onViewStay}>Go to my stay <Icon name="arrow" size={16} /></Button>}
            <button className="link-button" onClick={onClose} type="button">Done</button>
          </div>
        </div>
      )}
    </Modal>
  )
}

function AccountPanel({
  bookings,
  name,
  onBrowse,
  onCancel,
  onClose,
  onLogout,
  onStatus,
}: {
  bookings: Booking[]
  name: string
  onBrowse: () => void
  onCancel: (id: string) => void
  onClose: () => void
  onLogout: () => void
  onStatus: (id: string, status: BookingStatus) => void
}) {
  return (
    <Modal onClose={onClose} title="My stay" wide>
      <span className="section-number">MY STAY</span>
      <h2 className="modal-title">Hello, <em>{name.split(' ')[0]}.</em></h2>
      <p className="modal-lead">Manage your reservations, check in online, and check out when you leave.</p>

      {bookings.length === 0 ? (
        <div className="empty-state">
          <p>You don’t have any bookings yet.</p>
          <Button className="modal-primary" onClick={onBrowse}>Browse rooms <Icon name="arrow" size={16} /></Button>
        </div>
      ) : (
        <ul className="booking-list">
          {bookings.map((booking) => {
            const room = rooms.find((item) => item.id === booking.roomId)
            if (!room) return null
            const nights = nightsBetween(booking.checkIn, booking.checkOut)
            return (
              <li className="booking-item" key={booking.id}>
                <img alt="" src={room.image} />
                <div className="booking-item-body">
                  <div className="booking-item-top">
                    <div>
                      <small>{booking.id}</small>
                      <h3>{room.name}</h3>
                    </div>
                    <span className={`status status-${booking.status.replace(' ', '-').toLowerCase()}`}>{booking.status}</span>
                  </div>
                  <p>
                    {formatDate(booking.checkIn)} → {formatDate(booking.checkOut)} · {plural(nights, 'night')} · {plural(booking.guests, 'guest')} · {euro(booking.total)}
                  </p>
                  <div className="booking-item-actions">
                    {booking.status === 'Confirmed' && (
                      <>
                        <Button className="modal-primary compact" onClick={() => onStatus(booking.id, 'Checked in')}>
                          <Icon name="check" size={15} /> Check in online
                        </Button>
                        <button className="link-button" onClick={() => onCancel(booking.id)} type="button">Cancel booking</button>
                      </>
                    )}
                    {booking.status === 'Checked in' && (
                      <Button className="modal-primary compact" onClick={() => onStatus(booking.id, 'Checked out')}>
                        <Icon name="clock" size={15} /> Check out
                      </Button>
                    )}
                    {booking.status === 'Checked out' && <span className="muted">Thanks for staying with us.</span>}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <div className="modal-foot">
        <button className="link-button" onClick={onBrowse} type="button">Book another stay</button>
        <button className="link-button" onClick={onLogout} type="button">Log out</button>
      </div>
    </Modal>
  )
}

// contact

function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const submitInquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setError('')
    setSending(true)
    try {
      await api('/api/inquiries', { body: Object.fromEntries(new FormData(form)) })
      form.reset()
      setSubmitted(true)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-intro">
        <span className="section-number">04 / CONTACT US</span>
        <h2>We’re here,<br /><em>whenever you need.</em></h2>
        <p>Whether you’re planning your first visit or already on the island, our guest team is ready to make every detail feel effortless.</p>

        <div className="contact-directory">
          <a href="tel:+302286071420">
            <span><Icon name="phone" size={20} /></span>
            <div><small>CALL OUR GUEST TEAM</small><strong>+30 22860 71420</strong><p>Daily · 8am–10pm EET</p></div>
          </a>
          <a href="mailto:stay@selahretreat.com">
            <span><Icon name="mail" size={20} /></span>
            <div><small>EMAIL US</small><strong>stay@selahretreat.com</strong><p>We reply within a few hours</p></div>
          </a>
          <a className="contact-location" href="https://www.google.com/maps/search/?api=1&query=Oia%2C+Santorini" rel="noreferrer" target="_blank">
            <span><Icon name="map" size={20} /></span>
            <div><small>FIND US</small><strong>Oia, Santorini</strong><p>Cyclades, Greece 847 02 · Open in Maps</p></div>
          </a>
        </div>
      </div>

      <div className="inquiry-panel">
        {!submitted ? (
          <>
            <div className="inquiry-heading">
              <span>MAKE AN INQUIRY</span>
              <h3>How can we help?</h3>
              <p>Share a few details and a member of our guest team will be in touch shortly.</p>
            </div>
            <form className="inquiry-form" onSubmit={submitInquiry}>
              <div className="form-row">
                <label>
                  First name
                  <input name="firstName" placeholder="Your first name" required />
                </label>
                <label>
                  Last name
                  <input name="lastName" placeholder="Your last name" required />
                </label>
              </div>
              <label>
                Email address
                <input name="email" placeholder="you@example.com" required type="email" />
              </label>
              <label>
                What can we help with?
                <span className="select-wrap">
                  <select defaultValue="" name="topic" required>
                    <option disabled value="">Select an inquiry type</option>
                    <option>New reservation</option>
                    <option>Existing booking</option>
                    <option>Private events</option>
                    <option>Wellness experiences</option>
                    <option>Something else</option>
                  </select>
                  <Icon name="chevron" size={16} />
                </span>
              </label>
              <label>
                Your message
                <textarea name="message" placeholder="Tell us how we can make your stay exceptional..." required rows={4} />
              </label>
              <div className="form-submit">
                <p>By sending this inquiry, you agree to our privacy policy.</p>
                <Button className="inquiry-submit" disabled={sending} type="submit">
                  {sending ? 'Sending…' : 'Send inquiry'} <Icon name="arrow" size={17} />
                </Button>
              </div>
              {error && <div className="form-message error" role="alert">{error}</div>}
            </form>
          </>
        ) : (
          <div className="inquiry-success" aria-live="polite">
            <span><Icon name="check" size={28} /></span>
            <small>INQUIRY RECEIVED</small>
            <h3>Thank you for<br />getting in touch.</h3>
            <p>Your message is with our guest team. We’ll reply to the email you provided as soon as possible.</p>
            <button onClick={() => setSubmitted(false)} type="button">Send another inquiry <Icon name="arrow" size={16} /></button>
          </div>
        )}
      </div>
    </section>
  )
}

// app

// simple hash routes for the auth page: #/login, #/signup, #/reset
const authRoutes: Record<string, AuthMode> = { '#/login': 'login', '#/signup': 'signup', '#/reset': 'reset' }
const readAuthRoute = (): AuthMode | null => authRoutes[window.location.hash] ?? null

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function App() {
  const [user, setUser] = useState<User | null>(null)
  const [taken, setTaken] = useState<Taken[]>([])
  const [myBookings, setMyBookings] = useState<Booking[]>([])

  const [search, setSearch] = useState<Search>(() => ({ checkIn: addDays(todayIso(), 7), checkOut: addDays(todayIso(), 11), guests: 2 }))
  const [searched, setSearched] = useState(false)
  const [searchError, setSearchError] = useState('')

  const [authMode, setAuthMode] = useState<AuthMode | null>(readAuthRoute)
  const [accountOpen, setAccountOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [compareOpen, setCompareOpen] = useState(false)
  const [detailsRoom, setDetailsRoom] = useState<Room | null>(null)
  const [bookingRoom, setBookingRoom] = useState<Room | null>(null)
  const [toast, setToast] = useState('')

  const nights = nightsBetween(search.checkIn, search.checkOut)

  // keep the login page in sync with the address bar (so Back/Forward work).
  useEffect(() => {
    const onRoute = () => setAuthMode(readAuthRoute())
    window.addEventListener('popstate', onRoute)
    window.addEventListener('hashchange', onRoute)
    return () => {
      window.removeEventListener('popstate', onRoute)
      window.removeEventListener('hashchange', onRoute)
    }
  }, [])

  const goToAuth = (mode: AuthMode) => {
    const hash = `#/${mode}`
    if (window.location.hash !== hash) {
      // replace when switching between tabs, push when arriving from the site.
      if (authMode) window.history.replaceState(null, '', hash)
      else window.history.pushState(null, '', hash)
    }
    setMenuOpen(false)
    setAuthMode(mode)
  }

  const closeAuth = () => {
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    setAuthMode(null)
  }

  // load booked dates (for everyone) and, if logged in, this guest's own bookings.
  const refresh = async (signedIn = Boolean(user)) => {
    try {
      const { taken } = await api<{ taken: Taken[] }>('/api/availability')
      setTaken(taken)
      if (signedIn) setMyBookings((await api<{ bookings: Booking[] }>('/api/bookings')).bookings)
      else setMyBookings([])
    } catch (error) {
      setToast(errorMessage(error))
    }
  }

  // on page load: ask the server who is logged in (from the session cookie).
  useEffect(() => {
    api<{ user: User | null }>('/api/me')
      .then(({ user }) => {
        setUser(user)
        return refresh(Boolean(user))
      })
      .catch((error) => setToast(errorMessage(error)))
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  // auth

  const startSession = async (account: User) => {
    setUser(account)
    closeAuth()
    setMenuOpen(false)
    setToast(`Welcome, ${account.name.split(' ')[0]}.`)
    await refresh(true)
  }

  // each of these returns an error message, or null if it worked.
  const login = async (username: string, password: string, remember: boolean) => {
    try {
      const { user } = await api<{ user: User }>('/api/login', { body: { username, password, remember } })
      await startSession(user)
      return null
    } catch (error) {
      return errorMessage(error)
    }
  }

  const signup = async (name: string, username: string, password: string) => {
    try {
      const { user } = await api<{ user: User }>('/api/signup', { body: { name, username, password } })
      await startSession(user)
      return null
    } catch (error) {
      return errorMessage(error)
    }
  }

  // for demo only: a real site would email a reset link instead of trusting the username.
  const resetPassword = async (username: string, password: string) => {
    try {
      await api('/api/reset-password', { body: { username, password } })
      return null
    } catch (error) {
      return errorMessage(error)
    }
  }

  const logout = async () => {
    await api('/api/logout', { method: 'POST' }).catch(() => undefined)
    setUser(null)
    setMyBookings([])
    setAccountOpen(false)
    setMenuOpen(false)
    setToast('You’ve been logged out.')
  }

  const openAccount = () => {
    setMenuOpen(false)
    if (user) setAccountOpen(true)
    else goToAuth('login')
  }

  /* ---- search + booking ---- */

  const updateSearch = (patch: Partial<Search>) => {
    setSearchError('')
    setSearch((current) => {
      const next = { ...current, ...patch }
      if (next.checkIn && next.checkOut <= next.checkIn) next.checkOut = addDays(next.checkIn, 1)
      return next
    })
  }

  const checkAvailability = () => {
    const problem = validateStay(search)
    if (problem) {
      setSearchError(problem)
      return
    }
    setSearched(true)
    scrollToId('rooms')
  }

  const startBooking = () => {
    setMenuOpen(false)
    scrollToId('stay')
    setTimeout(() => document.getElementById('check-in')?.focus(), 400)
  }

  const confirmBooking = async (stay: Search, guest: GuestDetails): Promise<Booking> => {
    try {
      const { booking } = await api<{ booking: Booking }>('/api/bookings', { body: { roomId: bookingRoom!.id, ...stay, guest } })
      return booking
    } finally {
      await refresh() // update availability either way (e.g. someone else just booked those dates)
    }
  }

  const setBookingStatus = async (id: string, status: BookingStatus) => {
    try {
      await api(`/api/bookings/${id}`, { method: 'PATCH', body: { status } })
      setToast(status === 'Checked in' ? 'You’re checked in. Your room key will be ready at arrival.' : 'You’re checked out. Safe travels!')
      await refresh()
    } catch (error) {
      setToast(errorMessage(error))
    }
  }

  const cancelBooking = async (id: string) => {
    try {
      await api(`/api/bookings/${id}`, { method: 'DELETE' })
      setToast(`Booking ${id} cancelled.`)
      await refresh()
    } catch (error) {
      setToast(errorMessage(error))
    }
  }

  const browseRooms = () => {
    setAccountOpen(false)
    scrollToId('rooms')
  }

  return (
    <main>
      <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-shade" />
        <nav className="nav">
          <a className="brand" href="#" aria-label="Selah home">
            <span className="brand-mark">S</span>
            <span>SELAH<small>COASTAL RETREAT</small></span>
          </a>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#stay" onClick={() => setMenuOpen(false)}>Stay</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
            <a href="#facilities" onClick={() => setMenuOpen(false)}>Facilities</a>
            <a href="#rooms" onClick={() => setMenuOpen(false)}>Rooms</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <button className="mobile-login" onClick={openAccount} type="button">{user ? 'My stay' : 'Log in / Sign up'}</button>
            {user && <button className="mobile-login" onClick={logout} type="button">Log out</button>}
          </div>
          <div className="nav-actions">
            <button className="login-trigger" onClick={openAccount} type="button">
              {user ? `My stay · ${user.name.split(' ')[0]}` : 'Log in / Sign up'}
            </button>
            {user && <button className="text-button" onClick={logout} type="button">Log out</button>}
            <Button className="nav-book" onClick={startBooking}>Book your stay</Button>
            <button aria-label="Toggle menu" className="menu-button" onClick={() => setMenuOpen(!menuOpen)} type="button">
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </nav>

        <div className="hero-content">
          <div className="eyebrow"><span /> An unhurried island escape</div>
          <h1>Come back to<br /><em>yourself.</em></h1>
          <p>Between the sea and the sky, discover a slower rhythm—where every detail is considered and every moment is yours.</p>
          <a className="discover-link" href="#experience">Discover Selah <Icon name="arrow" size={18} /></a>
        </div>

        <div className="booking-wrap" id="stay">
          <form
            className="booking-panel"
            onSubmit={(event) => {
              event.preventDefault()
              checkAvailability()
            }}
          >
            <label className="booking-field">
              <span className="field-icon"><Icon name="calendar" size={19} /></span>
              <span>
                <small>CHECK IN</small>
                <input id="check-in" min={todayIso()} onChange={(event) => updateSearch({ checkIn: event.target.value })} type="date" value={search.checkIn} />
              </span>
            </label>
            <label className="booking-field">
              <span className="field-icon"><Icon name="calendar" size={19} /></span>
              <span>
                <small>CHECK OUT</small>
                <input min={addDays(search.checkIn || todayIso(), 1)} onChange={(event) => updateSearch({ checkOut: event.target.value })} type="date" value={search.checkOut} />
              </span>
            </label>
            <label className="booking-field">
              <span className="field-icon"><Icon name="guests" size={19} /></span>
              <span>
                <small>GUESTS</small>
                <select onChange={(event) => updateSearch({ guests: Number(event.target.value) })} value={search.guests}>
                  {[1, 2, 3, 4].map((count) => <option key={count} value={count}>{plural(count, 'Guest')}</option>)}
                </select>
              </span>
            </label>
            <Button className="availability" type="submit">Check availability <Icon name="arrow" size={18} /></Button>
          </form>
          {searchError ? (
            <div className="booking-note booking-error" role="alert">{searchError}</div>
          ) : (
            <div className="booking-note"><Icon name="sparkle" size={15} /> Best rate, always — only when you book direct</div>
          )}
        </div>

        <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><i /></div>
        <div className="image-credit">Santorini, Greece · Photo by Roberto Nickson</div>
      </section>

      <section className="intro" id="experience">
        <div>
          <span className="section-number">01 / THE RETREAT</span>
          <h2>Space to breathe.<br />Time to <em>feel.</em></h2>
        </div>
        <div className="intro-copy">
          <p>Selah is a quiet expression of island life—private villas, seasonal food, and experiences shaped by the landscape.</p>
          <a href="#facilities">See what’s included <Icon name="arrow" size={17} /></a>
        </div>
      </section>

      <section className="facilities" id="facilities">
        <div className="facilities-heading">
          <span className="section-number">02 / INCLUDED IN YOUR STAY</span>
          <h2>Everything you need.<br /><em>Nothing you don’t.</em></h2>
          <p>Every stay includes thoughtful essentials and full access to the spaces that make Selah feel like your own private retreat.</p>
        </div>
        <div className="facility-grid">
          {facilities.map((facility, index) => (
            <article className="facility-card" key={facility.title} tabIndex={0}>
              <img className="facility-photo" src={facility.image} alt="" />
              <div className="facility-photo-shade" />
              <div className="facility-content">
                <div className="facility-icon"><Icon name={facility.icon} size={25} /></div>
                <span>0{index + 1}</span>
                <h3>{facility.title}</h3>
                <p>{facility.detail}</p>
                <small>Photo · {facility.credit}</small>
              </div>
            </article>
          ))}
        </div>
        <div className="facility-note">
          <Icon name="sparkle" size={17} />
          <p><strong>Also included:</strong> Daily housekeeping, welcome refreshments, beach towels, local calls, and a dedicated host throughout your stay.</p>
          <button onClick={startBooking} type="button">Book your stay <Icon name="arrow" size={17} /></button>
        </div>
      </section>

      <section className="rooms" id="rooms">
        <div className="rooms-heading">
          <div>
            <span className="section-number">03 / ROOMS & SUITES</span>
            <h2>Your own corner<br />of the <em>Aegean.</em></h2>
          </div>
          <div className="rooms-intro">
            <p>Quiet, light-filled spaces shaped by local stone, soft linen, and uninterrupted views of the sea.</p>
            <span>Rates include breakfast and all retreat facilities</span>
          </div>
        </div>

        {searched && (
          <div className="search-summary">
            <span>
              <Icon name="calendar" size={16} /> {formatDate(search.checkIn)} → {formatDate(search.checkOut)} · {plural(nights, 'night')} · {plural(search.guests, 'guest')}
            </span>
            <button className="link-button" onClick={() => setSearched(false)} type="button">Clear</button>
          </div>
        )}

        <div className="room-grid">
          {rooms.map((room) => {
            const problem = searched ? roomProblem(room, search, taken) : null
            return (
              <article className="room-card" key={room.id}>
                <div className="room-image">
                  <img alt={room.alt} src={room.image} />
                  <span>{room.type}</span>
                  <small>Photo · {room.credit}</small>
                </div>
                <div className="room-details">
                  <div className="room-title">
                    <h3>{room.name}</h3>
                    <p><small>FROM</small><strong>{euro(room.rate)}</strong><span>/ night</span></p>
                  </div>
                  <ul>
                    <li>{room.beds}</li>
                    <li>{plural(room.capacity, 'guest')}</li>
                    <li>{room.size}</li>
                  </ul>
                  {searched && (
                    <p className={`room-status ${problem ? 'no' : 'ok'}`}>
                      {problem ?? `Available · ${euro(room.rate * nights)} for ${plural(nights, 'night')}`}
                    </p>
                  )}
                  <div className="room-actions">
                    <button className="room-details-link" onClick={() => setDetailsRoom(room)} type="button">View details <Icon name="arrow" size={16} /></button>
                    <button className="room-book" onClick={() => setBookingRoom(room)} type="button">Book now <Icon name="arrow" size={16} /></button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="rooms-foot">
          <p>All rates are inclusive of taxes and a daily island breakfast. Minimum stay may apply during high season.</p>
          <button onClick={() => setCompareOpen(!compareOpen)} type="button">
            {compareOpen ? 'Hide comparison' : 'Compare all stays'} <Icon name="arrow" size={17} />
          </button>
        </div>

        {compareOpen && (
          <div className="compare">
            <table>
              <thead>
                <tr>
                  <th />
                  {rooms.map((room) => <th key={room.id}>{room.name}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr><th>Type</th>{rooms.map((room) => <td key={room.id}>{room.type.toLowerCase()}</td>)}</tr>
                <tr><th>Beds</th>{rooms.map((room) => <td key={room.id}>{room.beds}</td>)}</tr>
                <tr><th>Sleeps</th>{rooms.map((room) => <td key={room.id}>{plural(room.capacity, 'guest')}</td>)}</tr>
                <tr><th>Size</th>{rooms.map((room) => <td key={room.id}>{room.size}</td>)}</tr>
                <tr><th>Highlight</th>{rooms.map((room) => <td key={room.id}>{room.features[0]}</td>)}</tr>
                <tr><th>Per night</th>{rooms.map((room) => <td key={room.id}><strong>{euro(room.rate)}</strong></td>)}</tr>
                <tr>
                  <th />
                  {rooms.map((room) => (
                    <td key={room.id}>
                      <button className="link-button" onClick={() => setBookingRoom(room)} type="button">Book {room.name}</button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>

      <ContactSection />

      {detailsRoom && (
        <RoomDetails
          onBook={() => {
            setBookingRoom(detailsRoom)
            setDetailsRoom(null)
          }}
          onClose={() => setDetailsRoom(null)}
          room={detailsRoom}
        />
      )}
      {bookingRoom && (
        <BookingModal
          onClose={() => setBookingRoom(null)}
          onConfirm={confirmBooking}
          onSearchChange={updateSearch}
          onViewStay={() => {
            setBookingRoom(null)
            setAccountOpen(true)
          }}
          prefillName={user?.name ?? ''}
          room={bookingRoom}
          search={search}
          signedIn={Boolean(user)}
          taken={taken}
        />
      )}
      {accountOpen && user && (
        <AccountPanel
          bookings={myBookings}
          name={user.name}
          onBrowse={browseRooms}
          onCancel={cancelBooking}
          onClose={() => setAccountOpen(false)}
          onLogout={logout}
          onStatus={setBookingStatus}
        />
      )}
      {authMode && (
        <LoginPage
          mode={authMode}
          onClose={closeAuth}
          onModeChange={goToAuth}
          onContact={() => {
            closeAuth()
            setBookingRoom(null)
            scrollToId('contact')
          }}
          onLogin={login}
          onReset={resetPassword}
          onSignup={signup}
        />
      )}
      {toast && <div className="toast" role="status"><Icon name="check" size={16} /> {toast}</div>}
    </main>
  )
}
