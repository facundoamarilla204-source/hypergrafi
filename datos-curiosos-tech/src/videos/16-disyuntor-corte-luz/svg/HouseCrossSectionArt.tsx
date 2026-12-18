import React from "react";
import { CROSS_SECTION_PALETTE } from "../script";

export type Point2D = { x: number; y: number };

/**
 * Filtros SVG reutilizables de resplandor (Glow) para electricidad, fugas e iluminación cálida.
 */
export const GlowFilterDefs: React.FC<{ prefix?: string }> = ({
  prefix = "cs",
}) => (
  <defs>
    <filter
      id={`${prefix}-mint-glow`}
      x="-45%"
      y="-45%"
      width="190%"
      height="190%"
    >
      <feGaussianBlur stdDeviation="7" result="blur1" />
      <feGaussianBlur stdDeviation="16" result="blur2" />
      <feMerge>
        <feMergeNode in="blur2" />
        <feMergeNode in="blur1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter
      id={`${prefix}-cyan-glow`}
      x="-45%"
      y="-45%"
      width="190%"
      height="190%"
    >
      <feGaussianBlur stdDeviation="6" result="blur1" />
      <feGaussianBlur stdDeviation="14" result="blur2" />
      <feMerge>
        <feMergeNode in="blur2" />
        <feMergeNode in="blur1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter
      id={`${prefix}-coral-glow`}
      x="-50%"
      y="-50%"
      width="200%"
      height="200%"
    >
      <feGaussianBlur stdDeviation="8" result="blur1" />
      <feGaussianBlur stdDeviation="18" result="blur2" />
      <feMerge>
        <feMergeNode in="blur2" />
        <feMergeNode in="blur1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter
      id={`${prefix}-warm-glow`}
      x="-60%"
      y="-60%"
      width="220%"
      height="220%"
    >
      <feGaussianBlur stdDeviation="24" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <radialGradient id={`${prefix}-lamp-cone`} cx="50%" cy="15%" r="80%">
      <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.48" />
      <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.16" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>

    <linearGradient id={`${prefix}-night-sky`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#0B1224" />
      <stop offset="100%" stopColor="#1E2B4B" />
    </linearGradient>

    <linearGradient id={`${prefix}-fridge-grad`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#E2E8F0" />
      <stop offset="100%" stopColor="#CBD5E1" />
    </linearGradient>
  </defs>
);

/**
 * Ventana nocturna con cielo estrellado y luna creciente.
 */
export const NightWindowSvg: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  prefix?: string;
  frame?: number;
}> = ({ x, y, width, height, prefix = "cs", frame = 0 }) => {
  const starTwinkle = 0.65 + Math.sin(frame * 0.08) * 0.35;
  const starTwinkle2 = 0.65 + Math.cos(frame * 0.065 + 1.2) * 0.35;
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Marco exterior */}
      <rect
        x={-6}
        y={-6}
        width={width + 12}
        height={height + 12}
        rx={16}
        fill="#3B4963"
      />
      {/* Vidrio cielo nocturno */}
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={11}
        fill={`url(#${prefix}-night-sky)`}
      />
      {/* Luna creciente */}
      <g transform={`translate(${width * 0.72}, ${height * 0.28})`}>
        <circle cx={0} cy={0} r={16} fill="#FEF3C7" />
        <circle cx={7} cy={-4} r={14} fill="#101B34" />
      </g>
      {/* Estrellas */}
      <circle
        cx={width * 0.24}
        cy={height * 0.24}
        r={2.8}
        fill="#FEF9C3"
        opacity={starTwinkle}
      />
      <circle
        cx={width * 0.44}
        cy={height * 0.38}
        r={2.2}
        fill="#E0F2FE"
        opacity={starTwinkle2}
      />
      <circle
        cx={width * 0.3}
        cy={height * 0.62}
        r={2}
        fill="#FEF9C3"
        opacity={starTwinkle2}
      />
      <circle
        cx={width * 0.76}
        cy={height * 0.66}
        r={2.4}
        fill="#E0F2FE"
        opacity={starTwinkle}
      />
      {/* Parteluces de la ventana */}
      <line
        x1={width / 2}
        y1={0}
        x2={width / 2}
        y2={height}
        stroke="#475569"
        strokeWidth={5}
      />
      <line
        x1={0}
        y1={height * 0.52}
        x2={width}
        y2={height * 0.52}
        stroke="#475569"
        strokeWidth={5}
      />
      {/* Repisa */}
      <rect
        x={-12}
        y={height + 4}
        width={width + 24}
        height={11}
        rx={5.5}
        fill="#475569"
      />
    </g>
  );
};

/**
 * Personaje minimalista redondeado sin rasgos recargados.
 */
export const MinimalCharacterSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose?: "standing" | "reachingRight" | "shocked" | "sitting";
  shirtColor?: string;
  darkened?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  pose = "standing",
  shirtColor = "#60A5FA",
  darkened = false,
}) => {
  const skin = darkened ? "#8A7668" : "#FBD5B5";
  const shirt = darkened ? "#283952" : shirtColor;
  const pants = darkened ? "#162033" : "#334155";
  const hair = darkened ? "#121826" : "#1E293B";

  if (pose === "sitting") {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* Piernas dobladas sentadas */}
        <path
          d="M -12 52 L 28 52 Q 44 52 44 68 L 44 102"
          stroke={pants}
          strokeWidth={22}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Zapatilla */}
        <ellipse cx={50} cy={106} rx={14} ry={8} fill="#E2E8F0" />
        {/* Torso redondeado */}
        <rect x={-28} y={-8} width={54} height={70} rx={26} fill={shirt} />
        {/* Brazo apoyado */}
        <path
          d="M 4 12 Q 26 26 36 32"
          stroke={shirt}
          strokeWidth={16}
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={40} cy={34} r={8.5} fill={skin} />
        {/* Cabeza */}
        <circle cx={0} cy={-38} r={27} fill={skin} />
        {/* Pelo redondeado simple */}
        <path
          d="M -25 -44 C -24 -68 18 -70 25 -44 C 14 -53 -12 -53 -25 -44 Z"
          fill={hair}
        />
        {/* Ojo minimalista mirando a la derecha */}
        <circle cx={11} cy={-38} r={3} fill="#1E293B" />
      </g>
    );
  }

  const isReaching = pose === "reachingRight" || pose === "shocked";
  const isShocked = pose === "shocked";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Sombra en el piso */}
      <ellipse cx={0} cy={126} rx={36} ry={8} fill="rgba(0,0,0,0.3)" />

      {/* Piernas */}
      <line
        x1={-12}
        y1={56}
        x2={-15}
        y2={116}
        stroke={pants}
        strokeWidth={19}
        strokeLinecap="round"
      />
      <line
        x1={12}
        y1={56}
        x2={17}
        y2={116}
        stroke={pants}
        strokeWidth={19}
        strokeLinecap="round"
      />
      {/* Zapatillas */}
      <ellipse cx={-12} cy={120} rx={13} ry={7} fill={darkened ? "#334155" : "#E2E8F0"} />
      <ellipse cx={21} cy={120} rx={13} ry={7} fill={darkened ? "#334155" : "#E2E8F0"} />

      {/* Brazo izquierdo */}
      <path
        d={isShocked ? "M -22 10 Q -48 -4 -44 -20" : "M -20 12 Q -32 34 -26 52"}
        stroke={shirt}
        strokeWidth={16}
        strokeLinecap="round"
        fill="none"
      />
      <circle
        cx={isShocked ? -44 : -26}
        cy={isShocked ? -23 : 55}
        r={8}
        fill={skin}
      />

      {/* Torso redondeado */}
      <rect x={-26} y={-6} width={52} height={74} rx={26} fill={shirt} />

      {/* Brazo derecho (extendido hacia heladera cuando toca) */}
      <path
        d={
          isReaching
            ? "M 20 12 Q 46 8 70 4"
            : "M 20 12 Q 32 34 26 52"
        }
        stroke={shirt}
        strokeWidth={16}
        strokeLinecap="round"
        fill="none"
      />
      <circle
        cx={isReaching ? 74 : 26}
        cy={isReaching ? 4 : 55}
        r={8.5}
        fill={skin}
      />

      {/* Cabeza */}
      <circle cx={0} cy={-38} r={27} fill={skin} />
      {/* Pelo simple */}
      <path
        d="M -26 -44 C -24 -70 22 -70 26 -44 C 14 -54 -14 -54 -26 -44 Z"
        fill={hair}
      />

      {/* Rasgos mínimos */}
      {isShocked ? (
        <>
          <circle cx={9} cy={-40} r={3.6} fill="#0F172A" />
          <circle cx={10} cy={-27} r={4.5} fill="#0F172A" />
        </>
      ) : (
        <circle cx={10} cy={-38} r={3} fill={darkened ? "#E2E8F0" : "#1E293B"} />
      )}
    </g>
  );
};

/**
 * Tablero eléctrico montado en la pared izquierda para vistas de casa en corte transversal.
 */
export const WallPanelMiniSvg: React.FC<{
  x: number;
  y: number;
  isTripped: boolean;
  highlightColor?: string;
  scale?: number;
  prefix?: string;
}> = ({
  x,
  y,
  isTripped,
  highlightColor = CROSS_SECTION_PALETTE.mint,
  scale = 1,
  prefix = "cs",
}) => {
  const ledColor = isTripped
    ? CROSS_SECTION_PALETTE.coral
    : highlightColor;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Caja del tablero */}
      <rect
        x={0}
        y={0}
        width={84}
        height={118}
        rx={12}
        fill="#1E293B"
        stroke={isTripped ? CROSS_SECTION_PALETTE.coral : "#475569"}
        strokeWidth={3.5}
      />
      {/* Interior */}
      <rect x={8} y={10} width={68} height={98} rx={7} fill="#0F172A" />

      {/* Llave térmica (izquierda) */}
      <rect x={14} y={24} width={24} height={68} rx={4} fill="#334155" />
      <rect x={19} y={36} width={14} height={14} rx={3} fill="#38BDF8" />

      {/* Disyuntor diferencial (derecha) */}
      <rect
        x={44}
        y={24}
        width={26}
        height={68}
        rx={4}
        fill="#334155"
        stroke={ledColor}
        strokeWidth={1.8}
      />
      {/* Botón T */}
      <rect x={51} y={32} width={12} height={9} rx={2} fill="#CBD5E1" />
      {/* Palanca animada */}
      <rect
        x={49}
        y={isTripped ? 66 : 48}
        width={16}
        height={12}
        rx={3}
        fill={ledColor}
        filter={
          isTripped
            ? `url(#${prefix}-coral-glow)`
            : `url(#${prefix}-mint-glow)`
        }
      />
      {/* Indicador LED superior */}
      <circle
        cx={57}
        cy={16}
        r={4}
        fill={ledColor}
        filter={
          isTripped
            ? `url(#${prefix}-coral-glow)`
            : `url(#${prefix}-mint-glow)`
        }
      />
    </g>
  );
};

/**
 * Chispa eléctrica coral animada.
 */
export const SparkBurstSvg: React.FC<{
  x: number;
  y: number;
  progress: number; // 0..1
  color?: string;
  scale?: number;
  prefix?: string;
}> = ({
  x,
  y,
  progress,
  color = CROSS_SECTION_PALETTE.coral,
  scale = 1,
  prefix = "cs",
}) => {
  if (progress <= 0 || progress >= 1) return null;
  const opacity = progress < 0.25 ? progress / 0.25 : 1 - (progress - 0.25) / 0.75;
  const radius = 14 + progress * 44;

  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      opacity={opacity}
      filter={`url(#${prefix}-coral-glow)`}
    >
      <circle cx={0} cy={0} r={10 * (1 - progress * 0.5)} fill="#FFF7ED" />
      {rays.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const inner = radius * 0.42;
        const outer = radius * (idx % 2 === 0 ? 1 : 0.75);
        return (
          <line
            key={deg}
            x1={Math.cos(rad) * inner}
            y1={Math.sin(rad) * inner}
            x2={Math.cos(rad) * outer}
            y2={Math.sin(rad) * outer}
            stroke={idx % 2 === 0 ? color : "#FDE68A"}
            strokeWidth={5}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

/**
 * Calcula un punto a distancia `t` (0..1) a lo largo de una polilínea.
 */
export function samplePolyline(points: Point2D[], t: number): Point2D {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1) return points[0];

  const lengths: number[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    const d = Math.hypot(dx, dy);
    lengths.push(d);
    total += d;
  }
  if (total === 0) return points[0];

  const target = Math.max(0, Math.min(1, t)) * total;
  let acc = 0;
  for (let i = 0; i < lengths.length; i++) {
    const segLen = lengths[i];
    if (acc + segLen >= target || i === lengths.length - 1) {
      const localT = segLen > 0 ? (target - acc) / segLen : 0;
      return {
        x: points[i].x + (points[i + 1].x - points[i].x) * localT,
        y: points[i].y + (points[i + 1].y - points[i].y) * localT,
      };
    }
    acc += segLen;
  }
  return points[points.length - 1];
}

/**
 * Convierte una polilínea en atributo `d` de SVG `<path>`.
 */
export function polylineToPathD(points: Point2D[]): string {
  if (points.length === 0) return "";
  return points
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
}

/**
 * Renderiza pulsos luminosos deterministas viajando por un cable/polilínea.
 */
export const PulseDotsOnPath: React.FC<{
  points: Point2D[];
  frame: number;
  count?: number;
  speed?: number; // ciclos por frame
  color: string;
  filterId: string;
  radius?: number;
  opacity?: number;
}> = ({
  points,
  frame,
  count = 6,
  speed = 0.008,
  color,
  filterId,
  radius = 8,
  opacity = 1,
}) => {
  if (opacity <= 0.01) return null;
  const items = Array.from({ length: count }, (_, i) => i);

  return (
    <g opacity={opacity} filter={`url(#${filterId})`}>
      {items.map((idx) => {
        const rawT = (frame * speed + idx / count) % 1;
        const t = rawT < 0 ? rawT + 1 : rawT;
        const pos = samplePolyline(points, t);
        return (
          <g key={idx}>
            <circle cx={pos.x} cy={pos.y} r={radius * 1.45} fill={color} opacity={0.35} />
            <circle cx={pos.x} cy={pos.y} r={radius} fill={color} />
            <circle cx={pos.x} cy={pos.y} r={radius * 0.45} fill="#FFFFFF" />
          </g>
        );
      })}
    </g>
  );
};
