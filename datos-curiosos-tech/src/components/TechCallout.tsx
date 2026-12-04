import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ACCENT_HEX,
  BLUEPRINT_COLORS,
  BLUEPRINT_FONTS,
  ENGINEERING_SPRING,
  type BlueprintAccent,
  type BlueprintMode,
} from "../theme/tokens";

type TechCalloutProps = {
  targetX: number;
  targetY: number;
  elbowX: number;
  elbowY: number;
  labelX: number;
  label: string;
  sublabel?: string;
  accent?: BlueprintAccent;
  mode?: BlueprintMode;
  delayFrames?: number;
  align?: "left" | "right";
};

export const TechCallout: React.FC<TechCalloutProps> = ({
  targetX,
  targetY,
  elbowX,
  elbowY,
  labelX,
  label,
  sublabel,
  accent = "orange",
  mode = "light",
  delayFrames = 0,
  align = "right",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: ENGINEERING_SPRING.firm,
  });

  const color = ACCENT_HEX[accent];
  const isDark = mode === "dark";
  const textColor = isDark ? BLUEPRINT_COLORS.inkLight : BLUEPRINT_COLORS.inkDark;
  const subColor = isDark
    ? BLUEPRINT_COLORS.textSecondaryDark
    : BLUEPRINT_COLORS.textSecondaryLight;
  const tagBg = isDark ? BLUEPRINT_COLORS.surfaceDark : BLUEPRINT_COLORS.surfaceLight;
  const tagBorder = isDark ? BLUEPRINT_COLORS.borderDark : BLUEPRINT_COLORS.borderLight;

  const d = `M ${targetX} ${targetY} L ${elbowX} ${elbowY} L ${labelX} ${elbowY}`;
  const pathLength = 600;
  const dashOffset = interpolate(progress, [0, 1], [pathLength, 0]);

  const boxWidth = Math.max(210, label.length * 15.5 + 42);
  const boxX = align === "right" ? labelX : labelX - boxWidth;

  return (
    <g opacity={interpolate(progress, [0, 0.25], [0, 1], { extrapolateRight: "clamp" })}>
      {/* Línea técnica recta con codo */}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={2.4}
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset}
      />

      {/* Punto de anclaje sobre el componente */}
      <circle cx={targetX} cy={targetY} r={6.5} fill={color} />
      <circle
        cx={targetX}
        cy={targetY}
        r={12}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        opacity={0.5}
      />

      {/* Etiqueta técnica limpia y legible en móvil */}
      <g
        transform={`translate(${boxX}, ${elbowY - 25})`}
        opacity={interpolate(progress, [0.35, 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      >
        <rect
          x={0}
          y={0}
          width={boxWidth}
          height={sublabel ? 66 : 50}
          rx={9}
          fill={tagBg}
          stroke={tagBorder}
          strokeWidth={1.8}
        />
        <rect x={0} y={0} width={6} height={sublabel ? 66 : 50} rx={3} fill={color} />
        <text
          x={20}
          y={32}
          fill={textColor}
          fontFamily={BLUEPRINT_FONTS.mono}
          fontSize={22}
          fontWeight={700}
          letterSpacing="0.06em"
        >
          {label}
        </text>
        {sublabel ? (
          <text
            x={20}
            y={54}
            fill={subColor}
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={17}
            fontWeight={500}
            letterSpacing="0.05em"
          >
            {sublabel}
          </text>
        ) : null}
      </g>
    </g>
  );
};
