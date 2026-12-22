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

export const Scene2Solution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const iconScale = interpolate(frame, [0, 0.55 * fps], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12, stiffness: 150 }),
    output: "perceptual-scale",
  });

  const textOpacity = interpolate(frame, [8, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textY = interpolate(frame, [8, 26], [42, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const pillOpacity = interpolate(frame, [26, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const progressWidth = interpolate(frame, [34, 80], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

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
          gap: 48,
        }}
      >
        {/* Glowing FitAdmi Hexagon Icon */}
        <div
          style={{
            position: "relative",
            width: 220,
            height: 220,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: iconScale,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -28,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(255,122,26,0.42) 0%, transparent 70%)",
            }}
          />
          <Img
            src={staticFile("brand/fitadmi-icon.png")}
            style={{ width: 200, height: 200, objectFit: "contain" }}
          />
        </div>

        {/* Main Solution Headline */}
        <h2
          style={{
            margin: 0,
            fontSize: 80,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: COLORS.white,
            opacity: textOpacity,
            translate: `0px ${textY}px`,
          }}
        >
          Con <span style={{ color: COLORS.orange }}>FitAdmi</span> podés
          digitalizarlo en minutos
        </h2>

        {/* 5-Minute Setup Progress Card */}
        <div
          style={{
            width: "100%",
            backgroundColor: COLORS.bgCard,
            border: `1px solid ${COLORS.borderOrange}`,
            borderRadius: 28,
            padding: "36px 40px",
            display: "flex",
            flexDirection: "column",
            gap: 24,
            opacity: pillOpacity,
            boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.orangeLight,
                letterSpacing: "0.06em",
              }}
            >
              CONFIGURACIÓN INICIAL
            </span>
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.emerald,
              }}
            >
              ~ 5 MINUTOS
            </span>
          </div>

          <div
            style={{
              width: "100%",
              height: 18,
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.08)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progressWidth}%`,
                height: "100%",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${COLORS.orange} 0%, ${COLORS.orangeLight} 100%)`,
              }}
            />
          </div>

          <span
            style={{
              fontSize: 30,
              fontWeight: 500,
              color: COLORS.muted,
              textAlign: "left",
            }}
          >
            Cargá lo esencial en 3 pasos simples y empezá hoy.
          </span>
        </div>
      </div>
    </SceneChrome>
  );
};
