import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'

const stat = (value: string, label: string) => (
  <div key={label} style={{ borderLeft: '2px solid var(--amber)', paddingLeft: 16 }}>
    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 900, color: 'var(--ink)', lineHeight: 1 }}>{value}</div>
    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: 'var(--ink-muted)', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: 6 }}>{label}</div>
  </div>
)

export default function Home() {
  const navigate = useNavigate()

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>

      {/* Hero */}
      <section style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>

        {/* Amber bg strip */}
        <motion.div
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute', top: 0, right: 0,
            width: '30%', height: '100%',
            background: 'var(--amber-pale)', transformOrigin: 'right', zIndex: 0,
          }}
        />

        {/* Diagonal SVG line */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}
          viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice">
          <motion.line x1="820" y1="0" x2="520" y2="900"
            stroke="#D4CCC0" strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.6, ease: 'easeInOut' }}
          />
        </svg>

        {/* Content */}
        <div style={{
          position: 'relative', zIndex: 2,
          maxWidth: 1180, margin: '0 auto', width: '100%',
          padding: '140px 32px 80px',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', minHeight: '100vh',
        }}>
          {/* Badge */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
            style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
            <div style={{ width: 32, height: 1.5, background: 'var(--amber)' }} />
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--amber)' }}>
              Available · Hammond, LA
            </span>
          </motion.div>

          {/* Name */}
          <div style={{ overflow: 'hidden', marginBottom: 8 }}>
            <motion.h1
              initial={{ y: '100%' }} animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(56px, 11vw, 130px)', fontWeight: 900, lineHeight: 0.88, color: 'var(--ink)', letterSpacing: '-0.02em', margin: 0 }}
            >Sagar</motion.h1>
          </div>
          <div style={{ overflow: 'hidden', marginBottom: 40 }}>
            <motion.h1
              initial={{ y: '100%' }} animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(56px, 11vw, 130px)', fontWeight: 400, fontStyle: 'italic', lineHeight: 0.88, color: 'var(--amber)', letterSpacing: '-0.02em', margin: 0 }}
            >Bastola</motion.h1>
          </div>

          {/* Descriptor */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 48, marginBottom: 56 }}
          >
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, lineHeight: 1.75, color: 'var(--ink-muted)', margin: 0, maxWidth: 380 }}>
              Computer Science & Mathematics student at Southeastern Louisiana University. Building elegant solutions to complex problems.
            </p>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 11,
              color: 'var(--ink-faint)', letterSpacing: '0.12em', textTransform: 'uppercase',
              lineHeight: 2, borderLeft: '1px solid var(--rule)', paddingLeft: 24,
            }}>
              <div>B.S. CS & Mathematics</div>
              <div>CGPA — 3.96 / 4.00</div>
              <div>President's List × 4</div>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.5 }}
            style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 80 }}
          >
            <button onClick={() => navigate('/projects')}
              style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: '0.1em',
                textTransform: 'uppercase', background: 'var(--ink)', color: 'var(--cream)',
                border: '1.5px solid var(--ink)', padding: '14px 32px', fontWeight: 500, transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--amber)'; e.currentTarget.style.borderColor = 'var(--amber)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--ink)'; e.currentTarget.style.borderColor = 'var(--ink)' }}
            >View Projects →</button>
            <a href="/resume.pdf" download
              style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: '0.1em',
                textTransform: 'uppercase', background: 'transparent', color: 'var(--ink)',
                border: '1.5px solid var(--ink)', padding: '14px 32px', fontWeight: 500,
                textDecoration: 'none', transition: 'all 0.2s', display: 'inline-block',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--cream-dark)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >↓ Resume</a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}
          >
            {stat('3.96', 'GPA / 4.00')}
            {stat('4×', "President's List")}
            {stat('50+', 'Students Tutored')}
            {stat('2+', 'Years Experience')}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          style={{ position: 'absolute', bottom: 32, left: 32, zIndex: 3, display: 'flex', alignItems: 'center', gap: 12 }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, var(--amber), transparent)' }}
          />
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-faint)', writingMode: 'vertical-rl' }}>Scroll</span>
        </motion.div>
      </section>

      {/* Skills strip */}
      <section style={{ borderTop: '2px solid var(--ink)', borderBottom: '1px solid var(--rule)', padding: '64px 32px', background: 'var(--ink)' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <Reveal>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40 }}>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--amber)' }}>Technical Stack</span>
              <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)' }} />
            </div>
          </Reveal>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {['C', 'C++', 'Java', 'C#', 'Python', 'SQL', 'Visual Basic', 'SQL Server', 'MongoDB', 'Entity Framework', 'Linux', 'Web TMA', 'MS Office'].map((s, i) => (
              <Reveal key={s} delay={i * 0.04}>
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: '0.08em',
                    color: i < 7 ? 'var(--cream)' : 'rgba(245,240,232,0.5)',
                    border: '1px solid', borderColor: i < 7 ? 'rgba(245,240,232,0.3)' : 'rgba(245,240,232,0.12)',
                    padding: '8px 16px', display: 'inline-block', transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--amber)'; e.currentTarget.style.color = 'var(--amber)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = i < 7 ? 'rgba(245,240,232,0.3)' : 'rgba(245,240,232,0.12)'; e.currentTarget.style.color = i < 7 ? 'var(--cream)' : 'rgba(245,240,232,0.5)' }}
                >{s}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience teaser */}
      <section style={{ padding: '96px 32px', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 1, border: '1px solid var(--rule)' }}>
            {[
              { role: 'Data Analyst', org: 'Southeastern Physical Plant Service', period: 'Summer 2024', type: 'Internship' },
              { role: 'Math Tutor', org: 'SLU Mathematics Department', period: '2024 – Present', type: 'Part-time' },
            ].map((exp, i) => (
              <Reveal key={exp.role} delay={i * 0.1}>
                <div
                  style={{ padding: '40px 36px', borderRight: i === 0 ? '1px solid var(--rule)' : 'none', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--amber-pale)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: 12 }}>{exp.type} · {exp.period}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: 'var(--ink)', marginBottom: 6 }}>{exp.role}</div>
                  <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: 'var(--ink-muted)' }}>{exp.org}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}