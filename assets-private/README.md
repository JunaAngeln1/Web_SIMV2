# `assets-private/` — Fuentes originales no desplegadas

Esta carpeta conserva originales y fuentes de edición organizados por página o
tipo. No se sirve directamente en producción. `scripts/optimize-assets.mjs`
genera a partir de aquí el logo, favicons, iconos oficiales y las imágenes
optimizadas que correspondan.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `brand/` | Logotipo oficial recibido de SIM. |
| `icons/benefits/` | Badges SVG originales de beneficios. |
| `pages/inicio/` | Gato original del hero y archivos originales del cartel y la foto de perro. |
| `pages/nosotros/` | Fotografías originales animadas para la página Nosotros. |
| `pages/cobertura/` | Fuente externa del mapa departamental, con licencia indicada junto al derivado público. |

Los archivos fuente se preservan para regenerar derivados; las páginas deben
referenciar las rutas correspondientes dentro de `public/assets/pages/`,
`public/assets/brand/` o `public/assets/icons/`.
