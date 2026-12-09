import type React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { COLORS, TEXTO, TITULO, BAJADA } from "../brand";

// Story "La final de hoy" (21/11/2026): familia de FlyerPromoComboLluvia (foto a sangre, título Cinzel crema,
// degradé marrón, logo crema arriba a la derecha, contacto al pie). Sin equipos, escudos ni horarios.
// Guiño futbolero: línea de mitad de cancha y círculo central muy leves detrás del título.
const SOMBRA_TXT = "0 4px 30px rgba(30,24,22,0.8), 0 2px 6px rgba(30,24,22,0.6)";

export const FlyerFinalHoy: React.FC = () => {
  const lado = 90;
  const top = 270;
  const bottom = 260;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
      <Img src={staticFile("fotos/foc-lluvia-galeria.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 60%", filter: "saturate(1.05) contrast(1.02)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(42,26,18,0.9) 0%, rgba(42,26,18,0.6) 32%, rgba(42,30,24,0) 50%, rgba(42,26,18,0) 66%, rgba(42,26,18,0.85) 100%)" }} />

      {/* Línea de cancha muy leve */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.14 }}>
        <line x1={0} y1={600} x2={1080} y2={600} stroke={COLORS.pergamino} strokeWidth={3} />
        <circle cx={540} cy={600} r={230} fill="none" stroke={COLORS.pergamino} strokeWidth={3} />
        <circle cx={540} cy={600} r={9} fill={COLORS.pergamino} />
      </svg>

      <Img src={staticFile("marca/ceres_completo_crema_transparente.png")} style={{ position: "absolute", top: top - 10, right: lado, width: 170, opacity: 0.95 }} />

      <div style={{ position: "absolute", top: top + 30, left: lado, right: lado, color: COLORS.crema, textShadow: SOMBRA_TXT }}>
        <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 500, fontSize: 64, lineHeight: 1, color: COLORS.crema }}>La final de hoy</div>
        <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 128, lineHeight: 0.95, marginTop: 95, color: COLORS.pergamino, letterSpacing: -2 }}>
          Acompañala<br />con una<br />focaccia
        </div>
      </div>

      <div style={{ position: "absolute", bottom: bottom + 90, left: lado, right: lado, fontFamily: TEXTO, fontWeight: 600, fontSize: 30, letterSpacing: 5, textTransform: "uppercase", color: COLORS.crema, textShadow: SOMBRA_TXT }}>
        Encargá con anticipación
      </div>

      <div style={{ position: "absolute", bottom, left: lado, right: lado, display: "flex", justifyContent: "space-between", fontFamily: TEXTO, fontWeight: 600, fontSize: 28, color: COLORS.crema, textShadow: SOMBRA_TXT }}>
        <span>@ceres_sabores</span>
        <span>WhatsApp (223) 669-6933</span>
      </div>
    </AbsoluteFill>
  );
};
