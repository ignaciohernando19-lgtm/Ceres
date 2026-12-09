import type React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, TITULO } from "../brand";

export type VarianteRotulo = "recuadro" | "texto";

// "recuadro": cartel terracota con doble filete, como el "Encargá con anticipación" de las stories.
// "texto": solo la palabra, en crema con sombra suave para leerse sobre el video.
const RotuloInner = ({
  children,
  variante = "recuadro",
  style,
}: {
  readonly children: React.ReactNode;
  readonly variante?: VarianteRotulo;
  readonly style?: React.CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 0.7 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 380,
        display: "flex",
        justifyContent: "center",
        ...style,
      }}
    >
      {variante === "recuadro" ? (
        <div
          style={{
            backgroundColor: COLORS.terracota,
            color: COLORS.crema,
            fontFamily: TITULO,
            fontWeight: 700,
            fontSize: 56,
            letterSpacing: 2,
            padding: "20px 48px",
            border: `3px solid ${COLORS.crema}`,
            outline: `3px solid ${COLORS.terracota}`,
            boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
            opacity,
            translate: interpolate(frame, [0, 1.1 * fps], ["0px 30px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {children}
        </div>
      ) : (
        <div
          style={{
            color: COLORS.crema,
            fontFamily: TITULO,
            fontWeight: 700,
            fontSize: 80,
            textAlign: "center",
            textShadow:
              "0 2px 6px rgba(20,10,5,0.65), 0 8px 40px rgba(20,10,5,0.6)",
            // Halo difuso detrás de las letras: da lectura sobre fotos claras sin verse como recuadro
            padding: "70px 140px",
            background:
              "radial-gradient(ellipse at center, rgba(25,12,6,0.5) 0%, rgba(25,12,6,0.28) 45%, rgba(25,12,6,0) 72%)",
            opacity,
            // Las letras se van acomodando despacio: entrada tranquila, sin saltos
            letterSpacing: interpolate(frame, [0, 1.6 * fps], [14, 4], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export const Rotulo = Interactive.create({
  Component: RotuloInner,
  layout: "none",
  schema: {
    ...Interactive.childrenSchema,
  },
});
