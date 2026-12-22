import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";
import {
  DARK_PALETTE,
  DarkPlaycomunBackdrop,
  TopPill,
} from "../components/ReelPrimitives";

/**
 * Escena 5 (0:37.38–0:44.00, frames 1121–1320, duración 199 frames)
 * "Si querés ver cómo se arma para tu gimnasio, comentá GYM o mandanos un MD con cuántos socios tenés."
 */
export const Scene5ClosingCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 185, mass: 0.8 },
  });

  const ctaPop = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.75 },
  });

  // Pulso sutil cuando dice "comentá GYM" (frame local ~64)
  const gymPulse = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.65 },
  });

  return (
    <AbsoluteFill>
      <DarkPlaycomunBackdrop glowY="46%" glowOpacity={0.46} />
      <TopPill label="A MEDIDA" variant="primary" delayFrames={0} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 76px 140px",
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 44,
          }}
        >
          {/* Logo oficial Playcomun en blanco sobre fondo oscuro */}
          <div
            style={{
              opacity: logoPop,
              transform: `scale(${interpolate(logoPop, [0, 1], [0.9, 1])})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
            }}
          >
            <Img
              src={staticFile("logos/logo.png")}
              style={{
                height: 112,
                width: "auto",
                filter: "brightness(0) invert(1)",
              }}
            />
            <span
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 600,
                fontSize: 30,
                letterSpacing: "0.06em",
                color: DARK_PALETTE.secondary,
              }}
            >
              playcomun.com
            </span>
          </div>

          {/* Tarjeta CTA principal */}
          <div
            style={{
              width: "100%",
              padding: "42px 44px",
              borderRadius: 28,
              backgroundColor: DARK_PALETTE.surfaceLight,
              border: `2.5px solid ${DARK_PALETTE.primary}`,
              boxShadow:
                "0 0 65px rgba(124, 58, 237, 0.45), 0 24px 60px rgba(0, 0, 0, 0.5)",
              opacity: ctaPop,
              transform: `translateY(${interpolate(ctaPop, [0, 1], [34, 0])}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              textAlign: "center",
            }}
          >
            <div
              style={{
                padding: "14px 36px",
                borderRadius: 16,
                backgroundColor: DARK_PALETTE.primary,
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 44,
                letterSpacing: "0.08em",
                color: DARK_PALETTE.inkLight,
                transform: `scale(${1 + Math.sin(gymPulse * Math.PI) * 0.06})`,
                boxShadow: "0 12px 30px rgba(124, 58, 237, 0.42)",
              }}
            >
              COMENTÁ GYM
            </div>

            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 700,
                fontSize: 34,
                lineHeight: 1.24,
                color: DARK_PALETTE.inkDark,
                maxWidth: 740,
              }}
            >
              o mandanos un MD con cuántos socios tenés
            </div>

            <div
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 500,
                fontSize: 24,
                color: "#4B5563",
              }}
            >
              Armamos el sistema a medida de tu gimnasio
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
