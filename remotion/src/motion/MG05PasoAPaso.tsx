import { AbsoluteFill, Img, staticFile, useVideoConfig } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";
import { Ambiente, GuardaAnimada, MusicaDeFondo, RevelarTexto, useProgreso } from "./primitivas";
import { Efecto } from "./sonidos";

// MG05 · Paso a paso (16 s): cuatro fotos que caen como tarjetas de papel, una sobre otra

const PASOS = [
  { foto: "fotos/paso1-bollos.jpg", texto: "El bollo", giro: -4 },
  { foto: "fotos/paso2-manos.jpg", texto: "Estirado a mano", giro: 3 },
  { foto: "fotos/paso3-salsa.jpg", texto: "La salsa", giro: -2 },
  { foto: "fotos/paso4-horno.jpg", texto: "Al horno", giro: 2 },
];

const Tarjeta: React.FC<{
  readonly foto: string;
  readonly texto: string;
  readonly numero: number;
  readonly giro: number;
  readonly desde: number;
  readonly tapadaEn: number;
}> = ({ foto, texto, numero, giro, desde, tapadaEn }) => {
  const entra = useProgreso(desde, 0.9);
  const tapada = useProgreso(tapadaEn, 0.9);
  return (
    <div
      style={{
        position: "absolute",
        left: 190,
        top: 430,
        width: 700,
        backgroundColor: "#F7EBD8",
        padding: "28px 28px 34px",
        boxShadow: "0 18px 50px rgba(74,44,30,0.28)",
        display: "flex",
        flexDirection: "column",
        gap: 24,
        opacity: entra,
        translate: `${tapada * -18}px ${(1 - entra) * -140 + tapada * -10}px`,
        rotate: `${giro + (1 - entra) * -6}deg`,
        scale: 1 - tapada * 0.04,
        filter: `brightness(${1 - tapada * 0.12})`,
      }}
    >
      <Img src={staticFile(foto)} style={{ width: 644, height: 860, objectFit: "cover" }} />
      <div style={{ display: "flex", alignItems: "baseline", gap: 20, paddingLeft: 6 }}>
        <span style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 52, color: COLORS.terracota }}>{numero}</span>
        <span style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 54, color: COLORS.marron }}>
          {texto}
        </span>
      </div>
    </div>
  );
};

export const MG05PasoAPaso: React.FC<{ readonly musica: string | null }> = ({ musica }) => {
  const { fps } = useVideoConfig();
  const inicios = [0.6, 3.6, 6.6, 9.6].map((s) => s * fps);
  const final = useProgreso(12.8 * fps, 1);

  return (
    <AbsoluteFill>
      <Ambiente />
      <GuardaAnimada top={110} />
      <GuardaAnimada top={1770} />

      <AbsoluteFill style={{ opacity: 1 - final }}>
        {PASOS.map((p, i) => (
          <Tarjeta
            key={p.foto}
            foto={p.foto}
            texto={p.texto}
            numero={i + 1}
            giro={p.giro}
            desde={inicios[i]}
            tapadaEn={inicios[i + 1] ?? 99999}
          />
        ))}
      </AbsoluteFill>

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 40, opacity: final }}>
        <RevelarTexto
          texto="Así nace tu prepizza"
          desde={12.8 * fps}
          style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 96, lineHeight: 1.1, color: COLORS.terracota, padding: "0 110px" }}
        />
        <Img src={staticFile("marca/ceres_logotipo_terracota_transparente.png")} style={{ width: 340 }} />
        <div style={{ fontFamily: TEXTO, fontWeight: 600, fontSize: 38, color: COLORS.marron }}>(223) 669-6933</div>
      </AbsoluteFill>

      {inicios.map((f) => (
        <Efecto key={f} sonido="pagina" en={f} volumen={0.6} />
      ))}
      <MusicaDeFondo archivo={musica} />
    </AbsoluteFill>
  );
};
