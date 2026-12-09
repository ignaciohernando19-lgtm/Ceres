# Formatos y composiciones

## Medidas y zonas seguras
| Formato | Medida | Zona segura |
| --- | --- | --- |
| Feed (placa, carrusel, flyer) | 1080x1350 | Lo importante dentro del recorte 3:4 de la grilla del perfil: ~70 px libres a cada lado. |
| Story / reel | 1080x1920 | Nada importante en los 250 px de arriba ni de abajo (interfaz de Instagram). |
| Láminas | 1920x1080 | — |
| Banner web | 1220x120 y 300x150 | — |

## Estilos
- **Placas y flyers**: la foto es la protagonista (grande, a sangre o en arco);
  el texto chico cuando se pide. Fondo Pergamino o Harina, o foto con texto en
  crema y sombra. Precio en sello Ladrillo. Elementos de marca con medida (guarda,
  laurel, separador): uno o dos por pieza, no todos.
- **Carruseles**: contenido en `remotion/src/carruseles/datos.ts` (una línea por
  placa); diseño en `Placa.tsx`. Tipos de placa: `portada`, `texto`, `foto`,
  `lista`, `precio`, `cierre`, `contraste` (arriba una queja entre comillas,
  abajo la foto), `impacto` y `comparacion` (texto grande sobre foto a sangre).
- **Reels de producto**: tomas reales, mudos, texto sin recuadro con halo
  oscuro difuso (constante `HALO` en los reels; `Rotulo` variante `texto`).
  Fundidos suaves entre tomas (`components/FundidoSuave.tsx`). Cierre corto
  con el logo sobre Pergamino. Ver las reglas de edición en `reglas-de-nacho.md`.
- **Motion (MG)**: 13 a 18 s, ritmo calmo con la curva `CALMA` y las piezas de
  `src/motion/primitivas.tsx` (`RevelarTexto`, `GuardaAnimada`, `LaurelCrece`,
  `SeparadorAnimado`, `Ambiente`).
- **Menú**: arcos de 200x240 con foto, nombre en Cinzel, precios en Montserrat.

## Catálogo de composiciones (`remotion/src/Root.tsx`)

### Reels (1080x1920, necesitan proxies en `public/proxies/`)
| Id | Qué es |
| --- | --- |
| `Reel05-Lanzamiento` / `Reel05B-Lanzamiento` | Focanesa: una sola toma continua, acelerada con rampa a velocidad real en el corte. 60 fps. Referencia de "sin cortes". |
| `Reel06-POV` | POV: desenvolver y cortar la Focanesa, dos tomas a velocidad real, fundido de 0,5 s. |
| `Reel04-ArmadoFocaccia` | Armado de una focaccia a velocidad real con fundidos breves. |
| `Reel04B-TimelapseFocaccia` | Armado acelerado (time-lapse) y corte a la horneada. |
| `Reel03C-ArteDeHacerPizza` | Prepizza con cortes en la acción, sin cámara lenta. |
| `Reel03-ArteDeLaMasa`, `Reel03B-ArteDeHacerPizza` | Versiones previas del estirado (con cámara lenta: no repetir ese recurso). |
| `Reel02-AsiNaceTuFocaccia` | Proceso de la focaccia, 24 s. |
| `Reel01-*` | Descartado. No se usa. |

### Motion (1080x1920)
| Id | Qué es |
| --- | --- |
| `MG01-PorQueCeres` | ¿Por qué Ceres? (16 s) |
| `MG02-HechoAMano` | Hecho a mano (14 s, usa un proxy) |
| `MG03-ComoPedir` | Cómo pedir (15 s) |
| `MG04-NuestraFocaccia` | Nuestra focaccia (15 s) |
| `MG05-PasoAPaso` | Paso a paso (16 s) |
| `MG06-EncargosAbiertos` | Encargos abiertos, plantilla semanal (prop `dias`) |
| `MG07C-MenuAnimado-v4` / `-SinNuevo` | **Menú animado vigente** (17 s) |
| `MG07-MenuAnimado`, `MG07B-MenuAnimado-v3` | Menús viejos: no reusar |
| `MG08-PromoFinDeSemana` / `MG08B-...-FotoUnica` | Promo de fin de semana (12 s; la fija es el frame 359). Pasar siempre `dias`, `fechas` y `precio` por props: las defaults tienen fechas viejas. |
| `MG09-NovedadIndividuales` | Novedad focaccias individuales |
| `MG10-Superclasico` | Promo de partido (histórica; no repetir nombres de torneos) |

### Stills
| Id | Medida | Qué es |
| --- | --- | --- |
| `Story-Menu-Precios-v4` / `-SinNuevo` | 1080x1920 | **Menú fijo vigente** |
| `Story-Menu-Precios`, `-v3` | 1080x1920 | Menús viejos: no reusar |
| `Flyer-FocanesaPlaya-Feed-A/B`, `-Story-A/B` | feed / story | Focanesa en la playa, dos opciones |
| `Flyer-Individuales-Feed/Story` | feed / story | Focaccias individuales |
| `Flyer-PromoCombo-*`, `-PromoComboB-*`, `-PromoComboLluvia-*` | feed / story | Promo combo (prop `precio`) |
| `Flyer-PromoBienvenida-Story`, `Flyer-FinalHoy-Story` | story | Promos puntuales |
| `Flyer-Superclasico-*`, `Escudo-*` | — | Históricos con escudos: **no usar** |
| `Lamina-01-Paleta`, `-02-Tipografias`, `-03-Elementos` | 1920x1080 | Láminas de marca |
| `Banner-Web-1220x120`, `Banner-Web-300x150` | — | Banners web |
| `Carrusel-01-PorQueCeres` ... `Carrusel-10-NoTeSolucionaLaVida` | 1080x1350 | Los 10 carruseles del feed (se renderizan con `--sequence`) |
