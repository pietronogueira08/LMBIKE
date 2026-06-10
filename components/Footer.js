'use client'

import Image from 'next/image'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--lm-black)', borderTop: '1px solid var(--lm-border)', padding: '40px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div className="footer-inner">
          <style>{`
            .footer-inner {
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 24px;
              text-align: center;
            }
            @media (min-width: 768px) {
              .footer-inner {
                flex-direction: row;
                justify-content: space-between;
                text-align: left;
              }
            }
          `}</style>

          {/* Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{ position: 'relative', width: 38, height: 38, flexShrink: 0 }}>
              <Image src="/logo.png" alt="LM Bike" fill sizes="38px"
                style={{ objectFit: 'contain', mixBlendMode: 'screen', filter: 'brightness(1.1)' }} />
            </div>
            <span className="font-bebas" style={{ fontSize: 22, color: 'var(--lm-orange)', letterSpacing: '0.08em' }}>LM BIKE</span>
          </a>

          {/* Copyright */}
          <p style={{ color: 'var(--lm-gray)', fontSize: 12, fontFamily: 'Inter, sans-serif', letterSpacing: '0.04em' }}>
            © {new Date().getFullYear()} LM Bike — Oficina Especializada. Degredo, São João da Barra.
          </p>

          {/* Links */}
          <nav style={{ display: 'flex', gap: 24 }}>
            {[{ label: 'Serviços', href: '#servicos' }, { label: 'Produtos', href: '#produtos' }, { label: 'Contato', href: '#contato' }].map(l => (
              <a key={l.href} href={l.href}
                style={{ color: 'var(--lm-gray)', fontSize: 12, fontFamily: 'Inter, sans-serif', textDecoration: 'none', transition: 'color 200ms ease' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--lm-orange)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--lm-gray)'}
              >{l.label}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
