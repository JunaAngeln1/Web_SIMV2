/**
 * src/pages/Nosotros.tsx
 *
 * Sección «Nosotros» de S.I.M.
 * Diseño corporativo con encabezado, presentación institucional,
 * tarjetas de estadísticas animadas, bloque emocional y cinta de aliados.
 */
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Handshake, HeartPulse, PawPrint } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '@/components/layout/Container'
import Header from '@/components/layout/Header'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import AlliesCarousel from '@/components/sections/AlliesCarousel'

/* Hook: revela elementos al entrar en el viewport */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

/* Envoltorio animado de aparición progresiva */
function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const { ref, visible } = useReveal<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

/* Datos de las tarjetas de estadísticas */
const STATS = [
  {
    value: 4000,
    label: 'Mascotas afiliadas',
    Icon: PawPrint,
    iconBg: '#EAF6FC',
    borderColor: '#B8E0F5',
    accentColor: '#087DB5',
  },
  {
    value: 250,
    label: 'Convenios estratégicos',
    Icon: Handshake,
    iconBg: '#EAF6FC',
    borderColor: '#B8E0F5',
    accentColor: '#087DB5',
  },
  {
    value: 3500,
    label: 'Familias satisfechas',
    Icon: HeartPulse,
    iconBg: '#EAF6FC',
    borderColor: '#B8E0F5',
    accentColor: '#75C934',
  },
]

export default function Nosotros() {
  const [photoIndex, setPhotoIndex] = useState(0)

  // Rotación automática de fotos cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setPhotoIndex((prev) => (prev === 0 ? 1 : 0))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <main data-page="nosotros" className="pt-[80px] sm:pt-[96px] pb-16 sm:pb-20 bg-white">
      <Header />

      <Container>
        {/* === A. ENCABEZADO === */}
        <section data-section="nosotros-header" className="pt-8 sm:pt-12">
          <Reveal>
            <div className="flex items-start gap-3">
              {/* Línea vertical azul */}
              <div className="w-1 h-10 sm:h-12 bg-[#087DB5] rounded-full mt-1 shrink-0" />
              <div>
                <h1 className="font-titulos text-3xl sm:text-4xl font-bold text-[#123F65] leading-tight">
                  Nosotros
                </h1>
                <p className="text-sm sm:text-base text-gris-texto mt-1">
                  Conoce quiénes somos y qué nos mueve.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Línea horizontal con etiqueta SIM */}
          <Reveal delay={100}>
            <div className="relative flex items-center mt-8 mb-10">
              <div className="flex-1 h-px bg-[#087DB5]/30" />
              <span className="mx-4 px-5 py-1 rounded-full bg-[#087DB5] text-white text-xs sm:text-sm font-semibold tracking-wider select-none">
                SIM
              </span>
              <div className="flex-1 h-px bg-[#087DB5]/30" />
            </div>
          </Reveal>
        </section>

        {/* === B. PRESENTACIÓN INSTITUCIONAL === */}
        <section data-section="nosotros-presentacion" className="text-center mb-12 sm:mb-16">
          <Reveal delay={150}>
            <p className="text-sm sm:text-base font-semibold tracking-[0.15em] uppercase text-[#087DB5] mb-3">
              Servicios Integrales para Mascotas
            </p>
          </Reveal>
          <Reveal delay={250}>
            <h2 className="font-titulos text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#123F65] leading-tight mb-5">
              ¿EPS para mascotas?
            </h2>
          </Reveal>
          <Reveal delay={350}>
            <p className="text-base sm:text-lg text-gris-texto max-w-[640px] mx-auto leading-relaxed">
              Somos una empresa comprometida con el bienestar y la protección de tus compañeros de
              vida.
            </p>
          </Reveal>
        </section>

        {/* === C. TARJETAS DE ESTADÍSTICAS === */}
        <section data-section="nosotros-stats" className="mb-14 sm:mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 max-w-[960px] mx-auto">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 120}>
                <div
                  className="relative bg-white rounded-[16px] border overflow-hidden h-full flex flex-col items-center justify-center px-6 py-8 sm:py-10 transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(8,125,181,0.12)]"
                  style={{ borderColor: stat.borderColor, boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}
                >
                  {/* Contenido */}
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-5"
                    style={{ backgroundColor: stat.iconBg }}
                  >
                    <stat.Icon className="w-7 h-7 text-[#087DB5]" strokeWidth={2} />
                  </div>
                  <div className="font-titulos text-3xl sm:text-4xl font-extrabold text-[#123F65] mb-2">
                    <AnimatedCounter target={stat.value} />
                  </div>
                  <p className="text-sm sm:text-base text-gris-texto text-center">{stat.label}</p>

                  {/* Detalle inferior de color */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-1"
                    style={{ backgroundColor: stat.accentColor }}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* === D. BLOQUE EMOCIONAL === */}
        <section data-section="nosotros-emocional" className="mb-14 sm:mb-20">
          <Reveal>
            <div className="bg-[#EAF6FC] rounded-[20px] overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.05)]">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Columna izquierda: fotografía rotativa */}
                <div className="relative h-[320px] sm:h-[400px] lg:h-auto lg:min-h-[420px] overflow-hidden">
                  <img
                    src="/assets/pages/nosotros/close-up-veterinarian-taking-care-dog.webp"
                    alt="Veterinaria atendiendo a un perro"
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${photoIndex === 0 ? 'opacity-100' : 'opacity-0'}`}
                    loading="lazy"
                  />
                  <img
                    src="/assets/pages/nosotros/vet-doing-routine-examination.webp"
                    alt="Veterinaria realizando un examen de rutina"
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${photoIndex === 1 ? 'opacity-100' : 'opacity-0'}`}
                    loading="lazy"
                  />
                  {/* Indicadores */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                    {[0, 1].map((i) => (
                      <button
                        key={i}
                        type="button"
                        aria-label={`Foto ${i + 1}`}
                        onClick={() => setPhotoIndex(i)}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${photoIndex === i ? 'bg-white' : 'bg-white/50'}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Columna derecha: contenido */}
                <div className="flex flex-col justify-center px-7 sm:px-10 lg:px-14 py-10 sm:py-14">
                  <h2 className="font-titulos text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#123F65] leading-[1.15] mb-5">
                    Más que un plan,
                    <br />
                    <span className="text-[#087DB5]">una familia.</span>
                  </h2>
                  {/* Subrayado verde */}
                  <div className="w-20 h-1 bg-[#75C934] rounded-full mb-7" />

                  <p className="text-base sm:text-lg text-gris-texto leading-relaxed mb-4 max-w-lg">
                    En S.I.M. trabajamos cada día para que tu mascota reciba el cuidado, la atención
                    y la protección que merece.
                  </p>
                  <p className="text-base sm:text-lg text-gris-texto leading-relaxed mb-8 max-w-lg">
                    Porque entendemos que no es solo una mascota, es parte de tu familia.
                  </p>

                  {/* Botón */}
                  <Link
                    to="/planes"
                    className="inline-flex items-center gap-3 self-start bg-[#087DB5] hover:bg-[#066A9A] text-white font-semibold text-sm sm:text-base rounded-full pl-6 pr-3 py-3 transition-colors duration-200 group"
                  >
                    Conoce nuestros planes
                    <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                      <ArrowRight className="w-4 h-4 text-[#087DB5] transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* === E. CINTA ANIMADA DE ALIADOS === */}
        <Reveal delay={100}>
          <AlliesCarousel />
        </Reveal>
      </Container>
    </main>
  )
}
