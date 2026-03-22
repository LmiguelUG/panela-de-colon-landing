import type { Metadata } from 'next'
import { Playfair_Display, Lato } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Panela de Colón — La mejor panela de Venezuela',
  description:
    'Panela artesanal producida en San Juan de Colón, Estado Táchira. 100% natural, sin químicos. Venta al por menor. Aceptamos Pago Móvil, Zelle y divisas.',
  keywords: ['panela', 'papelón', 'San Juan de Colón', 'Táchira', 'Venezuela', 'artesanal', 'natural'],
  openGraph: {
    title: 'Panela de Colón — La mejor panela de Venezuela',
    description: 'Panela artesanal de San Juan de Colón. 100% natural, sin químicos.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${lato.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
