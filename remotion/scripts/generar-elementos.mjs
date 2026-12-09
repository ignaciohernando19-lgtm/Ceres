// Genera los elementos gráficos de Ceres en SVG (vectoriales) en dos lugares:
//   marca/Elementos/  -> para diseño (Canva, Illustrator, Figma)
//   remotion/public/marca/ -> para usarlos en videos y exportar PNG
// Uso: node scripts/generar-elementos.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const destinos = [join(raiz, "marca", "Elementos"), join(raiz, "remotion", "public", "marca")];

const COLORES = { terracota: "#8B4D30", crema: "#F0D8B3", marron: "#4A2C1E" };
const r = (n) => Math.round(n * 100) / 100;

// Guarda griega (meandro): línea de base continua con espirales cuadradas
const guarda = (color, unidades = 12) => {
  const u = 40;
  const w = u * unidades;
  let d = `M0 38 H${w} M0 2 H${w}`;
  for (let i = 0; i < unidades; i++) {
    const x = i * u;
    d += ` M${x + 4} 38 V8 H${x + 34} V32 H${x + 12} V16 H${x + 26} V26 H${x + 19}`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 0 ${w + 4} 40" width="${w + 4}" height="40">
  <path d="${d}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="square"/>
</svg>`;
};

// Rama de laurel / olivo: tallo curvo con hojas alternadas que se achican hacia la punta
const hoja = "M0 0 C10 -8 32 -8 46 0 C32 8 10 8 0 0 Z";
const laurel = (color) => {
  const p0 = [20, 74], p1 = [210, 30], p2 = [400, 58];
  const punto = (t) => [
    (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
    (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
  ];
  const angulo = (t) => {
    const dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
    const dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  };
  // Hojas alternadas (una arriba, otra abajo, desfasadas), abiertas hacia la punta
  let hojas = "";
  const n = 14;
  for (let i = 0; i < n; i++) {
    const t = 0.08 + (i / n) * 0.86;
    const [x, y] = punto(t);
    const lado = i % 2 === 0 ? -1 : 1;
    const esc = r(1.1 - (i / n) * 0.4);
    hojas += `\n    <path d="${hoja}" transform="translate(${r(x)} ${r(y)}) rotate(${r(angulo(t) + lado * 48)}) scale(${esc})"/>`;
  }
  const [xf, yf] = punto(1);
  hojas += `\n    <path d="${hoja}" transform="translate(${r(xf - 10)} ${r(yf)}) rotate(${r(angulo(1) - 4)}) scale(0.7)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 110" width="440" height="110">
  <path d="M${p0.join(" ")} Q${p1.join(" ")} ${p2.join(" ")}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
  <g fill="${color}">${hojas}
  </g>
</svg>`;
};

// Separador: filete fino con rombo central (como en el folleto A5)
const separador = (color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 20" width="400" height="20">
  <path d="M0 10 H180 M220 10 H400" stroke="${color}" stroke-width="2"/>
  <path d="M200 3 L207 10 L200 17 L193 10 Z" fill="${color}"/>
</svg>`;

// Marco de doble filete para stories (1080x1920)
const marcoStory = (color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">
  <rect x="44" y="44" width="992" height="1832" fill="none" stroke="${color}" stroke-width="4"/>
  <rect x="60" y="60" width="960" height="1800" fill="none" stroke="${color}" stroke-width="1.5"/>
</svg>`;

const elementos = {
  guarda_griega: guarda,
  rama_laurel: laurel,
  separador_rombo: separador,
  marco_story_1080x1920: marcoStory,
};

for (const dir of destinos) mkdirSync(dir, { recursive: true });
for (const [nombre, fn] of Object.entries(elementos)) {
  for (const [colorNombre, hex] of Object.entries(COLORES)) {
    const archivo = `ceres_${nombre}_${colorNombre}.svg`;
    for (const dir of destinos) writeFileSync(join(dir, archivo), fn(hex));
  }
}
console.log(`Listo: ${Object.keys(elementos).length * Object.keys(COLORES).length} SVG en ${destinos.length} carpetas`);
