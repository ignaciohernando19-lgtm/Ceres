import { Audio } from "@remotion/media";
import { Sequence, staticFile } from "remotion";

// Efectos de sonido generados en ElevenLabs (originales en Proyectos/Audios ElevenLabs/panaderia/efectos),
// copiados a public/sfx/ con el pico emparejado en -6 dB: el volumen de cada uso se decide en <Efecto>.
export const SFX = {
  pagina: "sfx/pagina.mp3",
  soplo: "sfx/soplo.mp3",
  campana: "sfx/campana.mp3",
  tic: "sfx/tic.mp3",
} as const;

// Un efecto puntual en el frame `en`, siempre bajo para acompañar sin protagonismo
export const Efecto: React.FC<{
  readonly sonido: keyof typeof SFX;
  readonly en: number;
  readonly volumen?: number;
}> = ({ sonido, en, volumen = 0.35 }) => (
  <Sequence from={en} layout="none">
    <Audio src={staticFile(SFX[sonido])} volume={volumen} />
  </Sequence>
);
