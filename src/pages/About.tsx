import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { experiences, honors, memberships } from '../data/portfolio'

const MONO: React.CSSProperties = { fontFamily: "'IBM Plex Mono', monospace" }
const SERIF: React.CSSProperties = { fontFamily: "'Playfair Display', serif" }

export default function About() {
  return (
    <div style={{ background: 'var(--cream)', paddingTop: 100 }}>

      {/* Header */}
      <section style={{ borderBottom: '2px solid var(--ink)', padding: '64px 32px 48px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1.5, background: 'var(--amber)' }} />
              <span style={{ ...MONO, fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--amber)' }}>01 / About</span>
            </div>
            <h1 style={{ ...SERIF, fontSize: 'clamp(40px, 7vw, 80px)', fontWeight: 900, color: 'var(--ink)', lineHeight: 0.95, margin: 0 }}>Who I Am</h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: '80px 32px', maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '64px 80px' }}>

          {/* Left */}
          <div>
            <Reveal>
              <div style={{ ...MONO, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: 20 }}>Bio</div>
              <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 16, lineHeight: 1.85, color: 'var(--ink-mid)', marginBottom: 32 }}>
                Looking to leverage a strong foundation in computer science, data analysis, and project management to develop innovative solutions. Aiming to utilize technical skills, leadership experience, and a passion for problem-solving in a dynamic environment.
              </p>
              <div style={{ background: 'var(--ink)', padding: '32px 28px', marginBottom: 32 }}>
                <div style={{ ...SERIF, fontSize: 56, fontWeight: 900, color: 'var(--amber)', lineHeight: 1 }}>3.96</div>
                <div style={{ ...MONO, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.5)', marginTop: 8 }}>Cumulative GPA / 4.00</div>
                <div style={{ height: 1, background: 'rgba(255,255,255,0.1)', margin: '16px 0' }} />
                <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: 'rgba(245,240,232,0.7)', lineHeight: 1.6 }}>
                  B.S. Computer Science & Mathematics<br />Scientific Concentration<br />Southeastern Louisiana University
                </div>
              </div>
              <div style={{ ...MONO, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: 16 }}>Academic Honors</div>
              {honors.map((h) => (
                <div key={h.label} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 0', borderBottom: '1px solid var(--rule)' }}>
                  <span style={{ fontSize: 20 }}>{h.emoji}</span>
                  <div>
                    <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>{h.label}</div>
                    <div style={{ ...MONO, fontSize: 10, color: 'var(--ink-muted)', marginTop: 2, letterSpacing: '0.1em' }}>{h.detail}</div>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Right */}
          <div>
            <Reveal delay={0.1}>
              <div style={{ ...MONO, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: 24 }}>Experience</div>
              {experiences.map((exp, i) => (
                <div key={exp.role} style={{ marginBottom: 36 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                    <div>
                      <div style={{ ...SERIF, fontSize: 20, fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>{exp.role}</div>
                      <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: 'var(--ink-muted)' }}>{exp.org}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ ...MONO, fontSize: 10, color: 'var(--amber)', letterSpacing: '0.1em' }}>{exp.period}</div>
                      <div style={{ ...MONO, fontSize: 9, color: 'var(--ink-faint)', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: 4, border: '1px solid var(--rule)', padding: '2px 8px', display: 'inline-block' }}>{exp.type}</div>
                    </div>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {exp.bullets.map((b) => (
                      <li key={b} style={{ display: 'flex', gap: 12, fontFamily: "'Sora', sans-serif", fontSize: 13, color: 'var(--ink-muted)', lineHeight: 1.7, marginBottom: 6 }}>
                        <span style={{ color: 'var(--amber)', flexShrink: 0, marginTop: 1 }}>—</span>{b}
                      </li>
                    ))}
                  </ul>
                  {i < experiences.length - 1 && <div style={{ height: 1, background: 'var(--rule)', marginTop: 20 }} />}
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.2}>
              <div style={{ height: 1, background: 'var(--ink)', margin: '36px 0' }} />
              <div style={{ ...MONO, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: 20 }}>Memberships</div>
              {memberships.map((m) => (
                <div key={m.abbr} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--rule)' }}>
                  <span style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: 'var(--ink-mid)' }}>{m.name}</span>
                  <span style={{ ...MONO, fontSize: 10, color: 'var(--amber)', letterSpacing: '0.12em', fontWeight: 600 }}>{m.abbr}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}