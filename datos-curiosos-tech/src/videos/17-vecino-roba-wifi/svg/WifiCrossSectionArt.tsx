import React from "react";
import { WIFI_STAGE_PALETTE } from "../script";

export const WifiGlowDefs: React.FC<{ prefix?: string }> = ({
  prefix = "wf",
}) => (
  <defs>
    <filter
      id={`${prefix}-mint-glow`}
      x="-45%"
      y="-45%"
      width="190%"
      height="190%"
    >
      <feGaussianBlur stdDeviation="7" result="b1" />
      <feGaussianBlur stdDeviation="16" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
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
      <feGaussianBlur stdDeviation="6" result="b1" />
      <feGaussianBlur stdDeviation="14" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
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
      <feGaussianBlur stdDeviation="8" result="b1" />
      <feGaussianBlur stdDeviation="18" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <radialGradient id={`${prefix}-lamp-cone`} cx="50%" cy="15%" r="80%">
      <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.46" />
      <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.14" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>

    <linearGradient id={`${prefix}-night-sky`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#0B1224" />
      <stop offset="100%" stopColor="#1E2B4B" />
    </linearGradient>
  </defs>
);

export const NightWindowSvg: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  prefix?: string;
  frame?: number;
}> = ({ x, y, width, height, prefix = "wf", frame = 0 }) => {
  const tw1 = 0.65 + Math.sin(frame * 0.08) * 0.35;
  const tw2 = 0.65 + Math.cos(frame * 0.065 + 1.1) * 0.35;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={-6}
        y={-6}
        width={width + 12}
        height={height + 12}
        rx={16}
        fill="#3B4963"
      />
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={11}
        fill={`url(#${prefix}-night-sky)`}
      />
      <g transform={`translate(${width * 0.72}, ${height * 0.28})`}>
        <circle cx={0} cy={0} r={15} fill="#FEF3C7" />
        <circle cx={6} cy={-4} r={13} fill="#101B34" />
      </g>
      <circle cx={width * 0.24} cy={height * 0.25} r={2.6} fill="#FEF9C3" opacity={tw1} />
      <circle cx={width * 0.45} cy={height * 0.38} r={2.2} fill="#E0F2FE" opacity={tw2} />
      <circle cx={width * 0.3} cy={height * 0.64} r={2} fill="#FEF9C3" opacity={tw2} />
      <circle cx={width * 0.78} cy={height * 0.66} r={2.3} fill="#E0F2FE" opacity={tw1} />
      <line x1={width / 2} y1={0} x2={width / 2} y2={height} stroke="#475569" strokeWidth={5} />
      <line x1={0} y1={height * 0.52} x2={width} y2={height * 0.52} stroke="#475569" strokeWidth={5} />
      <rect x={-10} y={height + 4} width={width + 20} height={10} rx={5} fill="#475569" />
    </g>
  );
};

export const MinimalCharacterSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose?: "sitting" | "sittingPhone" | "sittingLeftPhone";
  shirtColor?: string;
}> = ({
  x,
  y,
  scale = 1,
  pose = "sitting",
  shirtColor = "#60A5FA",
}) => {
  const skin = "#FBD5B5";
  const pants = "#334155";
  const hair = "#1E293B";
  const flipX = pose === "sittingLeftPhone" ? -1 : 1;
  const holdingPhone = pose === "sittingPhone" || pose === "sittingLeftPhone";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {/* Piernas sentadas */}
      <path
        d="M -12 52 L 28 52 Q 44 52 44 68 L 44 102"
        stroke={pants}
        strokeWidth={22}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <ellipse cx={50} cy={106} rx={14} ry={8} fill="#E2E8F0" />
      {/* Torso */}
      <rect x={-28} y={-8} width={54} height={70} rx={26} fill={shirtColor} />
      {/* Brazo */}
      <path
        d={holdingPhone ? "M 4 12 Q 28 24 44 6" : "M 4 12 Q 26 26 36 32"}
        stroke={shirtColor}
        strokeWidth={16}
        strokeLinecap="round"
        fill="none"
      />
      <circle cx={holdingPhone ? 46 : 40} cy={holdingPhone ? 4 : 34} r={8.5} fill={skin} />
      {/* Celular en mano si corresponde */}
      {holdingPhone ? (
        <rect
          x={44}
          y={-22}
          width={18}
          height={32}
          rx={5}
          fill="#0F172A"
          stroke={WIFI_STAGE_PALETTE.cyan}
          strokeWidth={2.5}
          transform="rotate(14, 53, -6)"
        />
      ) : null}
      {/* Cabeza */}
      <circle cx={0} cy={-38} r={27} fill={skin} />
      <path
        d="M -25 -44 C -24 -68 18 -70 25 -44 C 14 -53 -12 -53 -25 -44 Z"
        fill={hair}
      />
      <circle cx={11} cy={-38} r={3} fill="#1E293B" />
    </g>
  );
};

/**
 * Router Wi-Fi ilustrado con antenas y LEDs parpadeantes.
 */
export const RouterSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  fastBlink?: boolean;
  accentColor?: string;
  prefix?: string;
}> = ({
  x,
  y,
  scale = 1,
  frame,
  fastBlink = false,
  accentColor = WIFI_STAGE_PALETTE.mint,
  prefix = "wf",
}) => {
  const blink1 = fastBlink
    ? Math.sin(frame * 0.65) > 0
      ? 1
      : 0.25
    : 0.75 + Math.sin(frame * 0.14) * 0.25;
  const blink2 = fastBlink
    ? Math.cos(frame * 0.85) > 0
      ? 1
      : 0.2
    : 0.85;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Antenas */}
      <line x1={-32} y1={0} x2={-42} y2={-44} stroke="#94A3B8" strokeWidth={7} strokeLinecap="round" />
      <line x1={32} y1={0} x2={42} y2={-44} stroke="#94A3B8" strokeWidth={7} strokeLinecap="round" />
      <circle cx={-42} cy={-46} r={5} fill={accentColor} filter={`url(#${prefix}-mint-glow)`} />
      <circle cx={42} cy={-46} r={5} fill={accentColor} filter={`url(#${prefix}-mint-glow)`} />

      {/* Cuerpo del router */}
      <rect
        x={-58}
        y={-8}
        width={116}
        height={36}
        rx={12}
        fill="#1E293B"
        stroke="#475569"
        strokeWidth={3.5}
      />
      {/* LEDs frontales */}
      <circle
        cx={-30}
        cy={10}
        r={4.5}
        fill={accentColor}
        filter={`url(#${prefix}-mint-glow)`}
      />
      <circle
        cx={-10}
        cy={10}
        r={4.5}
        fill={WIFI_STAGE_PALETTE.cyan}
        opacity={blink1}
        filter={`url(#${prefix}-cyan-glow)`}
      />
      <circle
        cx={10}
        cy={10}
        r={4.5}
        fill={fastBlink ? WIFI_STAGE_PALETTE.coral : accentColor}
        opacity={blink2}
        filter={fastBlink ? `url(#${prefix}-coral-glow)` : `url(#${prefix}-mint-glow)`}
      />
      <circle
        cx={30}
        cy={10}
        r={4.5}
        fill={accentColor}
        opacity={blink1}
      />
    </g>
  );
};

/**
 * Anillos concéntricos luminosos translúcidos de Wi-Fi expandiéndose con glow.
 */
export const WifiRingsSvg: React.FC<{
  cx: number;
  cy: number;
  frame: number;
  maxRadius?: number;
  ringCount?: number;
  speed?: number;
  color?: string;
  secondaryColor?: string;
  filterId: string;
  opacity?: number;
}> = ({
  cx,
  cy,
  frame,
  maxRadius = 460,
  ringCount = 5,
  speed = 0.008,
  color = WIFI_STAGE_PALETTE.mint,
  secondaryColor = WIFI_STAGE_PALETTE.cyan,
  filterId,
  opacity = 1,
}) => {
  if (opacity <= 0.01) return null;
  const rings = Array.from({ length: ringCount }, (_, i) => i);

  return (
    <g opacity={opacity} filter={`url(#${filterId})`}>
      {rings.map((idx) => {
        const t = (frame * speed + idx / ringCount) % 1;
        const r = 34 + t * maxRadius;
        const ringAlpha =
          t < 0.12
            ? (t / 0.12) * 0.72
            : (1 - (t - 0.12) / 0.88) * 0.72;
        const strokeColor = idx % 2 === 0 ? color : secondaryColor;
        return (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={strokeColor}
            strokeWidth={7 - t * 3}
            opacity={ringAlpha}
          />
        );
      })}
    </g>
  );
};
