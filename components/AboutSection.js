'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

const metrics = [
  { value: 500, suffix: '+', label: 'Bikes Atendidas' },
  { value: 8, suffix: '+', label: 'Anos de Experiência' },
  { value: 200, suffix: '+', label: 'Clientes Satisfeitos' },
  { value: 100, suffix: '%', label: 'Dedicação ao MTB' },
]

function Counter({ target, suffix, active }) {
  const [count, setCount] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!active || started.current) return
    started.current = true
    const duration = 1800
    const steps = 60
    const interval = duration / steps
    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (step >= steps) clearInterval(timer)
    }, interval)
    return () => clearInterval(timer)
  }, [active, target])

  return <>{count}{suffix}</>
}

function MetricCard({ metric, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className="metric-card"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.15 }}
    >
      <div className="font-bebas" style={{ fontSize: 72, color: 'var(--lm-orange)', lineHeight: 1, marginBottom: 8 }}>
        <Counter target={metric.value} suffix={metric.suffix} active={inView} />
      </div>
      <div style={{ color: 'var(--lm-gray)', fontSize: 12, fontFamily: 'Inter, sans-serif', fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
        {metric.label}
      </div>
    </motion.div>
  )
}

export default function AboutSection() {
  const textRef = useRef(null)
  const textInView = useInView(textRef, { once: true, margin: '-80px' })

  return (
    <section id="sobre" style={{ background: 'var(--lm-dark)', padding: '100px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <motion.div
          ref={textRef}
          initial={{ opacity: 0, y: 30 }}
          animate={textInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          <span className="label-tag" style={{ display: 'block', marginBottom: 16 }}>SOBRE A LM BIKE</span>
          <h2 className="section-title" style={{ maxWidth: 680, marginBottom: 20 }}>
            Mais do que uma oficina. Uma base para quem pedala de verdade.
          </h2>
          <p style={{ color: 'var(--lm-gray)', fontSize: 16, lineHeight: 1.8, maxWidth: 660, fontFamily: 'Inter, sans-serif' }}>
            Nascida da paixão pelo mountain bike, a LM Bike é referência em manutenção especializada,
            instalação de componentes e venda de acessórios para ciclistas de Degredo e região.
            Cada bike que passa por aqui recebe atenção técnica e o cuidado de quem também pedala.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}
          className="metrics-grid">
          <style>{`@media (min-width: 1024px) { .metrics-grid { grid-template-columns: repeat(4,1fr) !important; } }`}</style>
          {metrics.map((m, i) => <MetricCard key={m.label} metric={m} index={i} />)}
        </div>
      </div>
    </section>
  )
}
