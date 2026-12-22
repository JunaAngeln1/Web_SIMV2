/**
 * Banda de red de atención para Home: información, mapa geográfico de
 * Colombia, características de la red y fotografía veterinaria pendiente.
 */
import { ArrowRight, Building2, MapPin, Stethoscope } from 'lucide-react'

const CARACTERISTICAS_RED = [
  { label: 'IPS veterinarias aliadas', Icon: Building2 },
  { label: 'Diversas especialidades', Icon: Stethoscope },
  { label: 'Cobertura regional', Icon: MapPin },
]

// Marcadores por ciudad con IPS veterinarias aliadas
// Coordenadas (x, y en %) ajustadas al mapa de departamentos de Colombia
const MARCADORES = [
  { ciudad: 'Bogotá', x: 52, y: 36 },
  { ciudad: 'Medellín', x: 31, y: 32 },
  { ciudad: 'Cali', x: 30, y: 64 },
  { ciudad: 'Barranquilla', x: 78, y: 16 },
  { ciudad: 'Manizales', x: 37, y: 43 },
  { ciudad: 'Armenia', x: 36, y: 50 },
  { ciudad: 'Valledupar', x: 74, y: 26 },
  { ciudad: 'Ibagué', x: 51, y: 52 },
]

export default function Allies() {
  return (
    <section
      data-section="red-atencion"
      aria-label="Nuestra red de atención"
      className="page-gutter bg-blanco py-8"
    >
      <div
        data-purpose="red-atencion-content"
        className="mx-auto grid max-w-[1360px] items-center gap-4 sm:gap-5 md:min-h-[160px] md:grid-cols-[30%_17%_22%_31%] md:gap-0"
      >
        {/* Zona 1: texto y botón pendiente de destino. */}
        <div data-purpose="red-texto" className="py-2 md:pr-6">
          <h2 className="font-titulos text-[23px] font-bold leading-tight text-azul-petroleo sm:text-[25px]">
            Nuestra red de atención
          </h2>
          <p className="mt-2 text-[13px] leading-[1.5] text-texto-principal sm:text-sm">
            Contamos con IPS veterinarias aliadas en las principales ciudades del país, entre ellas
            Bogotá, Cali, Medellín, Manizales, Armenia, Valledupar, Barranquilla e Ibagué.
          </p>
          <button
            type="button"
            aria-disabled="true"
            data-pending="true"
            data-purpose="cta-red-atencion-pendiente"
            className="mt-3 inline-flex min-h-[36px] items-center justify-center gap-2 rounded-full border-[1.5px] border-verde-corporativo bg-blanco px-4 text-xs font-semibold text-azul-petroleo transition-colors hover:bg-verde-pastel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-corporativo focus-visible:ring-offset-2 sm:text-[13px]"
          >
            Encuentra tu centro de atención
            <ArrowRight className="h-4 w-4 shrink-0 text-verde-corporativo" aria-hidden="true" />
          </button>
        </div>

        {/* Zona 2: mapa real con límites departamentales, fuente y licencia documentadas. */}
        <div data-purpose="red-mapa" className="flex justify-center py-2 md:px-2">
          <div className="relative h-[150px] w-[124px] sm:h-[180px] sm:w-[145px] md:h-[148px] md:w-full">
            <img
              src="/assets/pages/cobertura/colombia-departments.svg"
              alt="Mapa de Colombia con divisiones departamentales"
              className="h-full w-full object-contain"
              loading="lazy"
            />
            {MARCADORES.map((point, index) => (
              <span
                key={index}
                className="group inline-block"
                style={{ left: `${point.x}%`, top: `${point.y}%` }}
              >
                <span
                  className="absolute -translate-x-1/2 -translate-y-full text-verde-corporativo drop-shadow-md"
                >
                  <MapPin className="h-[17px] w-[17px] fill-verde-corporativo stroke-white" strokeWidth={1.5} />
                  <span className="absolute left-1/2 top-[4px] h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-white" />
                </span>

                {/* Burbuja con el nombre de la ciudad: oculta por defecto, se muestra al pasar el mouse */}
                <span
                  className="absolute -top-[28px] left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded text-[10px] font-bold text-white bg-azul-petroleo/90 drop-shadow-sm border border-white/20 opacity-0 pointer-events-none transition-opacity duration-200 group-hover:opacity-100"
                >
                  {point.ciudad}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Zona 3: características de la red veterinaria. */}
        <ul
          data-purpose="red-caracteristicas"
          className="grid gap-3 border-t border-verde-claro py-4 sm:grid-cols-2 md:min-h-[130px] md:grid-cols-1 md:gap-3 md:border-l md:border-t-0 md:py-0 md:pl-6 lg:pl-8"
        >
          {CARACTERISTICAS_RED.map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-3 text-[13px] leading-tight text-azul-petroleo">
              <Icon className="h-5 w-5 shrink-0 text-azul-petroleo" strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>

        {/* Zona 4: imagen temporal; requiere fotografía autorizada de consulta veterinaria. */}
        <div
          data-purpose="red-foto"
          data-pending="true"
          className="relative h-[160px] overflow-hidden rounded-[20px] bg-azul-niebla sm:h-[190px] md:h-[150px] md:pl-5 lg:pl-7"
        >
          <img
            src="/assets/pages/inicio/banner/asesora-veterinaria.webp"
            alt="Asesora de SIM atendiendo una consulta; fotografía de veterinaria con perro pendiente"
            data-purpose="red-foto-veterinaria"
            className="h-full w-full object-cover object-left"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
