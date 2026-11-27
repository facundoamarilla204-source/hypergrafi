import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, EASE_EDITORIAL, FONT_BODY, FONT_DISPLAY, TOKENS } from "../tokens";

// ============================================================================
// 9. AnimatedIcon (familia SVG coherente, trazado/escala/aparición)
// ============================================================================
export type IconName =
  | "design"
  | "code"
  | "automation"
  | "spark"
  | "bookmark"
  | "share"
  | "comment"
  | "follow"
  | "check"
  | "bolt";

export interface AnimatedIconProps {
  name: IconName;
  size?: number;
  color?: string;
  background?: string;
  strokeWidth?: number;
  variant?: "draw" | "scale" | "fade";
  delayFrames?: number;
}

const ICON_PATHS: Record<IconName, string> = {
  design: "M7 7h10v10H7z M21 11a5 5 0 1 0 10 0a5 5 0 1 0 -10 0 M7 31l8-8 7 7 9-10",
  code: "M14 13l-8 7 8 7 M26 13l8 7-8 7 M22 9l-4 22",
  automation: "M20 14a6 6 0 1 0 0 12a6 6 0 1 0 0-12 M20 5v4 M20 31v4 M5 20h4 M31 20h4 M9.5 9.5l3 3 M27.5 27.5l3 3 M30.5 9.5l-3 3 M12.5 27.5l-3 3",
  spark: "M20 5l3.8 11.2L35 20l-11.2 3.8L20 35l-3.8-11.2L5 20l11.2-3.8z",
  bookmark: "M11 7h18v26l-9-6-9 6V7z",
  share: "M28 11a4 4 0 1 0 0-0.01 M12 20a4 4 0 1 0 0-0.01 M28 29a4 4 0 1 0 0-0.01 M15.6 18.2l8.8-5.4 M15.6 21.8l8.8 5.4",
  comment: "M8 10h24v16H17l-7 6v-6H8V10z",
  follow: "M17 15a5 5 0 1 0 0-0.01 M8 31c1.5-5 5.5-7 9-7s7.5 2 9 7 M30 14v8 M26 18h8",
  check: "M9 21l7 7 15-15",
  bolt: "M22 6L10 22h9l-2 12 13-16h-9l1-12z",
};

export const AnimatedIcon: React.FC<AnimatedIconProps> = ({
  name,
  size = 64,
  color = COLORS.onPrimary,
  background = COLORS.primary,
  strokeWidth = 3,
  variant = "draw",
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: TOKENS.motion.spring.pop,
  });

  const drawProgress = interpolate(frame, [delayFrames, delayFrames + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  const boxSize = Math.round(size * 1.45);
  const pathLen = 160;

  return (
    <div
      style={{
        width: boxSize,
        height: boxSize,
        borderRadius: Math.round(boxSize * 0.26),
        backgroundColor: background,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        opacity: variant === "fade" ? drawProgress : p,
        transform:
          variant === "scale"
            ? `scale(${interpolate(p, [0, 1], [0.85, 1])})`
            : `scale(${interpolate(p, [0, 1], [TOKENS.motion.scaleFrom, 1])})`,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <path
          d={ICON_PATHS[name]}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={variant === "draw" ? pathLen : undefined}
          strokeDashoffset={variant === "draw" ? pathLen * (1 - drawProgress) : undefined}
        />
      </svg>
    </div>
  );
};

// ============================================================================
// 5. ComparisonCard (horizontal y vertical)
// ============================================================================
export interface ComparisonSide {
  tag: string;
  title: string;
  description: string;
  icon: IconName;
  highlighted?: boolean;
}

export interface ComparisonCardProps {
  left: ComparisonSide;
  right: ComparisonSide;
  layout?: "horizontal" | "vertical";
  delayFrames?: number;
}

export const ComparisonCard: React.FC<ComparisonCardProps> = ({
  left,
  right,
  layout = "horizontal",
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const renderSide = (side: ComparisonSide, delay: number) => {
    const p = spring({
      frame: Math.max(0, frame - delay),
      fps,
      config: TOKENS.motion.spring.snappy,
    });
    const isHi = Boolean(side.highlighted);

    return (
      <div
        style={{
          flex: 1,
          padding: layout === "horizontal" ? "36px 32px" : "32px 36px",
          borderRadius: TOKENS.radii.lg,
          backgroundColor: isHi ? COLORS.surface : COLORS.background,
          border: `2.5px solid ${isHi ? COLORS.primary : COLORS.borderSubtle}`,
          boxShadow: isHi ? TOKENS.shadows.card : "none",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          opacity: p,
          transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px) scale(${interpolate(
            p,
            [0, 1],
            [TOKENS.motion.scaleFrom, 1]
          )})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 28,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              color: isHi ? COLORS.primary : COLORS.textMuted,
            }}
          >
            {side.tag}
          </span>
          <AnimatedIcon
            name={side.icon}
            size={30}
            background={isHi ? COLORS.primary : COLORS.surface}
            color={isHi ? COLORS.onPrimary : COLORS.primary}
            delayFrames={delay + 4}
          />
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: layout === "horizontal" ? 42 : 44,
            fontWeight: 700,
            lineHeight: 1.12,
            color: COLORS.text,
          }}
        >
          {side.title}
        </div>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 30,
            fontWeight: 500,
            lineHeight: 1.35,
            color: COLORS.textMuted,
          }}
        >
          {side.description}
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 880,
        display: "flex",
        flexDirection: layout === "horizontal" ? "row" : "column",
        gap: 24,
      }}
    >
      {renderSide(left, delayFrames)}
      {renderSide(right, delayFrames + 12)}
    </div>
  );
};

// ============================================================================
// 6. FeatureCard (editorial, individual o agrupada escalonada)
// ============================================================================
export interface FeatureItem {
  icon: IconName;
  title: string;
  description: string;
  metric?: string;
}

export interface FeatureCardProps {
  items: FeatureItem[];
  delayFrames?: number;
  staggerFrames?: number;
  tone?: "surface" | "white";
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  items,
  delayFrames = 0,
  staggerFrames = 8,
  tone = "surface",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ width: "100%", maxWidth: 880, display: "flex", flexDirection: "column", gap: 24 }}>
      {items.map((item, idx) => {
        const start = delayFrames + idx * staggerFrames;
        const p = spring({
          frame: Math.max(0, frame - start),
          fps,
          config: TOKENS.motion.spring.snappy,
        });

        return (
          <div
            key={item.title}
            style={{
              padding: "32px 36px",
              borderRadius: TOKENS.radii.lg,
              backgroundColor: tone === "surface" ? COLORS.surface : COLORS.background,
              borderLeft: `6px solid ${COLORS.primary}`,
              borderTop: `1.5px solid ${COLORS.border}`,
              borderRight: `1.5px solid ${COLORS.border}`,
              borderBottom: `1.5px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 26,
              opacity: p,
              transform: `translateX(${interpolate(p, [0, 1], [-36, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 26, flex: 1 }}>
              <AnimatedIcon name={item.icon} size={36} delayFrames={start + 3} />
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 38,
                    fontWeight: 700,
                    color: COLORS.text,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 30,
                    fontWeight: 500,
                    lineHeight: 1.32,
                    color: COLORS.textMuted,
                  }}
                >
                  {item.description}
                </div>
              </div>
            </div>
            {item.metric && (
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 40,
                  fontWeight: 800,
                  color: COLORS.primary,
                  whiteSpace: "nowrap",
                }}
              >
                {item.metric}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
