import type React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BAJADA, COLORS, TITULO } from "../brand";

// Título de los primeros segundos, arriba, sobre un degradé oscuro para que se lea
const TituloGanchoInner = ({
  antetitulo,
  titulo,
  style,
}: {
  readonly antetitulo: string;
  readonly titulo: string;
  readonly style?: React.CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        paddingTop: 230,
        paddingBottom: 220,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background:
          "linear-gradient(180deg, rgba(42,26,18,0.85) 0%, rgba(42,26,18,0.55) 60%, rgba(42,26,18,0) 100%)",
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: BAJADA,
          fontWeight: 600,
          fontSize: 64,
          color: COLORS.pergamino,
          opacity: interpolate(frame, [0.2 * fps, 0.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {antetitulo}
      </div>
      <div
        style={{
          fontFamily: TITULO,
          fontWeight: 700,
          fontSize: 118,
          lineHeight: 1.05,
          color: COLORS.crema,
          textAlign: "center",
          textShadow: "0 6px 30px rgba(0,0,0,0.5)",
          opacity: interpolate(frame, [0.6 * fps, 1.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0.6 * fps, 2 * fps], [1.08, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        {titulo}
      </div>
    </div>
  );
};

export const TituloGancho = Interactive.create({
  Component: TituloGanchoInner,
  layout: "none",
  schema: {
    antetitulo: { type: "string", default: "", description: "Antetítulo" },
    titulo: { type: "string", default: "", description: "Título" },
  },
});
