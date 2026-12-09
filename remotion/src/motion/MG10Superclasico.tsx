import type React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";
import { Ambiente, CALMA, GuardaAnimada, MusicaDeFondo, RevelarTexto, useProgreso } from "./primitivas";
import { Efecto } from "./sonidos";

// MG10 · Superclásico (12 s). Sin escudos ni rombo VS (31/10): la foto en arco grande es la protagonista, story animada coherente con el flyer fijo (FlyerSuperclasico). Sin fecha.
const LADRILLO = "#A9502D";

const Entra: React.FC<{ readonly desde: number; readonly children: React.ReactNode; readonly style?: React.CSSProperties }> = ({
  desde,
  children,
  style,
}) => {
  const p = useProgreso(desde, 0.8);
  return <div style={{ opacity: p, translate: `0px ${(1 - p) * 22}px`, ...style }}>{children}</div>;
};

const ArcoSube: React.FC<{ readonly src: string; readonly desde: number }> = ({ src, desde }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const marco = useProgreso(desde, 1);
  const foto = useProgreso(desde + 6, 1.4);
  const t = { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: CALMA } as const;
  return (
    <div
      style={{
        position: "absolute",
        top: 610,
        left: 110,
        width: 860,
        height: 590,
        borderRadius: "430px 430px 0 0",
        overflow: "hidden",
        border: `3px solid ${COLORS.terracota}`,
        outline: `2px solid ${COLORS.terracota}`,
        outlineOffset: 10,
        opacity: marco,
        translate: `0px ${(1 - marco) * 120}px`,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 55%",
          clipPath: `inset(${(1 - foto) * 100}% 0% 0% 0%)`,
          // Ken Burns suave: acerca de 1.06 a 1.0 (focaccia entera sin cortes) y sube apenas el encuadre
          scale: interpolate(frame, [desde, durationInFrames], [1.06, 1.0], t),
          translate: `0px ${interpolate(frame, [desde, durationInFrames], [15, 0], t)}px`,
        }}
      />
    </div>
  );
};

export const MG10Superclasico: React.FC<{ readonly musica: string | null; readonly precio: string }> = ({ musica, precio }) => {
  const { fps } = useVideoConfig();
  const s = (x: number) => Math.round(x * fps);
  const foto = s(0.3);
  const superclasico = s(1.8);
  const titulo = s(2.8);
  const combo = s(4.6);
  const precioEn = s(6.2);
  const cierre = s(7.8);

  return (
    <AbsoluteFill style={{ alignItems: "center", color: COLORS.marron }}>
      <Ambiente />
      <GuardaAnimada top={70} left={190} width={700} />
      <GuardaAnimada top={1792} left={190} width={700} />
      <Entra desde={0} style={{ position: "absolute", top: 228 }}>
        <Img src={staticFile("marca/ceres_completo_terracota_transparente.png")} style={{ width: 120 }} />
      </Entra>

      <ArcoSube src="fotos/foc-superclasico-entera.jpg" desde={foto} />

      <div style={{ position: "absolute", top: 375, width: 940, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <RevelarTexto
          texto="Superclásico"
          desde={superclasico}
          style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 34, letterSpacing: 10, textTransform: "uppercase", color: LADRILLO }}
        />
        <RevelarTexto
          texto="La previa se arma con focaccia"
          desde={titulo}
          style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 62, lineHeight: 1.1, color: COLORS.terracota, marginTop: 8, width: 880 }}
        />
      </div>

            <div style={{ position: "absolute", top: 1222, width: 900, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: TEXTO }}>
        <Entra desde={combo} style={{ fontSize: 34 }}>1 focaccia individual con panceta</Entra>
        <Entra desde={combo + 12} style={{ fontSize: 34, marginTop: 2 }}>+ 1 focaccia grande sin panceta</Entra>
        <Entra desde={precioEn} style={{ fontSize: 66, fontWeight: 700, color: COLORS.terracota, marginTop: 0 }}>{precio}</Entra>
      </div>

      <div style={{ position: "absolute", top: 1392, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Entra desde={cierre} style={{ backgroundColor: LADRILLO, color: COLORS.crema, padding: "14px 44px", fontFamily: TITULO, fontWeight: 700, fontSize: 44 }}>
          Encargá con anticipación
        </Entra>
        <Entra desde={cierre + 10} style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 40, marginTop: 12 }}>
          Retirás o te las enviamos a domicilio
        </Entra>
        <Entra desde={cierre + 20} style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 36, marginTop: 10 }}>
          WhatsApp (223) 669-6933 · @ceres_sabores
        </Entra>
        <Entra desde={cierre + 30} style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 28, color: COLORS.terracota, marginTop: 6 }}>
          La focaccería de Necochea
        </Entra>
      </div>

            <Efecto sonido="pagina" en={titulo} volumen={0.5} />
      <Efecto sonido="soplo" en={foto} volumen={0.25} />
      <Efecto sonido="tic" en={combo} volumen={0.5} />
      <Efecto sonido="tic" en={combo + 12} volumen={0.5} />
      <Efecto sonido="campana" en={precioEn} volumen={0.45} />
      <Efecto sonido="tic" en={cierre + 20} volumen={0.5} />
      <MusicaDeFondo archivo={musica} />
    </AbsoluteFill>
  );
};
