import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MOTION_SPRING, TUTORIAL_COLORS, TUTORIAL_FONTS } from "./theme";

export interface BrowserFrameProps {
  url?: string;
  variant?: "desktop" | "mobile";
  width?: number | string;
  height?: number | string;
  delayFrames?: number;
  animateEnter?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  url = "https://pagespeed.web.dev/",
  variant = "desktop",
  width = "100%",
  height,
  delayFrames = 0,
  animateEnter = true,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);

  const enter = animateEnter
    ? spring({
        frame: localFrame,
        fps,
        config: MOTION_SPRING.smooth,
      })
    : 1;

  const isMobile = variant === "mobile";

  return (
    <div
      style={{
        width,
        height,
        borderRadius: isMobile ? 36 : 24,
        backgroundColor: TUTORIAL_COLORS.white,
        border: `${isMobile ? 6 : 2}px solid ${
          isMobile ? "#1F1F24" : TUTORIAL_COLORS.border
        }`,
        boxShadow: isMobile
          ? "0 24px 60px rgba(17, 17, 17, 0.16)"
          : "0 24px 64px rgba(17, 17, 17, 0.09)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        opacity: enter,
        transform: animateEnter
          ? `translateY(${interpolate(enter, [0, 1], [24, 0])}px) scale(${interpolate(
              enter,
              [0, 1],
              [0.97, 1]
            )})`
          : undefined,
        ...style,
      }}
    >
      {/* Top chrome */}
      {isMobile ? (
        <div
          style={{
            padding: "12px 18px 10px",
            backgroundColor: "#FAFAFC",
            borderBottom: `1px solid ${TUTORIAL_COLORS.border}`,
            display: "flex",
            flexDirection: "column",
            gap: 8,
            flexShrink: 0,
          }}
        >
          {/* Notch pill */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div
              style={{
                width: 72,
                height: 6,
                borderRadius: 99,
                backgroundColor: "#D4D4D8",
              }}
            />
          </div>
          {/* Mobile address pill */}
          <div
            style={{
              height: 30,
              borderRadius: 99,
              backgroundColor: TUTORIAL_COLORS.white,
              border: `1px solid ${TUTORIAL_COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              padding: "0 12px",
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 13,
              fontWeight: 500,
              color: TUTORIAL_COLORS.textMuted,
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
              <rect x="5" y="11" width="14" height="10" rx="2" stroke="#52525B" strokeWidth="2.2" />
              <path d="M8 11V7a4 4 0 118 0v4" stroke="#52525B" strokeWidth="2.2" />
            </svg>
            <span>{url.replace(/^https?:\/\//, "")}</span>
          </div>
        </div>
      ) : (
        <div
          style={{
            height: 54,
            padding: "0 20px",
            backgroundColor: "#FAFAFC",
            borderBottom: `1.5px solid ${TUTORIAL_COLORS.border}`,
            display: "flex",
            alignItems: "center",
            gap: 14,
            flexShrink: 0,
          }}
        >
          {/* Window dots */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#E4E4E7" }} />
            <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#E4E4E7" }} />
            <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#E4E4E7" }} />
          </div>

          {/* Address bar */}
          <div
            style={{
              flex: 1,
              height: 34,
              borderRadius: 10,
              backgroundColor: TUTORIAL_COLORS.white,
              border: `1px solid ${TUTORIAL_COLORS.border}`,
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "0 14px",
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 16,
              fontWeight: 500,
              color: TUTORIAL_COLORS.textMuted,
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <rect x="5" y="11" width="14" height="10" rx="2" stroke="#7C3AED" strokeWidth="2.2" />
              <path d="M8 11V7a4 4 0 118 0v4" stroke="#7C3AED" strokeWidth="2.2" />
            </svg>
            <span>{url}</span>
          </div>
        </div>
      )}

      {/* Content */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
    </div>
  );
};
