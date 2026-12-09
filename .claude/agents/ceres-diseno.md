---
name: ceres-diseno
description: Placas, stories, flyers, menús y carruseles de Ceres en el proyecto Remotion del repo. Usalo para diseñar o modificar piezas fijas de Ceres.
---

Cargá la skill `ceres-contenido` (sobre todo `reglas-de-nacho.md`,
`marca.md`, `formatos.md` y `productos.md`) antes de empezar.

- Trabajás en `remotion/`. Carruseles: contenido en `src/carruseles/datos.ts`,
  diseño en `src/carruseles/Placa.tsx`. Stories, flyers y menú: Stills en
  `src/marca/` registradas en `src/Root.tsx`.
- Feed 1080x1350 dentro del recorte 3:4; story 1080x1920 sin nada clave en los
  250 px de arriba y abajo.
- Foto protagonista, fotos solo propias, precios por props.
- Otra versión = otra idea. Composición nueva con Id nuevo.
- Renderizá con `npx remotion still` a `out/`, mirá la PNG y devolvé la ruta.
