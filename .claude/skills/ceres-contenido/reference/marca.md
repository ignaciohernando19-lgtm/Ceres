# Marca

## Relato
Ceres es la diosa **romana** (no griega; su par griega es Deméter) de los
granos, las cosechas y diosa madre. El grano + la madre = masa madre.
Valores: artesanal, familia, calidad. Diferencial: masa y armado 100 %
artesanal y a mano, ingredientes naturales y frescos. La focaccia es el
producto distintivo.

## Paleta (`remotion/src/brand.ts` → `PALETA` y `COLORS`)
| Nombre | Hex | Uso |
| --- | --- | --- |
| Terracota Ceres | `#8B4D30` | Principal (tinta del logo) |
| Pergamino | `#F0D8B3` | Principal (fondo del logo) |
| Marrón Horno | `#4A2C1E` | Textos y fondos oscuros |
| Harina | `#F7EBD8` | Fondos claros |
| Ladrillo | `#A9502D` | Llamados a la acción, sellos de precio |
| Romero | `#6E6B3B` | Acento |

Las piezas viejas del Reel 01 usan un terracota previo (`#A0522D`): no reusarlo.

## Tipografías (`marca/Tipografias/`, licencia OFL; en Remotion vía `@remotion/google-fonts`)
- **Cinzel Bold**: títulos (`TITULO` en `brand.ts`).
- **Cormorant Garamond itálica**: bajadas (`BAJADA`).
- **Montserrat** (hasta 700): datos, precios, contacto (`TEXTO`).
- La palabra CERES del logo es lettering propio: no se reescribe con una fuente.

## Logo (`marca/Logo/`)
La diosa con corona de laurel y pala de pizzero con una pizza humeante,
dentro de un arco, sobre la palabra CERES.
- `00_Original/`: PNG 2000x2000 sobre Pergamino. De ahí salen todas las versiones.
- `Principal/` (completo), `Isotipo/` (solo la figura), `Logotipo/` (solo CERES),
  cada uno en terracota, marrón, crema, negro y blanco, con fondo transparente.
- `Redes/`: avatares 1080.
- En Remotion: `public/marca/` y `public/brand/`.
- No hay vector (SVG/AI) del logo. Para imprenta grande hay que pedirlo.

## Elementos (`marca/Elementos/`, SVG en terracota, marrón y crema)
Guarda griega, rama de laurel, separador con rombo y marco de story 1080x1920.
Se regeneran con `node remotion/scripts/generar-elementos.mjs` (escribe en
`marca/Elementos/` y `remotion/public/marca/`).

## Láminas (`marca/Laminas/`)
Paleta, tipografías y elementos. Salen de las Stills `Lamina-01-Paleta`,
`Lamina-02-Tipografias` y `Lamina-03-Elementos`.
