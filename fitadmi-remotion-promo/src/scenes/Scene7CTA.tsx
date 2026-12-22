import React from "react";
import {
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, monoFont } from "../theme";
import { SceneChrome } from "../components/SceneChrome";

export const Scene7CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = interpolate(frame, [0, 0.5 * fps], [0.78, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 14, stiffness: 140 }),
    output: "perceptual-scale",
  });

  const logoOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headlineOpacity = interpolate(frame, [14, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headlineY = interpolate(frame, [14, 30], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const ctaScale = interpolate(frame, [28, 44], [0.85, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12, stiffness: 160 }),
    output: "perceptual-scale",
  });
  const ctaOpacity = interpolate(frame, [28, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulseScale =
    frame > 48
      ? 1 + Math.sin((frame - 48) * 0.14) * 0.025
      : 1;

  return (
    <SceneChrome accentColor={COLORS.orange}>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: 56,
        }}
      >
        {/* Official FitAdmi Logo */}
        <div
          style={{
            opacity: logoOpacity,
            scale: logoScale,
            padding: "20px 32px",
          }}
        >
          <Img
            src={staticFile("brand/fitadmi-logo.png")}
            style={{ width: 640, height: "auto", objectFit: "contain" }}
          />
        </div>

        {/* Final Message */}
        <h2
          style={{
            margin: 0,
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: COLORS.white,
            opacity: headlineOpacity,
            translate: `0px ${headlineY}px`,
          }}
        >
          Menos administración.{" "}
          <span style={{ color: COLORS.orange }}>Más crecimiento.</span>
        </h2>

        {/* URL CTA Button */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            opacity: ctaOpacity,
            scale: ctaScale * pulseScale,
          }}
        >
          <div
            style={{
              padding: "30px 64px",
              borderRadius: 999,
              background: `linear-gradient(135deg, ${COLORS.orange} 0%, ${COLORS.orangeLight} 100%)`,
              boxShadow: "0 20px 60px rgba(255, 122, 26, 0.45)",
            }}
          >
            <span
              style={{
                fontSize: 48,
                fontWeight: 800,
                color: "#080B12",
                letterSpacing: "-0.01em",
              }}
            >
              fitadmi.com.ar
            </span>
          </div>

          <span
            style={{
              fontFamily: monoFont,
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.muted,
              letterSpacing: "0.08em",
            }}
          >
            DIGITALIZÁ TU GIMNASIO HOY
          </span>
        </div>
      </div>
    </SceneChrome>
  );
};
