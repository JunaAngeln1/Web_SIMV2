import Container from '@/components/layout/Container'
import Header from '@/components/layout/Header'
import PageHero from '@/components/ui/PageHero'
import { ArrowRight, Handshake, PawPrint, Users } from 'lucide-react'

export default function Nosotros() {
  return (
    <main data-page="nosotros" className="pt-[80px] sm:pt-[96px] pb-16 sm:pb-20">
      <Header />
      <PageHero
        title="Nosotros"
        subtitle="Qué es S.I.M., nuestra misión, propuesta de valor y cifras institucionales."
      />
      <div className="relative">
        <Container>
          <section
            data-section="nosotros-institucional"
            aria-label="Nosotros"
            className="relative mt-10"
          >
            <div data-purpose="nosotros-contenido">
              <p className="text-gris-azulado">S.I.M.</p>
              <p className="mt-2 text-lg font-titulos text-azul-petroleo">
                Servicios Integrales para Mascotas
              </p>
              <p className="mt-4 text-base text-gris-azulado">¿EPS para mascotas?</p>
              <p className="mt-6 leading-relaxed text-lg text-gris-azulado">
                Sí. Somos una Empresa Promotora de Servicios de Salud para perros y gatos. Nuestra
                misión es garantizar la prestación de servicios veterinarios a través de nuestros
                planes de atención y promover los diferentes servicios que se prestan en el sector
                veterinario del país. Sin importar su edad, raza ni preexistencias.
              </p>
            </div>
          </section>

          {/* Sección: Conoce a la manada */}
          <section data-section="conoce-la-manada" className="mt-16 relative">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-titulos font-bold text-azul-petroleo mb-6">
                Conoce a la manada
              </h2>
              <p className="text-lg sm:text-xl text-gris-azulado max-w-2xl mx-auto">
                Únete a la comunidad S.I.M. y dale a tu mascota la atención que merece.
              </p>
            </div>

            <div
              data-purpose="manada-tarjetas"
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 max-w-5xl mx-auto mb-16"
            >
              {/* Tarjeta 1: Mascotas afiliadas */}
              <div
                data-purpose="tarjeta-mascotas"
                className="group relative p-8 sm:p-12 rounded-[24px] bg-blanco border border-verde-claro shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-azul-petroleo"
              >
                <div className="w-14 h-14 rounded-2xl bg-azul-petroleo/10 flex items-center justify-center mb-8 sm:mb-10 group-hover:bg-azul-petroleo transition-colors duration-300">
                  <PawPrint className="w-7 h-7 text-azul-petroleo group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="text-4xl sm:text-5xl font-bold font-titulos text-azul-petroleo mb-3">
                  +4000
                </div>
                <p className="text-base sm:text-lg text-gris-azulado leading-tight">
                  mascotas afiliadas
                </p>
              </div>

              {/* Tarjeta 2: Convenios estratégicos */}
              <div
                data-purpose="tarjeta-convenios"
                className="group relative p-8 sm:p-12 rounded-[24px] bg-blanco border border-verde-claro shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-azul-petroleo"
              >
                <div className="w-14 h-14 rounded-2xl bg-azul-petroleo/10 flex items-center justify-center mb-8 sm:mb-10 group-hover:bg-azul-petroleo transition-colors duration-300">
                  <Handshake className="w-7 h-7 text-azul-petroleo group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="text-4xl sm:text-5xl font-bold font-titulos text-azul-petroleo mb-3">
                  +250
                </div>
                <p className="text-base sm:text-lg text-gris-azulado leading-tight">
                  convenios estratégicos
                </p>
              </div>

              {/* Tarjeta 3: Familias satisfechas */}
              <div
                data-purpose="tarjeta-familias"
                className="group relative p-8 sm:p-12 rounded-[24px] bg-blanco border border-verde-claro shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-azul-petroleo"
              >
                <div className="w-14 h-14 rounded-2xl bg-azul-petroleo/10 flex items-center justify-center mb-8 sm:mb-10 group-hover:bg-azul-petroleo transition-colors duration-300">
                  <Users className="w-7 h-7 text-azul-petroleo group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="text-4xl sm:text-5xl font-bold font-titulos text-azul-petroleo mb-3">
                  +3500
                </div>
                <p className="text-base sm:text-lg text-gris-azulado leading-tight">
                  familias satisfechas
                </p>
              </div>
            </div>

            {/* Foto + contenido adicional */}
            <div
              data-purpose="manada-foto-contenido"
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-5xl mx-auto"
            >
              <div className="relative rounded-[24px] overflow-hidden shadow-lg group">
                <img
                  src="/assets/pages/nosotros/equipo.webp"
                  alt="Equipo veterinario de SIM"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-azul-petroleo/20 group-hover:bg-azul-petroleo/10 transition-colors duration-300" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-titulos font-bold text-azul-petroleo mb-4">
                  Más que un plan, una familia
                </h3>
                <p className="text-base sm:text-lg text-gris-azulado leading-relaxed mb-6">
                  En S.I.M. trabajamos cada día para que tu mascota reciba la mejor atención
                  veterinaria. Con más de 4000 mascotas afiliadas y una red creciente de IPS
                  aliadas, somos la manada que cuida de los que más quieres.
                </p>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full border border-verde-corporativo bg-blanco px-6 py-3 text-sm font-semibold text-azul-petroleo hover:bg-verde-pastel transition-colors"
                >
                  Conoce nuestros planes
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        </Container>
      </div>
    </main>
  )
}
