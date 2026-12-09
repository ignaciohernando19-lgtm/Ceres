import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BAJADA, TEXTO, TITULO } from "../brand";

// Banners web animados (loop sin salto). 8 s a 30 fps.
const C = {
  terracota: "#8B4D30", pergamino: "#F0D8B3", marron: "#4A2C1E", harina: "#F7EBD8", ladrillo: "#A9502D",
};
const FOTOS = ["fotos/foc-horneada.jpg", "fotos/foc-tabla-sol.jpg", "fotos/pre-salsa-molde.jpg"];
const MENSAJES = [
  { t: "La focaccería de Necochea", b: "Focaccias y prepizzas con masa madre" },
  { t: "Hechas a mano", b: "Ingredientes naturales y frescos" },
  { t: "Venta por encargo", b: "Retiro o envío a domicilio" },
];

// opacidad de un tramo i de n dentro del ciclo, con fundido de f frames (cíclico)
const tramo = (frame: number, total: number, i: number, n: number, f: number) => {
  const len = total / n;
  let x = (frame - i * len + total) % total; // 0..total
  if (x > total - f) x -= total; // fundido de entrada antes del arranque
  return interpolate(x, [-f, 0, len - f, len], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

const Fotos: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const frame = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  return (
    <div style={{ position: "relative", width: w, height: h, overflow: "hidden", background: C.marron }}>
      {FOTOS.map((src, i) => {
        const o = tramo(frame, D, i, FOTOS.length, 8);
        const z = 1.04;
        return (
          <Img key={src} src={staticFile(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: o, transform: `scale(${z})` }} />
        );
      })}
    </div>
  );
};

const sinSolape = (frame: number, total: number, i: number, n: number, f: number) => {
  const len = total / n;
  const x = (frame - i * len + total) % total;
  return interpolate(x, [0, f, len - f, len], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

const Mensajes: React.FC<{ tSize: number; bSize: number; gap: number; align: "left" | "center"; conBajada?: boolean }> = ({ tSize, bSize, gap, align, conBajada = true }) => {
  const frame = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {MENSAJES.map((m, i) => {
        const o = sinSolape(frame, D, i, MENSAJES.length, 10);
        return (
          <div key={i} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: align === "left" ? "flex-start" : "center", textAlign: align, opacity: o, transform: `translateY(${(1 - o) * 6}px)`, gap }}>
            <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: tSize, color: C.pergamino, lineHeight: 1.05, letterSpacing: 0.5, whiteSpace: conBajada ? "nowrap" : "normal" }}>{m.t}</div>
            {conBajada && <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: bSize, color: C.harina, lineHeight: 1.1 }}>{m.b}</div>}
          </div>
        );
      })}
    </div>
  );
};

export const BannerTira: React.FC = () => (
  <AbsoluteFill style={{ background: C.terracota, flexDirection: "row", alignItems: "stretch" }}>
    <div style={{ width: 150, display: "flex", alignItems: "center", justifyContent: "center", background: C.pergamino }}>
      <Img src={staticFile("brand/ceres_logo_terracota_transparente.png")} style={{ height: 104 }} />
    </div>
    <Fotos w={260} h={120} />
    <div style={{ flex: 1, padding: "0 34px" }}>
      <Mensajes tSize={28} bSize={25} gap={6} align="left" />
    </div>
    <div style={{ width: 300, background: C.marron, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 6 }}>
      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 15, letterSpacing: 2.5, color: C.pergamino, textTransform: "uppercase" }}>Pedidos por WhatsApp</div>
      <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 31, color: C.harina }}>(223) 669-6933</div>
      <div style={{ fontFamily: TEXTO, fontWeight: 400, fontSize: 15, color: C.pergamino }}>@ceres_sabores</div>
    </div>
  </AbsoluteFill>
);

export const BannerChico: React.FC = () => (
  <AbsoluteFill style={{ background: C.terracota }}>
    <div style={{ display: "flex", height: 112 }}>
      <Fotos w={112} h={112} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "8px 10px 6px 12px" }}>
        <Img src={staticFile("marca/ceres_logotipo_terracota_transparente.png")} style={{ height: 26, alignSelf: "flex-start", filter: "brightness(0) invert(0.9) sepia(0.4)" }} />
        <div style={{ flex: 1 }}>
          <Mensajes tSize={19} bSize={15} gap={3} align="left" conBajada={false} />
        </div>
      </div>
    </div>
    <div style={{ height: 38, background: C.marron, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
      <span style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 12, letterSpacing: 1.2, color: C.pergamino, textTransform: "uppercase" }}>WhatsApp</span>
      <span style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 18, color: C.harina }}>(223) 669-6933</span>
    </div>
  </AbsoluteFill>
);
