import type React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BAJADA, PALETA, TEXTO, TITULO } from "../brand";

// Láminas de marca (1920x1080) que se exportan como PNG para la carpeta gráfica y el manual

const FONDO = "#F7EBD8";
const TINTA = "#4A2C1E";
const ACENTO = "#8B4D30";

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// Conversión aproximada a CMYK: para imprenta conviene pedir prueba de color
const cmyk = (hex: string) => {
  const [r, g, b] = rgb(hex).map((v) => v / 255);
  const k = 1 - Math.max(r, g, b);
  if (k === 1) return [0, 0, 0, 100];
  return [
    ...[r, g, b].map((v) => Math.round(((1 - v - k) / (1 - k)) * 100)),
    Math.round(k * 100),
  ];
};

const Encabezado: React.FC<{ readonly titulo: string; readonly numero: string }> = ({
  titulo,
  numero,
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      borderBottom: `2px solid ${ACENTO}`,
      paddingBottom: 18,
      marginBottom: 56,
    }}
  >
    <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 64, color: ACENTO }}>
      {titulo}
    </div>
    <div style={{ fontFamily: BAJADA, fontSize: 36, color: TINTA }}>
      Ceres · Identidad de marca · {numero}
    </div>
  </div>
);

const Lamina: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: FONDO, padding: "70px 90px", color: TINTA }}>
    {children}
  </AbsoluteFill>
);

export const LaminaPaleta: React.FC = () => (
  <Lamina>
    <Encabezado titulo="Paleta de color" numero="01" />
    <div style={{ display: "flex", gap: 28, flex: 1 }}>
      {PALETA.map((c, i) => (
        <div key={c.hex} style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              height: 500,
              backgroundColor: c.hex,
              // El color Harina es igual al fondo de la lámina: se marca con un filete
              border: c.hex === FONDO ? `1px solid ${ACENTO}55` : "none",
            }}
          />
          <div
            style={{
              fontFamily: TITULO,
              fontWeight: 700,
              fontSize: 28,
              marginTop: 22,
              whiteSpace: "nowrap",
            }}
          >
            {c.nombre}
          </div>
          <div style={{ fontFamily: BAJADA, fontSize: 26, marginTop: 6, minHeight: 64 }}>
            {i < 2 ? "Principal · " : "Complementario · "}
            {c.uso}
          </div>
          <div style={{ fontFamily: TEXTO, fontSize: 20, lineHeight: 1.6, marginTop: 10 }}>
            <div style={{ fontWeight: 600 }}>HEX {c.hex}</div>
            <div>RGB {rgb(c.hex).join(" · ")}</div>
            <div>CMYK {cmyk(c.hex).join(" · ")}</div>
          </div>
        </div>
      ))}
    </div>
  </Lamina>
);

const Muestra: React.FC<{
  readonly familia: string;
  readonly nombre: string;
  readonly uso: string;
  readonly ejemplo: string;
  readonly estilo: React.CSSProperties;
}> = ({ familia, nombre, uso, ejemplo, estilo }) => (
  <div style={{ display: "flex", gap: 60, alignItems: "center", marginBottom: 54 }}>
    <div style={{ width: 420, flexShrink: 0 }}>
      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 30, color: ACENTO }}>
        {nombre}
      </div>
      <div style={{ fontFamily: TEXTO, fontSize: 22, marginTop: 8, lineHeight: 1.4 }}>{uso}</div>
    </div>
    <div style={{ fontFamily: familia, color: TINTA, ...estilo }}>{ejemplo}</div>
  </div>
);

export const LaminaTipografias: React.FC = () => (
  <Lamina>
    <Encabezado titulo="Tipografías" numero="02" />
    <Muestra
      familia={TITULO}
      nombre="Cinzel"
      uso="Títulos, rótulos y llamados. Siempre en versalitas, Bold."
      ejemplo="Hecho con masa madre"
      estilo={{ fontWeight: 700, fontSize: 84 }}
    />
    <Muestra
      familia={BAJADA}
      nombre="Cormorant Garamond"
      uso="Bajadas y frases cálidas. Itálica, SemiBold."
      ejemplo="Tradición artesanal en cada bandeja"
      estilo={{ fontStyle: "italic", fontWeight: 600, fontSize: 72 }}
    />
    <Muestra
      familia={TEXTO}
      nombre="Montserrat"
      uso="Datos, precios, contacto y textos chicos. Regular y SemiBold."
      ejemplo="Pedidos: (223) 669-6933 · $10.000"
      estilo={{ fontWeight: 600, fontSize: 56 }}
    />
    <div style={{ fontFamily: BAJADA, fontSize: 28, marginTop: "auto" }}>
      La palabra CERES del logo es un dibujo propio: no se reescribe con ninguna tipografía.
    </div>
  </Lamina>
);

const Elemento: React.FC<{
  readonly src: string;
  readonly nombre: string;
  readonly ancho: number;
}> = ({ src, nombre, ancho }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
    <div style={{ height: 310, display: "flex", alignItems: "center" }}>
      <Img src={staticFile(`marca/${src}`)} style={{ width: ancho }} />
    </div>
    <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 24 }}>{nombre}</div>
  </div>
);

export const LaminaElementos: React.FC = () => (
  <Lamina>
    <Encabezado titulo="Elementos gráficos" numero="03" />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", rowGap: 30 }}>
      <Elemento src="ceres_completo_terracota_transparente.png" nombre="Logo principal" ancho={300} />
      <Elemento src="ceres_isotipo_terracota_transparente.png" nombre="Isotipo" ancho={300} />
      <Elemento src="ceres_logotipo_terracota_transparente.png" nombre="Logotipo" ancho={420} />
      <Elemento src="ceres_guarda_griega_terracota.svg" nombre="Guarda griega" ancho={480} />
      <Elemento src="ceres_rama_laurel_terracota.svg" nombre="Rama de laurel" ancho={420} />
      <Elemento src="ceres_separador_rombo_terracota.svg" nombre="Separador" ancho={420} />
    </div>
  </Lamina>
);
