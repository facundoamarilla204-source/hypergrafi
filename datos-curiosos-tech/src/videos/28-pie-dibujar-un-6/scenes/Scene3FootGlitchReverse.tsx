import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, PIE_SEIS_PALETTE } from "../components/FullBleedStage";
import { PIE_SEIS_SCENES, PIE_SEIS_SUBTITLES } from "../script";
import {
  FullBleedLivingRoom,
  FullBleedSeatedCharacter,
  RotationRing,
} from "../svg/PieSeisIllustrations";

export const Scene3FootGlitchReverse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // En frame 78 ("¿Acaba de cambiar de dirección solo?") ocurre el glitch y se invierte el pie
  const reversed = frame >= 78;
  const glitchShake =
    frame >= 74 && frame <= 104
      ? interpolate(frame, [74, 84, 104], [18, 12, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const footAngle = reversed
    ? 78 * 0.11 - (frame - 78) * 0.13
    : frame * 0.11;

  const ringDeg = reversed
    ? (frame - 78) * 5.2
    : frame * 4.5;

  const badgePop = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.6 },
  });

  const zoomPulse = reversed
    ? 1.72 + Math.sin(frame * 0.12) * 0.03
    : 1.64;

  return (
    <FullBleedStage
      subtitles={PIE_SEIS_SUBTITLES.scene3FootGlitchReverse}
      durationInFrames={PIE_SEIS_SCENES.scene3FootGlitchReverse.durationInFrames}
      transitionIn="cut"
      shakeIntensity={glitchShake}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(-165px, -480px) scale(${zoomPulse})`,
          transformOrigin: "50% 60%",
        }}
      >
        <FullBleedLivingRoom parallaxX={12} parallaxY={-15} animFrame={frame} />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          <FullBleedSeatedCharacter
            footAngle={footAngle}
            handRaised
            mood={reversed ? "shocked" : "focused"}
            animFrame={frame}
          />

          {/* Anillo que salta de cian horario a coral antihorario */}
          <RotationRing
            cx={648}
            cy={1450}
            radius={122}
            direction={reversed ? "ccw" : "cw"}
            color={
              reversed
                ? PIE_SEIS_PALETTE.coralConflict
                : PIE_SEIS_PALETTE.cyanClockwise
            }
            rotationDeg={ringDeg}
          />

          {/* Chispas de glitch en el momento de inversión */}
          {frame >= 74 && frame <= 118 && (
            <g
              transform="translate(648, 1450)"
              style={{ filter: "drop-shadow(0 0 18px #FF6B4A)" }}
            >
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <line
                  key={deg}
                  x1={Math.cos((deg * Math.PI) / 180) * 115}
                  y1={Math.sin((deg * Math.PI) / 180) * 115}
                  x2={Math.cos((deg * Math.PI) / 180) * 175}
                  y2={Math.sin((deg * Math.PI) / 180) * 175}
                  stroke={PIE_SEIS_PALETTE.coralConflict}
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity={interpolate(frame, [74, 118], [1, 0])}
                />
              ))}
            </g>
          )}
        </svg>
      </div>

      {/* Destello glitch coral breve */}
      {frame >= 76 && frame <= 90 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(255, 107, 74, 0.22)",
            pointerEvents: "none",
            zIndex: 18,
          }}
        />
      )}

      {/* Badge grande "¡Cambió solo! 🤯" */}
      {reversed && (
        <div
          style={{
            position: "absolute",
            bottom: 330,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.55, 1])}) rotate(-2deg)`,
            opacity: badgePop,
            padding: "20px 42px",
            borderRadius: 28,
            backgroundColor: "rgba(28, 14, 18, 0.94)",
            border: `4px solid ${PIE_SEIS_PALETTE.coralConflict}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 48,
            fontWeight: 900,
            boxShadow: "0 0 44px rgba(255, 107, 74, 0.65)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          ¡Cambió solo! 🤯 ↺
        </div>
      )}
    </FullBleedStage>
  );
};
