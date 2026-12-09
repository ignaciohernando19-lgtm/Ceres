import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill, Img, staticFile, useVideoConfig } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";
import {
  Ambiente,
  CALMA,
  GuardaAnimada,
  LaurelCrece,
  MusicaDeFondo,
  RevelarTexto,
  SeparadorAnimado,
  useProgreso,
} from "./primitivas";

// MG01 · ¿Por qué Ceres? (16 s): diosa romana de los granos → cereal → diosa madre → masa madre
const centrado: React.CSSProperties = {
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  padding: "0 110px",
  gap: 36,
};

const Isotipo: React.FC = () => {
  const p = useProgreso(6, 1.6);
  return (
    <Img
      src={staticFile("marca/ceres_isotipo_terracota_transparente.png")}
      style={{
        width: 560,
        clipPath: `circle(${p * 75}% at 50% 60%)`,
        scale: 1.05 - 0.05 * p,
        marginBottom: 30,
      }}
    />
  );
};

export const MG01PorQueCeres: React.FC<{ readonly musica: string | null }> = ({ musica }) => {
  const { fps } = useVideoConfig();
  const fundido = linearTiming({ durationInFrames: 18, easing: CALMA });

  return (
    <AbsoluteFill>
      <Ambiente />
      <GuardaAnimada top={150} desde={0} />
      <GuardaAnimada top={1730} desde={0} />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={4.5 * fps}>
          <AbsoluteFill style={centrado}>
            <Isotipo />
            <RevelarTexto
              texto="Ceres fue la diosa romana"
              desde={24}
              style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 58, color: COLORS.marron }}
            />
            <RevelarTexto
              texto="de los granos y las cosechas"
              desde={40}
              style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 74, lineHeight: 1.15, color: COLORS.terracota }}
            />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fundido} />

        <TransitionSeries.Sequence durationInFrames={130}>
          <AbsoluteFill style={centrado}>
            <RevelarTexto
              texto="De su nombre viene la palabra"
              desde={6}
              style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 58, color: COLORS.marron }}
            />
            <RevelarTexto
              texto="CEREAL"
              desde={26}
              style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 168, letterSpacing: 10, color: COLORS.terracota }}
            />
            <SeparadorAnimado desde={44} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fundido} />

        <TransitionSeries.Sequence durationInFrames={130}>
          <AbsoluteFill style={centrado}>
            <LaurelCrece desde={4} />
            <RevelarTexto
              texto="Y también era"
              desde={14}
              style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 58, color: COLORS.marron }}
            />
            <RevelarTexto
              texto="una diosa madre"
              desde={30}
              style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 96, lineHeight: 1.15, color: COLORS.terracota }}
            />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fundido} />

        <TransitionSeries.Sequence durationInFrames={139}>
          <AbsoluteFill style={centrado}>
            <RevelarTexto
              texto="El grano y la madre:"
              desde={6}
              style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 64, color: COLORS.marron }}
            />
            <RevelarTexto
              texto="MASA MADRE"
              desde={30}
              escalonado={8}
              style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 128, lineHeight: 1.1, color: COLORS.terracota }}
            />
            <Cierre />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <MusicaDeFondo archivo={musica} />
    </AbsoluteFill>
  );
};

const Cierre: React.FC = () => {
  const p = useProgreso(66, 1);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 18,
        marginTop: 70,
        opacity: p,
        translate: `0px ${(1 - p) * 24}px`,
      }}
    >
      <Img src={staticFile("marca/ceres_logotipo_terracota_transparente.png")} style={{ width: 360 }} />
      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 36, color: COLORS.marron }}>
        @ceres_sabores
      </div>
    </div>
  );
};
