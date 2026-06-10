'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const products = [
  { name: 'Pedal Plataforma MTB', tag: 'PEDAIS', url: '/products/pedal.png' },
  { name: 'Freio Hidráulico', tag: 'FREIOS', url: '/products/freio.png' },
  { name: 'Capacete Trail', tag: 'PROTEÇÃO', url: '/products/capacete.png' },
  { name: 'Lubrificante para Corrente', tag: 'MANUTENÇÃO', url: '/products/lubrificante.png' },
  { name: 'Selim de Carbono', tag: 'COMPONENTES', url: '/products/selim.png' },
  { name: 'Câmbio Traseiro', tag: 'TRANSMISSÃO', url: '/products/cambio.png' },
  { name: 'Luvas MTB', tag: 'ACESSÓRIOS', url: '/products/luvas.png' },
  { name: 'Óculos de Trilha', tag: 'PROTEÇÃO', url: '/products/oculos.png' },
]

export default function ProductsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="produtos" style={{ background: 'var(--lm-dark)', padding: '100px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ marginBottom: 56 }}>
          <span className="label-tag" style={{ display: 'block', marginBottom: 16 }}>NOSSA VITRINE</span>
          <h2 className="section-title" style={{ maxWidth: 560 }}>
            Peças e acessórios para quem não abre mão de qualidade.
          </h2>
        </motion.div>

        <div className="products-grid">
          <style>{`
            .products-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 16px;
            }
            @media (min-width: 768px) { .products-grid { grid-template-columns: repeat(3,1fr); gap: 20px; } }
            @media (min-width: 1024px) { .products-grid { grid-template-columns: repeat(4,1fr); } }
          `}</style>
          {products.map((p, i) => (
            <motion.div key={p.name} className="product-card"
              initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.05 + i * 0.07 }}
            >
              <div style={{ aspectRatio: '4/3', overflow: 'hidden', borderRadius: 10, position: 'relative' }}>
                {/* Tag */}
                <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 3 }}>
                  <span style={{ background: 'rgba(255,107,26,0.92)', color: '#0A0A0A', fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '4px 8px', borderRadius: 3, fontFamily: 'Inter, sans-serif' }}>
                    {p.tag}
                  </span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt={p.name} loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                {/* Hover overlay */}
                <div className="product-overlay" style={{ zIndex: 2 }}>
                  <p className="font-barlow" style={{ color: 'var(--lm-white)', fontSize: 17, fontWeight: 600, lineHeight: 1.2 }}>{p.name}</p>
                  <a href={`https://wa.me/5522997833877?text=Ol%C3%A1!%20Tenho%20interesse%20em:%20${encodeURIComponent(p.name)}`}
                    target="_blank" rel="noopener noreferrer"
                    style={{ color: 'var(--lm-orange)', fontSize: 13, fontFamily: 'Inter, sans-serif', fontWeight: 500, textDecoration: 'none' }}>
                    Ver no WhatsApp →
                  </a>
                </div>
              </div>
              {/* Name below */}
              <div style={{ marginTop: 10, padding: '0 2px' }}>
                <p className="font-barlow" style={{ color: 'var(--lm-white)', fontSize: 15, fontWeight: 600 }}>{p.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
