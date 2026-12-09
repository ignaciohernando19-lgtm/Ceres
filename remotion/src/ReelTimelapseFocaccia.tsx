import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS, TEXTO, TITULO } from "./brand";
import { CALMA } from "./motion/primitivas";

// Reel 04B "Time-lapse": la focaccia se arma sola y corte seco a la horneada. Totalmente mudo.
const V01 = "proxies/11-05_01_armado-hundir-dedos-bandejas_41s.mp4";
const V02 = "proxies/11-05_02_armado-aceite-tomate-cebolla_242s.mp4";
const FPS = 30;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const HALO = "0 0 40px rgba(42,26,18,0.9), 0 0 16px rgba(42,26,18,0.7), 0 2px 6px rgba(42,26,18,0.6)";

// Corrido a 11x; solo cambia el encuadre, de corte seco, siguiendo a las manos entre bandejas.
// El salto de cámara queda fuera: se corta de mano a mano (183,4 a 212) y el cambio de encuadre lo disimula.
type Encuadre = { zoom: number; origen: string };
const GENERAL: Encuadre = { zoom: 1, origen: "50% 50%" };
const ARRIBA: Encuadre = { zoom: 1.5, origen: "50% 0%" };
const MEDIO: Encuadre = { zoom: 1.35, origen: "50% 30%" };
const GRANDE: Encuadre = { zoom: 1.22, origen: "50% 85%" };
type Tramo = { src: string; desde: number; hasta: number; velocidad: number; encuadre: Encuadre };
const tramo = (desde: number, hasta: number, encuadre: Encuadre): Tramo => ({ src: V02, desde, hasta, velocidad: 11, encuadre });
const TRAMOS: Tramo[] = [
  tramo(0.5, 30, GENERAL), // masa pelada
  tramo(30, 60, ARRIBA), // cebolla, bandeja de arriba
  tramo(60, 92, ARRIBA), // tomate
  tramo(92, 112, GENERAL),
  tramo(112, 122, GRANDE), // aceite
  tramo(122, 150, MEDIO), // tomate, bandeja del medio
  tramo(150, 163, GENERAL),
  tramo(163, 175, MEDIO), // cebolla
  tramo(175, 183.4, GRANDE),
  tramo(212, 226, GENERAL),
  tramo(226, 240, GRANDE), // tomate, bandeja grande
  { src: V01, desde: 0, hasta: 9.4, velocidad: 8, encuadre: { zoom: 1.05, origen: "50% 70%" } }, // dedos hundiendo
];
const durTramo = (t: Tramo) => Math.round(((t.hasta - t.desde) / t.velocidad) * FPS);
const inicios = TRAMOS.reduce<number[]>((a, t, i) => {
  a.push(i === 0 ? 0 : a[i - 1] + durTramo(TRAMOS[i - 1]));
  return a;
}, []);
const FIN_LAPSE = inicios[inicios.length - 1] + durTramo(TRAMOS[TRAMOS.length - 1]);
const REMATE = 45; // horneada sola
const CIERRE = 60; // logo y contacto sobre la misma imagen
export const DURACION_REEL04B = FIN_LAPSE + REMATE + CIERRE;

const Lapse: React.FC<{ tramo: Tramo; dur: number }> = ({ tramo, dur }) => {
  const f = useCurrentFrame();
  const escala = interpolate(f, [0, dur], [tramo.encuadre.zoom, tramo.encuadre.zoom + 0.03], clamp);
  return (
    <AbsoluteFill style={{ transform: `scale(${escala})`, transformOrigin: tramo.encuadre.origen, filter: "saturate(1.05) contrast(0.97) brightness(1.02)" }}>
      <OffthreadVideo src={staticFile(tramo.src)} trimBefore={Math.round(tramo.desde * FPS)} playbackRate={tramo.velocidad} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </AbsoluteFill>
  );
};

const Horneada: React.FC = () => {
  const f = useCurrentFrame();
  const escala = interpolate(f, [0, REMATE + CIERRE], [1.03, 1.1], clamp);
  return (
    <AbsoluteFill>
      <Img src={staticFile("fotos/foc-horneada.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${escala})` }} />
      <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(42,26,18,0.55) 0%, rgba(42,26,18,0) 30%)" }} />
    </AbsoluteFill>
  );
};

const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const a = (d: number) => interpolate(f, [d, d + 8], [0, 1], { easing: CALMA, ...clamp });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", textAlign: "center", paddingBottom: 300 }}>
      <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(42,26,18,0) 38%, rgba(42,26,18,0.82) 62%, rgba(42,26,18,0.9) 100%)", opacity: a(0) }} />
      <Img src={staticFile("marca/ceres_completo_crema_transparente.png")} style={{ width: 420, position: "relative", opacity: a(0) }} />
      <div style={{ position: "relative", fontFamily: TEXTO, fontWeight: 700, fontSize: 66, color: COLORS.crema, marginTop: 14, textShadow: HALO, opacity: a(4) }}>WhatsApp (223) 669-6933</div>
      <div style={{ position: "relative", fontFamily: TEXTO, fontWeight: 600, fontSize: 54, color: COLORS.crema, marginTop: 12, textShadow: HALO, opacity: a(4) }}>@ceres_sabores</div>
    </AbsoluteFill>
  );
};

export const ReelTimelapseFocaccia: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
    {TRAMOS.map((t, i) => (
      <Sequence key={i} from={inicios[i]} durationInFrames={durTramo(t)}>
        <Lapse tramo={t} dur={durTramo(t)} />
      </Sequence>
    ))}
    <Sequence from={FIN_LAPSE}>
      <Horneada />
    </Sequence>
    <Sequence from={FIN_LAPSE + REMATE}>
      <Cierre />
    </Sequence>
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 200, textAlign: "center" }}>
      <div style={{ fontFamily: TITULO, fontWeight: 700, whiteSpace: "pre-line", fontSize: 112, lineHeight: 1.1, letterSpacing: 2, color: COLORS.crema, textShadow: HALO }}>
        De la masa{"\n"}a tu mesa
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
