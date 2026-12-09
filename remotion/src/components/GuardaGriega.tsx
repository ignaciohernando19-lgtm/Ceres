import { useId } from "react";

// Franja de meandro griego, el recurso de borde de todas las piezas de Ceres
export const GuardaGriega: React.FC<{
  readonly color: string;
  readonly height?: number;
  readonly style?: React.CSSProperties;
}> = ({ color, height = 44, style }) => {
  const id = useId();
  const unit = height;

  return (
    <svg width="100%" height={height} style={style}>
      <defs>
        <pattern
          id={id}
          width={unit}
          height={unit}
          patternUnits="userSpaceOnUse"
          viewBox="0 0 40 40"
        >
          <path
            d="M0 36 H36 V4 H8 V28 H28 V12 H16 V20"
            fill="none"
            stroke={color}
            strokeWidth={3.5}
            strokeLinecap="square"
          />
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${id})`} />
    </svg>
  );
};
