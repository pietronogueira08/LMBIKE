'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const WA = 'https://wa.me/5522997833877?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20servi%C3%A7o'

// SVG icons inline (avoiding any lucide import issues in Next.js server context)
const icons = {
  Wrench: () => (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FF6B1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  ),
  Settings: () => (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FF6B1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
  Sliders: () => (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FF6B1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/>
      <line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/>
      <line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/>
      <line x1="17" y1="16" x2="23" y2="16"/>
    </svg>
  ),
  CircleDot: () => (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FF6B1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  Droplets: () => (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FF6B1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/>
      <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>
    </svg>
  ),
  TrendingUp: () => (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FF6B1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
      <polyline points="17 6 23 6 23 12"/>
    </svg>
  ),
}

const services = [
  { Icon: icons.Wrench, title: 'Manutenção Completa', desc: 'Revisão geral de freios, câmbios, rolamentos e transmissão. Sua bike pronta para trilha.', popular: true },
  { Icon: icons.Settings, title: 'Troca de Componentes', desc: 'Instalação e calibração de pedivelas, cassetes, correntes, freios hidráulicos e mais.', popular: false },
  { Icon: icons.Sliders, title: 'Regulagem de Suspensão', desc: 'Setup personalizado de garfo e amortecedor para o seu peso e estilo de pedalada.', popular: false },
  { Icon: icons.CircleDot, title: 'Alinhamento de Rodas', desc: 'Centragem e tensionamento de aros. Aros tortos têm conserto aqui.', popular: false },
  { Icon: icons.Droplets, title: 'Limpeza Técnica e Lubrificação', desc: 'Limpeza profunda de transmissão e aplicação de lubrificantes técnicos para cada condição.', popular: false },
  { Icon: icons.TrendingUp, title: 'Consultoria de Upgrade', desc: 'Não sabe qual componente vale a troca? A gente te orienta sem empurrar produto.', popular: false },
]

export default function ServicesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="servicos" style={{ background: 'var(--lm-black)', padding: '100px 0', position: 'relative' }}>
      <div className="glow-blob" style={{ width: 400, height: 400, top: '30%', left: '-5%', background: 'rgba(255,107,26,0.05)' }} />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ marginBottom: 56 }}>
          <span className="label-tag" style={{ display: 'block', marginBottom: 16 }}>O QUE FAZEMOS</span>
          <h2 className="section-title" style={{ maxWidth: 560 }}>
            Serviços técnicos para sua bike performar no limite.
          </h2>
        </motion.div>

        <div className="services-grid">
          <style>{`
            .services-grid {
              display: grid;
              grid-template-columns: 1fr;
              gap: 20px;
            }
            @media (min-width: 640px) { .services-grid { grid-template-columns: repeat(2,1fr); } }
            @media (min-width: 1024px) { .services-grid { grid-template-columns: repeat(3,1fr); } }
          `}</style>
          {services.map((s, i) => {
            const Icon = s.Icon
            return (
              <motion.div key={s.title} className="service-card"
                initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 + i * 0.1 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                {s.popular && (
                  <span style={{ display: 'inline-block', color: 'var(--lm-orange)', background: 'rgba(255,107,26,0.1)', border: '1px solid rgba(255,107,26,0.2)', borderRadius: 4, fontSize: 10, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '4px 10px', width: 'fit-content', fontFamily: 'Inter, sans-serif' }}>
                    MAIS POPULAR
                  </span>
                )}
                <div className="icon-badge" style={{ width: 'fit-content' }}>
                  <Icon />
                </div>
                <h3 className="font-barlow" style={{ color: 'var(--lm-white)', fontSize: 22, fontWeight: 700 }}>{s.title}</h3>
                <p style={{ color: 'var(--lm-gray)', fontSize: 14, lineHeight: 1.7, fontFamily: 'Inter, sans-serif' }}>{s.desc}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          style={{ marginTop: 56, textAlign: 'center' }}>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Agendar Serviço Agora
          </a>
        </motion.div>
      </div>
    </section>
  )
}
