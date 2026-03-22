'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1M4.22 4.22l.707.707m12.728 12.728.707.707M1 12h1m20 0h1M4.22 19.78l.707-.707M18.95 5.05l.707-.707M12 7a5 5 0 100 10A5 5 0 0012 7z" />
      </svg>
    ),
    title: '100% Natural',
    desc: 'Sin colorantes, sin conservantes, sin químicos. Solo jugo de caña de azúcar puro.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
      </svg>
    ),
    title: 'Tradición Tachirense',
    desc: 'Producida en los trapiches de San Juan de Colón, donde la tradición panelera lleva generaciones.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Calidad Garantizada',
    desc: 'Cada bloque pasa por un proceso artesanal cuidadoso para asegurar el mejor sabor y textura.',
  },
]

export function OriginSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll<HTMLElement>('.fade-item').forEach((item, i) => {
            setTimeout(() => {
              item.classList.add('opacity-100', 'translate-y-0')
            }, i * 120)
          })
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="origen" className="py-20 sm:py-28 bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="fade-item opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
              <Image
                src="/images/cane-field.jpg"
                alt="Cañaverales en el estado Táchira, Venezuela"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Decorative label */}
              <div className="absolute bottom-4 left-4 bg-primary/90 backdrop-blur-sm text-primary-foreground rounded-xl px-4 py-3">
                <p className="text-xs font-medium opacity-80">Producido en</p>
                <p className="font-serif font-bold text-base leading-tight">San Juan de Colón</p>
                <p className="text-xs opacity-80">Estado Táchira, Venezuela</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="fade-item opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <span className="text-secondary font-semibold text-sm tracking-widest uppercase">
              Nuestro Origen
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-5 text-balance">
              ¿Por qué la panela de San Juan de Colón es superior?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 text-pretty">
              En las fértiles tierras del municipio Ayacucho, rodeados por las montañas del Táchira,
              nuestras cañas de azúcar crecen con el clima perfecto para desarrollar los azúcares
              naturales más ricos. El resultado: una panela con sabor intenso, color dorado profundo
              y aroma inconfundible que la convierte en la preferida de Venezuela.
            </p>

            <div className="flex flex-col gap-5">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-0.5">{f.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
