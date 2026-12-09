# Proceso

## Flujo
1. **Brief**: formato y medida, fotos o tomas (con su ruta), textos confirmados,
   reglas que aplican. Lo que falte va `[entre corchetes]`.
2. **Armado** en `remotion/`: composición nueva con Id nuevo, registrada en
   `src/Root.tsx`. Si es otra versión de una pieza, otra idea y otro Id
   (ej. `Reel05B-...`); la anterior no se toca.
3. **Render** y revisión propia: mirar el MP4 o la PNG final (el preview del
   Studio puede trabarse en los fundidos; el render es la referencia).
4. **Entrega** al responsable de la cuenta. Nada se publica sin su aprobación.
5. **Commit** en una rama por pieza y Pull Request a `main`.

## Render (desde `remotion/`)
```
npm i                                   # la primera vez
npx remotion still <Id> out/<archivo>.png [--frame=N]
npx remotion render <Id> out/<archivo>.mp4 --crf=18
npx remotion render <IdCarrusel> out/<carpeta> --sequence --image-format=png
```
- `--props=props.json` pisa las `defaultProps` (precios, fechas). JSON sin BOM.
- Con el Studio abierto, sumá `--port=<otro>`.
- Fuera de carpetas sincronizadas (OneDrive, Dropbox): ahí el render falla con EPERM.
- Los carruseles salen como `element-N.png`: renombralos a
  `ceres_carrusel_<NN_tema>_NN.png`.

## Video
- Crudos y proxies no están en el repo: se reciben aparte, del responsable de la cuenta.
  Copiá los proxies a `remotion/public/proxies/` con el nombre que pide el código
  (`grep -r "proxies/" remotion/src`), o generalos desde los crudos (abajo).
- Crudos: nunca se pisan. Para editar se generan proxies 1080x1920 en
  `public/proxies/` (fuera del repo) con el ffmpeg del sistema, llamado
  directo:
  `ffmpeg -i crudo.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -c:v libx264 -crf 18 -an public/proxies/<nombre>.mp4`
   (no `npx remotion ffmpeg`, que es mínimo y en Windows corta en las comas).
- Usá los originales en alta si existen; los de WhatsApp solo si no hay otros.
- Si la fuente es de 60 fps, el proxy y la composición van a 60 fps.
- Las velocidades (acelerado, rampas) se pueden "hornear" en el proxy con
  `setpts`; ejemplo en el comentario de `src/ReelLanzamiento.tsx`.
- Todo mudo: sin música y sin efectos de sonido (composiciones con `musica: null`, sin `Audio`).

## Nombres y versiones
- `ceres_<formato>_<tema>.ext` (formato: story, post, reel, flyer, carrusel...).
  Variantes con sufijo: `_v4`, `_sin-nuevo`, `_B-foto-unica`.
- Nada se borra ni se pisa: el render reemplazado va a `_anterior/` al lado de
  donde estaba; en el código queda la composición vieja con su Id.
- Los renders no se suben al repo (`out/` está ignorado): se comparten aparte.
