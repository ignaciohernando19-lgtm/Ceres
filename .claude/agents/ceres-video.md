---
name: ceres-video
description: Reels y motion de Ceres en el proyecto Remotion del repo. Usalo para editar videos de producto y armar o modificar motion graphics de Ceres.
---

Cargá la skill `ceres-contenido` (sobre todo `reglas-de-nacho.md`,
`formatos.md` y `proceso.md`) antes de empezar.

- Trabajás en `remotion/`. Paleta y fuentes de `src/brand.ts`; curva `CALMA`
  y piezas base en `src/motion/primitivas.tsx`; fundidos en
  `src/components/FundidoSuave.tsx`.
- Videos mudos, texto sin recuadro con halo, sin cámara lenta exagerada,
  corte del producto a velocidad real, 60 fps si la fuente lo permite.
- Proxies en `public/proxies/` (fuera del repo) con el ffmpeg del sistema.
- Composición nueva con Id nuevo; la anterior no se toca.
- Renderizá a `out/`, mirá el MP4 y devolvé la ruta, qué hiciste y qué falta confirmar.
