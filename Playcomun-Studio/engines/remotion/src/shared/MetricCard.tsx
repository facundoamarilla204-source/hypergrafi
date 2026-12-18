import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getScoreColor, MOTION_EASE, MOTION_SPRING, TUTORIAL_COLORS, TUTORIAL_FONTS } from "./theme";

export interface MetricItem {
  label: string;
  value: string;
}

export interface MetricCardProps {
  title: string;
  subtitle?: string;
  score: number;
  metrics?: MetricItem[];
  highlighted?: boolean;
  delayFrames?: number;
  gaugeSize?: number;
  icon?: React.ReactNode;
  /** Permite mostrar un valor formateado personalizado dentro del anillo (ej. "3.2 MB", "140 KB") */
  customValue?: string;
  /** Permite reemplazar la unidad "/ 100" debajo del valor */
  customUnit?: string;
  /** Permite personalizar el color principal del anillo y la píldora */
  customColor?: string;
  /** Permite personalizar el color de fondo del anillo y la píldora */
  customBg?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  subtitle,
  score,
  metrics = [],
  highlighted = false,
  delayFrames = 0,
  gaugeSize = 156,
  icon,
  customValue,
  customUnit,
  customColor,
  customBg,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);

  const enter = spring({
    frame: localFrame,
    fps,
    config: MOTION_SPRING.smooth,
  });

  const fillProgress = interpolate(localFrame, [6, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  const displayScore = Math.round(score * fillProgress);
  const scorePalette = getScoreColor(score);
  const scoreColor = customColor ?? scorePalette.main;
  const scoreBg = customBg ?? scorePalette.bg;
  const scoreLabel = scorePalette.label;

  const strokeWidth = 12;
  const radius = (gaugeSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - (score / 100) * fillProgress);

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: TUTORIAL_COLORS.white,
        borderRadius: 26,
        border: highlighted
          ? `2.5px solid ${TUTORIAL_COLORS.primary}`
          : `1.5px solid ${TUTORIAL_COLORS.border}`,
        boxShadow: highlighted
          ? "0 20px 48px rgba(124, 58, 237, 0.14)"
          : "0 14px 34px rgba(17, 17, 17, 0.05)",
        padding: "26px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 18,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          width: "100%",
        }}
      >
        {icon}
        <span
          style={{
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: 27,
            fontWeight: 800,
            color: TUTORIAL_COLORS.text,
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </span>
      </div>

      {/* Circular Performance Gauge */}
      <div
        style={{
          position: "relative",
          width: gaugeSize,
          height: gaugeSize,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={gaugeSize} height={gaugeSize} style={{ transform: "rotate(-90deg)" }}>
          <circle
            cx={gaugeSize / 2}
            cy={gaugeSize / 2}
            r={radius}
            fill={scoreBg}
            stroke={TUTORIAL_COLORS.border}
            strokeWidth={strokeWidth}
          />
          <circle
            cx={gaugeSize / 2}
            cy={gaugeSize / 2}
            r={radius}
            fill="none"
            stroke={scoreColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: customValue
                ? Math.round(gaugeSize * 0.27)
                : Math.round(gaugeSize * 0.34),
              fontWeight: 800,
              color: scoreColor,
              lineHeight: 1,
            }}
          >
            {customValue ?? displayScore}
          </span>
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 16,
              fontWeight: 600,
              color: TUTORIAL_COLORS.textMuted,
              marginTop: 4,
            }}
          >
            {customUnit ?? "/ 100"}
          </span>
        </div>
      </div>

      {/* Status pill */}
      <div
        style={{
          padding: "6px 16px",
          borderRadius: 999,
          backgroundColor: scoreBg,
          color: scoreColor,
          fontFamily: TUTORIAL_FONTS.body,
          fontSize: 18,
          fontWeight: 700,
        }}
      >
        {subtitle ?? scoreLabel}
      </div>

      {/* Optional metric rows */}
      {metrics.length > 0 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            paddingTop: 12,
            borderTop: `1.5px solid ${TUTORIAL_COLORS.border}`,
          }}
        >
          {metrics.map((m) => (
            <div
              key={m.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 20,
              }}
            >
              <span style={{ color: TUTORIAL_COLORS.textMuted, fontWeight: 600 }}>{m.label}</span>
              <span
                style={{
                  fontFamily: TUTORIAL_FONTS.display,
                  color: TUTORIAL_COLORS.text,
                  fontWeight: 700,
                }}
              >
                {m.value}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};
