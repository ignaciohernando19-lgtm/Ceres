import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS, TEXTO, TITULO } from "./brand";
import { CALMA } from "./motion/primitivas";
import { Efecto } from "./motion/sonidos";

// Reel 03C "El arte de hacer pizza": sin cámara lenta. El ritmo lo dan los cortes secos (tomas de 1,2 a 1,6 s, todo a 0,9x)
// en el momento de la acción, con el proceso en orden. Material: crudo 06 (cenital) + el golpe del crudo 01 (lateral).
const V06 = "proxies/10-31_06_abrir-disco-con-palmas_35s.mp4";
const V01 = "proxies/10-31_01_masa-colgando-se-estira_13s.mp4";
const FPS = 30;
type Toma = { src: string; desde: number; segundos: number; velocidad: number };
const TOMAS: Toma[] = [
  { src: V06, desde: 3.0, segundos: 1.2, velocidad: 0.9 }, // manos sobre el bollo
  { src: V06, desde: 4.8, segundos: 1.2, velocidad: 0.9 }, // aprieta el bollo
  { src: V06, desde: 6.0, segundos: 1.6, velocidad: 0.9 }, // palmas abren la masa
  { src: V06, desde: 7.6, segundos: 1.2, velocidad: 0.9 }, // tira de la masa
  { src: V01, desde: 6.4, segundos: 1.6, velocidad: 0.9 }, // levanta y cae contra la mesada
  { src: V01, desde: 8.6, segundos: 1.2, velocidad: 0.9 }, // la masa cuelga y golpea
  { src: V06, desde: 20.4, segundos: 1.4, velocidad: 0.9 }, // palma sobre el disco
  { src: V06, desde: 21.7, segundos: 1.2, velocidad: 0.9 }, // dedos tiran del borde (detalle)
  { src: V06, desde: 23.7, segundos: 1.4, velocidad: 0.9 }, // estira el borde
  { src: V06, desde: 25.0, segundos: 1.6, velocidad: 0.9 }, // disco terminado (sigue bajo el cierre)
];
const inicios = TOMAS.reduce<number[]>((a, t, i) => {
  a.push(i === 0 ? 0 : a[i - 1] + Math.round(TOMAS[i - 1].segundos * FPS));
  return a;
}, []);
const FIN = inicios[inicios.length - 1] + Math.round(TOMAS[TOMAS.length - 1].segundos * FPS);
export const CIERRE_DESDE_03C = FIN - 12;
export const DURACION_REEL03C = CIERRE_DESDE_03C + 90;

const HALO = "0 0 40px rgba(42,26,18,0.9), 0 0 16px rgba(42,26,18,0.7), 0 2px 6px rgba(42,26,18,0.6)";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Titulo: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 9, 140, 158], [0, 1, 1, 0], { easing: CALMA, ...clamp });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 300, textAlign: "center" }}>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 92, lineHeight: 1.1, color: COLORS.crema, textShadow: HALO, opacity: a, letterSpacing: 3 }}>
        El arte de<br />estirar la masa
      </div>
    </AbsoluteFill>
  );
};

const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const fondo = interpolate(f, [0, 16], [0, 1], { easing: CALMA, ...clamp });
  const logo = interpolate(f, [12, 34], [0, 1], { easing: CALMA, ...clamp });
  const arroba = interpolate(f, [20, 40], [0, 1], { easing: CALMA, ...clamp });
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pergamino, opacity: fondo, justifyContent: "center", alignItems: "center" }}>
      <Img src={staticFile("marca/ceres_completo_terracota_transparente.png")} style={{ width: 600, opacity: logo, transform: `scale(${0.96 + 0.04 * logo})` }} />
      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 60, color: COLORS.terracota, opacity: arroba, marginTop: 28, letterSpacing: 1 }}>
        @ceres_sabores
      </div>
    </AbsoluteFill>
  );
};

export const ReelArteDeHacerPizzaC: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
    {TOMAS.map((t, i) => (
      <Sequence key={i} from={inicios[i]} durationInFrames={Math.round(t.segundos * FPS)}>
        <AbsoluteFill style={{ transform: "scale(1.08)", filter: "sepia(0.2) saturate(1.06) contrast(0.94) brightness(1.03)" }}>
          <OffthreadVideo src={staticFile(t.src)} trimBefore={Math.round(t.desde * FPS)} playbackRate={t.velocidad} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </AbsoluteFill>
      </Sequence>
    ))}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(30,18,10,0.5) 100%)" }} />
    <Sequence from={0} durationInFrames={160}>
      <Titulo />
    </Sequence>
    <Sequence from={CIERRE_DESDE_03C}>
      <Cierre />
    </Sequence>
    <Efecto sonido="tic" en={inicios[4] + 30} volumen={0.4} />
    <Efecto sonido="tic" en={inicios[5] + 7} volumen={0.3} />
    <Efecto sonido="campana" en={CIERRE_DESDE_03C + 12} volumen={0.45} />
  </AbsoluteFill>
);
