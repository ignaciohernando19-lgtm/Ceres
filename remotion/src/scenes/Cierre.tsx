import {
  Easing,
  Img,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BAJADA, COLORS, TITULO } from "../brand";
import { GuardaGriega } from "../components/GuardaGriega";

// Placa final: logo + llamado a la acción + contacto
const CierreInner = ({
  telefono,
  instagram,
  zona,
}: {
  readonly telefono: string;
  readonly instagram: string;
  readonly zona: string;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <GuardaGriega
        color={COLORS.terracota}
        style={{ position: "absolute", top: 70, left: 0, opacity: 0.85 }}
      />
      <GuardaGriega
        color={COLORS.terracota}
        style={{ position: "absolute", bottom: 70, left: 0, opacity: 0.85 }}
      />

      <Img
        src={staticFile("marca/ceres_completo_terracota_transparente.png")}
        style={{
          width: 680,
          marginTop: -60,
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 1.2 * fps], [0.9, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      />

      <div
        style={{
          fontFamily: BAJADA,
          fontWeight: 600,
          fontSize: 54,
          color: COLORS.marron,
          marginTop: 24,
          opacity: interpolate(frame, [0.5 * fps, 1 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Prepizzas y focaccias con masa madre
      </div>

      <div
        style={{
          marginTop: 70,
          backgroundColor: COLORS.terracota,
          color: COLORS.crema,
          fontFamily: TITULO,
          fontWeight: 700,
          fontSize: 50,
          padding: "20px 44px",
          border: `3px solid ${COLORS.crema}`,
          outline: `3px solid ${COLORS.terracota}`,
          opacity: interpolate(frame, [0.9 * fps, 1.3 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(
            frame,
            [0.9 * fps, 1.4 * fps],
            ["0px 30px", "0px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            },
          ),
        }}
      >
        Encargá con anticipación
      </div>

      <div
        style={{
          marginTop: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          fontFamily: TITULO,
          fontWeight: 600,
          color: COLORS.marron,
          opacity: interpolate(frame, [1.4 * fps, 1.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ fontSize: 34, letterSpacing: 6, color: COLORS.terracota }}>
          PEDIDOS POR WHATSAPP
        </div>
        <div style={{ fontSize: 76 }}>{telefono}</div>
        <div style={{ fontSize: 46, marginTop: 14 }}>{instagram}</div>
        <div
          style={{
            fontFamily: BAJADA,
            fontSize: 44,
            marginTop: 14,
            color: COLORS.terracota,
          }}
        >
          {zona}
        </div>
      </div>
    </>
  );
};

export const Cierre = Interactive.create({
  Component: CierreInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
    telefono: { type: "string", default: "", description: "Teléfono" },
    instagram: { type: "string", default: "", description: "Instagram" },
    zona: { type: "string", default: "", description: "Zona" },
  },
});
