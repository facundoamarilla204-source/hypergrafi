import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CornerBrandMark,
  EditorialLightBackdrop,
} from "../components/PlaycomunPrimitives";
import {
  REEL_COLORS,
  REEL_FONTS,
  REEL_SAFE_ZONE,
  REEL_SPRING,
} from "../tokens";

/**
 * Escena 5 — EditorialStatement (15–17.5 s | 75 frames @ 30 fps)
 * Tipografía pura sin cajas ni adornos: contraste óptico entre
 * "Menos planillas." (atenuado) y "Más control." (tinta plena + punto #7C3AED).
 */
export const EditorialStatement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1 = spring({
    frame,
    fps,
    config: REEL_SPRING.crisp,
  });

  const line2 = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: REEL_SPRING.crisp,
  });

  const fadeOut = interpolate(frame, [67, 75], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <EditorialLightBackdrop variant="accent" />
      <CornerBrandMark />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "flex-start",
          paddingTop: 180,
          paddingBottom: 380,
          paddingLeft: REEL_SAFE_ZONE.left + 8,
          paddingRight: REEL_SAFE_ZONE.right,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              fontFamily: REEL_FONTS.display,
              fontWeight: 700,
              fontSize: 96,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              color: "#A1A1AA",
              opacity: line1,
              translate: `0px ${interpolate(line1, [0, 1], [22, 0])}px`,
            }}
          >
            Menos planillas.
          </div>

          <div
            style={{
              fontFamily: REEL_FONTS.display,
              fontWeight: 800,
              fontSize: 112,
              lineHeight: 1.0,
              letterSpacing: "-0.045em",
              color: REEL_COLORS.ink,
              opacity: line2,
              translate: `0px ${interpolate(line2, [0, 1], [28, 0])}px`,
            }}
          >
            Más control
            <span style={{ color: REEL_COLORS.primary }}>.</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
