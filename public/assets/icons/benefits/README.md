# `public/assets/icons/benefits/` — Iconografía oficial de beneficios

Los cuatro badges oficiales de beneficios, entregados por SIM. Se conservan para
las secciones de beneficios que los utilicen; la iconografía de interfaz actual
se sirve desde Lucide React.

## Archivos finales (desplegados)

| Archivo               | Icono             | Tamano | Estado                           |
| --------------------- | ----------------- | ------ | -------------------------------- |
| `allies.svg`          | Apretón de manos  | Generado por el optimizador | Limpio (metadata C2PA eliminada) |
| `veterinary-care.svg` | Estetoscopio      | Generado por el optimizador | Limpio |
| `pet-plans.svg`       | Huella            | Generado por el optimizador | Limpio |
| `support.svg`         | Corazón con pulso | Generado por el optimizador | Limpio |

## Caracteristicas tecnicas

- SVG con `viewBox="0 0 96 96"`, sin dimensiones `width`/`height` declaradas
  (se controlan desde CSS).
- Fondo azul institucional (`#0960A1`) + glifo blanco (`#fff`) dentro de un
  circulo mas claro (`#F2F6FA`).
- Ninguno usa `url(#...)` ni degradados: son colores planos, faciles de pintar
  con `currentColor` si se desea.
- Tamano renderizado recomendado: **28–36 px** en tarjetas de beneficios.

## Qué NO va aqui

- No se añaden iconos lineales de `lucide-react` para reemplazar estos.
- Lucide React se utiliza para controles de navegación y acciones de la interfaz.
