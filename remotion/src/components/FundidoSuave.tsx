import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { AbsoluteFill, interpolate } from "remotion";

// Fundido encadenado con desenfoque y un zoom que se asienta: transición lenta, "chill"
const FundidoSuavePresentation = ({
  children,
  presentationDirection,
  presentationProgress,
}: TransitionPresentationComponentProps<Record<string, never>>) => {
  if (presentationDirection === "exiting") {
    return (
      <AbsoluteFill
        style={{
          filter: `blur(${interpolate(presentationProgress, [0, 1], [0, 5])}px)`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        opacity: presentationProgress,
        scale: interpolate(presentationProgress, [0, 1], [1.06, 1]),
        filter: `blur(${interpolate(presentationProgress, [0, 1], [6, 0])}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const fundidoSuave = (): TransitionPresentation<Record<string, never>> => ({
  component: FundidoSuavePresentation,
  props: {},
});
