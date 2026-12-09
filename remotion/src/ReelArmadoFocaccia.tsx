import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "./brand";
import { CALMA } from "./motion/primitivas";

// Reel 04 "Armado de una focaccia": velocidad real, fundidos breves, totalmente mudo (sin Audio ni Efecto).
const V01 = "proxies/11-05_01_armado-hundir-dedos-bandejas_41s.mp4";
const V02 = "proxies/11-05_02_armado-aceite-tomate-cebolla_242s.mp4";
const FPS = 30;
const FUNDIDO = 8;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const HALO = "0 0 40px rgba(42,26,18,0.9), 0 0 16px rgba(42,26,18,0.7), 0 2px 6px rgba(42,26,18,0.6)";

type Toma = { src: string; desde: number; segundos: number; rotulo?: string };
const TOMAS: Toma[] = [
  { src: V02, desde: 0.5, segundos: 2.8, rotulo: "Una focaccia,\na mano" }, // masa en las bandejas
  { src: V02, desde: 112.2, segundos: 3.2, rotulo: "Aceite" }, // chorro sobre la masa
  { src: V02, desde: 130.0, segundos: 2.8, rotulo: "Tomate" }, // tomates en la bandeja del medio
  { src: V02, desde: 160.0, segundos: 2.8, rotulo: "Cebolla" }, // cebolla morada
  { src: V02, desde: 211.6, segundos: 2.6 }, // tomate en la bandeja grande
  { src: V02, desde: 225.0, segundos: 2.6 }, // dos manos acomodan
  { src: V01, desde: 7.4, segundos: 2.0 }, // dedos hunden los ingredientes (sin llegar al movimiento de cámara del seg. 10)
];
const inicios = TOMAS.reduce<number[]>((a, t, i) => {
  a.push(i === 0 ? 0 : a[i - 1] + Math.round(TOMAS[i - 1].segundos * FPS));
  return a;
}, []);
const FIN = inicios[inicios.length - 1] + Math.round(TOMAS[TOMAS.length - 1].segundos * FPS);
export const DURACION_REEL04 = FIN + 150;

const Plano: React.FC<{ toma: Toma; primera: boolean; dur: number }> = ({ toma, primera, dur }) => {
  const f = useCurrentFrame();
  const entra = primera ? 1 : interpolate(f, [0, FUNDIDO], [0, 1], { easing: CALMA, ...clamp });
  const escala = interpolate(f, [0, dur + FUNDIDO], [1.02, 1.05], clamp);
  return (
    <AbsoluteFill style={{ opacity: entra, transform: `scale(${escala})`, filter: "saturate(1.05) contrast(0.97) brightness(1.02)" }}>
      <OffthreadVideo src={staticFile(toma.src)} trimBefore={Math.round(toma.desde * FPS)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </AbsoluteFill>
  );
};

const Rotulo: React.FC<{ texto: string; dur: number }> = ({ texto, dur }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [8, 22, dur - 12, dur], [0, 1, 1, 0], { easing: CALMA, ...clamp });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 300, textAlign: "center" }}>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 88, lineHeight: 1.12, letterSpacing: 2, width: 900, whiteSpace: "pre-line", color: COLORS.crema, textShadow: HALO, opacity: a, transform: `translateY(${(1 - a) * 14}px)` }}>
        {texto}
      </div>
    </AbsoluteFill>
  );
};

const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const aparece = (d: number) => interpolate(f, [d, d + 20], [0, 1], { easing: CALMA, ...clamp });
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pergamino, opacity: aparece(0), justifyContent: "center", alignItems: "center", textAlign: "center" }}>
      <Img src={staticFile("marca/ceres_completo_terracota_transparente.png")} style={{ width: 620, opacity: aparece(10) }} />
      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 70, color: COLORS.marron, marginTop: 18, opacity: aparece(22) }}>
        La focaccería de Necochea
      </div>
      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 56, color: COLORS.marron, marginTop: 70, opacity: aparece(36) }}>
        Encargá con anticipación
      </div>
      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 38, color: COLORS.terracota, marginTop: 22, opacity: aparece(36) }}>
        WhatsApp
      </div>
      <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 88, color: COLORS.terracota, opacity: aparece(36) }}>
        (223) 669-6933
      </div>
      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 46, color: COLORS.marron, marginTop: 26, opacity: aparece(44) }}>
        @ceres_sabores
      </div>
    </AbsoluteFill>
  );
};

export const ReelArmadoFocaccia: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
    {TOMAS.map((t, i) => {
      const dur = Math.round(t.segundos * FPS);
      // Cada plano sigue corriendo debajo del fundido del siguiente (y del cierre)
      return (
        <Sequence key={i} from={inicios[i]} durationInFrames={dur + FUNDIDO + (i === TOMAS.length - 1 ? 12 : 0)}>
          <Plano toma={t} primera={i === 0} dur={dur} />
        </Sequence>
      );
    })}
    {TOMAS.map((t, i) =>
      t.rotulo ? (
        <Sequence key={`r${i}`} from={inicios[i]} durationInFrames={Math.round(t.segundos * FPS)}>
          <Rotulo texto={t.rotulo} dur={Math.round(t.segundos * FPS)} />
        </Sequence>
      ) : null,
    )}
    <Sequence from={FIN}>
      <Cierre />
    </Sequence>
  </AbsoluteFill>
);
