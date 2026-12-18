import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MOTION_SPRING, TUTORIAL_COLORS, TUTORIAL_FONTS } from "./theme";

export interface BrandOutroProps {
  services?: string;
  tagline?: string;
  delayFrames?: number;
}

export const BrandOutro: React.FC<BrandOutroProps> = ({
  services = "Desarrollo · Diseño · Soluciones digitales",
  tagline = "Tecnología que podés aplicar.",
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);

  const enter = spring({
    frame: localFrame,
    fps,
    config: MOTION_SPRING.smooth,
  });

  const lineWidth = interpolate(localFrame, [8, 28], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 14,
        padding: "28px 36px",
        borderRadius: 28,
        backgroundColor: TUTORIAL_COLORS.white,
        border: `1.5px solid ${TUTORIAL_COLORS.border}`,
        boxShadow: "0 20px 50px rgba(124, 58, 237, 0.08)",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
        width: "100%",
      }}
    >
      <Img
        src={staticFile("logos/logo.png")}
        style={{
          width: 270,
          height: "auto",
          objectFit: "contain",
        }}
      />
      <div
        style={{
          width: lineWidth,
          height: 3,
          borderRadius: 99,
          backgroundColor: TUTORIAL_COLORS.primary,
          marginTop: 2,
          marginBottom: 2,
        }}
      />
      <div
        style={{
          fontFamily: TUTORIAL_FONTS.body,
          fontSize: 22,
          fontWeight: 500,
          color: TUTORIAL_COLORS.textMuted,
          letterSpacing: "0.02em",
        }}
      >
        {services}
      </div>
      <div
        style={{
          fontFamily: TUTORIAL_FONTS.display,
          fontSize: 26,
          fontWeight: 700,
          color: TUTORIAL_COLORS.primary,
          letterSpacing: "-0.01em",
        }}
      >
        {tagline}
      </div>
    </div>
  );
};
