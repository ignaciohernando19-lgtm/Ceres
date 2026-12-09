import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BAJADA, COLORS, TEXTO, TITULO } from "../brand";
import { Ambiente, CALMA, GuardaAnimada, MusicaDeFondo, RevelarTexto, useProgreso } from "./primitivas";
import { Efecto } from "./sonidos";

// MG04 · Nuestra focaccia (15 s): foto con zoom lento + ingredientes que aparecen de a uno

const INGREDIENTES = ["Cebolla morada", "Tomate cherry", "Romero de huerta", "Masa madre"];

const Foto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const revelado = useProgreso(0.8 * fps, 1.4);
  return (
    <div
      style={{
        width: 820,
        height: 1000,
        overflow: "hidden",
        border: `3px solid ${COLORS.terracota}`,
        outline: `2px solid ${COLORS.terracota}`,
        outlineOffset: 10,
        clipPath: `inset(${(1 - revelado) * 100}% 0% 0% 0%)`,
      }}
    >
      <Img
        src={staticFile("fotos/focaccia-closeup.jpeg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: interpolate(frame, [0, 15 * fps], [1.12, 1], { extrapolateRight: "clamp", easing: CALMA }),
        }}
      />
    </div>
  );
};

const Ingrediente: React.FC<{ readonly texto: string; readonly desde: number }> = ({ texto, desde }) => {
  const p = useProgreso(desde, 0.8);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        opacity: p,
        translate: `0px ${(1 - p) * 18}px`,
        fontFamily: TEXTO,
        fontWeight: 600,
        fontSize: 44,
        color: COLORS.marron,
      }}
    >
      <div style={{ width: 12, height: 12, backgroundColor: COLORS.terracota, rotate: "45deg", scale: p }} />
      {texto}
    </div>
  );
};

export const MG04NuestraFocaccia: React.FC<{ readonly musica: string | null }> = ({ musica }) => {
  const { fps } = useVideoConfig();
  const cambio = useProgreso(10 * fps, 0.8);
  const llegadas = [3, 4.2, 5.4, 6.6].map((s) => s * fps);

  return (
    <AbsoluteFill>
      <Ambiente />
      <GuardaAnimada top={110} />

      <AbsoluteFill style={{ alignItems: "center", paddingTop: 200, gap: 50 }}>
        <RevelarTexto
          texto="Nuestra focaccia"
          desde={8}
          style={{ fontFamily: TITULO, fontWeight: 700, fontSize: 92, color: COLORS.terracota }}
        />
        <Foto />
      </AbsoluteFill>

      {/* Banda inferior: primero los ingredientes, después el llamado a encargar */}
      <AbsoluteFill style={{ top: 1500, height: 300, alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            columnGap: 60,
            rowGap: 24,
            opacity: 1 - cambio,
          }}
        >
          {INGREDIENTES.map((t, i) => (
            <Ingrediente key={t} texto={t} desde={llegadas[i]} />
          ))}
        </div>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          top: 1500,
          height: 300,
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          opacity: cambio,
          translate: `0px ${(1 - cambio) * 24}px`,
        }}
      >
        <div style={{ fontFamily: BAJADA, fontStyle: "italic", fontWeight: 600, fontSize: 56, color: COLORS.marron }}>
          Con o sin panceta
        </div>
        <div style={{ fontFamily: TEXTO, fontWeight: 700, fontSize: 52, color: COLORS.terracota }}>
          Encargala: (223) 669-6933
        </div>
      </AbsoluteFill>

      <Efecto sonido="soplo" en={0.8 * fps} volumen={0.35} />
      {llegadas.map((f) => (
        <Efecto key={f} sonido="tic" en={f} volumen={0.6} />
      ))}
      <MusicaDeFondo archivo={musica} />
    </AbsoluteFill>
  );
};
