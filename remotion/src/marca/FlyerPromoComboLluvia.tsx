import type React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { COLORS, TEXTO, TITULO, BAJADA } from "../brand";

// Promo combo "día de lluvia" (14/11/2026): variante de FlyerPromoComboB con el mismo ticket y precio.
// Cambia la foto (living con luz nublada de ventana y estufa, 2026-10-19_Living/ceres_focaccia_living-ventana_04),
// el llamador y un velo frío con lluvia muy leve en la parte de arriba.
const LADRILLO = "#A9502D";
const SOMBRA_TXT = "0 4px 30px rgba(30,24,22,0.8), 0 2px 6px rgba(30,24,22,0.6)";

// Trazos de lluvia deterministas (sin random): finos, diagonales, solo en el tercio superior
const gotas = (w: number, h: number) => {
  const out: { x: number; y: number; l: number; o: number }[] = [];
  for (let i = 0; i < 70; i++) {
    const a = Math.sin(i * 12.9898) * 43758.5453;
    const b = Math.sin(i * 78.233) * 12345.678;
    const fx = a - Math.floor(a);
    const fy = b - Math.floor(b);
    out.push({ x: fx * (w + 200) - 100, y: fy * h, l: 40 + ((i * 37) % 50), o: 0.1 + ((i * 13) % 10) / 70 });
  }
  return out;
};

export const FlyerPromoComboLluvia: React.FC<{ readonly formato: "feed" | "story"; readonly precio?: string }> = ({ formato, precio = "$15.000" }) => {
  const s = formato === "story";
  const W = 1080;
  const H = s ? 1920 : 1350;
  const top = s ? 270 : 70;
  const bottom = s ? 260 : 60;
  const lado = 90;
  const zonaLluvia = H * (s ? 0.45 : 0.5);
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
      <Img src={staticFile(s ? "fotos/foc-lluvia-galeria.jpg" : "fotos/foc-lluvia-living-2.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: s ? "45% 60%" : "50% 62%", filter: "saturate(1.04) contrast(1.02)" }} />
      {/* Degradé con velo frío arriba (día de lluvia) que se calienta hacia la foto */}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(42,26,18,0.88) 0%, rgba(42,26,18,0.55) ${s ? 30 : 32}%, rgba(42,30,24,0) ${s ? 46 : 50}%, rgba(42,26,18,0) 68%, rgba(42,26,18,0.82) 100%)` }} />

      <Img src={staticFile("marca/ceres_completo_crema_transparente.png")} style={{ position: "absolute", top: top - (s ? 10 : 0), right: lado, width: s ? 170 : 140, opacity: 0.95 }} />

      <div style={{ position: "absolute", top: top + (s ? 20 : 10), left: lado, right: lado, color: COLORS.crema, textShadow: SOMBRA_TXT }}>
        <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: s ? 150 : 124, lineHeight: 0.92, marginTop: s ? 34 : 22, color: COLORS.pergamino, letterSpacing: -2 }}>
          Promo<br />del finde
        </div>
      </div>

      {/* Ticket del combo (igual a la versión B) */}
      <div style={{ position: "absolute", right: s ? 80 : 74, bottom: bottom + (s ? 150 : 112), transform: "rotate(-4deg)", width: s ? 560 : 480, backgroundColor: COLORS.crema, color: COLORS.marron, boxShadow: "0 18px 40px rgba(42,26,18,0.45)", padding: s ? "34px 40px 30px" : "28px 34px 24px", borderTop: `10px solid ${LADRILLO}` }}>
        <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: s ? 22 : 19, letterSpacing: 6, textTransform: "uppercase", color: LADRILLO }}>Combo</div>
        <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: s ? 36 : 31, lineHeight: 1.25, marginTop: 10 }}>
          2 prepizzas<br />+ 1 focaccia grande<br />con panceta
        </div>
        <div style={{ borderTop: `3px dashed ${COLORS.terracota}`, opacity: 0.6, margin: s ? "24px 0 14px" : "18px 0 10px" }} />
        <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: s ? 104 : 88, lineHeight: 1, color: COLORS.terracota, letterSpacing: -2 }}>{precio}</div>
      </div>

      <div style={{ position: "absolute", bottom, left: lado, right: lado, display: "flex", justifyContent: "space-between", fontFamily: TEXTO, fontWeight: 600, fontSize: s ? 28 : 24, color: COLORS.crema, textShadow: SOMBRA_TXT }}>
        <span>@ceres_sabores</span>
        <span>WhatsApp (223) 669-6933</span>
      </div>
    </AbsoluteFill>
  );
};
