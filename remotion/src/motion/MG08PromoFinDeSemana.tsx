import type React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";
import { Ambiente, CALMA, GuardaAnimada, LaurelCrece, RevelarTexto, SeparadorAnimado, useProgreso } from "./primitivas";
import { Efecto } from "./sonidos";

// MG08 · Promo de fin de semana (12 s) para stories y estados de WhatsApp.
// La versión fija es el último frame (render.ps1 -Still -Frame 359). Días, fechas y precio por props.
// Con `fotoUnica` cambia a una sola foto grande con el precio en un sello (versión B).

const LADRILLO = "#A9502D";

const Entra: React.FC<{ readonly desde: number; readonly children: React.ReactNode; readonly style?: React.CSSProperties }> = ({
  desde,
  children,
  style,
}) => {
  const p = useProgreso(desde, 0.8);
  return <div style={{ opacity: p, translate: `0px ${(1 - p) * 22}px`, ...style }}>{children}</div>;
};

// Foto en arco (el del logo): el marco aparece y la foto sube desde abajo con un acercamiento lento
const ArcoFoto: React.FC<{
  readonly src: string;
  readonly encuadre?: string;
  readonly ancho: number;
  readonly alto: number;
  readonly desde: number;
}> = ({ src, encuadre = "50% 50%", ancho, alto, desde }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const marco = useProgreso(desde, 1);
  const foto = useProgreso(desde + 6, 1.2);
  return (
    <div
      style={{
        width: ancho,
        height: alto,
        borderRadius: `${ancho / 2}px ${ancho / 2}px 0 0`,
        overflow: "hidden",
        border: `3px solid ${COLORS.terracota}`,
        outline: `2px solid ${COLORS.terracota}`,
        outlineOffset: 8,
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
          objectPosition: encuadre,
          clipPath: `inset(${(1 - foto) * 100}% 0% 0% 0%)`,
          scale: interpolate(frame, [desde, desde + 8 * fps], [1.12, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: CALMA,
          }),
        }}
      />
    </div>
  );
};

const Rotulo: React.FC<{ readonly cantidad: string; readonly nombre: string; readonly desde: number }> = ({ cantidad, nombre, desde }) => (
  <Entra desde={desde} style={{ display: "flex", alignItems: "baseline", gap: 14, color: COLORS.terracota }}>
    <span style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 76 }}>{cantidad}</span>
    <span style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 52 }}>{nombre}</span>
  </Entra>
);

// Sello circular con el precio, apoyado sobre el borde de la foto
const Sello: React.FC<{ readonly precio: string; readonly desde: number; readonly style?: React.CSSProperties }> = ({ precio, desde, style }) => {
  const p = useProgreso(desde, 1.2);
  return (
    <div
      style={{
        width: 300,
        height: 300,
        borderRadius: "50%",
        backgroundColor: LADRILLO,
        color: COLORS.crema,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 10px 30px rgba(42, 26, 18, 0.35)",
        outline: `2px solid ${COLORS.crema}`,
        outlineOffset: -14,
        opacity: p,
        scale: 0.85 + 0.15 * p,
        rotate: `${-8 * p}deg`,
        ...style,
      }}
    >
      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 40 }}>Todo por</div>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 66, lineHeight: 1.05 }}>{precio}</div>
    </div>
  );
};

export const MG08PromoFinDeSemana: React.FC<{
  readonly dias: string;
  readonly fechas: string;
  readonly precio: string;
  readonly fotoUnica?: string;
}> = ({ dias, fechas, precio, fotoUnica }) => {
  const { fps } = useVideoConfig();
  const logo = useProgreso(9, 1.2);
  const productos = Math.round(2.2 * fps);
  const mas = useProgreso(productos + 20, 0.8);
  const enPrecio = Math.round(4.8 * fps);
  const precioP = useProgreso(enPrecio, 1.2);
  const pie = Math.round(6.8 * fps);

  return (
    <AbsoluteFill style={{ alignItems: "center", color: COLORS.marron }}>
      <Ambiente />
      <GuardaAnimada top={70} left={190} width={700} />
      <GuardaAnimada top={1792} left={190} width={700} />

      <Img
        src={staticFile("marca/ceres_completo_terracota_transparente.png")}
        style={{ width: 170, marginTop: 150, clipPath: `circle(${logo * 75}% at 50% 45%)`, scale: 1.05 - 0.05 * logo }}
      />
      <RevelarTexto
        texto="Promo fin de semana"
        desde={30}
        style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 64, color: COLORS.terracota, marginTop: 14 }}
      />
      <RevelarTexto
        texto={dias}
        desde={45}
        escalonado={3}
        style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 46, marginTop: 2 }}
      />
      <Entra desde={60} style={{ fontFamily: TEXTO, fontSize: 30, letterSpacing: 3, textTransform: "uppercase", marginTop: 6 }}>
        {fechas}
      </Entra>

      {fotoUnica ? (
        <>
          <div style={{ position: "relative", marginTop: 40, translate: "-60px 0px" }}>
            <ArcoFoto src={fotoUnica} encuadre="50% 45%" ancho={520} alto={740} desde={productos} />
            <Sello precio={precio} desde={enPrecio} style={{ position: "absolute", right: -190, top: 270 }} />
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 26, marginTop: 34 }}>
            <Rotulo cantidad="2" nombre="Prepizzas" desde={productos + 30} />
            <Entra desde={productos + 38} style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 64, color: LADRILLO }}>
              +
            </Entra>
            <Rotulo cantidad="1" nombre="Focaccia" desde={productos + 46} />
          </div>
        </>
      ) : (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 50 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
              <ArcoFoto src="fotos/pre-en-mano.jpg" ancho={330} alto={420} desde={productos} />
              <Rotulo cantidad="2" nombre="Prepizzas" desde={productos + 18} />
            </div>
            <div
              style={{
                fontFamily: TITULO,
                fontWeight: 700,
                fontSize: 90,
                color: LADRILLO,
                marginBottom: 100,
                opacity: mas,
                scale: 0.6 + 0.4 * mas,
              }}
            >
              +
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
              <ArcoFoto src="fotos/foc-plato-mantel.jpg" encuadre="50% 62%" ancho={330} alto={420} desde={productos + 24} />
              <Rotulo cantidad="1" nombre="Focaccia" desde={productos + 42} />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 36 }}>
            <Entra desde={enPrecio - 6} style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 44 }}>
              Todo por
            </Entra>
            <div
              style={{
                fontFamily: TITULO,
                fontWeight: 700,
                fontSize: 170,
                lineHeight: 1,
                color: LADRILLO,
                opacity: precioP,
                scale: 1.08 - 0.08 * precioP,
                filter: `blur(${(1 - precioP) * 8}px)`,
              }}
            >
              {precio}
            </div>
            <LaurelCrece desde={enPrecio + 12} style={{ width: 380, marginTop: 6 }} />
          </div>
        </>
      )}

      <div style={{ position: "absolute", bottom: 160, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{ marginBottom: 14 }}>
          <SeparadorAnimado desde={pie} />
        </div>
        <RevelarTexto
          texto="Encargá la tuya"
          desde={pie + 12}
          style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 50, color: COLORS.terracota }}
        />
        <Entra desde={pie + 30} style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 46, marginTop: 6 }}>
          WhatsApp (223) 669-6933
        </Entra>
        <Entra desde={pie + 42} style={{ fontFamily: TEXTO, fontSize: 32 }}>
          @ceres_sabores · Necochea y Quequén
        </Entra>
      </div>

      <Efecto sonido="soplo" en={productos} volumen={0.3} />
      {fotoUnica ? null : <Efecto sonido="soplo" en={productos + 24} volumen={0.3} />}
      <Efecto sonido="campana" en={enPrecio} volumen={0.5} />
      <Efecto sonido="tic" en={pie + 30} volumen={0.5} />
    </AbsoluteFill>
  );
};
