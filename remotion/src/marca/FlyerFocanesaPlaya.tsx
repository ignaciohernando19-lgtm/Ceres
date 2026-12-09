import type React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { COLORS, TEXTO, TITULO, BAJADA } from "../brand";

// Placa Focanesa playa (27/11/2026): la foto manda. Foto propia a sangre (MVIMG_20261124_135915, corte con las capas),
// un solo bloque de texto chico abajo sobre un degradé suave, logo crema chico y @ceres_sabores.
// Sin precio ni "Encargá con anticipación". Guiño estival: una ola fina en arena/sol bajo el título.
// opcion "A": "El mejor almuerzo para la playa" + "Focanesa" chico. opcion "B": "Llevate tu Focanesa y almorzá en la playa".
type Props = { formato: "feed" | "story"; opcion: "A" | "B" };

const SOL = "#E3A857"; // arena al sol: único acento estival
const SOMBRA = "0 2px 18px rgba(30,20,14,0.55)";

const Ola: React.FC<{ ancho: number }> = ({ ancho }) => (
  <svg width={ancho} height={14} viewBox={`0 0 ${ancho} 14`} style={{ display: "block" }}>
    <path
      d={Array.from({ length: Math.ceil(ancho / 24) }, (_, i) => `${i === 0 ? "M0 7" : ""} q6 -6 12 0 t12 0`).join(" ")}
      fill="none"
      stroke={SOL}
      strokeWidth={2.5}
      strokeLinecap="round"
    />
  </svg>
);

export const FlyerFocanesaPlaya: React.FC<Props> = ({ formato, opcion }) => {
  const story = formato === "story";
  const lado = story ? 84 : 96; // feed: dentro del recorte 3:4 (~34 px por lado)
  const b = opcion === "B";
  // B usa otra foto (MVIMG_134822: las dos mitades apiladas en la mano). En la story el texto va en la franja de tabla
  // entre el sándwich y el cuchillo; el cuchillo queda bajo el degradé. En la feed el encuadre corta antes del cuchillo.
  const abajo = b ? (story ? 405 : 58) : story ? 260 : 72; // story: fuera de la barra de respuesta
  const tit = b ? (story ? 54 : 44) : story ? 60 : 50;
  const bajada = b ? (story ? 33 : 28) : story ? 36 : 31;
  const foto = b
    ? { src: "fotos/focanesa-playa-b.jpg", pos: story ? "50% 0%" : "50% 29%", tr: "none", origen: "50% 50%" }
    : { src: "fotos/focanesa-playa.jpg", pos: story ? "50% 0%" : "50% 30%", tr: story ? "scale(1.1)" : "scale(1.04)", origen: story ? "50% 75%" : "50% 30%" };
  const degrade = b
    ? story
      ? "linear-gradient(180deg, rgba(42,26,18,0) 62%, rgba(42,26,18,0.6) 70%, rgba(42,26,18,0.88) 78%, rgba(42,26,18,0.95) 85%, rgba(42,26,18,0.96) 100%)"
      : "linear-gradient(180deg, rgba(42,26,18,0) 74%, rgba(42,26,18,0.6) 82%, rgba(42,26,18,0.88) 100%)"
    : story
      ? "linear-gradient(180deg, rgba(42,26,18,0) 58%, rgba(42,26,18,0.55) 74%, rgba(42,26,18,0.82) 100%)"
      : "linear-gradient(180deg, rgba(42,26,18,0) 60%, rgba(42,26,18,0.55) 76%, rgba(42,26,18,0.85) 100%)";
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
      <Img
        src={staticFile(foto.src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: foto.pos,
          transform: foto.tr,
          transformOrigin: foto.origen,
        }}
      />
      {/* Degradé solo en la franja del texto */}
      <AbsoluteFill
        style={{
          background: degrade,
        }}
      />

      <div style={{ position: "absolute", left: lado, right: lado, bottom: abajo, color: COLORS.crema, textShadow: SOMBRA, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div>
        {opcion === "A" && (
          <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: story ? 24 : 21, letterSpacing: 7, textTransform: "uppercase", color: COLORS.pergamino, marginBottom: 14 }}>
            Focanesa
          </div>
        )}
        <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: tit, lineHeight: 1.08, color: COLORS.crema }}>
          {opcion === "A" ? (
            <>El mejor almuerzo<br />para la playa</>
          ) : (
            <>Llevate tu Focanesa<br />y almorzá en la playa</>
          )}
        </div>
        <div style={{ margin: b ? (story ? "18px 0 14px" : "14px 0 10px") : story ? "22px 0 18px" : "18px 0 14px" }}>
          <Ola ancho={story ? 120 : 104} />
        </div>
        <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 500, fontSize: bajada, lineHeight: 1.2, color: COLORS.pergamino, maxWidth: story ? 860 : 760 }}>
          Milanesa, rúcula, mozzarella, tomate y alioli<br />en focaccia de masa madre.
        </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: story ? 14 : 10, flexShrink: 0 }}>
          <Img src={staticFile("marca/ceres_completo_crema_transparente.png")} style={{ width: story ? 112 : 92, opacity: 0.92, filter: "drop-shadow(0 2px 10px rgba(30,20,14,0.5))" }} />
          <span style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: story ? 21 : 17, letterSpacing: 0.5, color: COLORS.crema }}>@ceres_sabores</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
