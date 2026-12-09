import { Video } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "./brand";
import { fundidoSuave } from "./components/FundidoSuave";
import { Rotulo } from "./components/Rotulo";
import { TituloGancho } from "./components/TituloGancho";
import { ZoomLento } from "./components/ZoomLento";
import { MusicaDeFondo } from "./motion/primitivas";
import { Cierre } from "./scenes/Cierre";

// Reel 02 — "Así nace tu focaccia": dedos en la masa → ingredientes → horno → mesa → contacto.
// Mismo estilo que el Reel 01 B (publicado): rótulos solo texto, fundidos lentos, zoom suave, con música.

const Foto: React.FC<{ readonly src: string }> = ({ src }) => (
  <ZoomLento>
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </ZoomLento>
);

export const ReelFocaccia: React.FC<{ readonly musica: string | null }> = ({ musica }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fundido = linearTiming({ durationInFrames: 0.8 * fps, easing: Easing.inOut(Easing.cubic) });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
      <TransitionSeries name="Tomas">
        <TransitionSeries.Sequence name="Gancho: dedos en la masa" premountFor={1.5 * fps} durationInFrames={4.5 * fps}>
          <ZoomLento>
            <Video name="Hundir dedos" src={staticFile("proxies/10-03_01_focaccia-hundir-dedos_9s.mp4")} muted />
          </ZoomLento>
          <TituloGancho name="Título" antetitulo="Así nace" titulo="tu focaccia" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fundidoSuave()} timing={fundido} />

        <TransitionSeries.Sequence name="A mano" premountFor={1.5 * fps} durationInFrames={4 * fps}>
          <ZoomLento>
            <Video
              name="Hundir dedos (segunda parte)"
              src={staticFile("proxies/10-03_01_focaccia-hundir-dedos_9s.mp4")}
              trimBefore={4.6 * fps}
              muted
            />
          </ZoomLento>
          <Rotulo name="Rótulo a mano" variante="texto" from={0.8 * fps}>
            Hundida a mano
          </Rotulo>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fundidoSuave()} timing={fundido} />

        <TransitionSeries.Sequence name="Ingredientes" premountFor={1.5 * fps} durationInFrames={4 * fps}>
          <Foto src="fotos/foc-cruda.jpg" />
          <Rotulo name="Rótulo ingredientes" variante="texto" from={0.8 * fps}>
            Cebolla, tomate y romero
          </Rotulo>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fundidoSuave()} timing={fundido} />

        <TransitionSeries.Sequence name="Horneada" premountFor={1.5 * fps} durationInFrames={3.5 * fps}>
          <Foto src="fotos/foc-horneada.jpg" />
          <Rotulo name="Rótulo horno" variante="texto" from={0.8 * fps}>
            Directo del horno
          </Rotulo>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fundidoSuave()} timing={fundido} />

        <TransitionSeries.Sequence name="Detalle" premountFor={1.5 * fps} durationInFrames={3.5 * fps}>
          <Foto src="fotos/foc-detalle.jpg" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fundidoSuave()} timing={fundido} />

        <TransitionSeries.Sequence name="En la mesa" premountFor={1.5 * fps} durationInFrames={4 * fps}>
          <Foto src="fotos/foc-mesa.jpg" />
          <Rotulo name="Rótulo mesa" variante="texto" from={0.8 * fps}>
            Para compartir
          </Rotulo>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fundidoSuave()}
          timing={linearTiming({ durationInFrames: 1 * fps, easing: Easing.inOut(Easing.cubic) })}
        />

        <TransitionSeries.Sequence name="Cierre" premountFor={1.5 * fps} durationInFrames={5.5 * fps}>
          <Cierre
            name="Placa de contacto"
            telefono="(223) 669-6933"
            instagram="@ceres_sabores"
            zona="Necochea · Quequén"
            style={{
              backgroundColor: COLORS.pergamino,
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Viñeta suave sobre las tomas (no sobre la placa final). Las fotos ya son cálidas: sin velo de color. */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(30,15,8,0.5) 100%)",
          opacity: interpolate(frame, [18.5 * fps, 19.5 * fps], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      <MusicaDeFondo archivo={musica} />
    </AbsoluteFill>
  );
};
