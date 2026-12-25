import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { IDE_COLORS, IDE_FONTS, IDE_SPRING } from "../theme/tokens";

export type ConsoleOutputLine = {
  text: string;
  type?: "normal" | "accent" | "success" | "muted" | "error";
  appearAtFrame?: number;
};

export type ConsoleBoxProps = {
  title?: string;
  command?: string;
  outputs: ConsoleOutputLine[];
  enterAtFrame?: number;
};

export const ConsoleBox: React.FC<ConsoleBoxProps> = ({
  title = "TERMINAL",
  command,
  outputs,
  enterAtFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: Math.max(0, frame - enterAtFrame),
    fps,
    config: IDE_SPRING.snappy,
  });

  if (frame < enterAtFrame) {
    return null;
  }

  const translateY = interpolate(enterProgress, [0, 1], [24, 0]);
  const opacity = interpolate(enterProgress, [0, 0.5, 1], [0, 0.9, 1]);

  const colorMap: Record<NonNullable<ConsoleOutputLine["type"]>, string> = {
    normal: IDE_COLORS.textPrimary,
    accent: IDE_COLORS.accent,
    success: IDE_COLORS.success,
    muted: IDE_COLORS.textSecondary,
    error: IDE_COLORS.error,
  };

  return (
    <div
      style={{
        backgroundColor: IDE_COLORS.surface,
        border: `1.5px solid ${IDE_COLORS.border}`,
        borderRadius: 22,
        overflow: "hidden",
        boxShadow: "0 18px 44px rgba(0, 0, 0, 0.40)",
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      {/* Terminal header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 26px",
          backgroundColor: IDE_COLORS.surfaceElevated,
          borderBottom: `1px solid ${IDE_COLORS.border}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: IDE_FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: IDE_COLORS.textSecondary,
          }}
        >
          <span style={{ color: IDE_COLORS.accent }}>&gt;_</span>
          <span>{title}</span>
        </div>

        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: IDE_COLORS.success,
            boxShadow: `0 0 10px ${IDE_COLORS.success}`,
          }}
        />
      </div>

      {/* Terminal body */}
      <div
        style={{
          padding: "24px 28px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          fontFamily: IDE_FONTS.mono,
          fontSize: 28,
          lineHeight: 1.45,
        }}
      >
        {command ? (
          <div style={{ display: "flex", gap: 12, color: IDE_COLORS.textSecondary }}>
            <span style={{ color: IDE_COLORS.accent, fontWeight: 700 }}>$</span>
            <span style={{ color: IDE_COLORS.textPrimary }}>{command}</span>
          </div>
        ) : null}

        {outputs.map((item, idx) => {
          const itemFrame = item.appearAtFrame ?? enterAtFrame + 8 + idx * 12;
          if (frame < itemFrame) {
            return null;
          }
          const itemSpring = spring({
            frame: frame - itemFrame,
            fps,
            config: IDE_SPRING.smooth,
          });
          const itemY = interpolate(itemSpring, [0, 1], [10, 0]);
          const itemOpacity = interpolate(itemSpring, [0, 1], [0, 1]);

          return (
            <div
              key={idx}
              style={{
                color: colorMap[item.type ?? "normal"],
                transform: `translateY(${itemY}px)`,
                opacity: itemOpacity,
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
              {item.text}
            </div>
          );
        })}
      </div>
    </div>
  );
};
