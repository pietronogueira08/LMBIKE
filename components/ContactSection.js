'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const WA = 'https://wa.me/5522997833877?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20servi%C3%A7o'

function MapPinIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF6B1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  )
}
function PhoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF6B1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.67 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.13 6.13l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
}
function ClockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF6B1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  )
}
function WhatsAppIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd"
        d="M24 4C13 4 4 13 4 24c0 3.7 1 7.2 2.8 10.2L4 44l10.1-2.7C17 42.9 20.4 44 24 44c11 0 20-9 20-20S35 4 24 4zm0 36c-3.3 0-6.4-.9-9.1-2.5l-.6-.4-6 1.6 1.6-5.8-.4-.6C7.9 30.5 7 27.3 7 24c0-9.4 7.6-17 17-17s17 7.6 17 17-7.6 17-17 17zm9.3-12.7c-.5-.25-2.9-1.43-3.35-1.6-.45-.17-.78-.25-1.1.25-.33.5-1.27 1.6-1.56 1.93-.29.33-.58.37-1.07.12-.5-.25-2.1-.77-4-2.47-1.48-1.32-2.47-2.95-2.76-3.44-.29-.5-.03-.76.22-1.01.22-.22.5-.58.75-.87.25-.29.33-.5.5-.83.17-.33.08-.62-.04-.87-.12-.25-1.1-2.65-1.5-3.63-.4-.95-.8-.83-1.1-.85-.28-.02-.6-.02-.93-.02-.33 0-.87.12-1.32.62-.46.5-1.74 1.7-1.74 4.1s1.78 4.76 2.03 5.09c.25.33 3.5 5.35 8.48 7.5 1.19.51 2.11.82 2.83 1.05 1.19.38 2.27.33 3.12.2.95-.14 2.93-1.2 3.35-2.35.41-1.16.41-2.15.29-2.35-.12-.2-.46-.33-.95-.58z"
        fill="#0A0A0A"/>
    </svg>
  )
}

const infoBlocks = [
  { Icon: MapPinIcon, title: 'Localização', lines: ['Degredo, São João da Barra — RJ'] },
  { Icon: PhoneIcon, title: 'WhatsApp', lines: ['(22) 99783-3877'], cta: true },
  { Icon: ClockIcon, title: 'Horário de Atendimento', lines: ['Seg – Sex: 8h às 18h', 'Sábado: 8h às 13h'] },
]

export default function ContactSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contato" style={{ background: 'var(--lm-dark)', padding: '100px 0' }}>
      <div ref={ref} style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div className="contact-grid">
          <style>{`
            .contact-grid { display: grid; grid-template-columns: 1fr; gap: 56px; align-items: start; }
            @media (min-width: 1024px) { .contact-grid { grid-template-columns: 1fr 1fr; gap: 80px; } }
          `}</style>

          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}>
            <span className="label-tag" style={{ display: 'block', marginBottom: 16 }}>CONTATO</span>
            <h2 className="section-title" style={{ marginBottom: 16 }}>
              Pronto para deixar sua bike no ponto?
            </h2>
            <p style={{ color: 'var(--lm-gray)', fontSize: 16, lineHeight: 1.7, fontFamily: 'Inter, sans-serif', marginBottom: 48 }}>
              Manda uma mensagem no WhatsApp ou nos visite em Degredo. A gente responde rápido.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
              {infoBlocks.map(({ Icon, title, lines, cta }) => (
                <div key={title} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                  <div className="icon-badge" style={{ flexShrink: 0, marginBottom: 0 }}><Icon /></div>
                  <div>
                    <p className="font-barlow" style={{ color: 'var(--lm-white)', fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{title}</p>
                    {lines.map(l => (
                      <p key={l} style={{ color: 'var(--lm-gray)', fontSize: 14, fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>{l}</p>
                    ))}
                    {cta && (
                      <a href={WA} target="_blank" rel="noopener noreferrer"
                        className="link-arrow"
                        style={{ marginTop: 10, display: 'inline-flex', fontSize: 12, letterSpacing: '0.12em', fontWeight: 600, textTransform: 'uppercase' }}>
                        MANDAR MENSAGEM →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Orange CTA card */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}>
            <div style={{
              background: 'var(--lm-orange)',
              borderRadius: 16,
              padding: '48px 40px',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}>
              <WhatsAppIcon />
              <div>
                <h3 className="font-bebas" style={{ fontSize: 52, color: '#0A0A0A', lineHeight: 0.95, marginBottom: 12 }}>
                  AGENDA ABERTA
                </h3>
                <p style={{ color: 'rgba(10,10,10,0.72)', fontSize: 16, lineHeight: 1.6, fontFamily: 'Inter, sans-serif' }}>
                  Clique e agende seu serviço agora pelo WhatsApp. Atendimento rápido e personalizado.
                </p>
              </div>
              <a href={WA} target="_blank" rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  background: '#0A0A0A',
                  color: 'var(--lm-white)',
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontWeight: 700,
                  fontSize: 15,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  padding: '16px 32px',
                  borderRadius: 4,
                  textDecoration: 'none',
                  transition: 'background 200ms ease, transform 200ms ease',
                  width: 'fit-content',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#1a1a1a'; e.currentTarget.style.transform = 'scale(1.03)' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#0A0A0A'; e.currentTarget.style.transform = 'scale(1)' }}
              >
                AGENDAR AGORA →
              </a>
              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                {['Resposta rápida', 'Sem compromisso', 'Gratuito'].map(b => (
                  <span key={b} style={{ color: 'rgba(10,10,10,0.6)', fontSize: 12, fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ fontWeight: 700 }}>✓</span> {b}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
