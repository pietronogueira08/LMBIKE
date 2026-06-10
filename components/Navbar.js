'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const navLinks = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

const WA = 'https://wa.me/5522997833877?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20servi%C3%A7o'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(10,10,10,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--lm-border)' : 'none',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}
          className="flex items-center justify-between h-20"
        >
          {/* Logo */}
          <a href="#" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            className="flex items-center gap-3" style={{ textDecoration: 'none' }}>
            <div style={{ position: 'relative', width: 52, height: 52, flexShrink: 0 }}>
              <Image
                src="/logo.png"
                alt="LM Bike Logo"
                fill
                sizes="52px"
                style={{ objectFit: 'contain', mixBlendMode: 'screen', filter: 'brightness(1.15)' }}
              />
            </div>
            <div style={{ lineHeight: 1 }}>
              <div className="font-bebas" style={{ fontSize: 26, color: 'var(--lm-orange)', letterSpacing: '0.08em' }}>
                LM BIKE
              </div>
              <div style={{ fontSize: 9, color: 'var(--lm-gray)', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', marginTop: 2 }}>
                Oficina Especializada
              </div>
            </div>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center" style={{ gap: 32 }}>
            {navLinks.map(l => (
              <button key={l.href} onClick={() => scrollTo(l.href)}
                style={{ background: 'none', border: 'none', color: 'var(--lm-gray)', fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'color 200ms ease' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--lm-white)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--lm-gray)'}
              >{l.label}</button>
            ))}
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Agendar Serviço
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 6, padding: 4 }}
            aria-label="Menu"
          >
            <span className="hamburger-line" style={{ transform: open ? 'translateY(8px) rotate(45deg)' : 'none' }} />
            <span className="hamburger-line" style={{ opacity: open ? 0 : 1 }} />
            <span className="hamburger-line" style={{ transform: open ? 'translateY(-8px) rotate(-45deg)' : 'none' }} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', zIndex: 49 }}
            />
            <motion.div
              key="drawer"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              style={{
                position: 'fixed', top: 0, right: 0, bottom: 0, width: 280, zIndex: 60,
                background: 'var(--lm-dark)', borderLeft: '1px solid var(--lm-border)',
                display: 'flex', flexDirection: 'column', padding: '32px 28px', gap: 32
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="font-bebas" style={{ color: 'var(--lm-orange)', fontSize: 22 }}>MENU</span>
                <button onClick={() => setOpen(false)}
                  style={{ background: 'none', border: 'none', color: 'var(--lm-gray)', fontSize: 20, cursor: 'pointer' }}>✕</button>
              </div>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {navLinks.map(l => (
                  <button key={l.href} onClick={() => scrollTo(l.href)}
                    className="font-barlow"
                    style={{ background: 'none', border: 'none', color: 'var(--lm-white)', fontSize: 22, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', textAlign: 'left', transition: 'color 200ms ease' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--lm-orange)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--lm-white)'}
                  >{l.label}</button>
                ))}
              </nav>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textAlign: 'center' }}
                onClick={() => setOpen(false)}>
                Agendar Serviço
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
