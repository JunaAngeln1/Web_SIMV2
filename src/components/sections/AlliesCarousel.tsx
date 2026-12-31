/**
 * src/components/sections/AlliesCarousel.tsx
 *
 * Carrusel horizontal infinito de logotipos de aliados estratégicos.
 * - Animación CSS continua de derecha a izquierda.
 * - Secuencia duplicada para efecto infinito sin saltos.
 * - Pausa al pasar el cursor.
 * - Flechas de navegación manual.
 * - Respeta prefers-reduced-motion.
 */
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface AllyLogo {
  name: string
  src?: string
}

const ALLIES: AllyLogo[] = [
  { name: 'Animal Salud', src: '/assets/pages/nosotros/allies/animal-salud.webp' },
  { name: 'Animed', src: '/assets/pages/nosotros/allies/Animed.webp' },
  { name: 'Castellpet', src: '/assets/pages/nosotros/allies/Castellpet.webp' },
  { name: 'Neovet', src: '/assets/pages/nosotros/allies/Neovet.webp' },
  { name: 'Pet Plans', src: '/assets/pages/nosotros/allies/pet-plans.svg' },
  { name: 'Punto Vet', src: '/assets/pages/nosotros/allies/Punto-Vet.png' },
  { name: 'San Rafael', src: '/assets/pages/nosotros/allies/San-rafael.webp' },
  { name: 'Vet Pet', src: '/assets/pages/nosotros/allies/vet-pet.webp' },
]

function AllyLogoItem({ ally }: { ally: AllyLogo }) {
  if (ally.src) {
    return (
      <img
        src={ally.src}
        alt={ally.name}
        className="h-6 sm:h-8 lg:h-10 min-w-[50px] sm:min-w-[70px] lg:min-w-[100px] object-contain"
        loading="eager"
        draggable={false}
      />
    )
  }
  return (
    <span
      className="whitespace-nowrap px-2 text-sm sm:text-base font-semibold tracking-wide text-[#123F65] select-none"
      aria-label={ally.name}
    >
      {ally.name}
    </span>
  )
}

export default function AlliesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const scrollOffset = useRef(0)

  // Duplicar la lista para efecto infinito
  const doubledAllies = [...ALLIES, ...ALLIES, ...ALLIES]

  const scrollBy = (direction: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    scrollOffset.current += direction * 200
    el.style.transform = `translateX(${scrollOffset.current}px)`
  }

  return (
    <section
      data-section="aliados-estrategicos"
      aria-label="Nuestros aliados estratégicos"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Encabezado con líneas laterales */}
        <div className="flex flex-col items-center gap-2 mb-2 overflow-hidden max-w-full">
          <div className="hidden sm:flex flex-1 h-px bg-[#087DB5]/30" />
          <h2 className="text-xl sm:text-2xl font-titulos font-bold text-[#123F65] text-center">
            Nuestros aliados estratégicos
          </h2>
          <div className="hidden sm:flex flex-1 h-px bg-[#087DB5]/30" />
        </div>
        <p className="text-center text-sm sm:text-base text-[#687786] mb-8">
          Trabajamos junto a quienes comparten nuestro compromiso.
        </p>

        {/* Contenedor del carrusel */}
        <div
          className="relative bg-white rounded-[16px] shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#EAF6FC] overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Flecha izquierda */}
          <button
            type="button"
            aria-label="Desplazar hacia la izquierda"
            onClick={() => scrollBy(-1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-[#EAF6FC] shadow-sm flex items-center justify-center text-[#087DB5] hover:bg-[#EAF6FC] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Flecha derecha */}
          <button
            type="button"
            aria-label="Desplazar hacia la derecha"
            onClick={() => scrollBy(1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-[#EAF6FC] shadow-sm flex items-center justify-center text-[#087DB5] hover:bg-[#EAF6FC] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Pista animada */}
          <div
            className="overflow-hidden px-6 sm:px-12 lg:px-16 py-4 sm:py-5 lg:py-6 min-h-[50px] sm:min-h-[60px] lg:min-h-[90px] max-w-full"
          >
            <div
              ref={trackRef}
              className="flex items-center gap-0 overflow-x-hidden"
              style={{
                width: 'max-content',
                animation: paused ? 'none' : 'scroll-left 30s linear infinite',
              }}
            >
              {doubledAllies.map((ally, index) => (
                <div
                  key={`${ally.name}-${index}`}
                  className="flex items-center shrink-0 px-4 sm:px-6 lg:px-8"
                >
                  <AllyLogoItem ally={ally} />
                  <div className="w-px h-8 bg-[#087DB5]/15 ml-4 sm:ml-6 lg:ml-8" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Estilos de animación */}
      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @media (prefers-reduced-motion: reduce) {
          div[style*="animation"] { animation: none !important; }
        }
      `}</style>
    </section>
  )
}
