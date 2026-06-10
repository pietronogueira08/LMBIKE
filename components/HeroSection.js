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
    <section style={{
      minHeight: '100vh',
      background: 'var(--lm-black)',
      paddingTop: 80,
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
    }}>
      {/* Background image — brighter on mobile, dimmer on desktop */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Image
          src="/hero-bg.jpeg"
          alt="Mountain bike hero background"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        {/* Mobile overlay: lighter so image shows (0.55 brightness equivalent) */}
        <div className="hero-overlay-mobile" />
        {/* Desktop overlay: darker + directional gradient */}
        <div className="hero-overlay-desktop" />
      </div>

      <style>{`
        .hero-overlay-mobile {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(10,10,10,0.52) 0%,
            rgba(10,10,10,0.68) 60%,
            rgba(10,10,10,0.85) 100%
          );
        }
        .hero-overlay-desktop { display: none; }

        @media (min-width: 1024px) {
          .hero-overlay-mobile { display: none; }
          .hero-overlay-desktop {
            display: block;
            position: absolute;
            inset: 0;
            background: linear-gradient(
              to right,
              rgba(10,10,10,0.92) 0%,
              rgba(10,10,10,0.65) 55%,
              rgba(10,10,10,0.3) 100%
            );
          }
        }

        .hero-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 48px 20px 80px;
          width: 100%;
          position: relative;
          z-index: 1;
        }

        .hero-badges {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        @media (min-width: 640px) {
          .hero-badges { flex-direction: row; flex-wrap: wrap; }
          .hero-content { padding: 64px 24px 80px; }
        }

        .hero-ctas {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        @media (min-width: 480px) {
          .hero-ctas { flex-direction: row; flex-wrap: wrap; align-items: center; gap: 20px; }
        }

        .hero-title {
          font-size: clamp(54px, 12vw, 96px);
        }
      `}</style>

      <div className="hero-content">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 680 }}>

          <motion.div {...up(0)}>
            <span className="label-tag" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>⬡</span> OFICINA ESPECIALIZADA EM MTB
            </span>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            <motion.h1 {...up(0.1)} className="font-bebas hero-title"
              style={{ color: 'var(--lm-white)', lineHeight: 0.92, margin: 0 }}>
              SUA BIKE NO PICO DA
            </motion.h1>
            <motion.div {...up(0.2)}>
              <span className="font-bebas hero-title text-stroke-orange"
                style={{ lineHeight: 0.92, display: 'block' }}>
                PERFORMANCE.
              </span>
            </motion.div>
          </div>

          <motion.p {...up(0.35)}
            style={{
              color: 'rgba(255,255,255,0.92)',
              fontSize: 'clamp(15px, 2.5vw, 18px)',
              lineHeight: 1.65,
              fontFamily: 'Inter, sans-serif',
              textShadow: '0 1px 4px rgba(0,0,0,0.6)',
            }}>
            Manutenção técnica, troca de peças e acessórios para quem leva o trail a sério.
            Em Degredo, São João da Barra.
          </motion.p>

          <motion.div {...up(0.48)} className="hero-ctas">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-primary"
              style={{ textAlign: 'center' }}>
              Agende seu Serviço
            </a>
            <a href="#servicos" className="link-arrow">
              Ver Serviços →
            </a>
          </motion.div>

          <motion.div {...up(0.58)} className="hero-badges">
            {['Atendimento Especializado', 'Peças Originais', 'Orçamento Grátis'].map(b => (
              <span key={b} style={{
                color: 'rgba(255,255,255,0.85)',
                fontSize: 13,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: 'Inter, sans-serif',
                textShadow: '0 1px 3px rgba(0,0,0,0.5)',
              }}>
                <span style={{ color: 'var(--lm-orange)', fontWeight: 700 }}>✓</span> {b}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        style={{
          position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, zIndex: 1,
        }}>
        <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif' }}>Rolar</span>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, var(--lm-orange), transparent)' }} />
      </motion.div>
    </section>
  )
}
