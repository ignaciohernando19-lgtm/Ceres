import { AbsoluteFill, Img, staticFile, useVideoConfig } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";
import {
  Ambiente,
  GuardaAnimada,
  LaurelCrece,
  MusicaDeFondo,
  RevelarTexto,
  useProgreso,
} from "./primitivas";

// MG03 · Cómo pedir (15 s): tres pasos que se encadenan con una línea y cierre con el WhatsApp

const Paso: React.FC<{ readonly numero: number; readonly texto: string; readonly desde: number }> = ({
  numero,
  texto,
  desde,
}) => {
  const circulo = useProgreso(desde, 1);
  const r = 46;
  const perimetro = 2 * Math.PI * r;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 40, width: 860 }}>
      <div style={{ position: "relative", width: 110, height: 110, flexShrink: 0 }}>
        <svg width={110} height={110} style={{ position: "absolute", inset: 0, rotate: "-90deg" }}>
          <circle
            cx={55}
            cy={55}
            r={r}
            fill="none"
            stroke={COLORS.terracota}
            strokeWidth={3}
            strokeDasharray={perimetro}
            strokeDashoffset={perimetro * (1 - circulo)}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: TITULO,
            fontWeight: 700,
            fontSize: 52,
            color: COLORS.terracota,
            opacity: circulo,
          }}
        >
          {numero}
        </div>
      </div>
      <RevelarTexto
        texto={texto}
        desde={desde + 10}
        style={{ justifyContent: "flex-start", textAlign: "left", fontFamily: TEXTO, fontWeight: 600, fontSize: 48, lineHeight: 1.2, color: COLORS.marron }}
      />
    </div>
  );
};

// Línea vertical que une un paso con el siguiente
const Union: React.FC<{ readonly desde: number }> = ({ desde }) => {
  const p = useProgreso(desde, 0.8);
  return (
    <div style={{ width: 860, display: "flex" }}>
      <div style={{ width: 110, display: "flex", justifyContent: "center" }}>
        <div style={{ width: 3, height: 56 * p, backgroundColor: COLORS.terracota, opacity: 0.6 }} />
      </div>
    </div>
  );
};

export const MG03ComoPedir: React.FC<{ readonly musica: string | null }> = ({ musica }) => {
  const { fps } = useVideoConfig();
  const salidaPasos = useProgreso(9 * fps, 0.8);
  const cta = useProgreso(9.6 * fps, 1.2);

  return (
    <AbsoluteFill>
      <Ambiente />
      <GuardaAnimada top={150} />
      <GuardaAnimada top={1730} />

      {/* Título + pasos: se despiden juntos para dar lugar al contacto */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 0,
          opacity: 1 - salidaPasos,
          translate: `0px ${-salidaPasos * 30}px`,
        }}
      >
        <RevelarTexto
          texto="¿Cómo pedir?"
          desde={8}
          style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 104, color: COLORS.terracota, marginBottom: 80 }}
        />
        <Paso numero={1} texto="Escribinos por WhatsApp" desde={1.6 * fps} />
        <Union desde={3.1 * fps} />
        <Paso numero={2} texto="Elegí focaccia o prepizza" desde={3.6 * fps} />
        <Union desde={5.1 * fps} />
        <Paso numero={3} texto="Retirás o te lo llevamos" desde={5.6 * fps} />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 34,
          opacity: cta,
          translate: `0px ${(1 - cta) * 30}px`,
        }}
      >
        <LaurelCrece desde={9.6 * fps} style={{ width: 440 }} />
        <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 62, color: COLORS.marron }}>
          Encargá con anticipación
        </div>
        <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 96, color: COLORS.terracota }}>
          (223) 669-6933
        </div>
        <Img src={staticFile("marca/ceres_logotipo_terracota_transparente.png")} style={{ width: 320, marginTop: 40 }} />
        <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 36, color: COLORS.marron }}>
          @ceres_sabores · Necochea y Quequén
        </div>
      </AbsoluteFill>

      <MusicaDeFondo archivo={musica} />
    </AbsoluteFill>
  );
};
