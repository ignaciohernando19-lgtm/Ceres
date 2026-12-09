import type React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";

// Flyer promo Superclásico. Feed 1080x1350 y story 1080x1920. Sin fecha ni hora del partido.
const LADRILLO = "#A9502D";

// Sin escudos ni rombo VS (31/10/2026): la foto en arco es la protagonista. Escudos.tsx y RomboVs.tsx quedan sin usar.
export const FlyerSuperclasico: React.FC<{ readonly formato: "feed" | "story"; readonly river?: "A" | "B" }> = ({ formato }) => {
  const story = formato === "story";
  const arcoW = story ? 820 : 760;
  const arcoH = story ? 640 : 520;
  const guarda = story ? 160 : 40;
  const arco = (
    <div style={{ width: arcoW, height: arcoH, borderRadius: `${arcoW / 2}px ${arcoW / 2}px 0 0`, overflow: "hidden", border: `3px solid ${COLORS.terracota}`, outline: `2px solid ${COLORS.terracota}`, outlineOffset: 10, flexShrink: 0 }}>
      <Img src={staticFile("fotos/foc-superclasico-entera.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 55%" }} />
    </div>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pergamino, alignItems: "center", color: COLORS.marron }}>
      <Img src={staticFile("marca/ceres_guarda_griega_terracota.svg")} style={{ position: "absolute", top: guarda, left: 190, width: 700, opacity: 0.8 }} />
      <Img src={staticFile("marca/ceres_guarda_griega_terracota.svg")} style={{ position: "absolute", bottom: guarda, left: 190, width: 700, opacity: 0.8 }} />

      <Img src={staticFile("marca/ceres_completo_terracota_transparente.png")} style={{ width: story ? 120 : 116, marginTop: story ? 220 : 100 }} />
      <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: story ? 30 : 24, letterSpacing: 8, textTransform: "uppercase", color: LADRILLO, marginTop: story ? 22 : 10 }}>
        Superclásico
      </div>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: story ? 60 : 50, lineHeight: 1.1, textAlign: "center", color: COLORS.terracota, width: 900, marginTop: 6 }}>
        La previa se arma con focaccia
      </div>

            <div style={{ marginTop: story ? 34 : 30 }}>{arco}</div>
      <div style={{ fontFamily: TEXTO, fontSize: story ? 30 : 28, lineHeight: 1.3, textAlign: "center", width: story ? 860 : 820, marginTop: story ? 36 : 24 }}>
        1 focaccia individual con panceta<br />+ 1 focaccia grande sin panceta
      </div>
      <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: story ? 66 : 56, color: COLORS.terracota, marginTop: story ? 6 : 0 }}>$13.000</div>

      <div style={{ backgroundColor: LADRILLO, color: COLORS.crema, padding: story ? "14px 40px" : "10px 34px", marginTop: story ? 20 : 16, fontFamily: TITULO, fontWeight: 700, fontSize: story ? 42 : 32 }}>
        Encargá con anticipación
      </div>
      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: story ? 36 : 32, marginTop: story ? 12 : 10 }}>
        Retirás o te las enviamos a domicilio
      </div>
      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: story ? 30 : 27, marginTop: story ? 16 : 14 }}>
        WhatsApp (223) 669-6933 · @ceres_sabores
      </div>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: story ? 28 : 26, color: COLORS.terracota, marginTop: story ? 8 : 6 }}>
        La focaccería de Necochea
      </div>
    </AbsoluteFill>
  );
};
