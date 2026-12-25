import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  GscCornerBrand,
  GscEditorialBackdrop,
} from "../components/GscPrimitives";
import {
  GSC_COLORS,
  GSC_EASE,
  GSC_FONTS,
  GSC_SAFE_ZONE,
  GSC_SPRING,
} from "../tokens";

/**
 * Escena 01 — Gancho (0–4 s | frames 0–120)
 * Fondo #FFFFFF con grilla editorial sutil #E9E5F5.
 * Titular en Plus Jakarta Sans con acento #7C3AED:
 * "Publicaste tu web y no sale en Google?"
 * Micro-entrada limpia sin rebotes bruscos.
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const line1 = spring({
    frame,
    fps,
    config: GSC_SPRING.smooth,
  });

  const line2 = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: GSC_SPRING.smooth,
  });

  const ruleWidth = interpolate(frame, [20, 44], [0, 148], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: GSC_EASE.editorial,
  });

  const subNote = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: GSC_SPRING.gentle,
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <GscEditorialBackdrop showGrid />
      <GscCornerBrand />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "flex-start",
          paddingTop: 180,
          paddingBottom: 380,
          paddingLeft: GSC_SAFE_ZONE.left + 8,
          paddingRight: GSC_SAFE_ZONE.right,
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontFamily: GSC_FONTS.display,
              fontWeight: 800,
              fontSize: 82,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              color: GSC_COLORS.ink,
            }}
          >
            <span
              style={{
                display: "block",
                opacity: line1,
                translate: `0px ${interpolate(line1, [0, 1], [18, 0])}px`,
              }}
            >
              Publicaste tu web
            </span>
            <span
              style={{
                display: "block",
                marginTop: 10,
                color: GSC_COLORS.primary,
                opacity: line2,
                translate: `0px ${interpolate(line2, [0, 1], [22, 0])}px`,
              }}
            >
              y no sale en Google?
            </span>
          </h1>

          <div
            style={{
              width: ruleWidth,
              height: 5,
              borderRadius: 999,
              backgroundColor: GSC_COLORS.secondary,
              marginTop: 14,
            }}
          />

          <div
            style={{
              fontFamily: GSC_FONTS.body,
              fontSize: 30,
              fontWeight: 500,
              lineHeight: 1.38,
              color: GSC_COLORS.inkMuted,
              maxWidth: 740,
              marginTop: 8,
              opacity: subNote,
              translate: `0px ${interpolate(subNote, [0, 1], [14, 0])}px`,
            }}
          >
            Cómo avisarle a Search Console que tu sitio ya existe.
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
