import { useState } from 'react'
import './App.css'

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

const opportunityCards = [
  {
    tag: 'Technology',
    title: 'Product Designer',
    company: 'NovaPay',
    location: 'Lagos · Hybrid',
    color: 'violet',
  },
  {
    tag: 'Finance',
    title: 'Financial Analyst',
    company: 'Kora Finance',
    location: 'Nairobi · Remote',
    color: 'orange',
  },
  {
    tag: 'Creative',
    title: 'Brand Strategist',
    company: 'AfriWorks',
    location: 'Cape Town · On-site',
    color: 'green',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Shift Quest Africa home">
          <span className="brand-mark">
            <span />
            <span />
          </span>
          <span>Shift Quest</span>
          <small>Africa</small>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
          <a href="#opportunities" onClick={closeMenu}>Opportunities</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#stories" onClick={closeMenu}>Stories</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-cta" href="#join" onClick={closeMenu}>
            Join the quest <ArrowIcon />
          </a>
        </nav>
      </header>

      <section className="hero-section" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Africa&apos;s career movement
          </div>
          <h1>
            Find work that
            <span>moves you forward.</span>
          </h1>
          <p className="hero-description">
            Discover meaningful opportunities across Africa and build a career
            that fits your ambition, your values, and your life.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#opportunities">
              Explore opportunities <ArrowIcon />
            </a>
            <a className="text-link" href="#how-it-works">
              How Shift Quest works
            </a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>KM</span>
              <span>AO</span>
              <span>NT</span>
            </div>
            <p><strong>12,000+</strong> African professionals<br />already on the move</p>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="globe">
            <div className="globe-grid" />
            <div className="continent continent-one" />
            <div className="continent continent-two" />
            <span className="globe-dot dot-one" />
            <span className="globe-dot dot-two" />
            <span className="globe-dot dot-three" />
          </div>
          <div className="floating-card card-top">
            <span className="status-dot" />
            <div>
              <small>New match</small>
              <strong>Perfect fit found</strong>
            </div>
          </div>
          <div className="floating-card card-bottom">
            <div className="mini-chart">
              <i /><i /><i /><i /><i />
            </div>
            <div>
              <small>Career growth</small>
              <strong>+38% this year</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip" aria-label="Shift Quest statistics">
        <div><strong>2,400+</strong><span>Live opportunities</span></div>
        <div><strong>28</strong><span>African countries</span></div>
        <div><strong>84%</strong><span>Find a match in 30 days</span></div>
        <div><strong>92%</strong><span>Would recommend us</span></div>
      </section>

      <section className="opportunities-section" id="opportunities">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Fresh opportunities</span>
            <h2>Work with purpose.<br />Grow with possibility.</h2>
          </div>
          <a className="view-all" href="#join">View all opportunities <ArrowIcon /></a>
        </div>

        <div className="opportunity-grid">
          {opportunityCards.map((item) => (
            <article className="opportunity-card" key={item.title}>
              <div className={`card-icon ${item.color}`}>
                <span>{item.title.charAt(0)}</span>
              </div>
              <span className="job-tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.company}</p>
              <div className="card-meta">
                <span>{item.location}</span>
                <span className="arrow-circle"><ArrowIcon /></span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section" id="how-it-works">
        <div className="process-intro">
          <span className="section-kicker">Your next chapter</span>
          <h2>From where you are<br />to where you&apos;re going.</h2>
          <p>We make the journey clearer with thoughtful tools, real support, and opportunities that match your potential.</p>
          <a className="text-link" href="#join">Start your journey <ArrowIcon /></a>
        </div>
        <div className="process-list">
          <div className="process-item">
            <span>01</span>
            <div>
              <h3>Tell us your story</h3>
              <p>Build a profile that reflects who you are, what you value, and where you want to go.</p>
            </div>
          </div>
          <div className="process-item">
            <span>02</span>
            <div>
              <h3>Meet your matches</h3>
              <p>Discover opportunities chosen around your strengths, goals, and preferred way of working.</p>
            </div>
          </div>
          <div className="process-item">
            <span>03</span>
            <div>
              <h3>Make your move</h3>
              <p>Apply with confidence and get support at every step of your next career chapter.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="story-section" id="stories">
        <div className="story-portrait">
          <div className="portrait-shape">
            <span>AA</span>
          </div>
          <span className="portrait-label">Member since 2023</span>
        </div>
        <blockquote>
          <span className="quote-mark">“</span>
          <p>Shift Quest helped me stop searching for any job and start looking for the right one. I found a role that challenged me and a team that felt like home.</p>
          <footer>
            <strong>Amina Adjei</strong>
            <span>Product Lead at Terra Labs · Accra</span>
          </footer>
        </blockquote>
      </section>

      <section className="cta-section" id="join">
        <div>
          <span className="section-kicker">Your move starts here</span>
          <h2>Ready to find work<br />that feels like you?</h2>
        </div>
        <a className="cta-button" href="mailto:hello@shiftquest.africa">
          Join Shift Quest <ArrowIcon />
        </a>
      </section>

      <footer className="site-footer" id="about">
        <div className="footer-top">
          <a className="brand brand-light" href="#top">
            <span className="brand-mark"><span /><span /></span>
            <span>Shift Quest</span>
            <small>Africa</small>
          </a>
          <p>Building bridges to meaningful work across Africa.</p>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Shift Quest Africa</span>
          <div>
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
            <a href="mailto:hello@shiftquest.africa">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
