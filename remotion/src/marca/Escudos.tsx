import type React from "react";
import { TITULO } from "../brand";

// Escudos de Boca y River redibujados en la identidad de Ceres: trazo lineal doble
// (como el logo), rayado de grabado en el cuerpo y banda en Terracota/Ladrillo.
// `progreso` (0..1) permite animarlos: dibuja los contornos y después aparecen relleno y siglas.
export type EscudoProps = {
  readonly size?: number; // ancho en px (alto = size * 1.2)
  readonly tinta?: string; // contornos y siglas
  readonly banda?: string; // color de la banda
  readonly fondo?: string; // color "papel" detrás de las siglas
  readonly progreso?: number;
};

const C = { terracota: "#8B4D30", horno: "#4A2C1E", ladrillo: "#A9502D", pergamino: "#F0D8B3" };
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const trazo = (p: number) => (p >= 1 ? {} : { pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - clamp(p) });

const Rayado: React.FC<{ id: string; color: string; angulo: number }> = ({ id, color, angulo }) => (
  <pattern id={id} width={9} height={9} patternUnits="userSpaceOnUse" patternTransform={`rotate(${angulo})`}>
    <line x1={0} y1={0} x2={0} y2={9} stroke={color} strokeWidth={2.2} />
  </pattern>
);

// ---------- BOCA ----------
const BOCA_EXT = "M30,62 L70,22 Q135,58 200,52 Q265,58 330,22 L370,62 L366,190 Q356,370 200,462 Q44,370 34,190 Z";
const BOCA_INT = "M52,74 L74,50 Q136,80 200,74 Q264,80 326,50 L348,74 L344,190 Q334,352 200,436 Q66,352 56,190 Z";

export const EscudoBoca: React.FC<EscudoProps> = ({ size = 400, tinta = C.horno, banda = C.terracota, fondo = C.pergamino, progreso = 1 }) => {
  const pLinea = clamp(progreso / 0.6);
  const pRelleno = clamp((progreso - 0.45) / 0.35);
  const pTexto = clamp((progreso - 0.7) / 0.3);
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 400 480" fill="none">
      <defs>
        <Rayado id="boca-rayado" color={tinta} angulo={45} />
        <clipPath id="boca-clip"><path d={BOCA_INT} /></clipPath>
      </defs>
      <path d={BOCA_EXT} fill={fondo} opacity={pRelleno} />
      <g clipPath="url(#boca-clip)" opacity={pRelleno}>
        <rect x={0} y={0} width={400} height={480} fill="url(#boca-rayado)" opacity={0.55} />
        <rect x={0} y={178} width={400} height={104} fill={banda} />
        <line x1={0} y1={170} x2={400} y2={170} stroke={tinta} strokeWidth={3} />
        <line x1={0} y1={290} x2={400} y2={290} stroke={tinta} strokeWidth={3} />
      </g>
      <path d={BOCA_EXT} stroke={tinta} strokeWidth={9} strokeLinejoin="round" {...trazo(pLinea)} />
      <path d={BOCA_INT} stroke={tinta} strokeWidth={3.5} strokeLinejoin="round" {...trazo(pLinea)} />
      <text x={200} y={258} textAnchor="middle" fontFamily={TITULO} fontWeight={700} fontSize={80} letterSpacing={6} fill={fondo} opacity={pTexto}>
        CABJ
      </text>
    </svg>
  );
};

// ---------- RIVER ----------
const RIVER_EXT = "M14,96 L98,14 Q200,52 302,14 L386,96 L376,118 Q352,170 346,268 Q330,412 200,470 Q70,412 54,268 Q48,170 24,118 Z";
const RIVER_INT = "M38,100 L102,38 Q200,72 298,38 L362,100 L354,118 Q332,172 326,268 Q312,394 200,446 Q88,394 74,268 Q68,172 46,118 Z";
const RIVER_BANDA = "M410,40 L340,0 L-10,520 L60,560 Z"; // diagonal de arriba a la derecha hacia abajo a la izquierda

export const EscudoRiver: React.FC<EscudoProps> = ({ size = 400, tinta = C.horno, banda = C.ladrillo, fondo = C.pergamino, progreso = 1 }) => {
  const pLinea = clamp(progreso / 0.6);
  const pRelleno = clamp((progreso - 0.45) / 0.35);
  const pTexto = clamp((progreso - 0.7) / 0.3);
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 400 480" fill="none">
      <defs>
        <Rayado id="river-rayado" color={banda} angulo={-34} />
        <clipPath id="river-clip"><path d={RIVER_INT} /></clipPath>
      </defs>
      <path d={RIVER_EXT} fill={fondo} opacity={pRelleno} />
      <g clipPath="url(#river-clip)" opacity={pRelleno}>
        <path d={RIVER_BANDA} fill={banda} />
        <path d={RIVER_BANDA} fill="none" stroke={tinta} strokeWidth={3} />
        <circle cx={200} cy={250} r={112} fill={fondo} />
        <circle cx={200} cy={250} r={92} fill={tinta} />
      </g>
      <path d={RIVER_EXT} stroke={tinta} strokeWidth={9} strokeLinejoin="round" {...trazo(pLinea)} />
      <path d={RIVER_INT} stroke={tinta} strokeWidth={3.5} strokeLinejoin="round" {...trazo(pLinea)} />
      <circle cx={200} cy={250} r={104} stroke={tinta} strokeWidth={6} {...trazo(pLinea)} />
      <circle cx={200} cy={250} r={92} stroke={tinta} strokeWidth={2} {...trazo(pLinea)} />
      <text x={200} y={269} textAnchor="middle" fontFamily={TITULO} fontWeight={700} fontSize={54} letterSpacing={1} fill={fondo} opacity={pTexto}>
        CARP
      </text>
    </svg>
  );
};

// ---------- RIVER B ----------
// Otra idea: sin círculo. Banda diagonal de esquina a esquina (arriba a la derecha → abajo a la
// izquierda) con las siglas CARP escritas sobre la banda, como el escudo real; resto con rayado de grabado.
const RB_CY = 212; // centro óptico (más arriba que el geométrico por la punta de abajo)
const RB_DIR = [0.62, -0.785];
const RB_NOR = [0.785, 0.62];
const rbPunto = (t: number, n: number) => `${200 + RB_DIR[0] * t + RB_NOR[0] * n},${RB_CY + RB_DIR[1] * t + RB_NOR[1] * n}`;
const RB_BANDA = `M${rbPunto(420, -66)} L${rbPunto(420, 66)} L${rbPunto(-420, 66)} L${rbPunto(-420, -66)} Z`;
const RB_ANG = (Math.atan2(RB_DIR[1], RB_DIR[0]) * 180) / Math.PI;

export const EscudoRiverB: React.FC<EscudoProps> = ({ size = 400, tinta = C.horno, banda = C.ladrillo, fondo = C.pergamino, progreso = 1 }) => {
  const pLinea = clamp(progreso / 0.6);
  const pRelleno = clamp((progreso - 0.45) / 0.35);
  const pTexto = clamp((progreso - 0.7) / 0.3);
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 400 480" fill="none">
      <defs>
        <Rayado id="riverb-rayado" color={tinta} angulo={45} />
        <clipPath id="riverb-clip"><path d={RIVER_INT} /></clipPath>
      </defs>
      <path d={RIVER_EXT} fill={fondo} opacity={pRelleno} />
      <g clipPath="url(#riverb-clip)" opacity={pRelleno}>
        <rect x={0} y={0} width={400} height={480} fill="url(#riverb-rayado)" opacity={0.55} />
        <path d={`M${rbPunto(420, -78)} L${rbPunto(-420, -78)} L${rbPunto(-420, 78)} L${rbPunto(420, 78)} Z`} fill={fondo} />
        <path d={RB_BANDA} fill={banda} />
        <line x1={+rbPunto(420, -78).split(",")[0]} y1={+rbPunto(420, -78).split(",")[1]} x2={+rbPunto(-420, -78).split(",")[0]} y2={+rbPunto(-420, -78).split(",")[1]} stroke={tinta} strokeWidth={3} />
        <line x1={+rbPunto(420, 78).split(",")[0]} y1={+rbPunto(420, 78).split(",")[1]} x2={+rbPunto(-420, 78).split(",")[0]} y2={+rbPunto(-420, 78).split(",")[1]} stroke={tinta} strokeWidth={3} />
      </g>
      <path d={RIVER_EXT} stroke={tinta} strokeWidth={9} strokeLinejoin="round" {...trazo(pLinea)} />
      <path d={RIVER_INT} stroke={tinta} strokeWidth={3.5} strokeLinejoin="round" {...trazo(pLinea)} />
      <text x={200} y={RB_CY} dy={28} textAnchor="middle" transform={`rotate(${RB_ANG} 200 ${RB_CY})`} fontFamily={TITULO} fontWeight={700} fontSize={80} letterSpacing={6} fill={fondo} opacity={pTexto}>
        CARP
      </text>
    </svg>
  );
};

// Stills de exportación (fondo transparente)
export const EscudoSolo: React.FC<{ readonly club: "boca" | "river" | "riverB" }> = ({ club }) => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    {club === "boca" ? <EscudoBoca size={1000} /> : club === "riverB" ? <EscudoRiverB size={1000} /> : <EscudoRiver size={1000} />}
  </div>
);
