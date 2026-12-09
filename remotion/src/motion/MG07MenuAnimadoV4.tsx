import type React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";
import { Ambiente, CALMA, GuardaAnimada, MusicaDeFondo, RevelarTexto, useProgreso } from "./primitivas";
import { Efecto } from "./sonidos";
import { LADRILLO, SelloNuevo } from "../marca/StoryMenuV4";

// MG07C · Carta animada v4 (17 s): Focanesa (sello Nuevo por prop), Focaccia, Individuales y Prepizza. Mismo diseño que Story-Menu-Precios-v4.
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
const ArcoAnimado: React.FC<{ readonly src: string; readonly encuadre?: string; readonly zoom?: number; readonly desde: number; readonly destacado?: boolean; readonly recorte?: number }> = ({
  src,
  encuadre = "50% 50%",
  zoom = 1.12,
  desde,
  destacado,
  recorte = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const marco = useProgreso(desde, 1);
  const foto = useProgreso(desde + 6, 1.2);
  return (
    <div
      style={{
        width: 200,
        height: 240,
        flexShrink: 0,
        borderRadius: "100px 100px 0 0",
        overflow: "hidden",
        border: `3px solid ${destacado ? LADRILLO : COLORS.terracota}`,
        outline: `2px solid ${destacado ? LADRILLO : COLORS.terracota}`,
        outlineOffset: 7,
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
          transformOrigin: encuadre,
          scale: recorte * interpolate(frame, [desde, desde + 8 * fps], [zoom, 1], {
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
  readonly nuevo?: boolean;
  readonly recorte?: number;
}> = ({ nombre, descripcion, precios, foto, encuadre, zoom, invertido, desde, nuevo, recorte }) => {
  const sello = useProgreso(desde + 30, 0.6);
  const izquierda: React.CSSProperties = { justifyContent: "flex-start", textAlign: "left" };
  return (
    <div style={{ display: "flex", flexDirection: invertido ? "row-reverse" : "row", alignItems: "center", gap: 52, width: 900 }}>
      <ArcoAnimado src={foto} encuadre={encuadre} zoom={zoom} desde={desde} destacado={nuevo} recorte={recorte} />
      <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <RevelarTexto
            texto={nombre}
            desde={desde + 12}
            style={{ ...izquierda, fontFamily: TITULO, fontWeight: 700, fontSize: 46, lineHeight: 1.05, color: COLORS.terracota }}
          />
          {nuevo ? (
            <div style={{ opacity: sello, scale: 0.85 + 0.15 * sello }}>
              <SelloNuevo />
            </div>
          ) : null}
        </div>
        <RevelarTexto
          texto={descripcion}
          desde={desde + 24}
          escalonado={2}
          style={{ ...izquierda, fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 31, lineHeight: 1.12, color: COLORS.marron }}
        />
        <LineaCrece desde={desde + 36} ancho={110} />
        {precios.map((p, i) => (
          <Entra key={p.etiqueta} desde={desde + 48 + i * 12}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: TEXTO, color: COLORS.marron }}>
              <span style={{ fontSize: 28 }}>{p.etiqueta}</span>
              <span style={{ fontSize: 34, fontWeight: 700, color: COLORS.terracota }}>{p.valor}</span>
            </div>
          </Entra>
        ))}
      </div>
    </div>
  );
};

export const MG07MenuAnimadoV4: React.FC<{
  readonly musica: string | null;
  readonly preciosFocaccia: Precio[];
  readonly preciosFocanesa: Precio[];
  readonly preciosIndividuales: Precio[];
  readonly preciosPrepizza: Precio[];
  readonly nuevo?: boolean;
}> = ({ musica, preciosFocaccia, preciosFocanesa, preciosIndividuales, preciosPrepizza, nuevo = true }) => {
  const { fps } = useVideoConfig();
  const logo = useProgreso(9, 1.2);
  const focanesa = Math.round(2.0 * fps);
  const focaccia = Math.round(4.0 * fps);
  const individuales = Math.round(6.0 * fps);
  const prepizza = Math.round(8.0 * fps);
  const pie = Math.round(10.0 * fps);
  const separador = useProgreso(pie, 0.8);

  return (
    <AbsoluteFill style={{ alignItems: "center", color: COLORS.marron }}>
      <Ambiente />
      <GuardaAnimada top={70} left={190} width={700} />
      <GuardaAnimada top={1792} left={190} width={700} />

      <Img
        src={staticFile("marca/ceres_completo_terracota_transparente.png")}
        style={{
          width: 150,
          marginTop: 150,
          clipPath: `circle(${logo * 75}% at 50% 45%)`,
          scale: 1.05 - 0.05 * logo,
        }}
      />
      <RevelarTexto
        texto="La focaccería de Necochea"
        desde={30}
        style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 34, letterSpacing: 1, color: COLORS.terracota, marginTop: 10 }}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 44, marginTop: 44 }}>
        <Producto
          nombre="Focanesa"
          descripcion="Focaccia con milanesa, rúcula, mozzarella, tomate y alioli"
          precios={preciosFocanesa}
          foto="fotos/focanesa-playa.jpg"
          encuadre="45% 12%"
          recorte={1.4}
          zoom={1.08}
          nuevo={nuevo}
          desde={focanesa}
        />
        <Producto
          nombre="Focaccia"
          descripcion="Cebolla morada, tomate cherry y romero de huerta"
          precios={preciosFocaccia}
          foto="fotos/foc-plato-mantel.jpg"
          encuadre="50% 62%"
          desde={focaccia}
          invertido
        />
        <Producto
          nombre="Individuales"
          descripcion="Nuestra focaccia, en porción para una persona"
          precios={preciosIndividuales}
          foto="fotos/foc-individuales.jpg"
          encuadre="21% 50%"
          zoom={1.03}
          desde={individuales}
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

      <div style={{ position: "absolute", bottom: 150, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 14 }}>
          <div style={{ height: 2, width: 160 * separador, backgroundColor: COLORS.terracota }} />
          <div style={{ width: 14, height: 14, backgroundColor: COLORS.terracota, rotate: "45deg", scale: separador }} />
          <div style={{ height: 2, width: 160 * separador, backgroundColor: COLORS.terracota }} />
        </div>
        <RevelarTexto
          texto="Encargá con anticipación"
          desde={pie + 12}
          style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 44, color: COLORS.terracota }}
        />
        <RevelarTexto
          texto="Masa madre · retirás o te lo enviamos"
          desde={pie + 24}
          escalonado={2}
          style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 34 }}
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
      <Efecto sonido="soplo" en={focanesa} volumen={0.3} />
      {preciosFocanesa.map((_, i) => (
        <Efecto key={`n${i}`} sonido="tic" en={focanesa + 48 + i * 12} volumen={0.5} />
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
