import { Audio } from "@remotion/media";
import type React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../brand";

// Identidad de movimiento de Ceres: calma y elegancia.
// Una sola curva para casi todo, tres duraciones y una entrada: palabra que sube desde una máscara.
export const CALMA = Easing.bezier(0.4, 0, 0.2, 1);
export const DURACION = { corta: 0.6, media: 1, larga: 1.6 };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Progreso 0→1 de una animación que arranca en `desde` (frames) y dura `segundos`
export const useProgreso = (desde: number, segundos: number = DURACION.media) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return interpolate(frame, [desde, desde + segundos * fps], [0, 1], { ...clamp, easing: CALMA });
};

// Texto que entra palabra por palabra, cada una subiendo desde su propia máscara
export const RevelarTexto: React.FC<{
  readonly texto: string;
  readonly desde?: number;
  readonly escalonado?: number;
  readonly style?: React.CSSProperties;
}> = ({ texto, desde = 0, escalonado = 4, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palabras = texto.split(" ");

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: "0.26em",
        textAlign: "center",
        ...style,
      }}
    >
      {palabras.map((palabra, i) => {
        const p = interpolate(
          frame,
          [desde + i * escalonado, desde + i * escalonado + DURACION.media * fps],
          [0, 1],
          { ...clamp, easing: CALMA },
        );
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingBottom: "0.14em" }}>
            <span style={{ display: "inline-block", translate: `0px ${(1 - p) * 105}%`, opacity: p }}>
              {palabra}
            </span>
          </span>
        );
      })}
    </div>
  );
};

// Fondo pergamino con partículas de harina que flotan muy despacio (capa ambiente)
export const Ambiente: React.FC<{ readonly fondo?: string; readonly particulas?: string }> = ({
  fondo = COLORS.pergamino,
  particulas = "#8B4D30",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: fondo }}>
      {Array.from({ length: 22 }, (_, i) => {
        const x = random(`x-${i}`) * width;
        const y0 = random(`y-${i}`) * height;
        const velocidad = 0.25 + random(`v-${i}`) * 0.45;
        const tam = 3 + random(`t-${i}`) * 5;
        const y = (((y0 - frame * velocidad) % height) + height) % height;
        const vaiven = Math.sin(frame / 40 + i) * 12;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + vaiven,
              top: y,
              width: tam,
              height: tam,
              borderRadius: "50%",
              backgroundColor: particulas,
              opacity: 0.12 + random(`o-${i}`) * 0.14,
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(74,44,30,0.18) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// Guarda griega que se abre desde el centro hacia los costados
export const GuardaAnimada: React.FC<{
  readonly top: number;
  readonly desde?: number;
  readonly color?: "terracota" | "crema";
  readonly left?: number;
  readonly width?: number;
}> = ({ top, desde = 0, color = "terracota", left = 90, width = 900 }) => {
  const p = useProgreso(desde, DURACION.larga);
  const cierre = 50 - 50 * p;
  return (
    <Img
      src={staticFile(`marca/ceres_guarda_griega_${color}.svg`)}
      style={{
        position: "absolute",
        top,
        left,
        width,
        opacity: 0.85,
        clipPath: `inset(0% ${cierre}% 0% ${cierre}%)`,
      }}
    />
  );
};

// Rama de laurel que crece de izquierda a derecha
export const LaurelCrece: React.FC<{
  readonly desde?: number;
  readonly color?: "terracota" | "crema";
  readonly style?: React.CSSProperties;
}> = ({ desde = 0, color = "terracota", style }) => {
  const p = useProgreso(desde, DURACION.larga);
  return (
    <Img
      src={staticFile(`marca/ceres_rama_laurel_${color}.svg`)}
      style={{ width: 520, clipPath: `inset(0% ${100 - 100 * p}% 0% 0%)`, ...style }}
    />
  );
};

// Separador (filete + rombo) que se dibuja desde el centro
export const SeparadorAnimado: React.FC<{ readonly desde?: number; readonly color?: string }> = ({
  desde = 0,
  color = COLORS.terracota,
}) => {
  const p = useProgreso(desde, DURACION.media);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{ height: 2, width: 200 * p, backgroundColor: color }} />
      <div style={{ width: 14, height: 14, backgroundColor: color, rotate: "45deg", scale: p }} />
      <div style={{ height: 2, width: 200 * p, backgroundColor: color }} />
    </div>
  );
};

// Música de fondo con entrada y salida suaves. Sin archivo, el video queda mudo.
export const MusicaDeFondo: React.FC<{ readonly archivo: string | null; readonly volumen?: number }> = ({
  archivo,
  volumen = 0.7,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  if (!archivo) return null;
  return (
    <Audio
      src={staticFile(archivo)}
      volume={interpolate(
        frame,
        [0, 1 * fps, durationInFrames - 1.5 * fps, durationInFrames - 1],
        [0, volumen, volumen, 0],
        clamp,
      )}
    />
  );
};
