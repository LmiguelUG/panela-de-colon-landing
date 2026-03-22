'use client'

import { useEffect, useRef } from 'react'

const paymentMethods = [
  {
    icon: <PhoneIcon />,
    label: 'Pago Móvil',
    desc: 'Transferencia bancaria al instante',
  },
  {
    icon: <CashIcon />,
    label: 'Efectivo',
    desc: 'Bolívares o divisas',
  },
]

export function PricingSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll<HTMLElement>('.fade-in').forEach((item, i) => {
            setTimeout(() => item.classList.add('opacity-100', 'translate-y-0'), i * 100)
          })
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="pedidos" className="py-20 sm:py-28 bg-background" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 fade-in opacity-0 translate-y-8 transition-all duration-700 ease-out">
          <span className="text-secondary font-semibold text-sm tracking-widest uppercase">
            Pide ahora
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 text-balance">
            Precios y formas de pago
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Hacemos delivery en San Juan de Colón y municipios cercanos.
            Contacta por WhatsApp para confirmar disponibilidad y precios actualizados.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Pricing card */}
          <div className="fade-in opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <div className="relative bg-primary rounded-3xl overflow-hidden shadow-xl p-8 text-primary-foreground">
              {/* Decorative circle */}
              <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10 pointer-events-none" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5 pointer-events-none" />

              <div className="relative z-10">
                <span className="inline-block bg-secondary text-secondary-foreground text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-5">
                  Venta al por menor
                </span>
                <h3 className="font-serif text-2xl font-bold mb-1">Panela Artesanal</h3>
                <p className="text-primary-foreground/70 text-sm mb-6">
                  Panela 100% natural de San Juan de Colón
                </p>

                <div className="bg-white/15 rounded-2xl p-5 mb-6">
                  <p className="text-sm font-medium text-primary-foreground/80 mb-1">Precio por bloque (aprox. 500g)</p>
                  <div className="flex items-end gap-2">
                    <span className="font-serif text-4xl font-bold">Consultar</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {[
                    'Panela artesanal 100% natural',
                    'Sin aditivos ni conservantes',
                    'Empaque higiénico y seguro',
                    'Entrega local disponible',
                    'Precio especial por volumen',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm">
                      <svg viewBox="0 0 20 20" className="w-5 h-5 flex-shrink-0 text-amber-300 fill-current" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href="https://wa.me/584247038380?text=Hola,%20vengo%20de%20la%20p%C3%A1gina%20web.%20Quiero%20comprar%20Panela%20de%20Col%C3%B3n."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-secondary text-secondary-foreground font-bold text-base py-4 px-6 rounded-2xl hover:opacity-90 active:scale-95 transition-all shadow-lg"
                >
                  <WhatsAppIcon />
                  Pagar / Pedir por WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Payment methods */}
          <div className="fade-in opacity-0 translate-y-8 transition-all duration-700 ease-out flex flex-col gap-6">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-serif text-xl font-bold text-foreground mb-1">Métodos de Pago</h3>
              <p className="text-muted-foreground text-sm mb-5">
                Facilitamos tu compra con múltiples opciones de pago.
              </p>
              <div className="flex flex-col gap-4">
                {paymentMethods.map((pm) => (
                  <div key={pm.label} className="flex items-center gap-4 p-3 rounded-xl bg-muted/60">
                    <div className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center flex-shrink-0">
                      {pm.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{pm.label}</p>
                      <p className="text-muted-foreground text-xs">{pm.desc}</p>
                    </div>
                    <svg viewBox="0 0 20 20" className="w-5 h-5 ml-auto text-secondary fill-current flex-shrink-0" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>

            {/* How to order */}
            <div className="bg-secondary/10 border border-secondary/20 rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <WhatsAppIcon className="text-secondary" />
                ¿Cómo hacer tu pedido?
              </h3>
              <ol className="flex flex-col gap-3">
                {[
                  'Haz clic en el botón "Pedir por WhatsApp"',
                  'Cuéntanos la cantidad que necesitas',
                  'Te enviamos el precio actualizado',
                  'Confirmas el pago y listo',
                ].map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-foreground/80">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-secondary-foreground text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`w-5 h-5 fill-current ${className}`} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  )
}

function CashIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  )
}
