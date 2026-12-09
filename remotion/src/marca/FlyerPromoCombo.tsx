import type React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { COLORS, TEXTO, TITULO, BAJADA } from "../brand";

// Promo fija de carta (04/11/2026): 2 prepizzas + 1 focaccia grande con panceta. Sin fecha.
// Copia de FlyerSuperclasico (sin escudos), sin referencias a fútbol. Feed 1080x1350 y story 1080x1920.
const LADRILLO = "#A9502D";

export const FlyerPromoCombo: React.FC<{ readonly formato: "feed" | "story"; readonly precio?: string }> = ({ formato, precio = "$15.000" }) => {
  const story = formato === "story";
  const arcoW = story ? 560 : 470;
  const arcoH = story ? 560 : 440;
  const circ = story ? 360 : 300;
  const guarda = story ? 160 : 40;
  const borde = { border: `3px solid ${COLORS.terracota}`, outline: `2px solid ${COLORS.terracota}`, outlineOffset: 10, overflow: "hidden" as const, flexShrink: 0 };
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pergamino, alignItems: "center", color: COLORS.marron }}>
      <Img src={staticFile("marca/ceres_guarda_griega_terracota.svg")} style={{ position: "absolute", top: guarda, left: 190, width: 700, opacity: 0.8 }} />
      <Img src={staticFile("marca/ceres_guarda_griega_terracota.svg")} style={{ position: "absolute", bottom: guarda, left: 190, width: 700, opacity: 0.8 }} />

      <Img src={staticFile("marca/ceres_completo_terracota_transparente.png")} style={{ width: story ? 120 : 100, marginTop: story ? 220 : 110 }} />
      <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: story ? 30 : 24, letterSpacing: 8, textTransform: "uppercase", color: LADRILLO, marginTop: story ? 22 : 8 }}>
        ¿No sabés qué comer?
      </div>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: story ? 64 : 52, lineHeight: 1.1, textAlign: "center", color: COLORS.terracota, width: 900, marginTop: 4 }}>
        Salvá tu cena con esto
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: story ? 40 : 36, marginTop: story ? 50 : 30 }}>
        <div style={{ ...borde, width: arcoW, height: arcoH, borderRadius: `${arcoW / 2}px ${arcoW / 2}px 0 0` }}>
          <Img src={staticFile("fotos/foc-tabla-sol.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "40% 55%" }} />
        </div>
        <div style={{ ...borde, width: circ, height: circ, borderRadius: "50%" }}>
          <Img src={staticFile("fotos/pre-en-mano.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%", transform: "scale(1.3)" }} />
        </div>
      </div>

      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: story ? 44 : 36, lineHeight: 1.25, textAlign: "center", width: 900, marginTop: story ? 50 : 30 }}>
        2 prepizzas + 1 focaccia<br />con panceta
      </div>
      <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: story ? 96 : 72, color: COLORS.terracota, lineHeight: 1.05, marginTop: story ? 10 : 4 }}>{precio}</div>

      <div style={{ backgroundColor: LADRILLO, color: COLORS.crema, padding: story ? "14px 40px" : "10px 34px", marginTop: story ? 26 : 14, fontFamily: TITULO, fontWeight: 700, fontSize: story ? 42 : 32 }}>
        Encargá con anticipación
      </div>
      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: story ? 36 : 30, marginTop: story ? 12 : 8 }}>
        Retirás o te las enviamos a domicilio
      </div>
      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: story ? 30 : 26, marginTop: story ? 16 : 10 }}>
        WhatsApp (223) 669-6933 · @ceres_sabores
      </div>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: story ? 28 : 24, color: COLORS.terracota, marginTop: story ? 8 : 4 }}>
        La focaccería de Necochea
      </div>
    </AbsoluteFill>
  );
};
