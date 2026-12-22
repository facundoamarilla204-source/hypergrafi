import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";
import {
  LIGHT_PALETTE,
  LightPlaycomunBackdrop,
  TopPill,
} from "../components/LightPrimitives";

/**
 * Escena 7 (0:39.57–0:46.00, frames 1187–1380, duración 193 frames)
 * "Si querés ver cómo se arma para tu gimnasio, mandanos un mensaje privado con la cantidad de socios y te mostramos cómo funciona."
 */
export const Scene7Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 190, mass: 0.8 },
  });

  const ctaPop = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.75 },
  });

  // Pulso sutil cuando dice "mandanos un mensaje privado" (frame local 65 = global 1252)
  const ctaPulse = spring({
    frame: Math.max(0, frame - 65),
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.65 },
  });

  return (
    <AbsoluteFill>
      <LightPlaycomunBackdrop />
      <TopPill label="PLAYCOMUN" accent delayFrames={0} />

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
          {/* Logotipo oficial PlayComun protagonista y aireado */}
          <div
            style={{
              opacity: logoPop,
              transform: `scale(${interpolate(logoPop, [0, 1], [0.92, 1])})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 22,
            }}
          >
            <Img
              src={staticFile("logos/logo.png")}
              style={{
                height: 138,
                width: "auto",
                display: "block",
              }}
            />
            <span
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 600,
                fontSize: 32,
                letterSpacing: "0.04em",
                color: LIGHT_PALETTE.primary,
              }}
            >
              playcomun.com
            </span>
          </div>

          {/* CTA minimalista sin repetir el guion */}
          <div
            style={{
              opacity: ctaPop,
              transform: `translateY(${interpolate(ctaPop, [0, 1], [24, 0])}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 22,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 18,
                padding: "22px 46px",
                borderRadius: 999,
                backgroundColor: LIGHT_PALETTE.primary,
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 34,
                letterSpacing: "0.02em",
                color: "#FFFFFF",
                transform: `scale(${1 + Math.sin(ctaPulse * Math.PI) * 0.05})`,
                boxShadow: "0 18px 42px rgba(124, 58, 237, 0.28)",
              }}
            >
              <span>Hablemos por privado</span>
              <span style={{ fontSize: 36 }}>&rarr;</span>
            </div>

            <span
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 500,
                fontSize: 25,
                color: LIGHT_PALETTE.muted,
              }}
            >
              Sistemas a medida para gimnasios
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
