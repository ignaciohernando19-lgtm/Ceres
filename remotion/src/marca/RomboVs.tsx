import type React from "react";
import { TITULO } from "../brand";

// Rombo "VS" del Superclásico. Dibujado en SVG para que el texto quede centrado exacto
// (centro geométrico del rombo, sin tracking, con un ajuste óptico de la línea base de Cinzel).
// `s` = lado del cuadrado antes de girarlo (el rombo ocupa s * 1.414 + el filete exterior).
export const RomboVs: React.FC<{
  readonly s: number;
  readonly relleno?: string;
  readonly filete?: string;
  readonly letra?: string;
  readonly opacidad?: number;
}> = ({ s, relleno = "#A9502D", filete = "#8B4D30", letra = "#F7EBD8", opacidad = 1 }) => {
  const d = s * Math.SQRT2; // diagonal del rombo
  const m = 12; // margen para el filete exterior
  const W = d + m * 2;
  const c = W / 2;
  const r = d / 2;
  const r2 = r + 9;
  const rombo = (k: number) => `M${c},${c - k} L${c + k},${c} L${c},${c + k} L${c - k},${c} Z`;
  const fs = s * 0.5;
  return (
    <svg width={W} height={W} viewBox={`0 0 ${W} ${W}`} style={{ display: "block", opacity: opacidad }}>
      <path d={rombo(r2)} fill="none" stroke={filete} strokeWidth={2} />
      <path d={rombo(r)} fill={relleno} />
      <text x={c} y={c} dy={fs * 0.35} textAnchor="middle" fontFamily={TITULO} fontWeight={700} fontSize={fs} fill={letra}>
        VS
      </text>
    </svg>
  );
};
