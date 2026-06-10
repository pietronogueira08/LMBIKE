'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const WA = 'https://wa.me/5522997833877?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20servi%C3%A7o'

const up = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: 'easeOut', delay },
})

export default function HeroSection() {
  return (
    <section style={{ minHeight: '100vh', background: 'var(--lm-black)', paddingTop: 80, position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      {/* Fullscreen Background Image */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Image
          src="/hero-bg.jpeg"
          alt="Hero Background"
          fill
          priority
          style={{ objectFit: 'cover', filter: 'brightness(0.35) contrast(1.1)' }}
        />
        {/* Gradient overlay to ensure text readability */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.5) 100%)' }} />
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 24px', width: '100%', position: 'relative', zIndex: 1 }}
        className="grid-hero">
        <style>{`
          .grid-hero {
            display: grid;
            grid-template-columns: 1fr;
            gap: 48px;
            align-items: center;
          }
          @media (min-width: 1024px) {
            .grid-hero { grid-template-columns: 65% 35%; gap: 32px; }
          }
        `}</style>

        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <motion.div {...up(0)}>
            <span className="label-tag" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>⬡</span> OFICINA ESPECIALIZADA EM MTB
            </span>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            <motion.h1 {...up(0.1)} className="font-bebas"
              style={{ fontSize: 'clamp(52px, 8vw, 96px)', color: 'var(--lm-white)', lineHeight: 0.92, margin: 0 }}>
              SUA BIKE NO PICO DA
            </motion.h1>
            <motion.div {...up(0.2)}>
              <span className="font-bebas text-stroke-orange"
                style={{ fontSize: 'clamp(52px, 8vw, 96px)', lineHeight: 0.92, display: 'block' }}>
                PERFORMANCE.
              </span>
            </motion.div>
          </div>

          <motion.p {...up(0.35)}
            style={{ color: 'rgba(255,255,255,0.85)', fontSize: 18, lineHeight: 1.65, maxWidth: 520, fontFamily: 'Inter, sans-serif' }}>
            Manutenção técnica, troca de peças e acessórios para quem leva o trail a sério.
            Em Degredo, São João da Barra.
          </motion.p>

          <motion.div {...up(0.48)} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20 }}>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Agende seu Serviço
            </a>
            <a href="#servicos" className="link-arrow">
              Ver Serviços →
            </a>
          </motion.div>

          <motion.div {...up(0.58)} style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
            {['Atendimento Especializado', 'Peças Originais', 'Orçamento Grátis'].map(b => (
              <span key={b} style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Inter, sans-serif' }}>
                <span style={{ color: 'var(--lm-orange)', fontWeight: 700 }}>✓</span> {b}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, zIndex: 1 }}>
        <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif' }}>Rolar</span>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--lm-orange), transparent)' }} />
      </motion.div>
    </section>
  )
}
