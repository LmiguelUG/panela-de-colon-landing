'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-sm shadow-sm border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo.png"
            alt="Panela de Colón"
            width={140}
            height={50}
            className={`h-10 w-auto object-contain transition-all duration-300 ${
              scrolled ? '' : 'brightness-0 invert'
            }`}
            priority
          />
        </Link>

        <nav className={`hidden md:flex items-center gap-8 text-sm font-medium transition-colors duration-300 ${
          scrolled ? 'text-foreground/70' : 'text-white/80'
        }`}>
          <a href="#origen" className="hover:text-primary transition-colors">Origen</a>
          <a href="#usos" className="hover:text-primary transition-colors">Usos</a>
          <a href="#pedidos" className="hover:text-primary transition-colors">Pedidos</a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className={`text-sm font-semibold transition-colors px-4 py-2 ${
              scrolled ? 'text-foreground/70 hover:text-primary' : 'text-white/80 hover:text-white'
            }`}
          >
            Realizar pago
          </button>
          <a
            href="https://wa.me/584247038380?text=Hola,%20vengo%20de%20la%20p%C3%A1gina%20web.%20Quiero%20comprar%20Panela%20de%20Col%C3%B3n."
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm font-semibold px-5 py-2.5 rounded-full transition-all ${
              scrolled
                ? 'bg-secondary text-secondary-foreground hover:opacity-90'
                : 'bg-white/20 text-white border border-white/30 hover:bg-white/30'
            }`}
          >
            Hacer pedido
          </a>
        </div>
      </div>
    </header>
  )
}
