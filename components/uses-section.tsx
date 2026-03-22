'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

const uses = [
  {
    image: '/images/papelon-limon.jpg',
    alt: 'Vaso de papelón con limón refrescante',
    title: 'Bebidas Refrescantes',
    subtitle: 'Papelón con Limón',
    desc: 'La bebida icónica de Venezuela. Fresca, natural y perfecta para el calor. Disuelve la panela en agua con jugo de limón y disfruta lo más venezolano que existe.',
    color: 'bg-amber-50',
    badge: 'Bebidas',
  },
  {
    image: '/images/postres.jpg',
    alt: 'Postres tradicionales venezolanos elaborados con panela',
    title: 'Postres Tradicionales',
    subtitle: 'Dulces Artesanales',
    desc: 'Bienmesabe, dulce de leche, arroz con leche, conserva de coco… la panela es el alma dulce de la gastronomía venezolana. Ningún postre tradicional es igual sin ella.',
    color: 'bg-emerald-50',
    badge: 'Postres',
  },
  {
    image: '/images/cocina.jpg',
    alt: 'Panela como endulzante natural en la cocina',
    title: 'Endulzante Natural',
    subtitle: 'Sustituto del Azúcar',
    desc: 'Rica en minerales y vitaminas que el azúcar refinada pierde en su proceso industrial. Endulza tu café, té, jugos y recetas con un toque natural y auténtico.',
    color: 'bg-orange-50',
    badge: 'Cocina',
  },
]

export function UsesSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll<HTMLElement>('.fade-card').forEach((item, i) => {
            setTimeout(() => {
              item.classList.add('opacity-100', 'translate-y-0')
            }, i * 150)
          })
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="usos" className="py-20 sm:py-28 bg-muted/50" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 fade-card opacity-0 translate-y-8 transition-all duration-700 ease-out">
          <span className="text-secondary font-semibold text-sm tracking-widest uppercase">
            Versatilidad Natural
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 text-balance">
            ¿Para qué usas tu panela?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-pretty">
            La panela de San Juan de Colón es tu aliada en la cocina y en la mesa.
            Descubre todo lo que puedes hacer con ella.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {uses.map((use, i) => (
            <article
              key={use.title}
              className="fade-card opacity-0 translate-y-8 transition-all duration-700 ease-out rounded-2xl overflow-hidden bg-card shadow-sm border border-border hover:shadow-md hover:-translate-y-1 transition-shadow group"
            >
              {/* Card image */}
              <div className={`relative h-48 ${use.color} overflow-hidden`}>
                {use.image ? (
                  <Image
                    src={use.image}
                    alt={use.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <SugarCaneIcon />
                  </div>
                )}
                <span className="absolute top-3 left-3 bg-primary/90 text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  {use.badge}
                </span>
              </div>
              {/* Card content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-foreground mb-1">{use.title}</h3>
                <p className="text-secondary font-semibold text-sm mb-3">{use.subtitle}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{use.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function SugarCaneIcon() {
  return (
    <svg viewBox="0 0 80 80" className="w-20 h-20 opacity-30" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path d="M40 10 C35 25 45 35 38 55 M38 55 C35 62 30 68 32 76" strokeLinecap="round" />
      <path d="M40 10 C55 15 50 30 55 38" strokeLinecap="round" />
      <path d="M40 20 C28 22 22 30 20 40" strokeLinecap="round" />
      <path d="M42 35 C30 32 24 40 22 50" strokeLinecap="round" />
    </svg>
  )
}
