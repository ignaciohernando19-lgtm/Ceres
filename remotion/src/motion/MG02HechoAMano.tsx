import { Video } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";
import { CALMA, MusicaDeFondo, RevelarTexto, SeparadorAnimado, useProgreso } from "./primitivas";

// MG02 · Hecho a mano (14 s): manos en la masa de fondo + "Sin máquinas. Sin apuro. Con las manos."

// Frase que aparece palabra por palabra y se despide con un fundido lento al final de su tramo
const Frase: React.FC<{ readonly texto: string; readonly duracion: number; readonly estilo: React.CSSProperties }> = ({
  texto,
  duracion,
  estilo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const salida = interpolate(frame, [duracion - 0.6 * fps, duracion], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CALMA,
  });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 110px", opacity: salida }}>
      <RevelarTexto texto={texto} desde={0} style={estilo} />
    </AbsoluteFill>
  );
};

const frase: React.CSSProperties = {
  fontFamily: TITULO,
  fontWeight: 700,
  fontSize: 104,
  lineHeight: 1.1,
  color: COLORS.crema,
  textShadow: "0 4px 30px rgba(20,10,5,0.55)",
};

export const MG02HechoAMano: React.FC<{ readonly musica: string | null }> = ({ musica }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={7.5 * fps} premountFor={fps}>
          <Video
            src={staticFile("proxies/10-21_05_estirar-palmas-lateral_20s.mp4")}
            trimBefore={1 * fps}
            muted
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 24, easing: CALMA })}
        />
        <TransitionSeries.Sequence durationInFrames={7.3 * fps} premountFor={fps}>
          <Video
            src={staticFile("proxies/10-21_02_abrir-bollo-con-dedos-cenital_12s.mp4")}
            trimBefore={3.5 * fps}
            muted
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Velo cálido para que el texto crema se lea sobre la cocina */}
      <AbsoluteFill style={{ backgroundColor: "#C9782F", mixBlendMode: "soft-light", opacity: 0.4 }} />
      <AbsoluteFill style={{ backgroundColor: "rgba(42,26,18,0.42)" }} />

      <Sequence from={0.5 * fps} durationInFrames={2.9 * fps}>
        <Frase texto="Sin máquinas." duracion={2.9 * fps} estilo={frase} />
      </Sequence>
      <Sequence from={3.4 * fps} durationInFrames={2.9 * fps}>
        <Frase texto="Sin apuro." duracion={2.9 * fps} estilo={frase} />
      </Sequence>
      <Sequence from={6.3 * fps} durationInFrames={3.2 * fps}>
        <Frase texto="Con las manos." duracion={3.2 * fps} estilo={frase} />
      </Sequence>
      <Sequence from={9.2 * fps}>
        <VeloFinal />
      </Sequence>
      <Sequence from={9.6 * fps}>
        <Final />
      </Sequence>

      <MusicaDeFondo archivo={musica} />
    </AbsoluteFill>
  );
};

// Oscurece el video para la placa final, donde hay más texto chico
const VeloFinal: React.FC = () => {
  const p = useProgreso(0, 1);
  return <AbsoluteFill style={{ backgroundColor: "rgba(42,26,18,0.45)", opacity: p }} />;
};

const Final: React.FC = () => {
  const logo = useProgreso(18, 1.2);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 34, padding: "0 110px" }}>
      <RevelarTexto texto="100 % artesanal" desde={0} style={{ ...frase, fontSize: 92 }} />
      <SeparadorAnimado desde={12} color={COLORS.crema} />
      <div style={{ opacity: logo, translate: `0px ${(1 - logo) * 24}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <Img src={staticFile("marca/ceres_completo_crema_transparente.png")} style={{ width: 300 }} />
        <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 50, color: COLORS.crema }}>
          Encargá con anticipación
        </div>
        <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 40, color: COLORS.crema }}>(223) 669-6933</div>
      </div>
    </AbsoluteFill>
  );
};
