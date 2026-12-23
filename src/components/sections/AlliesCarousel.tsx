/**
 * src/components/sections/AlliesCarousel.tsx
 *
 * Carrusel horizontal infinito de logotipos de aliados estratégicos.
 * - Desplazamiento automático continuo de derecha a izquierda.
 * - Secuencia duplicada para efecto infinito.
 * - Pausa al pasar el cursor.
 * - Flechas de navegación manual.
 * - Scroll horizontal táctil.
 * - Respeta prefers-reduced-motion.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface AllyLogo {
  name: string
  /** Ruta al archivo de logo. Reemplaza con el logo real cuando esté disponible. */
  src?: string
}

/**
 * Logotipos de aliados estratégicos.
 * Archivos en public/assets/pages/nosotros/allies/
 */
const ALLIES: AllyLogo[] = [
  { name: 'Animal Salud', src: '/assets/pages/nosotros/allies/Animal Salud.webp' },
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
        className="h-8 sm:h-10 w-auto object-contain"
        loading="lazy"
        draggable={false}
      />
    )
  }
  // Placeholder textual cuando no hay archivo de logo
  return (
    <span
      className="whitespace-nowrap px-2 text-sm sm:text-base font-semibold tracking-wide text-azul-titulo select-none"
      aria-label={ally.name}
    >
      {ally.name}
    </span>
  )
}

export default function AlliesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)
  const isPaused = useRef(false)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateArrows = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }, [])

  // Auto-scroll infinito
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let lastTime = performance.now()
    const speed = 0.4 // px por frame ~24px/s a 60fps

    const tick = (now: number) => {
      const delta = now - lastTime
      lastTime = now

      if (!isPaused.current) {
        el.scrollLeft += speed * (delta / 16.67)
        // Reiniciar cuando llegue al final de la primera mitad (secuencia duplicada)
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft -= el.scrollWidth / 2
        }
      }

      animationRef.current = requestAnimationFrame(tick)
    }

    animationRef.current = requestAnimationFrame(tick)

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [])

  const handleMouseEnter = () => { isPaused.current = true }
  const handleMouseLeave = () => { isPaused.current = false }

  const scrollByAmount = (direction: 1 | -1) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: direction * 200, behavior: 'smooth' })
  }

  // Secuencia duplicada para efecto infinito
  const doubledAllies = [...ALLIES, ...ALLIES]

  return (
    <section
      data-section="aliados-estrategicos"
      aria-label="Nuestros aliados estratégicos"
      className="py-12 sm:py-16"
    >
      {/* Encabezado con líneas laterales */}
      <div className="flex items-center gap-4 mb-2">
        <div className="flex-1 h-px bg-[#087DB5]/30" />
        <h2 className="text-xl sm:text-2xl font-titulos font-bold text-azul-titulo text-center whitespace-nowrap">
          Nuestros aliados estratégicos
        </h2>
        <div className="flex-1 h-px bg-[#087DB5]/30" />
      </div>
      <p className="text-center text-sm sm:text-base text-gris-texto mb-8">
        Trabajamos junto a quienes comparten nuestro compromiso.
      </p>

      {/* Contenedor del carrusel */}
      <div
        className="relative bg-white rounded-[16px] shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#EAF6FC] overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Flecha izquierda */}
        <button
          type="button"
          aria-label="Desplazar hacia la izquierda"
          onClick={() => scrollByAmount(-1)}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-[#EAF6FC] shadow-sm flex items-center justify-center text-azul-corporativo hover:bg-[#EAF6FC] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          disabled={!canScrollLeft}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Flecha derecha */}
        <button
          type="button"
          aria-label="Desplazar hacia la derecha"
          onClick={() => scrollByAmount(1)}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-[#EAF6FC] shadow-sm flex items-center justify-center text-azul-corporativo hover:bg-[#EAF6FC] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          disabled={!canScrollRight}
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Cinta de logos */}
        <div
          ref={scrollRef}
          onScroll={updateArrows}
          className="flex items-center overflow-x-auto scrollbar-hide px-12 py-5 gap-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {doubledAllies.map((ally, index) => (
            <div
              key={`${ally.name}-${index}`}
              className="flex items-center shrink-0 px-6 sm:px-8"
            >
              <AllyLogoItem ally={ally} />
              {/* Separador vertical excepto después del último */}
              {index < doubledAllies.length - 1 && (
                <div className="w-px h-8 bg-[#087DB5]/15 ml-6 sm:ml-8" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
