import type React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { COLORS, TEXTO, TITULO, BAJADA } from "../brand";

// Promo combo versión B (04/11/2026): otra idea respecto de FlyerPromoCombo.
// Foto a sangre (focaccia al sol, 2026-11-03_Drive/MVIMG_20261103_115843), titular grande arriba
// sobre degradé, y el combo + precio en un ticket de pergamino inclinado. Contacto chico al pie.
const LADRILLO = "#A9502D";
const SOMBRA_TXT = "0 4px 30px rgba(42,26,18,0.75), 0 2px 6px rgba(42,26,18,0.6)";

export const FlyerPromoComboB: React.FC<{ readonly formato: "feed" | "story"; readonly precio?: string }> = ({ formato, precio = "$15.000" }) => {
  const s = formato === "story";
  // Zona segura: feed recorte 3:4 (márgenes laterales ~70); story evita 250 px arriba y abajo
  const top = s ? 270 : 70;
  const bottom = s ? 260 : 60;
  const lado = 90;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
      <Img src={staticFile("fotos/foc-sol-sangre-2.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: s ? "50% 50%" : "50% 58%" }} />
      {/* Degradés para leer el texto: arriba (titular) y abajo (contacto) */}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(42,26,18,0.88) 0%, rgba(42,26,18,0.55) ${s ? 30 : 32}%, rgba(42,26,18,0) ${s ? 46 : 50}%, rgba(42,26,18,0) 68%, rgba(42,26,18,0.8) 100%)` }} />

      {/* Logo discreto */}
      <Img src={staticFile("marca/ceres_completo_crema_transparente.png")} style={{ position: "absolute", top: top - (s ? 10 : 0), right: lado, width: s ? 170 : 140, opacity: 0.95 }} />

      {/* Titular */}
      <div style={{ position: "absolute", top: top + (s ? 20 : 10), left: lado, right: lado, color: COLORS.crema, textShadow: SOMBRA_TXT }}>
        <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: s ? 64 : 54, lineHeight: 1 }}>¿No sabés qué comer?</div>
        <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: s ? 158 : 132, lineHeight: 0.92, marginTop: s ? 34 : 22, color: COLORS.pergamino, letterSpacing: -2 }}>
          Salvá<br />tu cena.
        </div>
      </div>

      {/* Ticket del combo */}
      <div style={{ position: "absolute", right: s ? 80 : 74, bottom: bottom + (s ? 150 : 112), transform: "rotate(-4deg)", width: s ? 560 : 480, backgroundColor: COLORS.crema, color: COLORS.marron, boxShadow: "0 18px 40px rgba(42,26,18,0.45)", padding: s ? "34px 40px 30px" : "28px 34px 24px", borderTop: `10px solid ${LADRILLO}` }}>
        <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: s ? 22 : 19, letterSpacing: 6, textTransform: "uppercase", color: LADRILLO }}>Combo</div>
        <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: s ? 36 : 31, lineHeight: 1.25, marginTop: 10 }}>
          2 prepizzas<br />+ 1 focaccia grande<br />con panceta
        </div>
        <div style={{ borderTop: `3px dashed ${COLORS.terracota}`, opacity: 0.6, margin: s ? "24px 0 14px" : "18px 0 10px" }} />
        <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: s ? 104 : 88, lineHeight: 1, color: COLORS.terracota, letterSpacing: -2 }}>{precio}</div>
      </div>

      {/* Contacto chico */}
      <div style={{ position: "absolute", bottom, left: lado, right: lado, display: "flex", justifyContent: "space-between", fontFamily: TEXTO, fontWeight: 600, fontSize: s ? 28 : 24, color: COLORS.crema, textShadow: SOMBRA_TXT }}>
        <span>@ceres_sabores</span>
        <span>WhatsApp (223) 669-6933</span>
      </div>
    </AbsoluteFill>
  );
};
