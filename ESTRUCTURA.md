# Estructura del proyecto · Web S.I.M.

Indice de la organizacion del codigo. Cada carpeta lleva su propio `README.md`
con el detalle de su contenido; esta es la vista general.

## Raiz

| Ruta             | Contenido                                                        |
| ---------------- | ---------------------------------------------------------------- |
| `src/`           | Codigo fuente de la aplicacion                                   |
| `public/assets/` | Assets públicos organizados por marca, página e iconos              |
| `assets-private/`| Originales editables no desplegados, organizados por página         |
| `Agentes/`       | Skills del sistema S.I.M. (especificacion, arquitectura, diseno) |

## `src/`

| Ruta                       | Que va ahi                                                                              | Skill que la gobierna   |
| -------------------------- | --------------------------------------------------------------------------------------- | ----------------------- |
| `src/styles/`              | `tokens.css`, `fonts.css` (Fontsource) y `globals.css`                                 | `sim-diseno`            |
| `src/data/`                | Contenido editable: `plans`, `news`, términos contractuales                              | `sim-arquitectura`      |
| `src/hooks/`               | `useInView` (entrada escalonada con IntersectionObserver)                               | `sim-diseno`            |
| `src/lib/`                 | Utilidades puras: formateo, validacion (zod), ayudas diversas                           | `sim-especificacion`    |
| `src/components/layout/`   | `Header`, `Footer`, `Container`, `SiteLayout` (Footer global compartido en todas las rutas) | `sim-arquitectura` |
| `src/components/hero/`     | `Hero` (carrusel de banners)                                                            | `sim-diseno`            |
| `src/components/ui/`       | `Button`, `Card`, `SectionHeading`, `NewsCard`, `PageHero`, `PlanCard`, `UrgencyPosterModal` | `sim-diseno` |
| `src/components/sections/` | `Benefits`, `PlansSummary`, `PetManager`, `Allies`, `WhyChooseUs`, `FAQBanner`, `FeaturedNewsCarousel` | `sim-arquitectura` |
| `src/pages/`               | `Inicio`, `Planes`, `Nosotros`, `Noticias`, `NoticiaDetalle`, `Contacto`, `Cobertura`   | `sim-arquitectura`      |

## Assets públicos y fuentes privadas

| Ruta | Qué contiene |
| --- | --- |
| `public/assets/brand/` | Logo S.I.M. y favicons. |
| `public/assets/icons/benefits/` | Badges SVG oficiales de beneficios. |
| `public/assets/pages/inicio/banner/` | Slides del hero, asesora, foto de FAQ y cartel de urgencias. |
| `public/assets/pages/planes/mascotas/` | Imágenes de las tarjetas de planes. |
| `public/assets/pages/planes/documentos/` | Infografías y contratos PDF de los planes. |
| `public/assets/pages/nosotros/` | Fotografías derivadas para Nosotros. |
| `public/assets/pages/noticias/` | Imágenes placeholder de noticias. |
| `public/assets/pages/cobertura/` | Mapa de Colombia y atribución/licencia. |
| `assets-private/brand/`, `icons/`, `pages/` | Originales editables; no se sirven en la web. El optimizador los usa para generar derivados. |
| `src/styles/fonts.css` | Importaciones de Manrope y Poppins desde Fontsource. |
| `scripts/optimize-assets.mjs` | Pipeline de optimización desde `assets-private/` hacia `public/assets/`. |

`dist/` es una salida generada por Vite. No se editan ni se guardan fuentes allí;
las rutas del código apuntan a `public/assets/` y el build copia los recursos.

## Composicion de Inicio

`Header → Hero (carrusel de banners) → Benefits → PlansSummary → PetManager →
Allies → WhyChooseUs → FAQBanner (FAQ + banner de afiliacion) → Footer`. No hay
separadores de onda ni fondos de huellas: las secciones se distinguen por su
fondo y su espaciado.

## Reglas permanentes

- **No inventar contenido comercial.** Precios, coberturas, contactos, exclusiones
  y cifras requieren aprobacion de SIM. Si falta el dato, se marca como pendiente
  (`PENDIENTE_SIM` / `data-pending`) y se avisa; nunca se sustituye en silencio.
- **No sustituir assets oficiales.** Si falta un archivo, se deja la ruta
  identificada y se solicita a SIM.
- **Solo `transform` y `opacity`** en animaciones. Respetar `prefers-reduced-motion`.
- **Foco de teclado visible** en todo control. Toda imagen informativa lleva
  alt util; la decorativa, alt vacio.
- El color, la tipografia y el espaciado salen siempre de los tokens, nunca de
  valores literales sueltos en componentes.
- **Contraste WCAG AA.** El verde de marca `#659D0D` con texto blanco da 3.3:1 y
  no cumple AA; para superficies interactivas con texto blanco se usa
  `--color-verde-interactivo` (`#4F7D0A`, hover `#3F6408`). El verde de marca se
  conserva para elementos decorativos y texto grande.
