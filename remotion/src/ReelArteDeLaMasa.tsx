import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "./brand";
import { CALMA } from "./motion/primitivas";
import { Efecto } from "./motion/sonidos";

// Reel 03 "El arte de estirar la masa" (v2): crudos del 31/10. Arranca directo en el estiramiento;
// la cámara lenta va solo en los tramos nítidos (revisados frame a frame); cierre sobre pergamino.
const FADE = 9; // fundido corto entre tomas (frames)

type Toma = { src: string; desde: number; segundos: number; velocidad: number };
const TOMAS: Toma[] = [
  { src: "10-31_04_levantar-y-estirar-masa_18s.mp4", desde: 6.4, segundos: 1.4, velocidad: 1 },
  { src: "10-31_04_levantar-y-estirar-masa_18s.mp4", desde: 8.6, segundos: 2.0, velocidad: 0.5 },
  { src: "10-31_06_abrir-disco-con-palmas_35s.mp4", desde: 18.6, segundos: 1.5, velocidad: 1 },
  { src: "10-31_01_masa-colgando-se-estira_13s.mp4", desde: 8.4, segundos: 2.4, velocidad: 0.5 },
  { src: "10-31_06_abrir-disco-con-palmas_35s.mp4", desde: 20.4, segundos: 2.0, velocidad: 0.6 },
];
const FPS = 30;
const inicios = TOMAS.reduce<number[]>((acc, t, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + Math.round(TOMAS[i - 1].segundos * FPS) - FADE);
  return acc;
}, []);
const FIN_TOMAS = inicios[inicios.length - 1] + Math.round(TOMAS[TOMAS.length - 1].segundos * FPS);
export const CIERRE_DESDE = FIN_TOMAS - 20;
export const DURACION_REEL03 = CIERRE_DESDE + 90;

const HALO = "0 0 40px rgba(42,26,18,0.9), 0 0 16px rgba(42,26,18,0.7), 0 2px 6px rgba(42,26,18,0.6)";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Plano: React.FC<{ t: Toma; largo: number; primero: boolean }> = ({ t, largo, primero }) => {
  const f = useCurrentFrame();
  const op = primero ? 1 : interpolate(f, [0, FADE], [0, 1], clamp);
  const zoom = interpolate(f, [0, largo], [1.04, 1.1], { easing: CALMA });
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <OffthreadVideo
        src={staticFile(`proxies/${t.src}`)}
        trimBefore={Math.round(t.desde * FPS)}
        playbackRate={t.velocidad}
        muted
        style={{
          width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})`,
          filter: "sepia(0.18) saturate(1.08) contrast(0.95) brightness(1.02)",
        }}
      />
    </AbsoluteFill>
  );
};

const Texto: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 9, 150, 170], [0, 1, 1, 0], { easing: CALMA, ...clamp });
  const b = interpolate(f, [18, 40, 150, 170], [0, 1, 1, 0], { easing: CALMA, ...clamp });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 420, textAlign: "center" }}>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 84, lineHeight: 1.12, color: COLORS.crema, textShadow: HALO, opacity: a, transform: `translateY(${(1 - a) * 12}px)`, letterSpacing: 2 }}>
        El arte de<br />estirar la masa
      </div>
      <div style={{ fontFamily: BAJADA, fontWeight: 600, fontSize: 60, color: COLORS.pergamino, textShadow: HALO, opacity: b, marginTop: 22 }}>
        Masa madre, a mano.
      </div>
    </AbsoluteFill>
  );
};

// Cierre sobre el pergamino de la marca (fondo opaco: no se transparenta el video)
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

export const ReelArteDeLaMasa: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
    {TOMAS.map((t, i) => {
      const largo = Math.round(t.segundos * FPS) + (i === TOMAS.length - 1 ? 30 : 0);
      return (
        <Sequence key={i} from={inicios[i]} durationInFrames={largo}>
          <Plano t={t} largo={largo} primero={i === 0} />
        </Sequence>
      );
    })}
    {/* viñeta leve */}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(30,18,10,0.45) 100%)" }} />
    <Sequence from={0} durationInFrames={175}>
      <Texto />
    </Sequence>
    <Sequence from={CIERRE_DESDE}>
      <Cierre />
    </Sequence>
    <Efecto sonido="soplo" en={inicios[1]} volumen={0.3} />
    <Efecto sonido="campana" en={CIERRE_DESDE + 12} volumen={0.45} />
  </AbsoluteFill>
);
