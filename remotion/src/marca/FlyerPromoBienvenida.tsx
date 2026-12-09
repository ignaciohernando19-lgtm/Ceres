import type React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { COLORS, TEXTO, TITULO, BAJADA } from "../brand";

// Promo de Bienvenida (17/11/2026): familia de FlyerPromoComboLluvia (foto a sangre, título Cinzel crema,
// logo arriba a la derecha) con el beneficio en un sello circular ladrillo. Foto: foc-lluvia-living-2.jpg.
const LADRILLO = "#A9502D";
const SOMBRA_TXT = "0 4px 30px rgba(30,24,22,0.8), 0 2px 6px rgba(30,24,22,0.6)";

export const FlyerPromoBienvenida: React.FC = () => {
  const lado = 90;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
      <Img src={staticFile("fotos/foc-lluvia-living-2.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "62% 70%", filter: "saturate(1.08) contrast(1.03)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(42,26,18,0.92) 0%, rgba(42,26,18,0.7) 30%, rgba(42,26,18,0.15) 50%, rgba(42,26,18,0) 62%, rgba(42,26,18,0.5) 78%, rgba(42,26,18,0.92) 100%)" }} />

      <Img src={staticFile("marca/ceres_completo_crema_transparente.png")} style={{ position: "absolute", top: 250, right: lado, width: 170, opacity: 0.95 }} />

      <div style={{ position: "absolute", top: 300, left: lado, right: 260, color: COLORS.crema, textShadow: SOMBRA_TXT }}>
        <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 112, lineHeight: 0.98, color: COLORS.pergamino, letterSpacing: -2 }}>
          Promo de<br />Bienvenida
        </div>
      </div>
      <div style={{ position: "absolute", top: 590, left: lado, right: 470, fontFamily: BAJADA, fontStyle: "italic", fontSize: 50, lineHeight: 1.15, color: COLORS.crema, textShadow: SOMBRA_TXT }}>
        Si nunca nos pediste, tu primer pedido tiene 15% de descuento.
      </div>

      {/* Sello circular del beneficio */}
      <div style={{ position: "absolute", top: 700, right: 60, width: 400, height: 400, borderRadius: "50%", backgroundColor: LADRILLO, transform: "rotate(8deg)", boxShadow: "0 18px 40px rgba(42,26,18,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "absolute", inset: 14, borderRadius: "50%", border: `3px dashed ${COLORS.pergamino}`, opacity: 0.75 }} />
        <div style={{ textAlign: "center", color: COLORS.pergamino }}>
          <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 160, lineHeight: 0.9, letterSpacing: -4 }}>15%</div>
          <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 54, letterSpacing: 12, marginTop: 6, marginLeft: 10 }}>OFF</div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 250, left: lado, right: lado, textAlign: "center", color: COLORS.crema, textShadow: SOMBRA_TXT }}>
        <div style={{ display: "inline-block", backgroundColor: COLORS.pergamino, color: COLORS.marron, fontFamily: TEXTO, fontWeight: 700, fontSize: 64, padding: "18px 44px", borderRadius: 60, textShadow: "none", boxShadow: "0 12px 30px rgba(42,26,18,0.45)" }}>@ceres_sabores</div>
        <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 28, marginTop: 26 }}>WhatsApp (223) 669-6933</div>
      </div>
    </AbsoluteFill>
  );
};
