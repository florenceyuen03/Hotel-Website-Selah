import { FormEvent, ReactNode, useState } from 'react'

const heroImage =
  'https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=85&w=1800'

type IconName =
  | 'arrow'
  | 'calendar'
  | 'chat'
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
  | 'send'
  | 'spa'
  | 'sparkle'
  | 'wifi'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" /><path d="M8 9h8M8 13h5" /></>,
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
    send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
    spa: <><path d="M12 21c-5-2-7-6-7-10 4 0 6 2 7 5 1-3 3-5 7-5 0 4-2 8-7 10Z" /><path d="M12 16c-2-3-2-7 0-11 2 4 2 8 0 11Z" /></>,
    sparkle: <><path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5Z" /><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7Z" /></>,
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
  onClick,
  type = 'button',
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
}) {
  return (
    <button className={`button ${className}`} onClick={onClick} type={type}>
      {children}
    </button>
  )
}

function BookingField({
  icon,
  label,
  value,
}: {
  icon: IconName
  label: string
  value: string
}) {
  return (
    <button className="booking-field" type="button">
      <span className="field-icon"><Icon name={icon} size={19} /></span>
      <span>
        <small>{label}</small>
        <strong>{value}</strong>
      </span>
      <Icon name="chevron" size={16} />
    </button>
  )
}

type ChatMode = 'home' | 'checkin' | 'checkout' | 'transfer' | 'done'

function ChatPanel({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<ChatMode>('home')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<string[]>([])

  const submitMessage = (event: FormEvent) => {
    event.preventDefault()
    if (!message.trim()) return
    setMessages((items) => [...items, message.trim()])
    setMessage('')
    setTimeout(() => setMessages((items) => [...items, 'Thanks — a host will reply here shortly.']), 350)
  }

  const actionContent = {
    checkin: {
      title: 'Ready to check in?',
      body: 'Have your booking reference and passport ready. It usually takes less than 2 minutes.',
      button: 'Start secure check-in',
    },
    checkout: {
      title: 'A smooth departure',
      body: 'Review your folio, choose a payment method, and tell us when you plan to leave.',
      button: 'Review my stay',
    },
    transfer: {
      title: 'Plan your arrival',
      body: 'Share your flight details and we’ll arrange a private transfer from the airport.',
      button: 'Arrange a transfer',
    },
  }

  return (
    <aside className="chat-panel" aria-label="Virtual concierge">
      <div className="chat-header">
        <div className="chat-agent">
          <div className="agent-mark">M</div>
          <div>
            <strong>Mira</strong>
            <span><i /> Virtual concierge</span>
          </div>
        </div>
        <button aria-label="Close chat" className="icon-button" onClick={onClose} type="button">
          <Icon name="close" size={19} />
        </button>
      </div>

      <div className="chat-body">
        <div className="bot-message">
          <span className="mini-agent"><Icon name="sparkle" size={14} /></span>
          <div>
            {mode === 'home' && (
              <>
                <p>Welcome to Selah. I’m Mira, your virtual concierge.</p>
                <p>How can I make your stay seamless?</p>
              </>
            )}
            {mode !== 'home' && mode !== 'done' && (
              <>
                <strong>{actionContent[mode].title}</strong>
                <p>{actionContent[mode].body}</p>
              </>
            )}
            {mode === 'done' && (
              <>
                <strong>You’re all set.</strong>
                <p>We’ve opened the secure guest portal for you. I’ll stay here if you need anything else.</p>
              </>
            )}
          </div>
        </div>

        {mode === 'home' ? (
          <div className="quick-actions">
            <button onClick={() => setMode('checkin')} type="button">
              <span><Icon name="check" size={18} /> Check in</span><Icon name="arrow" size={17} />
            </button>
            <button onClick={() => setMode('checkout')} type="button">
              <span><Icon name="clock" size={18} /> Check out</span><Icon name="arrow" size={17} />
            </button>
            <button onClick={() => setMode('transfer')} type="button">
              <span><Icon name="plane" size={18} /> Airport transfer</span><Icon name="arrow" size={17} />
            </button>
          </div>
        ) : mode !== 'done' ? (
          <div className="flow-card">
            <label>
              Booking reference
              <input placeholder="e.g. SLH-2048" />
            </label>
            <Button className="chat-primary" onClick={() => setMode('done')}>
              {actionContent[mode].button} <Icon name="arrow" size={17} />
            </Button>
            <button className="back-link" onClick={() => setMode('home')} type="button">Back to options</button>
          </div>
        ) : (
          <button className="back-link centered" onClick={() => setMode('home')} type="button">Anything else?</button>
        )}

        {messages.map((item, index) => (
          <div className={index % 2 === 0 ? 'guest-message' : 'bot-reply'} key={`${item}-${index}`}>{item}</div>
        ))}
      </div>

      <form className="chat-input" onSubmit={submitMessage}>
        <input
          aria-label="Message Mira"
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Ask Mira anything..."
          value={message}
        />
        <button aria-label="Send message" type="submit"><Icon name="send" size={18} /></button>
      </form>
      <div className="chat-foot"><span><Icon name="sparkle" size={12} /> Thoughtful answers, instantly</span><span>24/7</span></div>
    </aside>
  )
}

function LoginPage({ onClose }: { onClose: () => void }) {
  const [showPassword, setShowPassword] = useState(false)
  const [previewMessage, setPreviewMessage] = useState(false)

  const submitLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPreviewMessage(true)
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
          <span className="section-number">GUEST PORTAL</span>
          <h2 id="login-title">Welcome back<br /><em>to Selah.</em></h2>
          <p>Sign in to view your reservation, complete check-in, and personalize your stay.</p>

          <form className="login-form" onSubmit={submitLogin}>
            <label>
              Username
              <input autoComplete="username" name="username" placeholder="Enter your username" required />
            </label>
            <label>
              Password
              <span className="password-field">
                <input
                  autoComplete="current-password"
                  name="password"
                  placeholder="Enter your password"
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
            <div className="login-options">
              <label><input type="checkbox" /> <span>Remember me</span></label>
              <button type="button">Forgot password?</button>
            </div>
            <Button className="login-submit" type="submit">Login to your stay <Icon name="arrow" size={17} /></Button>
            {previewMessage && (
              <div className="login-preview-message" aria-live="polite">
                <Icon name="sparkle" size={15} />
                Guest account access is coming soon.
              </div>
            )}
          </form>

          <div className="login-help">
            <span>Need a hand?</span>
            <button onClick={onClose} type="button">Chat with Mira</button>
            <a href="mailto:stay@selahretreat.com">Email guest services</a>
          </div>
        </div>
        <div className="login-foot"><span>Private & secure</span><span>© 2025 Selah Retreat</span></div>
      </div>
    </div>
  )
}

function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const submitInquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))

    try {
      const res = await fetch('http://localhost:5001/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Request failed')
      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please try again.')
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
          <div className="contact-location">
            <span><Icon name="map" size={20} /></span>
            <div><small>FIND US</small><strong>Oia, Santorini</strong><p>Cyclades, Greece 847 02</p></div>
          </div>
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
    {error && <p style={{ color: '#a33' }}>{error}</p>}
  <Button className="inquiry-submit" type="submit">Send inquiry <Icon name="arrow" size={17} /></Button>
</div>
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

export default function App() {
  const [chatOpen, setChatOpen] = useState(true)
  const [loginOpen, setLoginOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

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
            <a href="#stay">Stay</a>
            <a href="#experience">Experience</a>
            <a href="#facilities">Facilities</a>
            <a href="#rooms">Rooms</a>
            <a href="#contact">Contact</a>
            <button className="mobile-login" onClick={() => { setLoginOpen(true); setMenuOpen(false) }} type="button">Guest login</button>
          </div>
          <div className="nav-actions">
            <button className="login-trigger" onClick={() => setLoginOpen(true)} type="button">Guest login</button>
            <button className="text-button" onClick={() => setChatOpen(true)} type="button">Manage stay</button>
            <Button className="nav-book">Book your stay</Button>
            <button aria-label="Toggle menu" className="menu-button" onClick={() => setMenuOpen(!menuOpen)} type="button">
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </nav>

        <div className="hero-content">
          <div className="eyebrow"><span /> An unhurried island escape</div>
          <h1>Come back to<br /><em>yourself.</em></h1>
          <p>Between the sea and the sky, discover a slower rhythm—where every detail is considered and every moment is yours.</p>
          <a className="discover-link" href="#stay">Discover Selah <Icon name="arrow" size={18} /></a>
        </div>

        <div className="booking-wrap" id="stay">
          <div className="booking-panel">
            <BookingField icon="calendar" label="CHECK IN" value="18 Sep 2025" />
            <BookingField icon="calendar" label="CHECK OUT" value="22 Sep 2025" />
            <BookingField icon="guests" label="GUESTS" value="2 Guests" />
            <Button className="availability">Check availability <Icon name="arrow" size={18} /></Button>
          </div>
          <div className="booking-note"><Icon name="sparkle" size={15} /> Best rate, always — only when you book direct</div>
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
          <a href="#facilities">Our philosophy <Icon name="arrow" size={17} /></a>
        </div>
      </section>

      <section className="facilities" id="facilities">
        <div className="facilities-heading">
          <span className="section-number">02 / INCLUDED IN YOUR STAY</span>
          <h2>Everything you need.<br /><em>Nothing you don’t.</em></h2>
          <p>Every stay includes thoughtful essentials and full access to the spaces that make Selah feel like your own private retreat.</p>
        </div>
        <div className="facility-grid">
          {[
            {
              icon: 'pool' as IconName,
              title: 'Infinity pool',
              detail: 'Heated year-round · 7am–9pm',
              image: 'https://images.unsplash.com/photo-1761926545961-252275b47a2a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900',
              credit: 'Aleksandr Galichkin',
            },
            {
              icon: 'spa' as IconName,
              title: 'Wellness pavilion',
              detail: 'Sauna, steam room & daily yoga',
              image: 'https://images.unsplash.com/photo-1757940113920-69e3686438d3?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900',
              credit: 'Auroom Wellness',
            },
            {
              icon: 'restaurant' as IconName,
              title: 'Island breakfast',
              detail: 'Seasonal breakfast served daily',
              image: 'https://images.unsplash.com/photo-1781456507315-b00848df005e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900',
              credit: 'Anastase Maragos',
            },
            {
              icon: 'gym' as IconName,
              title: 'Movement studio',
              detail: 'Technogym equipment · Open 24/7',
              image: 'https://images.unsplash.com/photo-1740895307920-0ba63bffc1c9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900',
              credit: 'sati',
            },
            {
              icon: 'wifi' as IconName,
              title: 'High-speed Wi-Fi',
              detail: 'Complimentary across the retreat',
              image: 'https://images.unsplash.com/photo-1609602126247-4ab7188b4aa1?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900',
              credit: 'Shai Pal',
            },
            {
              icon: 'plane' as IconName,
              title: 'Arrival service',
              detail: 'Port transfer on stays of 3+ nights',
              image: 'https://images.unsplash.com/photo-1738068991917-56b839b2c352?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900',
              credit: 'Derek Nielsen',
            },
          ].map((facility, index) => (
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
          <a href="#stay">Book your stay <Icon name="arrow" size={17} /></a>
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

        <div className="room-grid">
          {[
            {
              name: 'Coastal King',
              type: 'ONE-BED ROOM',
              image: 'https://images.unsplash.com/photo-1789137599914-2f600f6b11ea?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200',
              alt: 'Sunlit neutral hotel bedroom with a king bed and sofa',
              credit: 'Clay Banks',
              rate: '€320',
              details: ['1 king bed', '2 guests', '32 m²'],
            },
            {
              name: 'Aegean Suite',
              type: 'SEA-VIEW SUITE',
              image: 'https://images.unsplash.com/photo-1664189767954-e4e605ae46da?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200',
              alt: 'Private hotel suite terrace overlooking the sea',
              credit: 'Robert Katzki',
              rate: '€480',
              details: ['1 king bed + daybed', '3 guests', '48 m²'],
            },
            {
              name: 'Selah Pool Villa',
              type: 'PRIVATE VILLA',
              image: 'https://images.unsplash.com/photo-1781455495352-f810d0901497?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200',
              alt: 'White cliffside villa with a private pool overlooking the ocean',
              credit: 'Anastase Maragos',
              rate: '€690',
              details: ['1 king bed', '2 guests', '65 m² + pool'],
            },
          ].map((room) => (
            <article className="room-card" key={room.name}>
              <div className="room-image">
                <img alt={room.alt} src={room.image} />
                <span>{room.type}</span>
                <small>Photo · {room.credit}</small>
              </div>
              <div className="room-details">
                <div className="room-title">
                  <h3>{room.name}</h3>
                  <p><small>FROM</small><strong>{room.rate}</strong><span>/ night</span></p>
                </div>
                <ul>
                  {room.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <div className="room-actions">
                  <a className="room-details-link" href="#stay">View details <Icon name="arrow" size={16} /></a>
                  <a className="room-book" href="#stay">Book now <Icon name="arrow" size={16} /></a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="rooms-foot">
          <p>All rates are inclusive of taxes and a daily island breakfast. Minimum stay may apply during high season.</p>
          <a href="#stay">Compare all stays <Icon name="arrow" size={17} /></a>
        </div>
      </section>

      <ContactSection />

      {!chatOpen && (
        <button className="chat-launcher" onClick={() => setChatOpen(true)} type="button">
          <span><Icon name="chat" size={22} /></span>
          <div><strong>Need anything?</strong><small>Chat with Mira</small></div>
        </button>
      )}
      {chatOpen && <ChatPanel onClose={() => setChatOpen(false)} />}
      {loginOpen && <LoginPage onClose={() => setLoginOpen(false)} />}
    </main>
  )
}
