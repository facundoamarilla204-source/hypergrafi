import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, EASE_EDITORIAL, FONT_BODY, FONT_DISPLAY, TOKENS } from "../tokens";

// ============================================================================
// 3. AnimatedCounter
// ============================================================================
export interface AnimatedCounterProps {
  from?: number;
  to: number;
  durationFrames?: number;
  delayFrames?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  label?: string;
  fontSize?: number;
  color?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  from = 0,
  to,
  durationFrames = 36,
  delayFrames = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  locale = "es-AR",
  label,
  fontSize = TOKENS.typography.scale.stat.default,
  color = COLORS.primary,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [delayFrames, delayFrames + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: TOKENS.motion.spring.snappy,
  });

  const value = from + (to - from) * progress;
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
      }}
    >
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize,
          fontWeight: TOKENS.typography.weights.hook,
          lineHeight: 1.0,
          color,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {prefix}
        {formatted}
        {suffix}
      </div>
      {label && (
        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_BODY,
            fontSize: 34,
            fontWeight: TOKENS.typography.weights.subtitle,
            color: COLORS.textMuted,
            textAlign: "center",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 4. AnimatedChart (barras y líneas con proporción matemática exacta)
// ============================================================================
export interface ChartPoint {
  label: string;
  value: number;
  highlight?: boolean;
}

export interface AnimatedChartProps {
  type: "bar" | "line";
  data: ChartPoint[];
  maxValue?: number;
  unit?: string;
  title?: string;
  delayFrames?: number;
  width?: number;
  height?: number;
}

export const AnimatedChart: React.FC<AnimatedChartProps> = ({
  type,
  data,
  maxValue,
  unit = "",
  title,
  delayFrames = 0,
  width = 860,
  height = 420,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const resolvedMax = maxValue ?? Math.max(...data.map((d) => d.value), 1);
  const padX = 56;
  const padTop = 52;
  const padBottom = 68;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  return (
    <div
      style={{
        width,
        padding: "28px 24px 20px",
        borderRadius: TOKENS.radii.lg,
        backgroundColor: COLORS.surface,
        border: `2px solid ${COLORS.border}`,
      }}
    >
      {title && (
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 32,
            fontWeight: 700,
            color: COLORS.text,
            marginBottom: 14,
            paddingLeft: 16,
          }}
        >
          {title}
        </div>
      )}

      <svg width={width - 48} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
        {/* Línea base */}
        <line
          x1={padX}
          y1={padTop + plotH}
          x2={padX + plotW}
          y2={padTop + plotH}
          stroke={COLORS.border}
          strokeWidth={2.5}
        />

        {type === "bar" &&
          data.map((d, i) => {
            const slotW = plotW / data.length;
            const barW = Math.min(110, slotW * 0.56);
            const x = padX + i * slotW + (slotW - barW) / 2;
            const targetH = (d.value / resolvedMax) * plotH;
            const p = spring({
              frame: Math.max(0, frame - (delayFrames + i * 5)),
              fps,
              config: TOKENS.motion.spring.smooth,
            });
            const h = targetH * p;
            const y = padTop + plotH - h;

            return (
              <g key={d.label}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={Math.max(0, h)}
                  rx={14}
                  fill={d.highlight ? COLORS.primary : COLORS.secondary}
                />
                <text
                  x={x + barW / 2}
                  y={y - 14}
                  textAnchor="middle"
                  fill={d.highlight ? COLORS.primary : COLORS.text}
                  fontSize="28"
                  fontFamily={FONT_DISPLAY}
                  fontWeight="700"
                  opacity={p}
                >
                  {d.value}
                  {unit}
                </text>
                <text
                  x={x + barW / 2}
                  y={padTop + plotH + 40}
                  textAnchor="middle"
                  fill={COLORS.textMuted}
                  fontSize="28"
                  fontFamily={FONT_BODY}
                  fontWeight="600"
                >
                  {d.label}
                </text>
              </g>
            );
          })}

        {type === "line" && (() => {
          const coords = data.map((d, i) => {
            const x = padX + (plotW / Math.max(1, data.length - 1)) * i;
            const y = padTop + plotH - (d.value / resolvedMax) * plotH;
            return { x, y, ...d };
          });
          const pathD = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
          const drawP = interpolate(frame, [delayFrames, delayFrames + 32], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_EDITORIAL,
          });
          const pathLen = 1400;

          return (
            <g>
              <path
                d={pathD}
                stroke={COLORS.primary}
                strokeWidth={6}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={pathLen}
                strokeDashoffset={pathLen * (1 - drawP)}
              />
              {coords.map((c, i) => {
                const ptP = spring({
                  frame: Math.max(0, frame - (delayFrames + 8 + i * 5)),
                  fps,
                  config: TOKENS.motion.spring.pop,
                });
                return (
                  <g key={c.label}>
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r={c.highlight ? 13 : 9}
                      fill={c.highlight ? COLORS.primary : COLORS.background}
                      stroke={COLORS.primary}
                      strokeWidth={4}
                      opacity={ptP}
                    />
                    <text
                      x={c.x}
                      y={c.y - 22}
                      textAnchor="middle"
                      fill={c.highlight ? COLORS.primary : COLORS.text}
                      fontSize="28"
                      fontFamily={FONT_DISPLAY}
                      fontWeight="700"
                      opacity={ptP}
                    >
                      {c.value}
                      {unit}
                    </text>
                    <text
                      x={c.x}
                      y={padTop + plotH + 40}
                      textAnchor="middle"
                      fill={COLORS.textMuted}
                      fontSize="28"
                      fontFamily={FONT_BODY}
                      fontWeight="600"
                    >
                      {c.label}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })()}
      </svg>
    </div>
  );
};
