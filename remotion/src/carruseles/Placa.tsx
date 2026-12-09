import type React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { BAJADA, COLORS, PALETA, TEXTO, TITULO } from "../brand";

// Placas de carrusel para el feed (1080x1350). Cada carrusel es una lista de placas;
// la composición muestra la placa N en el frame N y se exporta como secuencia de PNG.

const LADRILLO = PALETA[4].hex;
const HARINA = PALETA[3].hex;

type Precio = { readonly etiqueta: string; readonly valor: string };

export type PlacaDatos =
  | { tipo: "portada"; kicker: string; titulo: string; bajada?: string; foto?: string; encuadre?: string }
  | { tipo: "texto"; kicker?: string; titulo: string; destacado?: string; cuerpo?: string; adorno?: "laurel" | "isotipo" | "separador" }
  | { tipo: "foto"; foto: string; encuadre?: string; numero?: string; titulo: string; cuerpo?: string }
  | { tipo: "lista"; kicker?: string; titulo: string; items: string[]; nota?: string }
  | { tipo: "precio"; foto: string; encuadre?: string; nombre: string; descripcion: string; precios: Precio[] }
  | { tipo: "cierre"; titulo?: string; bajada?: string }
  // Placa partida: arriba la frase entre comillas (sobre foto o fondo oscuro), abajo la foto que la responde
  | { tipo: "contraste"; frase: string; arriba?: string; encuadreArriba?: string; abajo: string; encuadreAbajo?: string; remate?: string }
  // Foto a sangre con texto grande encima, línea por línea con distintos pesos
  | { tipo: "impacto"; foto: string; encuadre?: string; lineas: Linea[]; posicion?: "centro" | "abajo" }
  // Dos filas enfrentadas (lo de siempre / lo nuestro) sobre foto muy oscurecida
  | { tipo: "comparacion"; foto: string; encuadre?: string; titulo: string; filas: { etiqueta: string; texto: string; nuestra?: boolean }[] };

// grande: sans pesada · acento: serif itálica grande · cartel: palabra en Cinzel sobre pastilla · chico: bajada
type Linea = { texto: string; estilo: "grande" | "acento" | "cartel" | "chico" };

const ESTILO_LINEA: Record<Linea["estilo"], React.CSSProperties> = {
  grande: { fontFamily: TEXTO, fontWeight: 700, fontSize: 100, lineHeight: 1.0, letterSpacing: -3 },
  acento: { fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 130, lineHeight: 1.0, color: COLORS.pergamino },
  cartel: {
    fontFamily: TITULO,
    fontWeight: 700,
    fontSize: 78,
    lineHeight: 1.25,
    color: COLORS.marron,
    backgroundColor: COLORS.pergamino,
    borderRadius: 999,
    padding: "4px 46px 0",
    textShadow: "none",
    margin: "14px 0",
  },
  chico: { fontFamily: TEXTO, fontWeight: 600, fontSize: 46, lineHeight: 1.25, marginTop: 10 },
};

// Texto crema sobre foto: sombra difusa para leerse sobre zonas claras (como el halo de los reels)
const SOBRE_FOTO: React.CSSProperties = {
  fontFamily: TEXTO,
  fontWeight: 600,
  color: COLORS.crema,
  textAlign: "center",
  textShadow: "0 0 30px rgba(42,26,18,0.85), 0 2px 8px rgba(42,26,18,0.6)",
};

const MitadFoto: React.FC<{ readonly foto?: string; readonly encuadre?: string; readonly texto: string; readonly tamano: number }> = ({
  foto,
  encuadre,
  texto,
  tamano,
}) => (
  <div style={{ position: "relative", height: 675, overflow: "hidden", backgroundColor: COLORS.carbon }}>
    {foto && (
      <>
        <Img src={staticFile(foto)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: encuadre ?? "50% 50%" }} />
        <AbsoluteFill style={{ backgroundColor: "rgba(42,26,18,0.38)" }} />
      </>
    )}
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 90px" }}>
      <div style={{ ...SOBRE_FOTO, fontSize: tamano, lineHeight: 1.2, textWrap: "balance" }}>{texto}</div>
    </AbsoluteFill>
  </div>
);

// Los datos a completar van entre corchetes y se pintan en ladrillo para encontrarlos rápido
const ConMarcadores: React.FC<{ readonly texto: string }> = ({ texto }) => (
  <>
    {texto.split(/(\[[^\]]+\])/).map((parte, i) =>
      parte.startsWith("[") ? (
        // Fondo claro propio: se ve igual sobre pergamino que sobre terracota
        <span key={i} style={{ color: LADRILLO, fontWeight: 700, backgroundColor: HARINA, padding: "0 10px", borderRadius: 6 }}>
          {parte}
        </span>
      ) : (
        <span key={i}>{parte}</span>
      ),
    )}
  </>
);

const Pie: React.FC<{ readonly n: number; readonly total: number; readonly claro?: boolean }> = ({ n, total, claro }) => {
  const color = claro ? COLORS.crema : COLORS.terracota;
  return (
    <>
      <div style={{ position: "absolute", left: 80, bottom: 56, fontFamily: TEXTO, fontWeight: 600, fontSize: 26, color }}>
        @ceres_sabores
      </div>
      <div style={{ position: "absolute", right: 80, bottom: 56, fontFamily: TEXTO, fontSize: 26, color }}>
        {n} / {total}
      </div>
    </>
  );
};

const Guarda: React.FC<{ readonly color?: "terracota" | "crema" }> = ({ color = "terracota" }) => (
  <Img
    src={staticFile(`marca/ceres_guarda_griega_${color}.svg`)}
    style={{ position: "absolute", top: 64, left: 240, width: 600, opacity: 0.8 }}
  />
);

const Arco: React.FC<{ readonly foto: string; readonly encuadre?: string; readonly alto: number }> = ({ foto, encuadre, alto }) => (
  <div
    style={{
      width: 920,
      height: alto,
      borderRadius: "460px 460px 0 0",
      overflow: "hidden",
      border: `3px solid ${COLORS.terracota}`,
      outline: `2px solid ${COLORS.terracota}`,
      outlineOffset: 10,
      flexShrink: 0,
    }}
  >
    <Img src={staticFile(foto)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: encuadre ?? "50% 50%" }} />
  </div>
);

const Kicker: React.FC<{ readonly texto: string; readonly color?: string }> = ({ texto, color = COLORS.terracota }) => (
  <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 28, letterSpacing: 5, textTransform: "uppercase", color }}>
    {texto}
  </div>
);

const Adorno: React.FC<{ readonly tipo: "laurel" | "isotipo" | "separador" }> = ({ tipo }) => {
  if (tipo === "laurel") return <Img src={staticFile("marca/ceres_rama_laurel_terracota.svg")} style={{ width: 380 }} />;
  if (tipo === "isotipo") return <Img src={staticFile("marca/ceres_isotipo_terracota_transparente.png")} style={{ width: 380 }} />;
  return <Img src={staticFile("marca/ceres_separador_rombo_terracota.svg")} style={{ width: 360 }} />;
};

export const Placa: React.FC<{ readonly datos: PlacaDatos; readonly n: number; readonly total: number }> = ({ datos, n, total }) => {
  switch (datos.tipo) {
    case "portada":
      if (datos.foto) {
        return (
          <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
            <Img src={staticFile(datos.foto)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: datos.encuadre ?? "50% 50%" }} />
            <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(42,26,18,0) 30%, rgba(42,26,18,0.55) 55%, rgba(42,26,18,0.92) 100%)" }} />
            <Guarda color="crema" />
            <div style={{ position: "absolute", left: 80, right: 80, bottom: 150, display: "flex", flexDirection: "column", gap: 20 }}>
              <Kicker texto={datos.kicker} color={COLORS.pergamino} />
              <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 96, lineHeight: 1.05, color: COLORS.crema }}>{datos.titulo}</div>
              {datos.bajada && (
                <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 46, color: COLORS.pergamino }}>{datos.bajada}</div>
              )}
              <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 28, color: COLORS.crema, marginTop: 14 }}>Deslizá →</div>
            </div>
            <Pie n={n} total={total} claro />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill style={{ backgroundColor: COLORS.pergamino, alignItems: "center", justifyContent: "center", gap: 30, padding: "0 90px" }}>
          <Guarda />
          <Img src={staticFile("marca/ceres_isotipo_terracota_transparente.png")} style={{ width: 460 }} />
          <Kicker texto={datos.kicker} />
          <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 100, lineHeight: 1.05, color: COLORS.terracota, textAlign: "center" }}>
            {datos.titulo}
          </div>
          {datos.bajada && (
            <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 50, color: COLORS.marron, textAlign: "center" }}>
              {datos.bajada}
            </div>
          )}
          <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 28, color: COLORS.terracota, marginTop: 10 }}>Deslizá →</div>
          <Pie n={n} total={total} />
        </AbsoluteFill>
      );

    case "texto":
      return (
        <AbsoluteFill style={{ backgroundColor: n % 2 === 0 ? HARINA : COLORS.pergamino, alignItems: "center", justifyContent: "center", gap: 34, padding: "0 100px" }}>
          <Guarda />
          {datos.adorno && <Adorno tipo={datos.adorno} />}
          {datos.kicker && <Kicker texto={datos.kicker} />}
          <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 74, lineHeight: 1.2, color: COLORS.marron, textAlign: "center" }}>
            <ConMarcadores texto={datos.titulo} />
          </div>
          {datos.destacado && (
            <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 150, letterSpacing: 8, color: COLORS.terracota }}>{datos.destacado}</div>
          )}
          {datos.cuerpo && (
            <div style={{ fontFamily: TEXTO, fontSize: 44, lineHeight: 1.45, color: COLORS.marron, textAlign: "center" }}>
              <ConMarcadores texto={datos.cuerpo} />
            </div>
          )}
          <Pie n={n} total={total} />
        </AbsoluteFill>
      );

    case "foto":
      return (
        <AbsoluteFill style={{ backgroundColor: COLORS.pergamino, alignItems: "center", paddingTop: 90 }}>
          <Arco foto={datos.foto} encuadre={datos.encuadre} alto={760} />
          <div style={{ width: 920, marginTop: 50, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
              {datos.numero && (
                <span style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 72, color: COLORS.terracota, opacity: 0.55 }}>{datos.numero}</span>
              )}
              <span style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 68, lineHeight: 1.1, color: COLORS.terracota }}>{datos.titulo}</span>
            </div>
            {datos.cuerpo && (
              <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 46, lineHeight: 1.25, color: COLORS.marron }}>
                <ConMarcadores texto={datos.cuerpo} />
              </div>
            )}
          </div>
          <Pie n={n} total={total} />
        </AbsoluteFill>
      );

    case "lista":
      return (
        <AbsoluteFill style={{ backgroundColor: HARINA, justifyContent: "center", gap: 46, padding: "0 100px" }}>
          <Guarda />
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {datos.kicker && <Kicker texto={datos.kicker} />}
            <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 80, lineHeight: 1.1, color: COLORS.terracota }}>{datos.titulo}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
            {datos.items.map((item, i) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 32 }}>
                <div
                  style={{
                    width: 76,
                    height: 76,
                    flexShrink: 0,
                    borderRadius: "50%",
                    border: `3px solid ${COLORS.terracota}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TITULO,
                    fontWeight: 700,
                    fontSize: 38,
                    color: COLORS.terracota,
                  }}
                >
                  {i + 1}
                </div>
                <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 42, lineHeight: 1.3, color: COLORS.marron }}>
                  <ConMarcadores texto={item} />
                </div>
              </div>
            ))}
          </div>
          {datos.nota && (
            <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 46, color: COLORS.terracota }}>
              <ConMarcadores texto={datos.nota} />
            </div>
          )}
          <Pie n={n} total={total} />
        </AbsoluteFill>
      );

    case "precio":
      return (
        <AbsoluteFill style={{ backgroundColor: COLORS.pergamino, alignItems: "center", paddingTop: 90 }}>
          <Arco foto={datos.foto} encuadre={datos.encuadre} alto={700} />
          <div style={{ width: 920, marginTop: 46, display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 76, color: COLORS.terracota }}>{datos.nombre}</div>
            <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: COLORS.marron }}>
              {datos.descripcion}
            </div>
            <div style={{ height: 2, width: 140, backgroundColor: COLORS.terracota, opacity: 0.6, margin: "8px 0" }} />
            {datos.precios.map((p) => (
              <div key={p.etiqueta} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: TEXTO }}>
                <span style={{ fontSize: 38, color: COLORS.marron }}>{p.etiqueta}</span>
                <span style={{ fontSize: 50, fontWeight: 700, color: COLORS.terracota }}>{p.valor}</span>
              </div>
            ))}
          </div>
          <Pie n={n} total={total} />
        </AbsoluteFill>
      );

    case "cierre":
      return (
        <AbsoluteFill style={{ backgroundColor: COLORS.terracota, alignItems: "center", justifyContent: "center", gap: 30, padding: "0 90px" }}>
          <Guarda color="crema" />
          <Img src={staticFile("marca/ceres_completo_crema_transparente.png")} style={{ width: 380 }} />
          <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 64, color: COLORS.crema, textAlign: "center", marginTop: 20 }}>
            {datos.titulo ?? "Encargá con anticipación"}
          </div>
          <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 46, color: COLORS.pergamino, textAlign: "center" }}>
            <ConMarcadores texto={datos.bajada ?? "Retirás o te lo enviamos a domicilio"} />
          </div>
          <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 56, color: COLORS.crema, marginTop: 20 }}>WhatsApp (223) 669-6933</div>
          <div style={{ fontFamily: TEXTO, fontSize: 34, color: COLORS.pergamino }}>Necochea y Quequén</div>
          <Pie n={n} total={total} claro />
        </AbsoluteFill>
      );

    case "contraste":
      return (
        <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
          <MitadFoto foto={datos.arriba} encuadre={datos.encuadreArriba} texto={`“${datos.frase}”`} tamano={54} />
          <MitadFoto foto={datos.abajo} encuadre={datos.encuadreAbajo} texto={datos.remate ?? "esa es la idea."} tamano={80} />
          <Pie n={n} total={total} claro />
        </AbsoluteFill>
      );

    case "impacto":
      return (
        <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
          <Img src={staticFile(datos.foto)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: datos.encuadre ?? "50% 50%" }} />
          <AbsoluteFill
            style={{
              background:
                datos.posicion === "abajo"
                  ? "linear-gradient(180deg, rgba(42,26,18,0.15) 0%, rgba(42,26,18,0.35) 40%, rgba(42,26,18,0.88) 100%)"
                  : "radial-gradient(ellipse at 50% 50%, rgba(42,26,18,0.7) 0%, rgba(42,26,18,0.45) 70%, rgba(42,26,18,0.3) 100%)",
            }}
          />
          <AbsoluteFill
            style={{
              alignItems: "center",
              justifyContent: datos.posicion === "abajo" ? "flex-end" : "center",
              padding: datos.posicion === "abajo" ? "0 70px 170px" : "0 70px",
            }}
          >
            {datos.lineas.map((l, i) => (
              <div key={i} style={{ ...SOBRE_FOTO, ...ESTILO_LINEA[l.estilo], textWrap: "balance" }}>
                {l.texto}
              </div>
            ))}
          </AbsoluteFill>
          <Pie n={n} total={total} claro />
        </AbsoluteFill>
      );

    case "comparacion":
      return (
        <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
          <Img src={staticFile(datos.foto)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: datos.encuadre ?? "50% 50%" }} />
          <AbsoluteFill style={{ backgroundColor: "rgba(42,26,18,0.8)" }} />
          <AbsoluteFill style={{ justifyContent: "center", padding: "0 100px", gap: 64 }}>
            <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 72, lineHeight: 1.1, color: COLORS.pergamino }}>{datos.titulo}</div>
            {datos.filas.map((f) => (
              <div
                key={f.etiqueta}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  paddingLeft: 34,
                  borderLeft: `6px solid ${f.nuestra ? LADRILLO : "rgba(247,235,216,0.35)"}`,
                  opacity: f.nuestra ? 1 : 0.75,
                }}
              >
                <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 50, color: f.nuestra ? COLORS.crema : COLORS.pergamino }}>{f.etiqueta}</div>
                <div style={{ fontFamily: TEXTO, fontSize: 42, lineHeight: 1.35, color: COLORS.crema }}>{f.texto}</div>
              </div>
            ))}
          </AbsoluteFill>
          <Pie n={n} total={total} claro />
        </AbsoluteFill>
      );
  }
};

// Un carrusel: la placa que corresponde al frame actual
export const Carrusel: React.FC<{ readonly placas: PlacaDatos[] }> = ({ placas }) => {
  const frame = useCurrentFrame();
  const datos = placas[Math.min(frame, placas.length - 1)];
  return <Placa datos={datos} n={frame + 1} total={placas.length} />;
};
