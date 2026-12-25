import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  SeoCornerBrand,
  SeoEditorialBackdrop,
} from "../components/SeoPrimitives";
import {
  SEO_COLORS,
  SEO_EASE,
  SEO_FONTS,
  SEO_SAFE_ZONE,
  SEO_SPRING,
} from "../tokens";

/**
 * Escena 01 — Gancho (0–4 s | frames 0–120)
 * Fondo #FFFFFF con grilla editorial sutil #E9E5F5.
 * Titular en Plus Jakarta Sans con acento #7C3AED: "SEO no es un truco: es orden."
 * Micro-entrada limpia sin rebotes bruscos.
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const line1 = spring({
    frame,
    fps,
    config: SEO_SPRING.smooth,
  });

  const line2 = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: SEO_SPRING.smooth,
  });

  const ruleWidth = interpolate(frame, [20, 44], [0, 148], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SEO_EASE.editorial,
  });

  const subNote = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: SEO_SPRING.gentle,
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <SeoEditorialBackdrop showGrid />
      <SeoCornerBrand />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "flex-start",
          paddingTop: 180,
          paddingBottom: 380,
          paddingLeft: SEO_SAFE_ZONE.left + 8,
          paddingRight: SEO_SAFE_ZONE.right,
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontFamily: SEO_FONTS.display,
              fontWeight: 800,
              fontSize: 88,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              color: SEO_COLORS.ink,
            }}
          >
            <span
              style={{
                display: "block",
                opacity: line1,
                translate: `0px ${interpolate(line1, [0, 1], [18, 0])}px`,
              }}
            >
              SEO no es un truco:
            </span>
            <span
              style={{
                display: "block",
                marginTop: 10,
                color: SEO_COLORS.primary,
                opacity: line2,
                translate: `0px ${interpolate(line2, [0, 1], [22, 0])}px`,
              }}
            >
              es orden.
            </span>
          </h1>

          <div
            style={{
              width: ruleWidth,
              height: 5,
              borderRadius: 999,
              backgroundColor: SEO_COLORS.secondary,
              marginTop: 14,
            }}
          />

          <div
            style={{
              fontFamily: SEO_FONTS.body,
              fontSize: 30,
              fontWeight: 500,
              lineHeight: 1.38,
              color: SEO_COLORS.inkMuted,
              maxWidth: 740,
              marginTop: 8,
              opacity: subNote,
              translate: `0px ${interpolate(subNote, [0, 1], [14, 0])}px`,
            }}
          >
            Cómo preparar tu web para buscadores e inteligencia artificial.
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
