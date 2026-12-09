import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "./brand";
import { CALMA } from "./motion/primitivas";

// Reel 05 "Focanesa". v5: una sola toma continua, sin cortes (pedido del responsable de la cuenta).
// Fuente: armado 2 (VID_20261124_135724), luz corregida, 60 fps. La velocidad va "horneada" en el proxy con ffmpeg (setpts):
// 0,3 a 74,5 s del original a 2,4x; rampa suave de 2,4x a 1x hasta 75,5 s; corte del sándwich (75,5 a 82,5 s) a 1x.
// Se regenera desde public/proxies/2026-11-24_armado2_orig60_grade.mp4 con:
// ffmpeg -ss 0.3 -to 83.2 -i <armado2> -an -vf "setpts='if(lt(T,74.2),T/2.4,if(lt(T,75.2),30.9167+log(2.4/(2.4-1.4*(T-74.2)))/1.4,31.5420+(T-75.2)))/TB',fps=60" -crf 16
// Totalmente mudo.
const V = "proxies/2026-11-24_focanesa_continua_rampa.mp4";
export const FPS_REEL05 = 60;
const FPS = FPS_REEL05;
const FUNDIDO_CIERRE = 30; // la toma sigue debajo mientras entra la placa
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const HALO = "0 0 40px rgba(42,26,18,0.9), 0 0 16px rgba(42,26,18,0.7), 0 2px 6px rgba(42,26,18,0.6)";

const FIN = Math.round(38.54 * FPS); // fin de la toma (82,5 s del original)
export const DURACION_REEL05 = FIN + 4 * FPS;

// Reel 05B "video 2": misma idea con el armado 1 (VID_20261124_134457), una sola toma continua.
// 0,3 a 3,8 s a 1x (corte de la focaccia), rampa a 3,2x, 3,2x hasta 86 s, rampa a 1x, 87 a 96 s a 1x (se cierra y se muestra).
// ffmpeg -ss 0.3 -to 96.7 -i public/proxies/2026-11-24_lanzamiento_orig60_grade.mp4 -an -vf "setpts=(if(lt(T,3.5),T,if(lt(T,4.5),3.5+log(1+2.2*(T-3.5))/2.2,if(lt(T,85.7),4.0287+(T-4.5)/3.2,if(lt(T,86.7),29.4037+log(3.2/(3.2-2.2*(T-85.7)))/2.2,29.9324+(T-86.7))))))/TB,fps=60" -crf 16
export type PropsReel05 = { video: string; finSeg: number; focanesaDesde: number };
export const PROPS_REEL05B: PropsReel05 = { video: "proxies/2026-11-24_focanesa-B_continua_rampa.mp4", finSeg: 38.93, focanesaDesde: 7.2 };
export const DURACION_REEL05B = Math.round(PROPS_REEL05B.finSeg * FPS) + 4 * FPS;

type Texto = { desde: number; segundos: number; texto: string; producto?: boolean };
const TEXTOS: Texto[] = [
  { desde: 0, segundos: 3.5, texto: "Nuevo producto\nde Ceres" }, // corte de la focaccia
  { desde: 5.8, segundos: 3.8, texto: "Focanesa", producto: true }, // se abre en dos
];

const Plano: React.FC<{ video: string; fin: number }> = ({ video, fin }) => {
  const f = useCurrentFrame();
  const escala = interpolate(f, [0, fin + FUNDIDO_CIERRE], [1.03, 1.08], clamp);
  return (
    <AbsoluteFill style={{ transform: `scale(${escala})` }}>
      <OffthreadVideo src={staticFile(video)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </AbsoluteFill>
  );
};

const Rotulo: React.FC<{ t: Texto; dur: number }> = ({ t, dur }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [8, 30, dur - 18, dur], [0, 1, 1, 0], { easing: CALMA, ...clamp });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 300, textAlign: "center" }}>
      <div style={{ fontFamily: TITULO, fontWeight: 700, fontSize: t.producto ? 170 : 100, lineHeight: 1.15, letterSpacing: t.producto ? 8 : 2, width: 980, whiteSpace: "pre-line", color: COLORS.crema, textShadow: HALO, opacity: a, transform: `translateY(${(1 - a) * 14}px)` }}>
        {t.texto}
      </div>
    </AbsoluteFill>
  );
};

const Cierre: React.FC = () => {
  const f = (useCurrentFrame() * 30) / FPS; // tiempos del cierre pensados en 30 fps
  const ap = (d: number) => interpolate(f, [d, d + 14], [0, 1], { easing: CALMA, ...clamp });
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pergamino, opacity: ap(0), justifyContent: "center", alignItems: "center", textAlign: "center" }}>
      <Img src={staticFile("marca/ceres_completo_terracota_transparente.png")} style={{ width: 600, opacity: ap(6) }} />
      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 70, color: COLORS.marron, marginTop: 18, opacity: ap(14) }}>La focaccería de Necochea</div>
      <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 56, color: COLORS.marron, marginTop: 64, opacity: ap(24) }}>Encargá con anticipación</div>
      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 38, color: COLORS.terracota, marginTop: 22, opacity: ap(24) }}>WhatsApp</div>
      <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 88, color: COLORS.terracota, opacity: ap(24) }}>(223) 669-6933</div>
      <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 46, color: COLORS.marron, marginTop: 26, opacity: ap(30) }}>@ceres_sabores</div>
    </AbsoluteFill>
  );
};

export const ReelLanzamiento: React.FC<Partial<PropsReel05>> = ({ video = V, finSeg, focanesaDesde }) => {
  const fin = finSeg ? Math.round(finSeg * FPS) : FIN;
  const textos = focanesaDesde === undefined ? TEXTOS : TEXTOS.map((t) => (t.producto ? { ...t, desde: focanesaDesde } : t));
  return (
  <AbsoluteFill style={{ backgroundColor: COLORS.carbon }}>
    <Sequence from={0} durationInFrames={fin + FUNDIDO_CIERRE}>
      <Plano video={video} fin={fin} />
    </Sequence>
    {textos.map((t, i) => {
      const dur = Math.round(t.segundos * FPS);
      return (
        <Sequence key={i} from={Math.round(t.desde * FPS)} durationInFrames={dur}>
          <Rotulo t={t} dur={dur} />
        </Sequence>
      );
    })}
    <Sequence from={fin}>
      <Cierre />
    </Sequence>
  </AbsoluteFill>
  );
};
