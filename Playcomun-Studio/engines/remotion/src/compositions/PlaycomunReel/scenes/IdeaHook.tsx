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
 * Escena 1 — IdeaHook (00–03 s | 90 frames @ 30 fps)
 * Placa editorial limpia sin cajas ni etiquetas de relleno.
 * Emblema plano 2D en esquina superior izquierda + titular directo de alto contraste.
 */
export const IdeaHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const questionEnter = spring({
    frame,
    fps,
    config: REEL_SPRING.crisp,
  });

  const answerEnter = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: REEL_SPRING.smooth,
  });

  const fadeOut = interpolate(frame, [82, 90], [1, 0], {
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
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <div
            style={{
              fontFamily: REEL_FONTS.display,
              fontWeight: 800,
              fontSize: 82,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: REEL_COLORS.primary,
              opacity: questionEnter,
              translate: `0px ${interpolate(questionEnter, [0, 1], [22, 0])}px`,
            }}
          >
            ¿Tenés una idea?
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: REEL_FONTS.display,
              fontWeight: 800,
              fontSize: 74,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              color: REEL_COLORS.ink,
              opacity: answerEnter,
              translate: `0px ${interpolate(answerEnter, [0, 1], [26, 0])}px`,
            }}
          >
            La convertimos en una solución que funciona
            <span style={{ color: REEL_COLORS.primary }}>.</span>
          </h1>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
