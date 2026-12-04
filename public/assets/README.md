# Assets públicos de S.I.M.

Todo lo que se sirve desde `/assets/` está organizado en `brand/`, `icons/` y
`pages/`. Los originales y archivos editables se conservan en `assets-private/`;
no se despliegan directamente.

## Por uso

| Ruta | Contenido |
| --- | --- |
| `brand/` | Logo optimizado, favicons y apple touch icon. |
| `icons/benefits/` | Badges SVG oficiales de beneficios. |
| `pages/inicio/banner/` | Banners principales, imagen de la asesora, foto del perro y cartel de urgencias. |
| `pages/planes/mascotas/` | Imágenes de las tarjetas Élite, Plus y Premium. |
| `pages/planes/documentos/` | Infografías y contratos PDF de cada plan. |
| `pages/nosotros/` | Fotografías optimizadas de equipo y mascota. |
| `pages/noticias/` | Imágenes placeholder de noticias. |
| `pages/cobertura/` | Mapa de departamentos y nota de atribución/licencia. |

## Reemplazar o añadir recursos

1. Coloca el original en la misma página bajo `assets-private/` cuando deba
   conservarse como fuente editable.
2. Coloca el derivado público en la carpeta equivalente de `public/assets/pages/`
   o ejecuta `npm run assets:optimize` para los archivos procesados por el
   optimizador.
3. Actualiza la referencia del componente o del archivo de datos de esa página.
4. No edites `dist/`: Vite lo regenera durante cada build.

Las imágenes nuevas de banners y fotos suministradas en formato final pueden
guardarse en su carpeta pública correspondiente si no requieren conversión. El
original del perro de montaña y el cartel de urgencias se conservan en
`assets-private/pages/inicio/` y el optimizador genera sus derivados publicados.
