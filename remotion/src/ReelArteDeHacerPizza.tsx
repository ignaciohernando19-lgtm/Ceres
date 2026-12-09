import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS, TEXTO, TITULO } from "./brand";
import { CALMA } from "./motion/primitivas";
import { Efecto } from "./motion/sonidos";

// Reel 03B "El arte de hacer pizza": un solo crudo (31/10, VID_20261031_162337, cenital).
// Idea distinta al Reel 03: arranca en un detalle y abre (zoom continuo 1,8 → 1,05 en toda la pieza),
// cortes secos y rampas de velocidad (normal → lenta) solo en los tramos nítidos.
const SRC = "proxies/10-31_06_abrir-disco-con-palmas_35s.mp4";
const FPS = 30;
type Tramo = { desde: number; segundos: number; velocidad: number; src?: string };
const TRAMOS: Tramo[] = [
  { desde: 3.0, segundos: 1.0, velocidad: 1 }, // manos sobre el bollo
  { desde: 6.0, segundos: 2.0, velocidad: 0.5 }, // palmas abren la masa
  { desde: 6.4, segundos: 3.0, velocidad: 0.45, src: "proxies/10-31_01_masa-colgando-se-estira_13s.mp4" }, // la masa se levanta y cae contra la mesada (otro crudo, vista lateral)
  { desde: 20.4, segundos: 1.0, velocidad: 1 }, // palma sobre el disco
  { desde: 23.7, segundos: 2.0, velocidad: 0.5 }, // dedos estiran el borde
  { desde: 25.0, segundos: 1.4, velocidad: 1 }, // disco abierto (sigue bajo el cierre)
];
const inicios = TRAMOS.reduce<number[]>((a, t, i) => {
  a.push(i === 0 ? 0 : a[i - 1] + Math.round(TRAMOS[i - 1].segundos * FPS));
  return a;
}, []);
const FIN = inicios[inicios.length - 1] + Math.round(TRAMOS[TRAMOS.length - 1].segundos * FPS);
export const CIERRE_DESDE_03B = FIN - 18;
export const DURACION_REEL03B = CIERRE_DESDE_03B + 90;

const HALO = "0 0 40px rgba(42,26,18,0.9), 0 0 16px rgba(42,26,18,0.7), 0 2px 6px rgba(42,26,18,0.6)";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Titulo: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 9, 165, 185], [0, 1, 1, 0], { easing: CALMA, ...clamp });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 300, textAlign: "center" }}>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 92, lineHeight: 1.1, color: COLORS.crema, textShadow: HALO, opacity: a, letterSpacing: 3 }}>
        El arte de<br />hacer pizza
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

export const ReelArteDeHacerPizza: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, FIN], [1.8, 1.05], { easing: CALMA, ...clamp });
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, filter: "sepia(0.2) saturate(1.06) contrast(0.94) brightness(1.03)" }}>
        {TRAMOS.map((t, i) => (
          <Sequence key={i} from={inicios[i]} durationInFrames={Math.round(t.segundos * FPS)}>
            <OffthreadVideo src={staticFile(t.src ?? SRC)} trimBefore={Math.round(t.desde * FPS)} playbackRate={t.velocidad} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Sequence>
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(30,18,10,0.5) 100%)" }} />
      <Sequence from={0} durationInFrames={190}>
        <Titulo />
      </Sequence>
      <Sequence from={CIERRE_DESDE_03B}>
        <Cierre />
      </Sequence>
      <Efecto sonido="soplo" en={inicios[1]} volumen={0.3} />
      <Efecto sonido="tic" en={inicios[2] + 40} volumen={0.4} />
      <Efecto sonido="soplo" en={inicios[4]} volumen={0.25} />
      <Efecto sonido="campana" en={CIERRE_DESDE_03B + 12} volumen={0.45} />
    </AbsoluteFill>
  );
};
