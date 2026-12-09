import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS, TEXTO } from "./brand";
import { CALMA } from "./motion/primitivas";

// Reel 06 "POV": crudos de WhatsApp del 02/12 (desenvolver la Focanesa + cortarla y abrirla).
// Edición sencilla: dos tomas a velocidad real, un corte seco, luz cálida suave, POV arriba y cierre corto.
const FPS = 30;
type Toma = { src: string; desde: number; segundos: number };
const TOMAS: Toma[] = [
  { src: "12-02_wa0082.mp4", desde: 1.2, segundos: 7.2 },
  { src: "12-02_wa0083.mp4", desde: 0, segundos: 8.6 },
];
const largos = TOMAS.map((t) => Math.round(t.segundos * FPS));
export const DURACION_REEL06 = largos.reduce((a, b) => a + b, 0);
const CIERRE = 48; // 1,6 s; antes el corte abierto queda limpio ~1 s

const HALO = "0 0 40px rgba(42,26,18,0.95), 0 0 18px rgba(42,26,18,0.85), 0 0 6px rgba(42,26,18,0.8), 0 2px 6px rgba(42,26,18,0.7)";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Plano: React.FC<{ t: Toma }> = ({ t }) => (
  <AbsoluteFill>
    <OffthreadVideo
      src={staticFile(`proxies/${t.src}`)}
      trimBefore={Math.round(t.desde * FPS)}
      muted
      style={{
        width: "100%", height: "100%", objectFit: "cover",
        filter: "sepia(0.14) saturate(1.12) contrast(1.04) brightness(1.03)",
      }}
    />
  </AbsoluteFill>
);

const Pov: React.FC = () => {
  const f = useCurrentFrame();
  const fin = DURACION_REEL06 - CIERRE;
  const op = interpolate(f, [0, fin - 10, fin], [1, 1, 0], { easing: CALMA, ...clamp });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 300, textAlign: "center" }}>
      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 64, lineHeight: 1.2, color: COLORS.crema, textShadow: HALO, opacity: op, padding: "0 90px" }}>
        pov: abrís la felicidad
      </div>
    </AbsoluteFill>
  );
};

const CierreCorto: React.FC = () => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, 12], [0, 1], { easing: CALMA, ...clamp });
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(42,26,18,0.45) 0%, rgba(42,26,18,0) 28%)" }} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 80 }}>
        <Img src={staticFile("marca/ceres_completo_crema_transparente.png")} style={{ width: 300, filter: "drop-shadow(0 0 30px rgba(42,26,18,0.8))", transform: `scale(${0.96 + 0.04 * op})` }} />
        <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 40, color: COLORS.crema, textShadow: HALO, marginTop: 4, letterSpacing: 1 }}>
          @ceres_sabores
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Fundido cruzado entre tomas: la toma siguiente entra encima en 0,5 s mientras la anterior sigue corriendo.
const FUNDIDO = 15;
const Fundido: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, FUNDIDO], [0, 1], { easing: CALMA, ...clamp });
  return <AbsoluteFill style={{ opacity: op }}>{children}</AbsoluteFill>;
};

export const ReelPOV: React.FC = () => {
  let desde = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {TOMAS.map((t, i) => {
        const s = (
          <Sequence key={i} from={desde} durationInFrames={largos[i] + (i < TOMAS.length - 1 ? FUNDIDO : 0)}>
            {i === 0 ? <Plano t={t} /> : <Fundido><Plano t={t} /></Fundido>}
          </Sequence>
        );
        desde += largos[i];
        return s;
      })}
      <Pov />
      <Sequence from={DURACION_REEL06 - CIERRE}>
        <CierreCorto />
      </Sequence>
    </AbsoluteFill>
  );
};
