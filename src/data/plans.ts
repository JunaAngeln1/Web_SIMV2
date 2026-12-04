/**
 * src/data/plans.ts
 *
 * Planes de atención aprobados por SIM (precios mensuales, coberturas y
 * descuentos oficiales). Es la fuente única de verdad: la consume la sección
 * de resumen del inicio y la página /planes.
 *
 * Regla crítica (data/README.md): no inventar precios, coberturas, topes ni
 * descuentos. Cualquier cambio pasa por aquí, nunca por los componentes.
 *
 * `highlights` es el resumen corto que usa la página de Inicio.
 * Los ítems marcados con * remiten a la nota de términos.
 */

export interface Plan {
  id: 'elite' | 'plus' | 'premium'
  name: string
  /** Precio mensual aprobado por SIM. */
  price: string
  /** Periodicidad mostrada junto al precio. */
  period: string
  /** Descripción corta del plan. */
  tagline: string
  /** Ruta de la imagen del plan (perro/gato recortado). */
  image: string
  /** Diferenciadores del plan (lo que lo distingue de los otros). */
  highlights: string[]
  /** Marca el plan destacado (Más vendido). */
  featured?: boolean
}

/**
 * Beneficios comunes a los tres planes: se declaran una sola vez para no
 * repetir 10 ítems por tarjeta.
 */
export const commonBenefits = [
  'Urgencias 24/7 gratuitas e ilimitadas',
  'Consulta a domicilio, virtual y en IPS aliadas ilimitadas',
  'Controles derivados y chequeos trimestrales de prevención',
  'Campañas de bienestar preventivas y acceso exclusivo a la APP de SIM',
  '100% cobertura servicio funerario*',
  'Línea de orientación preventiva 24/7',
]

export const plans: Plan[] = [
  {
    id: 'elite',
    name: 'Élite',
    price: '$63.000',
    period: '/mes',
    image: '/assets/pages/planes/mascotas/elite-perro.webp',
    tagline:
      'Asistencia veterinaria esencial para su bienestar.',
    highlights: [
      'Inyectología de estabilización hasta $20.000',
      'Consulta especialista 10% dcto.',
      'Exámenes de laboratorio 5%–20% · rayos X y ecografías 5%–10% dcto.',
      'Hospitalización y procedimientos y cirugías 5%–10% dcto.',
    ],
  },
  {
    id: 'plus',
    name: 'Plus',
    price: '$102.000',
    period: '/mes',
    image: '/assets/pages/planes/mascotas/plus-gato.webp',
    featured: true,
    tagline:
      'Bienestar y prevención para una vida saludable.',
    highlights: [
      'Inyectología de estabilización hasta $30.000 · consulta especialista 20% dcto.',
      'Exámenes de laboratorio 20%–70% · rayos X y ecografías 10%–20% dcto.',
      'Hospitalización y procedimientos y cirugías 10%–20% dcto.',
      'Desparasitación externa e interna* y refuerzo anual de vacunación*',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$220.000',
    period: '/mes',
    image: '/assets/pages/planes/mascotas/premium-golden.webp',
    tagline:
      'Protección integral con el mayor nivel de beneficios.',
    highlights: [
      'Inyectología de estabilización hasta $40.000 · consulta especialista 60% cobertura',
      'Medicamentos, primovacunación y refuerzo anual de vacunación*',
      'Desparasitación externa e interna* incluida',
      'Exámenes de laboratorio, rayos X y ecografías, hospitalización y cirugías*',
    ],
  },
]

/** Nota legal para los ítems marcados con *. */
export const plansFootnote = '*Aplican términos y condiciones del plan.'
