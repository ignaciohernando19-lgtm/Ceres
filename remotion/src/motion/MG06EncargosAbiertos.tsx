import { AbsoluteFill, Img, staticFile, useVideoConfig } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";
import {
  Ambiente,
  GuardaAnimada,
  LaurelCrece,
  MusicaDeFondo,
  RevelarTexto,
  SeparadorAnimado,
  useProgreso,
} from "./primitivas";
import { Efecto } from "./sonidos";

// MG06 · Encargos abiertos (13 s): plantilla semanal sobre terracota. Los días se cambian por props.

const Dia: React.FC<{ readonly texto: string; readonly desde: number }> = ({ texto, desde }) => {
  const p = useProgreso(desde, 0.8);
  return (
    <div
      style={{
        fontFamily: TITULO,
        fontWeight: 700,
        fontSize: 38,
        color: COLORS.crema,
        border: `2px solid ${COLORS.crema}`,
        padding: "14px 26px",
        opacity: p,
        scale: 0.92 + 0.08 * p,
      }}
    >
      {texto}
    </div>
  );
};

export const MG06EncargosAbiertos: React.FC<{
  readonly musica: string | null;
  readonly dias: string[];
}> = ({ musica, dias }) => {
  const { fps } = useVideoConfig();
  const llegadas = dias.map((_, i) => (3 + i * 0.6) * fps);
  const cierre = useProgreso(8.6 * fps, 1);

  return (
    <AbsoluteFill>
      <Ambiente fondo={COLORS.terracota} particulas={COLORS.crema} />
      <GuardaAnimada top={150} color="crema" />
      <GuardaAnimada top={1730} color="crema" />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 44, padding: "0 110px" }}>
        <LaurelCrece desde={6} color="crema" style={{ width: 440 }} />
        <RevelarTexto
          texto="Encargos abiertos"
          desde={18}
          style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 108, lineHeight: 1.1, color: COLORS.crema }}
        />
        <RevelarTexto
          texto="para este fin de semana"
          desde={1.6 * fps}
          style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 62, color: COLORS.pergamino }}
        />
        <div style={{ display: "flex", gap: 24, marginTop: 10 }}>
          {dias.map((d, i) => (
            <Dia key={d} texto={d} desde={llegadas[i]} />
          ))}
        </div>
        <SeparadorAnimado desde={6 * fps} color={COLORS.crema} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            opacity: cierre,
            translate: `0px ${(1 - cierre) * 24}px`,
          }}
        >
          <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 64, color: COLORS.crema }}>(223) 669-6933</div>
          <Img src={staticFile("marca/ceres_completo_crema_transparente.png")} style={{ width: 230, marginTop: 20 }} />
        </div>
      </AbsoluteFill>

      {llegadas.map((f) => (
        <Efecto key={f} sonido="tic" en={f} volumen={0.6} />
      ))}
      <Efecto sonido="campana" en={8.6 * fps} volumen={0.5} />
      <MusicaDeFondo archivo={musica} />
    </AbsoluteFill>
  );
};
