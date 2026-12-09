import type React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";
import { Ambiente, CALMA, GuardaAnimada, MusicaDeFondo, RevelarTexto, useProgreso } from "./primitivas";
import { Efecto } from "./sonidos";

// MG07B · Carta animada v3 (17 s): Focaccia, Focaccias individuales y Prepizza.
// Mismo diseño que la Still Story-Menu-Precios; cada bloque entra en orden y al final queda quieta para leer.

type Precio = { readonly etiqueta: string; readonly valor: string };

// Aparición simple: fundido + leve subida
const Entra: React.FC<{ readonly desde: number; readonly children: React.ReactNode; readonly style?: React.CSSProperties }> = ({
  desde,
  children,
  style,
}) => {
  const p = useProgreso(desde, 0.8);
  return <div style={{ opacity: p, translate: `0px ${(1 - p) * 22}px`, ...style }}>{children}</div>;
};

// Foto que sube dentro del arco, con un acercamiento lento que sigue después
const ArcoAnimado: React.FC<{ readonly src: string; readonly encuadre?: string; readonly zoom?: number; readonly desde: number }> = ({
  src,
  encuadre = "50% 50%",
  zoom = 1.12,
  desde,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const marco = useProgreso(desde, 1);
  const foto = useProgreso(desde + 6, 1.2);
  return (
    <div
      style={{
        width: 240,
        height: 300,
        flexShrink: 0,
        borderRadius: "120px 120px 0 0",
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
          scale: interpolate(frame, [desde, desde + 8 * fps], [zoom, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: CALMA,
          }),
        }}
      />
    </div>
  );
};

const LineaCrece: React.FC<{ readonly desde: number; readonly ancho: number }> = ({ desde, ancho }) => {
  const p = useProgreso(desde, 0.8);
  return <div style={{ height: 2, width: ancho * p, backgroundColor: COLORS.terracota, opacity: 0.6, marginTop: 6 }} />;
};

const Producto: React.FC<{
  readonly nombre: string;
  readonly descripcion: string;
  readonly precios: Precio[];
  readonly foto: string;
  readonly encuadre?: string;
  readonly zoom?: number;
  readonly invertido?: boolean;
  readonly desde: number;
}> = ({ nombre, descripcion, precios, foto, encuadre, zoom, invertido, desde }) => {
  const izquierda: React.CSSProperties = { justifyContent: "flex-start", textAlign: "left" };
  return (
    <div style={{ display: "flex", flexDirection: invertido ? "row-reverse" : "row", alignItems: "center", gap: 56, width: 900 }}>
      <ArcoAnimado src={foto} encuadre={encuadre} zoom={zoom} desde={desde} />
      <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        <RevelarTexto
          texto={nombre}
          desde={desde + 12}
          style={{ ...izquierda, fontFamily: TITULO, fontWeight: 700, fontSize: 56, lineHeight: 1.05, color: COLORS.terracota }}
        />
        <RevelarTexto
          texto={descripcion}
          desde={desde + 24}
          escalonado={2}
          style={{ ...izquierda, fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 34, lineHeight: 1.15, color: COLORS.marron }}
        />
        <LineaCrece desde={desde + 36} ancho={120} />
        {precios.map((p, i) => (
          <Entra key={p.etiqueta} desde={desde + 48 + i * 12}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: TEXTO, color: COLORS.marron }}>
              <span style={{ fontSize: 30 }}>{p.etiqueta}</span>
              <span style={{ fontSize: 36, fontWeight: 700, color: COLORS.terracota }}>{p.valor}</span>
            </div>
          </Entra>
        ))}
      </div>
    </div>
  );
};

export const MG07MenuAnimadoV3: React.FC<{
  readonly musica: string | null;
  readonly preciosFocaccia: Precio[];
  readonly preciosIndividuales: Precio[];
  readonly preciosPrepizza: Precio[];
}> = ({ musica, preciosFocaccia, preciosIndividuales, preciosPrepizza }) => {
  const { fps } = useVideoConfig();
  const logo = useProgreso(9, 1.2);
  const focaccia = Math.round(2.4 * fps);
  const individuales = Math.round(4.8 * fps);
  const prepizza = Math.round(7.2 * fps);
  const pie = Math.round(9.6 * fps);
  const separador = useProgreso(pie, 0.8);

  return (
    <AbsoluteFill style={{ alignItems: "center", color: COLORS.marron }}>
      <Ambiente />
      <GuardaAnimada top={70} left={190} width={700} />
      <GuardaAnimada top={1792} left={190} width={700} />

      <Img
        src={staticFile("marca/ceres_completo_terracota_transparente.png")}
        style={{
          width: 180,
          marginTop: 160,
          clipPath: `circle(${logo * 75}% at 50% 45%)`,
          scale: 1.05 - 0.05 * logo,
        }}
      />
      <RevelarTexto
        texto="La focaccería de Necochea"
        desde={30}
        style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 34, letterSpacing: 1, color: COLORS.terracota, marginTop: 12 }}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 30 }}>
        <Producto
          nombre="Focaccia"
          descripcion="Cebolla morada, tomate cherry y romero de huerta"
          precios={preciosFocaccia}
          foto="fotos/foc-plato-mantel.jpg"
          encuadre="50% 62%"
          desde={focaccia}
        />
        <div style={{ marginTop: 20 }}>
        <Producto
          nombre="Focaccias individuales"
          descripcion="Nuestra focaccia de masa madre, en porción para una persona."
          precios={preciosIndividuales}
          foto="fotos/foc-individuales.jpg"
          encuadre="13% 50%"
          zoom={1.03}
          invertido
          desde={individuales}
        />
        </div>
        <Producto
          nombre="Prepizza"
          descripcion="Clásica, con salsa de tomate triturado"
          precios={preciosPrepizza}
          foto="fotos/pre-en-mano.jpg"
          desde={prepizza}
        />
      </div>

      <div style={{ position: "absolute", bottom: 150, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 14 }}>
          <div style={{ height: 2, width: 160 * separador, backgroundColor: COLORS.terracota }} />
          <div style={{ width: 14, height: 14, backgroundColor: COLORS.terracota, rotate: "45deg", scale: separador }} />
          <div style={{ height: 2, width: 160 * separador, backgroundColor: COLORS.terracota }} />
        </div>
        <RevelarTexto
          texto="Encargá con anticipación"
          desde={pie + 12}
          style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 46, color: COLORS.terracota }}
        />
        <RevelarTexto
          texto="Retirás o te lo enviamos a domicilio"
          desde={pie + 24}
          escalonado={2}
          style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 36 }}
        />
        <Entra desde={pie + 42} style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 42, marginTop: 10 }}>
          WhatsApp (223) 669-6933
        </Entra>
        <Entra desde={pie + 54} style={{ fontFamily: TEXTO, fontSize: 32 }}>
          @ceres_sabores · Necochea y Quequén
        </Entra>
      </div>

      <Efecto sonido="soplo" en={focaccia} volumen={0.3} />
      {preciosFocaccia.map((_, i) => (
        <Efecto key={`f${i}`} sonido="tic" en={focaccia + 48 + i * 12} volumen={0.5} />
      ))}
      <Efecto sonido="soplo" en={individuales} volumen={0.3} />
      {preciosIndividuales.map((_, i) => (
        <Efecto key={`i${i}`} sonido="tic" en={individuales + 48 + i * 12} volumen={0.5} />
      ))}
      <Efecto sonido="soplo" en={prepizza} volumen={0.3} />
      {preciosPrepizza.map((_, i) => (
        <Efecto key={`p${i}`} sonido="tic" en={prepizza + 48 + i * 12} volumen={0.5} />
      ))}
      <Efecto sonido="campana" en={pie + 42} volumen={0.45} />
      <MusicaDeFondo archivo={musica} />
    </AbsoluteFill>
  );
};
