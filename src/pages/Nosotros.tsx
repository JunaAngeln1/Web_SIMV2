import Container from '@/components/layout/Container'
import Header from '@/components/layout/Header'
import PageHero from '@/components/ui/PageHero'
import { ArrowRight, PawPrint, Shield, Users } from 'lucide-react'

export default function Nosotros() {
  return (
    <main data-page="nosotros" className="pt-[80px] sm:pt-[96px] pb-20 sm:pb-24">
      <Header />
      <PageHero
        title="Nosotros"
        subtitle="Qué es S.I.M., nuestra misión, propuesta de valor y cifras institucionales."
      />

      <div className="relative">
        <Container>
          {/* === ENCABEZADO INSTITUCIONAL === */}
          <section data-section="nosotros-encabezado" aria-label="Encabezado institucional" className="mt-12 mb-16">
            <div data-purpose="nosotros-encabezado-contenido" className="text-center">
              {/* Línea horizontal azul pastel detrás de la cápsula */}
              <div
                data-purpose="linea-horizontal"
                className="w-full h-[1px] bg-[#91D5FF] -z-10 pointer-events-none"
              />

              {/* Cápsula S.I.M. */}
              <span
                data-purpose="badge-sim"
                className="inline-block px-6 py-1.5 rounded-full bg-[#C8E9FF] text-[#0B3768] font-bold text-sm tracking-wide"
              >
                S.I.M.
              </span>

              {/* Título principal */}
              <h1
                data-purpose="titulo-principal"
                className="mt-8 sm:mt-10 text-4xl sm:text-5xl lg:text-6xl font-titulos font-extrabold text-[#103C70] text-center leading-tight"
              >
                Servicios Integrales para Mascotas
              </h1>

              {/* Subtítulo */}
              <p
                data-purpose="subtitulo-eps"
                className="mt-6 sm:mt-8 text-2xl sm:text-[30px] font-bold text-[#0B3768]"
              >
                ¿EPS para mascotas?
              </p>

              {/* Texto descriptivo de la empresa */}
              <p
                data-purpose="descripcion-empresa"
                className="mt-6 sm:mt-8 text-base sm:text-lg text-[#59677F] leading-relaxed text-left max-w-[700px] mx-auto"
              >
                Sí. Somos una Empresa Promotora de Servicios de Salud para perros y gatos. Nuestra
                misión es garantizar la prestación de servicios veterinarios a través de nuestros
                planes de atención y promover los diferentes servicios que se prestan en el sector
                veterinario del país.
              </p>
            </div>
          </section>

          {/* === TARJETAS DE ESTADÍSTICAS === */}
          <section data-section="nosotros-estadisticas" aria-label="Estadísticas institucionales" className="mb-20">
            <div data-purpose="tarjetas-contenedor" className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[900px] mx-auto">
              {/* Tarjeta 1: Mascotas afiliadas */}
              <div
                data-purpose="tarjeta-mascotas"
                className="relative p-8 sm:p-10 rounded-[25px] bg-[#FFFFFF] border border-[#91D5FF] shadow-[0_4px_18px_rgba(5,69,100,0.06)]"
              >
                <div className="w-12 h-12 rounded-full bg-[#C8E9FF] flex items-center justify-center mb-6 sm:mb-8">
                  <PawPrint className="w-6 h-6 text-[#0B3768]" />
                </div>
                <div className="text-4xl sm:text-5xl font-titulos font-extrabold text-[#103C70] mb-3">
                  +4000
                </div>
                <p className="text-base text-[#59677F] leading-tight text-center">
                  mascotas afiliadas
                </p>
              </div>

              {/* Tarjeta 2: Convenios estratégicos */}
              <div
                data-purpose="tarjeta-convenios"
                className="relative p-8 sm:p-10 rounded-[25px] bg-[#FFFFFF] border border-[#DDF2D2] shadow-[0_4px_18px_rgba(5,69,100,0.06)]"
              >
                <div className="w-12 h-12 rounded-full bg-[#DDF2D2] flex items-center justify-center mb-6 sm:mb-8">
                  <Shield className="w-6 h-6 text-[#0B3768]" />
                </div>
                <div className="text-4xl sm:text-5xl font-titulos font-extrabold text-[#103C70] mb-3">
                  +250
                </div>
                <p className="text-base text-[#59677F] leading-tight text-center">
                  convenios estratégicos
                </p>
              </div>

              {/* Tarjeta 3: Familias satisfechas */}
              <div
                data-purpose="tarjeta-familias"
                className="relative p-8 sm:p-10 rounded-[25px] bg-[#FFFFFF] border border-[#91D5FF] shadow-[0_4px_18px_rgba(5,69,100,0.06)]"
              >
                <div className="w-12 h-12 rounded-full bg-[#C8E9FF] flex items-center justify-center mb-6 sm:mb-8">
                  <Users className="w-6 h-6 text-[#0B3768]" />
                </div>
                <div className="text-4xl sm:text-5xl font-titulos font-extrabold text-[#103C70] mb-3">
                  +3500
                </div>
                <p className="text-base text-[#59677F] leading-tight text-center">
                  familias satisfechas
                </p>
              </div>
            </div>
          </section>

          {/* === BLOQUE INFERIOR: MÁS QUE UN PLAN, UNA FAMILIA === */}
          <section data-section="nosotros-manada" aria-label="Más que un plan, una familia" className="relative">
            <div
              data-purpose="tarjeta-manada"
              className="bg-[#F1F9EA] rounded-[35px] shadow-sm overflow-hidden max-w-[1200px] mx-auto"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 items-start lg:items-center">
                {/* Columna izquierda: fotografía de mascota */}
                <div data-purpose="columna-foto" className="relative w-full h-[400px] lg:h-full">
                  <img
                    src="/assets/pages/nosotros/mascota.webp"
                    alt="Cachorro Boston Terrier sentado mirando a la cámara"
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>

                {/* Columna derecha: contenido textual */}
                <div data-purpose="columna-texto" className="p-8 sm:p-12 lg:p-16">
                  <h2
                    data-purpose="titulo-manada"
                    className="text-2xl sm:text-3xl lg:text-4xl font-titulos font-extrabold text-[#103C70] leading-tight"
                  >
                    Más que un plan, una familia
                  </h2>
                  <p
                    data-purpose="descripcion-manada"
                    className="mt-6 sm:mt-8 text-base sm:text-lg text-[#59677F] leading-relaxed max-w-lg"
                  >
                    En S.I.M. trabajamos cada día para que tu mascota reciba la mejor atención
                    veterinaria. Con más de 4000 mascotas afiliadas y una red creciente de IPS
                    aliadas, somos la manada que cuida de los que más quieres.
                  </p>
                  <button
                    type="button"
                    data-purpose="boton-planes"
                    className="mt-8 sm:mt-10 inline-flex items-center gap-2 rounded-full border border-[#8BC65C] bg-[#FFFFFF] px-8 py-3.5 text-base sm:text-lg font-bold text-[#0B3768] hover:bg-[#F1F9EA] transition-colors duration-200"
                  >
                    Conoce nuestros planes
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </Container>
      </div>
    </main>
  )
}
