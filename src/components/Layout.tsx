import { useState } from 'react'
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useWindowScroll } from '@mantine/hooks'
import { useEffect } from 'react'

const NAV_LINKS = [
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
]

export default function Layout() {
  const [scroll] = useWindowScroll()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const scrolled = scroll.y > 30

  useEffect(() => {
    window.scrollTo(0, 0)
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', position: 'relative' }}>

      {/* Navbar */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(245,240,232,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--rule)' : '1px solid transparent',
        transition: 'all 0.35s ease',
        padding: scrolled ? '14px 0' : '22px 0',
      }}>
        <div style={{
          maxWidth: 1180, margin: '0 auto', padding: '0 32px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* Wordmark */}
          <NavLink to="/" style={{ textDecoration: 'none' }}>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span style={{
                fontFamily: "'Playfair Display', serif", fontSize: 20,
                fontWeight: 900, color: 'var(--ink)', letterSpacing: '-0.01em',
              }}>Sagar Bastola</span>
              <span style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
                color: 'var(--amber)', letterSpacing: '0.25em',
                textTransform: 'uppercase', marginTop: 2,
              }}>CS & Mathematics</span>
            </div>
          </NavLink>

          {/* Desktop links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 40 }} className="desktop-nav">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                style={({ isActive }) => ({
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase',
                  textDecoration: 'none',
                  color: isActive ? 'var(--amber)' : 'var(--ink-muted)',
                  borderBottom: isActive ? '1.5px solid var(--amber)' : '1.5px solid transparent',
                  paddingBottom: 2, transition: 'all 0.2s',
                })}
              >{link.label}</NavLink>
            ))}
            <button
              onClick={() => navigate('/contact')}
              style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 11,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                background: 'var(--ink)', color: 'var(--cream)',
                border: 'none', padding: '10px 20px', fontWeight: 500,
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--amber)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--ink)')}
            >Hire Me →</button>
          </div>

          {/* Burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: 'none', background: 'none', border: 'none', padding: 8, flexDirection: 'column', gap: 5 }}
            className="burger-btn"
            aria-label="Menu"
          >
            {[0, 1, 2].map((i) => (
              <span key={i} style={{
                display: 'block', width: 24, height: 1.5,
                background: menuOpen ? 'var(--amber)' : 'var(--ink)',
                transition: 'all 0.2s',
                transform: menuOpen
                  ? i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                  : i === 2 ? 'rotate(-45deg) translate(5px, -5px)' : 'none'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ background: 'var(--cream)', borderTop: '1px solid var(--rule)', padding: '24px 32px 32px' }}>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                style={({ isActive }) => ({
                  display: 'block', fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase',
                  textDecoration: 'none',
                  color: isActive ? 'var(--amber)' : 'var(--ink)',
                  padding: '14px 0', borderBottom: '1px solid var(--rule)',
                })}
              >{link.label}</NavLink>
            ))}
            <button
              onClick={() => { navigate('/contact'); setMenuOpen(false) }}
              style={{
                marginTop: 20, fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase',
                background: 'var(--ink)', color: 'var(--cream)',
                border: 'none', padding: '12px 24px', width: '100%',
              }}
            >Hire Me →</button>
          </div>
        )}
      </nav>

      {/* Page */}
      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Outlet />
      </motion.main>

      {/* Footer */}
      <footer style={{ borderTop: '2px solid var(--ink)', padding: '40px 32px', background: 'var(--cream)' }}>
        <div style={{
          maxWidth: 1180, margin: '0 auto',
          display: 'flex', flexWrap: 'wrap',
          alignItems: 'center', justifyContent: 'space-between', gap: 16,
        }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: 'var(--ink)' }}>
            Sagar Bastola
          </span>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: 'var(--ink-muted)', letterSpacing: '0.1em' }}>
            © 2025 · React · Mantine · TypeScript
          </span>
          <div style={{ display: 'flex', gap: 24 }}>
            {[
              { label: 'GitHub', href: 'https://github.com/Sagarbastola' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/sagarbastola' },
              { label: 'Email', href: 'mailto:sagarbastola@selu.edu' },
            ].map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                style={{
                  fontFamily: "'IBM Plex Mono', monospace", fontSize: 11,
                  color: 'var(--ink-muted)', textDecoration: 'none',
                  letterSpacing: '0.1em', transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--amber)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink-muted)')}
              >{label}</a>
            ))}
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .burger-btn { display: flex !important; }
        }
      `}</style>
    </div>
  )
}