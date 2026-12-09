import type React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";
import { Ambiente, CALMA, GuardaAnimada, MusicaDeFondo, RevelarTexto, SeparadorAnimado, useProgreso } from "./primitivas";
import { Efecto } from "./sonidos";

// MG09 · Novedad: focaccias individuales (10 s), flyer animado para stories y estados de WhatsApp.
// La foto es horizontal y de baja resolución: arco con encuadre cerrado y paneo lento, sin acercar de más.

type Precio = { readonly etiqueta: string; readonly valor: string };

const Entra: React.FC<{ readonly desde: number; readonly children: React.ReactNode; readonly style?: React.CSSProperties }> = ({
  desde,
  children,
  style,
}) => {
  const p = useProgreso(desde, 0.8);
  return <div style={{ opacity: p, translate: `0px ${(1 - p) * 22}px`, ...style }}>{children}</div>;
};

const ArcoPaneo: React.FC<{ readonly src: string; readonly desde: number }> = ({ src, desde }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const marco = useProgreso(desde, 1);
  const foto = useProgreso(desde + 6, 1.2);
  const t = { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: CALMA } as const;
  return (
    <div
      style={{
        position: "absolute",
        top: 190,
        left: 220,
        width: 640,
        height: 740,
        borderRadius: "320px 320px 0 0",
        overflow: "hidden",
        border: `3px solid ${COLORS.terracota}`,
        outline: `2px solid ${COLORS.terracota}`,
        outlineOffset: 10,
        opacity: marco,
        scale: 0.96 + 0.04 * marco,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: `${interpolate(frame, [desde, durationInFrames], [30, 62], t)}% 50%`,
          clipPath: `inset(${(1 - foto) * 100}% 0% 0% 0%)`,
          scale: interpolate(frame, [desde, durationInFrames], [1.08, 1.02], t),
        }}
      />
    </div>
  );
};

export const MG09NovedadIndividuales: React.FC<{
  readonly musica: string | null;
  readonly precios: Precio[];
}> = ({ musica, precios }) => {
  const { fps } = useVideoConfig();
  const novedad = Math.round(1.5 * fps);
  const titulo = Math.round(3 * fps);
  const preciosDesde = Math.round(5 * fps);
  const cierre = Math.round(7 * fps);

  return (
    <AbsoluteFill style={{ alignItems: "center", color: COLORS.marron }}>
      <Ambiente />
      <GuardaAnimada top={70} left={190} width={700} />
      <GuardaAnimada top={1792} left={190} width={700} />
      <ArcoPaneo src="fotos/foc-individuales.jpg" desde={6} />

      <div style={{ position: "absolute", top: 985, width: 940, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <RevelarTexto
          texto="Novedad"
          desde={novedad}
          style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 34, letterSpacing: 10, textTransform: "uppercase", color: COLORS.terracota }}
        />
        <RevelarTexto
          texto="Ahora también en tamaño individual"
          desde={titulo}
          style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 66, lineHeight: 1.1, color: COLORS.terracota, marginTop: 14, width: 860 }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 34, width: 620 }}>
          {precios.map((p, i) => (
            <Entra key={p.etiqueta} desde={preciosDesde + i * 15}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: TEXTO }}>
                <span style={{ fontSize: 38 }}>{p.etiqueta}</span>
                <span style={{ fontSize: 48, fontWeight: 700, color: COLORS.terracota }}>{p.valor}</span>
              </div>
            </Entra>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 175, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <SeparadorAnimado desde={cierre} />
        <RevelarTexto
          texto="Encargá con anticipación"
          desde={cierre + 8}
          style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 46, marginTop: 10 }}
        />
        <Entra desde={cierre + 20} style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 44, marginTop: 6 }}>
          WhatsApp (223) 669-6933
        </Entra>
        <Entra desde={cierre + 30} style={{ fontFamily: TEXTO, fontSize: 32 }}>
          @ceres_sabores
        </Entra>
      </div>

      <Efecto sonido="soplo" en={6} volumen={0.3} />
      <Efecto sonido="pagina" en={titulo} volumen={0.5} />
      {precios.map((_, i) => (
        <Efecto key={i} sonido="tic" en={preciosDesde + i * 15} volumen={0.5} />
      ))}
      <Efecto sonido="campana" en={cierre + 20} volumen={0.45} />
      <MusicaDeFondo archivo={musica} />
    </AbsoluteFill>
  );
};
