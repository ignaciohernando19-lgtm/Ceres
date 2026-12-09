# Productos y precios

Precios públicos del menú. Antes de reusar un precio, confirmalo con el
responsable de la cuenta (los de octubre 2026 están **a confirmar**; el de la
Focanesa está confirmado).

| Producto | Detalle | Precio |
| --- | --- | --- |
| **Focanesa** (nuevo, 30/11/2026) | Sándwich de focaccia con milanesa, rúcula, mozzarella, tomate y alioli | **$12.000** (confirmado) |
| Focaccia | Cebolla morada, tomate cherry y romero | $10.000 (oct-2026, a confirmar) |
| Focaccia con panceta | Idem, con panceta | $12.000 (oct-2026, a confirmar) |
| Focaccias individuales | Porción para una persona. Con panceta / sin panceta | $5.500 / $5.000 (a confirmar) |
| Prepizza clásica | Con salsa de tomate triturado | $3.000 (oct-2026, a confirmar) |

## Menú vigente: v4 (desde 30/11/2026)
Orden: **Focanesa, Focaccia, Individuales, Prepizza**.
- Fija: `Story-Menu-Precios-v4` (con sello "NUEVO" en la Focanesa) y
  `Story-Menu-Precios-v4-SinNuevo` (prop `nuevo: false`).
- Animada (17 s, muda): `MG07C-MenuAnimado-v4` y `MG07C-MenuAnimado-v4-SinNuevo`.
- Los precios van por props (`preciosFocaccia`, `preciosFocanesa`,
  `preciosIndividuales`, `preciosPrepizza`): si cambian, cambialos en las
  cuatro composiciones de `Root.tsx` o pasalos con `--props`.
- Las v3 y anteriores no tienen la Focanesa: no se reusan.

## Promos
Las promos sin fecha quedan fijas en el menú. Promos ya hechas (precio a
confirmar si se repiten):
- Fin de semana: 2 prepizzas + 1 focaccia $15.000 (`MG08-PromoFinDeSemana`;
  días, fechas y precio siempre por props).
- 1 focaccia individual con panceta + 1 grande sin panceta $13.000 (sin fecha).
- Día de la Madre: 2 focaccias (1 con panceta + 1 sin) $17.000.

## Fotos (`remotion/public/fotos/`)
Solo fotos propias. Focanesa: `focanesa-playa.jpg` y `focanesa-playa-b.jpg`.
Focaccia entera: `foc-superclasico-entera.jpg`. Proceso de prepizza:
`paso1-bollos.jpg` a `paso4-horno.jpg`, `pre-*.jpg`. Para fotos nuevas,
reducilas a menos de 3000 px de lado antes de sumarlas.
