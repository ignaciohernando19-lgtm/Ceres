import type React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";

// Flyer fijo de lanzamiento: focaccias individuales. Feed 1080x1350 y story 1080x1920.
const LADRILLO = "#A9502D";

export const FlyerIndividuales: React.FC<{ readonly formato: "feed" | "story" }> = ({ formato }) => {
  const story = formato === "story";
  const arcoW = story ? 760 : 620;
  const arcoH = story ? 640 : 420;
  const guarda = story ? 70 : 44;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pergamino, alignItems: "center", color: COLORS.marron }}>
      <Img src={staticFile("marca/ceres_guarda_griega_terracota.svg")} style={{ position: "absolute", top: guarda, left: 190, width: 700, opacity: 0.8 }} />
      <Img src={staticFile("marca/ceres_guarda_griega_terracota.svg")} style={{ position: "absolute", bottom: guarda, left: 190, width: 700, opacity: 0.8 }} />

      <Img src={staticFile("marca/ceres_completo_terracota_transparente.png")} style={{ width: story ? 170 : 120, marginTop: story ? 130 : 114 }} />

      <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: story ? 30 : 24, letterSpacing: 8, textTransform: "uppercase", color: LADRILLO, marginTop: story ? 26 : 14 }}>
        Novedad
      </div>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: story ? 64 : 50, lineHeight: 1.1, textAlign: "center", color: COLORS.terracota, width: 900, marginTop: 8 }}>
        Ahora también en tamaño individual
      </div>

      <div
        style={{
          width: arcoW,
          height: arcoH,
          marginTop: story ? 44 : 26,
          borderRadius: `${arcoW / 2}px ${arcoW / 2}px 0 0`,
          overflow: "hidden",
          border: `3px solid ${COLORS.terracota}`,
          outline: `2px solid ${COLORS.terracota}`,
          outlineOffset: 10,
          flexShrink: 0,
        }}
      >
        <Img src={staticFile("fotos/foc-individuales.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%" }} />
      </div>

      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: story ? 42 : 34, lineHeight: 1.2, textAlign: "center", width: story ? 860 : 760, marginTop: story ? 40 : 24 }}>
        Nuestra focaccia de masa madre, hecha a mano, en porción para una{" "}persona.
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 36, marginTop: story ? 30 : 18, fontFamily: TEXTO, color: COLORS.marron }}>
        <span style={{ fontSize: story ? 34 : 28 }}>
          Con panceta <b style={{ fontSize: story ? 44 : 36, color: COLORS.terracota }}>$5.500</b>
        </span>
        <div style={{ width: 12, height: 12, backgroundColor: COLORS.terracota, rotate: "45deg" }} />
        <span style={{ fontSize: story ? 34 : 28 }}>
          Sin panceta <b style={{ fontSize: story ? 44 : 36, color: COLORS.terracota }}>$5.000</b>
        </span>
      </div>

      <div style={{ backgroundColor: LADRILLO, color: COLORS.crema, padding: story ? "18px 44px" : "12px 36px", marginTop: story ? 40 : 24, fontFamily: TITULO, fontWeight: 700, fontSize: story ? 42 : 34 }}>
        Encargá con anticipación
      </div>
      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: story ? 38 : 30, marginTop: story ? 14 : 8 }}>
        Retirás o te lo enviamos a domicilio
      </div>
      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: story ? 32 : 26, marginTop: story ? 24 : 12 }}>
        WhatsApp (223) 669-6933 · @ceres_sabores
      </div>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: story ? 30 : 24, color: COLORS.terracota, marginTop: story ? 12 : 6 }}>
        La focaccería de Necochea
      </div>
    </AbsoluteFill>
  );
};
