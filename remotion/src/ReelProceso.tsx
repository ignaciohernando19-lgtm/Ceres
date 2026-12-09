import { Video } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import {
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./brand";
import { fundidoSuave } from "./components/FundidoSuave";
import { Rotulo, type VarianteRotulo } from "./components/Rotulo";
import { TituloGancho } from "./components/TituloGancho";
import { ZoomLento } from "./components/ZoomLento";
import { Cierre } from "./scenes/Cierre";

// Reel 01 — "Así nace tu prepizza": del bollo al horno, cierre con contacto.
// Ritmo tranquilo: tomas a velocidad real, fundidos lentos y zoom suave.
// Los videos van muteados: la música se suma en Instagram al publicar.
export const ReelProceso = ({
  rotulos,
}: {
  readonly rotulos: VarianteRotulo;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <TransitionSeries name="Tomas">
        <TransitionSeries.Sequence name="Gancho: masa en el aire" premountFor={1.5 * fps} durationInFrames={4.5 * fps}>
          <ZoomLento>
            <Video
              name="Estirar en el aire"
              src={staticFile("proxies/10-21_06_estirar-en-el-aire_7s.mp4")}
              muted
            />
          </ZoomLento>
          <TituloGancho name="Título" antetitulo="Así nace" titulo="tu prepizza" />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fundidoSuave()}
          timing={linearTiming({ durationInFrames: 0.8 * fps, easing: Easing.inOut(Easing.cubic) })}
        />

        <TransitionSeries.Sequence name="Bollos levados" premountFor={1.5 * fps} durationInFrames={3.5 * fps}>
          <ZoomLento>
            <Video
              name="Bollos en táper"
              src={staticFile("proxies/10-09_02_bollos-levados-en-taper_11s.mp4")}
              trimBefore={1.5 * fps}
              muted
            />
          </ZoomLento>
          <Rotulo name="Rótulo masa madre" variante={rotulos} from={0.8 * fps}>
            Masa madre
          </Rotulo>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fundidoSuave()}
          timing={linearTiming({ durationInFrames: 0.8 * fps, easing: Easing.inOut(Easing.cubic) })}
        />

        <TransitionSeries.Sequence name="Abrir el bollo" premountFor={1.5 * fps} durationInFrames={4.5 * fps}>
          <ZoomLento>
            <Video
              name="Abrir con dedos"
              src={staticFile("proxies/10-21_02_abrir-bollo-con-dedos-cenital_12s.mp4")}
              trimBefore={3.5 * fps}
              muted
            />
          </ZoomLento>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fundidoSuave()}
          timing={linearTiming({ durationInFrames: 0.8 * fps, easing: Easing.inOut(Easing.cubic) })}
        />

        <TransitionSeries.Sequence name="Estirado" premountFor={1.5 * fps} durationInFrames={4.5 * fps}>
          <ZoomLento>
            <Video
              name="Estirar con palmas"
              src={staticFile("proxies/10-21_05_estirar-palmas-lateral_20s.mp4")}
              trimBefore={1 * fps}
              muted
            />
          </ZoomLento>
          <Rotulo name="Rótulo a mano" variante={rotulos} from={0.8 * fps}>
            Estirada a mano
          </Rotulo>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fundidoSuave()}
          timing={linearTiming({ durationInFrames: 0.8 * fps, easing: Easing.inOut(Easing.cubic) })}
        />

        <TransitionSeries.Sequence name="Salsa" premountFor={1.5 * fps} durationInFrames={5.5 * fps}>
          <ZoomLento>
            <Video
              name="Salsa cenital"
              src={staticFile("proxies/10-21_07_salsa-de-tomate-cenital_35s.mp4")}
              trimBefore={2.5 * fps}
              muted
            />
          </ZoomLento>
          <Rotulo name="Rótulo salsa" variante={rotulos} from={0.8 * fps}>
            Salsa de tomate
          </Rotulo>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fundidoSuave()}
          timing={linearTiming({ durationInFrames: 0.8 * fps, easing: Easing.inOut(Easing.cubic) })}
        />

        <TransitionSeries.Sequence name="Sale del horno" premountFor={1.5 * fps} durationInFrames={5.5 * fps}>
          <ZoomLento>
            <Video
              name="Prepizza del horno"
              src={staticFile("proxies/10-21_11_prepizza-saliendo-del-horno_8s.mp4")}
              trimBefore={0.8 * fps}
              muted
            />
          </ZoomLento>
          <Rotulo name="Rótulo lista" variante={rotulos} from={1.5 * fps}>
            Lista para tu mesa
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

      {/* Corrección cálida + viñeta sobre las tomas de cocina; se apaga durante el fundido al cierre */}
      <Sequence name="Look cálido" premountFor={1.5 * fps} durationInFrames={24 * fps}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#C9782F",
            mixBlendMode: "soft-light",
            opacity: interpolate(frame, [23 * fps, 24 * fps], [0.35, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(30,15,8,0.55) 100%)",
            opacity: interpolate(frame, [23 * fps, 24 * fps], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
      </Sequence>
    </>
  );
};
