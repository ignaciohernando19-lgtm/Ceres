import type React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

// Acercamiento muy lento sobre la toma, para que el plano nunca quede quieto
export const ZoomLento: React.FC<{
  readonly children: React.ReactNode;
  readonly hasta?: number;
}> = ({ children, hasta = 1.07 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        scale: interpolate(frame, [0, 6 * fps], [1, hasta], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
