import type React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";

// Story de carta y precios v4 (1080x1920): suma la Focanesa (nuevo) a Focaccia, Individuales y Prepizza.
// Cuatro productos: arcos más chicos (200x240) y textos un poco menores que la v3 para que entre sin apretarse.

export type Precio = { readonly etiqueta: string; readonly valor: string };
export const LADRILLO = "#A9502D";

export const SelloNuevo: React.FC = () => (
  <span
    style={{
      fontFamily: TEXTO,
      fontWeight: 700,
      fontSize: 20,
      letterSpacing: 3,
      color: COLORS.crema,
      backgroundColor: LADRILLO,
      padding: "6px 14px 5px",
      borderRadius: 999,
    }}
  >
    NUEVO
  </span>
);

const Arco: React.FC<{
  readonly src: string;
  readonly alt: string;
  readonly encuadre?: string;
  readonly zoom?: number;
  readonly destacado?: boolean;
}> = ({ src, alt, encuadre = "50% 50%", zoom = 1, destacado }) => (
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
    }}
  >
    <Img
      src={staticFile(src)}
      alt={alt}
      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: encuadre, scale: zoom, transformOrigin: encuadre }}
    />
  </div>
);

const Producto: React.FC<{
  readonly nombre: string;
  readonly descripcion: string;
  readonly precios: Precio[];
  readonly foto: string;
  readonly fotoAlt: string;
  readonly encuadre?: string;
  readonly zoom?: number;
  readonly invertido?: boolean;
  readonly nuevo?: boolean;
}> = ({ nombre, descripcion, precios, foto, fotoAlt, encuadre, zoom, invertido, nuevo }) => (
  <div style={{ display: "flex", flexDirection: invertido ? "row-reverse" : "row", alignItems: "center", gap: 52, width: 900 }}>
    <Arco src={foto} alt={fotoAlt} encuadre={encuadre} zoom={zoom} destacado={nuevo} />
    <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 46, lineHeight: 1.05, color: COLORS.terracota }}>{nombre}</div>
        {nuevo ? <SelloNuevo /> : null}
      </div>
      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 31, lineHeight: 1.12, color: COLORS.marron }}>{descripcion}</div>
      <div style={{ height: 2, width: 110, backgroundColor: COLORS.terracota, opacity: 0.6, marginTop: 4 }} />
      {precios.map((p) => (
        <div key={p.etiqueta} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: TEXTO, color: COLORS.marron }}>
          <span style={{ fontSize: 28 }}>{p.etiqueta}</span>
          <span style={{ fontSize: 34, fontWeight: 700, color: COLORS.terracota }}>{p.valor}</span>
        </div>
      ))}
    </div>
  </div>
);

export const StoryMenuV4: React.FC<{
  readonly preciosFocaccia: Precio[];
  readonly preciosFocanesa: Precio[];
  readonly preciosIndividuales: Precio[];
  readonly preciosPrepizza: Precio[];
  readonly nuevo?: boolean;
}> = ({ preciosFocaccia, preciosFocanesa, preciosIndividuales, preciosPrepizza, nuevo = true }) => (
  <AbsoluteFill style={{ backgroundColor: COLORS.pergamino, alignItems: "center", color: COLORS.marron }}>
    <Img src={staticFile("marca/ceres_guarda_griega_terracota.svg")} style={{ position: "absolute", top: 45, left: 190, width: 700, opacity: 0.8 }} />
    <Img src={staticFile("marca/ceres_guarda_griega_terracota.svg")} style={{ position: "absolute", bottom: 45, left: 190, width: 700, opacity: 0.8 }} />

    <Img src={staticFile("marca/ceres_completo_terracota_transparente.png")} style={{ width: 150, marginTop: 120 }} />
    <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 34, letterSpacing: 1, color: COLORS.terracota, marginTop: 10 }}>
      La focaccería de Necochea
    </div>

    <div style={{ display: "flex", flexDirection: "column", gap: 44, marginTop: 44 }}>
      <Producto
        nombre="Focanesa"
        descripcion="Focaccia con milanesa, rúcula, mozzarella, tomate y alioli"
        precios={preciosFocanesa}
        foto="fotos/focanesa-playa.jpg"
        fotoAlt="Focanesa cortada al medio sobre una tabla"
        encuadre="45% 12%"
        zoom={1.4}
        nuevo={nuevo}
      />
      <Producto
        nombre="Focaccia"
        descripcion="Cebolla morada, tomate cherry y romero de huerta"
        precios={preciosFocaccia}
        foto="fotos/foc-plato-mantel.jpg"
        fotoAlt="Focaccia en porciones sobre un plato"
        encuadre="50% 62%"
        invertido
      />
      <Producto
        nombre="Individuales"
        descripcion="Nuestra focaccia, en porción para una persona"
        precios={preciosIndividuales}
        foto="fotos/foc-individuales.jpg"
        fotoAlt="Dos focaccias individuales"
        encuadre="21% 50%"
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

    <div style={{ position: "absolute", bottom: 128, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 10 }}>
        <div style={{ height: 2, width: 160, backgroundColor: COLORS.terracota }} />
        <div style={{ width: 14, height: 14, backgroundColor: COLORS.terracota, rotate: "45deg" }} />
        <div style={{ height: 2, width: 160, backgroundColor: COLORS.terracota }} />
      </div>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 44, color: COLORS.terracota }}>Encargá con anticipación</div>
      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 34 }}>Masa madre · retirás o te lo enviamos</div>
      <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 42, marginTop: 10 }}>WhatsApp (223) 669-6933</div>
      <div style={{ fontFamily: TEXTO, fontSize: 30 }}>@ceres_sabores · Necochea y Quequén</div>
    </div>
  </AbsoluteFill>
);
