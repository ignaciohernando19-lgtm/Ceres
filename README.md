# Ceres · contenido

Todo lo necesario para hacer el contenido de redes de **Ceres** (focaccias y
prepizzas con masa madre, Necochea y Quequén): la skill con las reglas de
marca y de trabajo, el proyecto Remotion con el que se arman las piezas y los
archivos de marca.

## Qué hay

| Carpeta | Qué tiene |
| --- | --- |
| `.claude/skills/ceres-contenido/` | La skill: `SKILL.md` + `reference/` (marca, voz, productos, formatos, proceso, reglas). Empezá por acá. |
| `.claude/agents/` | Agentes de ejemplo (cuenta, video, diseño) para trabajar con Claude Code. |
| `remotion/` | Proyecto Remotion: `src/` (composiciones), `public/` (fotos, logos, elementos). |
| `marca/` | Logo y sus versiones, tipografías (OFL), elementos gráficos en SVG y láminas de marca. |

No están en el repo: videos crudos, proxies de video, exportados, `node_modules`
ni `out`. Ver "Videos" más abajo.

## Requisitos

- Node 20.19+ o 22.13+ (o 24+).
- FFmpeg completo en el PATH (para proxies y cortes; el que trae Remotion es mínimo).
- Opcional: Claude Code, para usar la skill y los agentes.

## Instalar y abrir

```
cd remotion
npm i
npm run dev        # abre Remotion Studio en http://localhost:3000
```

## Renderizar

Desde `remotion/`:

```
# placa o story fija
npx remotion still Story-Menu-Precios-v4 out/ceres_story_menu-precios_v4.png

# video
npx remotion render MG07C-MenuAnimado-v4 out/ceres_story_menu-animado_v4.mp4 --crf=18

# carrusel (una PNG por placa)
npx remotion render Carrusel-02-NuestraCarta out/carrusel-02 --sequence --image-format=png

# con props que pisan las de Root.tsx (precios, fechas)
npx remotion still Story-Menu-Precios-v4 out/menu.png --props=props.json
```

- Si el Studio está abierto, pasá `--port=3123` (u otro libre) al render.
- El JSON de `--props` va en UTF-8 **sin BOM**.
- En Windows, `npx` corta los argumentos en las comas: llamá a ffmpeg directo.
- No trabajes el repo dentro de OneDrive/Dropbox: los archivos sincronizados
  hacen fallar el render con EPERM.

## Videos

Los reels (`Reel*`, `MG02`) leen videos de `remotion/public/proxies/`, que no
se suben (pesan cientos de MB). Los crudos y los proxies se reciben aparte, del
responsable de la cuenta. Copiá los proxies a `remotion/public/proxies/` o
generalos desde los crudos, en 1080x1920 y con el nombre que espera el código
(`grep -r "proxies/" remotion/src`):

```
ffmpeg -i crudo.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -c:v libx264 -crf 18 -an public/proxies/<nombre>.mp4
```

Si la fuente es de 60 fps, mantenela a 60 (no agregues `-r 30`).

## Cómo colaborar

- Una rama por pieza: `pieza/<formato>-<tema>` (ej. `pieza/reel-focanesa`).
  Commit al terminar cada versión y Pull Request a `main`.
- Nada se pisa: una pieza reemplazada queda en el código con otro Id o se
  mueve a `_anterior/`.
- **Nada se publica sin la aprobación del responsable de la cuenta.** Las piezas
  se renderizan, se muestran y recién ahí se suben.
- Los renders no van al repo: se comparten por fuera.
