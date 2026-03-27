import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from '../components/Reveal'

const MONO: React.CSSProperties = { fontFamily: "'IBM Plex Mono', monospace" }
const SERIF: React.CSSProperties = { fontFamily: "'Playfair Display', serif" }

interface FormState { name: string; email: string; subject: string; message: string }
interface FormErrors { name?: string; email?: string; message?: string }

const inputStyle: React.CSSProperties = {
  fontFamily: "'Sora', sans-serif", fontSize: 15, color: 'var(--ink)',
  background: 'transparent', border: 'none',
  borderBottom: '1.5px solid var(--rule)',
  padding: '12px 0', width: '100%', outline: 'none', transition: 'border-color 0.2s',
}
const labelStyle: React.CSSProperties = {
  ...MONO, fontSize: 10, letterSpacing: '0.2em',
  textTransform: 'uppercase', color: 'var(--ink-muted)', display: 'block', marginBottom: 6,
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const validate = (): boolean => {
    const e: FormErrors = {}
    if (form.name.trim().length < 2) e.name = 'Name required'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Valid email required'
    if (form.message.trim().length < 10) e.message = 'Message too short'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus('sending')
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
      setErrors({})
      setTimeout(() => setStatus('idle'), 5000)
    }, 900)
  }

  const field = (key: keyof FormState, label: string, type = 'text', placeholder = '') => (
    <div>
      <label style={labelStyle}>{label}</label>
      <input type={type} value={form[key]} placeholder={placeholder}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        style={{ ...inputStyle, borderBottomColor: errors[key as keyof FormErrors] ? 'var(--amber)' : 'var(--rule)' }}
        onFocus={(e) => (e.currentTarget.style.borderBottomColor = 'var(--ink)')}
        onBlur={(e) => (e.currentTarget.style.borderBottomColor = errors[key as keyof FormErrors] ? 'var(--amber)' : 'var(--rule)')}
      />
      {errors[key as keyof FormErrors] && (
        <span style={{ ...MONO, fontSize: 10, color: 'var(--amber)', marginTop: 4, display: 'block' }}>↑ {errors[key as keyof FormErrors]}</span>
      )}
    </div>
  )

  return (
    <div style={{ background: 'var(--cream)', paddingTop: 100 }}>

      {/* Header */}
      <section style={{ borderBottom: '2px solid var(--ink)', padding: '64px 32px 48px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1.5, background: 'var(--amber)' }} />
              <span style={{ ...MONO, fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--amber)' }}>03 / Contact</span>
            </div>
            <h1 style={{ ...SERIF, fontSize: 'clamp(40px, 7vw, 80px)', fontWeight: 900, color: 'var(--ink)', lineHeight: 0.95, margin: 0 }}>
              Let's<br /><em style={{ color: 'var(--amber)' }}>Connect</em>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Form + Info */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '80px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '64px 96px' }}>

          {/* Info */}
          <Reveal direction="right">
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: 'var(--ink-muted)', lineHeight: 1.8, marginBottom: 48 }}>
              I'm open to internship and full-time opportunities. Have a project, idea, or collaboration in mind? Drop me a message — I read everything.
            </p>
            <div style={{ marginBottom: 48 }}>
              {[
                { label: 'Email', value: 'sagarbastola@selu.edu', href: 'mailto:sagarbastola@selu.edu' },
                { label: 'Location', value: 'Hammond, LA 70401', href: null },
                { label: 'GitHub', value: 'github.com/Sagarbastola', href: 'https://github.com/Sagarbastola' },
                { label: 'LinkedIn', value: 'linkedin.com/in/sagarbastola', href: 'https://linkedin.com/in/sagarbastola' },
              ].map(({ label, value, href }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '14px 0', borderBottom: '1px solid var(--rule)', gap: 16, flexWrap: 'wrap' }}>
                  <span style={{ ...MONO, fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>{label}</span>
                  {href
                    ? <a href={href} target="_blank" rel="noopener noreferrer"
                        style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: 'var(--ink)', textDecoration: 'none', transition: 'color 0.2s' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--amber)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink)')}
                      >{value}</a>
                    : <span style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: 'var(--ink)' }}>{value}</span>
                  }
                </div>
              ))}
            </div>
            <div style={{ background: 'var(--amber)', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--cream)', flexShrink: 0 }} />
              <span style={{ ...MONO, fontSize: 11, letterSpacing: '0.1em', color: 'var(--cream)', textTransform: 'uppercase' }}>
                Currently available for opportunities
              </span>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.15}>
            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div key="success" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  style={{ padding: '48px 32px', border: '2px solid var(--ink)', textAlign: 'center' }}>
                  <div style={{ ...SERIF, fontSize: 48, color: 'var(--amber)', marginBottom: 16 }}>✓</div>
                  <h3 style={{ ...SERIF, fontSize: 24, fontWeight: 700, color: 'var(--ink)', marginBottom: 12 }}>Message Sent!</h3>
                  <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 14, color: 'var(--ink-muted)', lineHeight: 1.7 }}>
                    I'll get back to you as soon as possible. Looking forward to connecting.
                  </p>
                </motion.div>
              ) : (
                <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                    {field('name', 'Name', 'text', 'Your name')}
                    {field('email', 'Email', 'email', 'you@email.com')}
                  </div>
                  {field('subject', 'Subject', 'text', "What's this about?")}
                  <div>
                    <label style={labelStyle}>Message</label>
                    <textarea rows={7} value={form.message} placeholder="Tell me about your project or opportunity..."
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, color: 'var(--ink)', background: 'transparent', border: '1.5px solid', borderColor: errors.message ? 'var(--amber)' : 'var(--rule)', padding: '16px', width: '100%', outline: 'none', resize: 'none', transition: 'border-color 0.2s' }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--ink)')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = errors.message ? 'var(--amber)' : 'var(--rule)')}
                    />
                    {errors.message && <span style={{ ...MONO, fontSize: 10, color: 'var(--amber)', marginTop: 4, display: 'block' }}>↑ {errors.message}</span>}
                  </div>
                  <button type="submit" disabled={status === 'sending'}
                    style={{ ...MONO, fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', background: status === 'sending' ? 'var(--ink-muted)' : 'var(--ink)', color: 'var(--cream)', border: 'none', padding: '16px 32px', fontWeight: 500, transition: 'background 0.2s', alignSelf: 'flex-start' }}
                    onMouseEnter={(e) => { if (status !== 'sending') e.currentTarget.style.background = 'var(--amber)' }}
                    onMouseLeave={(e) => { if (status !== 'sending') e.currentTarget.style.background = 'var(--ink)' }}
                  >{status === 'sending' ? 'Sending...' : 'Send Message →'}</button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </section>
    </div>
  )
}