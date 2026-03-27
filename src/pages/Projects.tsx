import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { projects } from '../data/portfolio'

const MONO: React.CSSProperties = { fontFamily: "'IBM Plex Mono', monospace" }
const SERIF: React.CSSProperties = { fontFamily: "'Playfair Display', serif" }

export default function Projects() {
  return (
    <div style={{ background: 'var(--cream)', paddingTop: 100 }}>

      {/* Header */}
      <section style={{ borderBottom: '2px solid var(--ink)', padding: '64px 32px 48px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1.5, background: 'var(--amber)' }} />
              <span style={{ ...MONO, fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--amber)' }}>02 / Projects</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
              <h1 style={{ ...SERIF, fontSize: 'clamp(40px, 7vw, 80px)', fontWeight: 900, color: 'var(--ink)', lineHeight: 0.95, margin: 0 }}>
                What I've<br /><em>Built</em>
              </h1>
              <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 14, color: 'var(--ink-muted)', maxWidth: 320, lineHeight: 1.7, margin: 0 }}>
                A focused collection of projects. More in the pipeline — this list grows as I build.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project list */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '80px 32px' }}>
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <article style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0 48px', borderBottom: '1px solid var(--rule)', paddingBottom: 56, marginBottom: 56 }}>
              <div style={{ ...SERIF, fontSize: 72, fontWeight: 900, color: 'var(--cream-dark)', lineHeight: 1, paddingTop: 4, userSelect: 'none', width: 80 }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                  <span style={{ ...MONO, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--cream)', background: p.status === 'Active' ? 'var(--amber)' : 'var(--ink-muted)', padding: '3px 10px' }}>{p.status}</span>
                  <span style={{ ...MONO, fontSize: 10, color: 'var(--ink-faint)', letterSpacing: '0.1em' }}>{p.period}</span>
                </div>
                <h2 style={{ ...SERIF, fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 700, color: 'var(--ink)', margin: '0 0 16px', lineHeight: 1.1 }}>{p.title}</h2>
                <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: 'var(--ink-muted)', lineHeight: 1.75, marginBottom: 24, maxWidth: 560 }}>{p.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
                  {p.tags.map((tag) => (
                    <span key={tag} style={{ ...MONO, fontSize: 10, letterSpacing: '0.08em', color: 'var(--ink-muted)', border: '1px solid var(--rule)', padding: '5px 12px' }}>{tag}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 24 }}>
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    style={{ ...MONO, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink)', textDecoration: 'none', borderBottom: '1.5px solid var(--ink)', paddingBottom: 2, transition: 'color 0.2s, border-color 0.2s' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--amber)'; e.currentTarget.style.borderColor = 'var(--amber)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--ink)'; e.currentTarget.style.borderColor = 'var(--ink)' }}
                  >GitHub →</a>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer"
                      style={{ ...MONO, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--amber)', textDecoration: 'none', borderBottom: '1.5px solid var(--amber)', paddingBottom: 2 }}
                    >Live Demo →</a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}

        {/* Placeholder */}
        <Reveal delay={0.2}>
          <div style={{ border: '1.5px dashed var(--rule)', padding: '48px 40px', display: 'flex', alignItems: 'center', gap: 32 }}>
            <div style={{ ...SERIF, fontSize: 72, fontWeight: 900, color: 'var(--cream-dark)', lineHeight: 1, width: 80 }}>??</div>
            <div>
              <div style={{ ...MONO, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: 8 }}>Coming Soon</div>
              <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 14, color: 'var(--ink-faint)' }}>More projects in progress. Check back soon.</div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}