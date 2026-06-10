'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const testimonials = [
  {
    quote: 'Levei minha Santa Cruz pra fazer revisão antes de uma competição. O pessoal da LM Bike ajustou tudo com precisão cirúrgica. Fiz meu melhor tempo na trilha da serra.',
    name: 'Carlos Eduardo',
    role: 'MTB Competidor',
    img: 'https://i.pravatar.cc/48?img=12',
  },
  {
    quote: 'Atendimento técnico de verdade. Me ajudaram a escolher o upgrade certo pro meu nível sem gastar além do necessário. Voltarei sempre.',
    name: 'Rodrigo Almeida',
    role: 'Trilheiro',
    img: 'https://i.pravatar.cc/48?img=33',
  },
  {
    quote: 'Minha bike tava com barulho no câmbio há meses. Em uma hora na LM Bike ficou silenciosa como nunca. Profissionalismo total.',
    name: 'Thiago Monteiro',
    role: 'Ciclista Urbano',
    img: 'https://i.pravatar.cc/48?img=57',
  },
]

export default function TestimonialsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section style={{ background: 'var(--lm-black)', padding: '100px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ marginBottom: 56, textAlign: 'center' }}>
          <span className="label-tag" style={{ display: 'block', marginBottom: 16 }}>DEPOIMENTOS</span>
          <h2 className="section-title" style={{ maxWidth: 520, margin: '0 auto' }}>
            A trilha aprova. Os ciclistas confirmam.
          </h2>
        </motion.div>

        <div className="testimonials-grid">
          <style>{`
            .testimonials-grid {
              display: grid;
              grid-template-columns: 1fr;
              gap: 20px;
            }
            @media (min-width: 768px) { .testimonials-grid { grid-template-columns: repeat(3,1fr); } }
          `}</style>
          {testimonials.map((t, i) => (
            <motion.div key={t.name} className="testimonial-card"
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 + i * 0.2 }}
            >
              {/* Decorative quote */}
              <div className="font-bebas" style={{ position: 'absolute', top: 10, left: 18, fontSize: 80, color: 'var(--lm-orange)', opacity: 0.15, lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>"</div>
              <p style={{ color: 'rgba(245,245,245,0.9)', fontSize: 15, lineHeight: 1.75, fontStyle: 'italic', fontFamily: 'Inter, sans-serif', marginBottom: 24, position: 'relative', zIndex: 1 }}>
                "{t.quote}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.img} alt={t.name} loading="lazy"
                  style={{ width: 48, height: 48, borderRadius: '50%', border: '2px solid var(--lm-orange)', objectFit: 'cover', flexShrink: 0 }} />
                <div>
                  <p style={{ color: 'var(--lm-white)', fontSize: 14, fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>{t.name}</p>
                  <p style={{ color: 'var(--lm-gray)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'Inter, sans-serif', marginTop: 2 }}>{t.role}</p>
                  <div style={{ display: 'flex', gap: 2, marginTop: 4 }}>
                    {[...Array(5)].map((_, j) => <span key={j} style={{ color: 'var(--lm-orange)', fontSize: 12 }}>★</span>)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
