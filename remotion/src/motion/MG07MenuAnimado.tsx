import type React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";
import { Ambiente, CALMA, GuardaAnimada, MusicaDeFondo, RevelarTexto, useProgreso } from "./primitivas";
import { Efecto } from "./sonidos";

// MG07 · Carta animada (15 s) para stories y estados de WhatsApp.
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
const ArcoAnimado: React.FC<{ readonly src: string; readonly encuadre?: string; readonly desde: number }> = ({
  src,
  encuadre = "50% 50%",
  desde,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const marco = useProgreso(desde, 1);
  const foto = useProgreso(desde + 6, 1.2);
  return (
    <div
      style={{
        width: 320,
        height: 400,
        flexShrink: 0,
        borderRadius: "160px 160px 0 0",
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
  readonly invertido?: boolean;
  readonly desde: number;
}> = ({ nombre, descripcion, precios, foto, encuadre, invertido, desde }) => {
  const izquierda: React.CSSProperties = { justifyContent: "flex-start", textAlign: "left" };
  return (
    <div style={{ display: "flex", flexDirection: invertido ? "row-reverse" : "row", alignItems: "center", gap: 64, width: 900 }}>
      <ArcoAnimado src={foto} encuadre={encuadre} desde={desde} />
      <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1 }}>
        <RevelarTexto
          texto={nombre}
          desde={desde + 12}
          style={{ ...izquierda, fontFamily: TITULO, fontWeight: 700, fontSize: 68, color: COLORS.terracota }}
        />
        <RevelarTexto
          texto={descripcion}
          desde={desde + 24}
          escalonado={2}
          style={{ ...izquierda, fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 40, lineHeight: 1.2, color: COLORS.marron }}
        />
        <LineaCrece desde={desde + 36} ancho={120} />
        {precios.map((p, i) => (
          <Entra key={p.etiqueta} desde={desde + 48 + i * 12}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: TEXTO, color: COLORS.marron }}>
              <span style={{ fontSize: 32 }}>{p.etiqueta}</span>
              <span style={{ fontSize: 40, fontWeight: 700, color: COLORS.terracota }}>{p.valor}</span>
            </div>
          </Entra>
        ))}
      </div>
    </div>
  );
};

export const MG07MenuAnimado: React.FC<{
  readonly musica: string | null;
  readonly preciosFocaccia: Precio[];
  readonly preciosPrepizza: Precio[];
}> = ({ musica, preciosFocaccia, preciosPrepizza }) => {
  const { fps } = useVideoConfig();
  const logo = useProgreso(9, 1.2);
  const focaccia = Math.round(2.4 * fps);
  const prepizza = Math.round(5.4 * fps);
  const pie = Math.round(7.6 * fps);
  const separador = useProgreso(pie, 0.8);

  return (
    <AbsoluteFill style={{ alignItems: "center", color: COLORS.marron }}>
      <Ambiente />
      <GuardaAnimada top={70} left={190} width={700} />
      <GuardaAnimada top={1792} left={190} width={700} />

      <Img
        src={staticFile("marca/ceres_completo_terracota_transparente.png")}
        style={{
          width: 230,
          marginTop: 135,
          clipPath: `circle(${logo * 75}% at 50% 45%)`,
          scale: 1.05 - 0.05 * logo,
        }}
      />
      <RevelarTexto
        texto="La focaccería de Necochea"
        desde={30}
        style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 38, letterSpacing: 1, color: COLORS.terracota, marginTop: 16 }}
      />
      <RevelarTexto
        texto="Elaboradas con masa madre"
        desde={45}
        style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 40, marginTop: 4 }}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 50, marginTop: 44 }}>
        <Producto
          nombre="Focaccia"
          descripcion="Cebolla morada, tomate cherry y romero de huerta"
          precios={preciosFocaccia}
          foto="fotos/foc-plato-mantel.jpg"
          encuadre="50% 62%"
          desde={focaccia}
        />
        <Producto
          nombre="Prepizza"
          descripcion="Clásica, con salsa de tomate triturado"
          precios={preciosPrepizza}
          foto="fotos/pre-en-mano.jpg"
          invertido
          desde={prepizza}
        />
      </div>

      <div style={{ position: "absolute", bottom: 160, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 14 }}>
          <div style={{ height: 2, width: 160 * separador, backgroundColor: COLORS.terracota }} />
          <div style={{ width: 14, height: 14, backgroundColor: COLORS.terracota, rotate: "45deg", scale: separador }} />
          <div style={{ height: 2, width: 160 * separador, backgroundColor: COLORS.terracota }} />
        </div>
        <RevelarTexto
          texto="Encargá con anticipación"
          desde={pie + 12}
          style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 50, color: COLORS.terracota }}
        />
        <RevelarTexto
          texto="Retirás o te lo enviamos a domicilio"
          desde={pie + 24}
          escalonado={2}
          style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 40 }}
        />
        <Entra desde={pie + 42} style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 46, marginTop: 14 }}>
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
      <Efecto sonido="soplo" en={prepizza} volumen={0.3} />
      {preciosPrepizza.map((_, i) => (
        <Efecto key={`p${i}`} sonido="tic" en={prepizza + 48 + i * 12} volumen={0.5} />
      ))}
      <Efecto sonido="campana" en={pie + 42} volumen={0.45} />
      <MusicaDeFondo archivo={musica} />
    </AbsoluteFill>
  );
};
