import './globals.css'

export const metadata = {
  title: 'LM Bike — Oficina Especializada em MTB | Degredo, São João da Barra',
  description:
    'LM Bike é referência em manutenção especializada, troca de peças e acessórios para mountain bike em Degredo, São João da Barra (RJ). Agende pelo WhatsApp.',
  keywords: 'LM Bike, oficina MTB, mountain bike, manutenção bicicleta, Degredo, São João da Barra',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0A0A0A',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
