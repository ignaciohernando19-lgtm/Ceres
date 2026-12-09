import type React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";

// Story de carta y precios (1080x1920). Fotos propias dentro de un arco que repite el del logo.
// Precios como props: se actualizan desde el Studio sin tocar el diseño.

type Precio = { readonly etiqueta: string; readonly valor: string };

const Arco: React.FC<{ readonly src: string; readonly alt: string; readonly encuadre?: string }> = ({ src, alt, encuadre = "50% 50%" }) => (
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
    }}
  >
    <Img src={staticFile(src)} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: encuadre }} />
  </div>
);

const Producto: React.FC<{
  readonly nombre: string;
  readonly descripcion: string;
  readonly precios: Precio[];
  readonly foto: string;
  readonly fotoAlt: string;
  readonly encuadre?: string;
  readonly invertido?: boolean;
}> = ({ nombre, descripcion, precios, foto, fotoAlt, encuadre, invertido }) => (
  <div
    style={{
      display: "flex",
      flexDirection: invertido ? "row-reverse" : "row",
      alignItems: "center",
      gap: 64,
      width: 900,
    }}
  >
    <Arco src={foto} alt={fotoAlt} encuadre={encuadre} />
    <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1 }}>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 68, color: COLORS.terracota }}>{nombre}</div>
      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 40, lineHeight: 1.2, color: COLORS.marron }}>
        {descripcion}
      </div>
      <div style={{ height: 2, width: 120, backgroundColor: COLORS.terracota, opacity: 0.6, marginTop: 6 }} />
      {precios.map((p) => (
        <div
          key={p.etiqueta}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: TEXTO, color: COLORS.marron }}
        >
          <span style={{ fontSize: 32 }}>{p.etiqueta}</span>
          <span style={{ fontSize: 40, fontWeight: 700, color: COLORS.terracota }}>{p.valor}</span>
        </div>
      ))}
    </div>
  </div>
);

export const StoryMenu: React.FC<{
  readonly preciosFocaccia: Precio[];
  readonly preciosPrepizza: Precio[];
}> = ({ preciosFocaccia, preciosPrepizza }) => (
  <AbsoluteFill style={{ backgroundColor: COLORS.pergamino, alignItems: "center", color: COLORS.marron }}>
    <Img src={staticFile("marca/ceres_guarda_griega_terracota.svg")} style={{ position: "absolute", top: 70, left: 190, width: 700, opacity: 0.8 }} />
    <Img src={staticFile("marca/ceres_guarda_griega_terracota.svg")} style={{ position: "absolute", bottom: 70, left: 190, width: 700, opacity: 0.8 }} />

    <Img src={staticFile("marca/ceres_completo_terracota_transparente.png")} style={{ width: 230, marginTop: 135 }} />
    <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 38, letterSpacing: 1, color: COLORS.terracota, marginTop: 16 }}>
      La focaccería de Necochea
    </div>
    <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 40, marginTop: 4 }}>
      Elaboradas con masa madre
    </div>

    <div style={{ display: "flex", flexDirection: "column", gap: 50, marginTop: 44 }}>
      <Producto
        nombre="Focaccia"
        descripcion="Cebolla morada, tomate cherry y romero de huerta"
        precios={preciosFocaccia}
        foto="fotos/foc-plato-mantel.jpg"
        fotoAlt="Focaccia en porciones sobre un plato, en la mesa"
        encuadre="50% 62%"
      />
      <Producto
        nombre="Prepizza"
        descripcion="Clásica, con salsa de tomate triturado"
        precios={preciosPrepizza}
        foto="fotos/pre-en-mano.jpg"
        fotoAlt="Prepizza con salsa de tomate"
        invertido
      />
    </div>

    <div style={{ position: "absolute", bottom: 160, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 14 }}>
        <div style={{ height: 2, width: 160, backgroundColor: COLORS.terracota }} />
        <div style={{ width: 14, height: 14, backgroundColor: COLORS.terracota, rotate: "45deg" }} />
        <div style={{ height: 2, width: 160, backgroundColor: COLORS.terracota }} />
      </div>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 50, color: COLORS.terracota }}>Encargá con anticipación</div>
      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 40 }}>
        Retirás o te lo enviamos a domicilio
      </div>
      <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 46, marginTop: 14 }}>WhatsApp (223) 669-6933</div>
      <div style={{ fontFamily: TEXTO, fontSize: 32 }}>@ceres_sabores · Necochea y Quequén</div>
    </div>
  </AbsoluteFill>
);
