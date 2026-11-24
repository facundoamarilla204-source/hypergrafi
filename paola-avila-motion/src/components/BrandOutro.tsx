import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_ASSETS, BRAND_COLORS, FONT_BODY } from "../theme/brand";
import { EDITORIAL_EASE, scaleReveal } from "../animations/motion";

interface BrandOutroProps {
  headline?: string;
  tagline?: string;
  subTagline?: string;
}

/**
 * Cierre institucional breve sobre fondo grafito
 * con entrada elegante del logo oficial, despliegue de la linea roja y llamada a consulta.
 */
export const BrandOutro: React.FC<BrandOutroProps> = ({
  headline,
  tagline = "Buenos Aires · Asesoramiento Inmobiliario",
  subTagline,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineScaleX = interpolate(frame, [10, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });

  const headlineOpacity = interpolate(frame, [14, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });

  const headlineY = interpolate(frame, [14, 28], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND_COLORS.graphite,
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
      }}
    >
      <div
        style={{
          ...scaleReveal(frame, fps, 2, 0.94),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 34,
        }}
      >
        <Img
          src={staticFile(BRAND_ASSETS.logoDarkBg)}
          style={{
            width: 580,
            height: "auto",
          }}
        />
        <div
          style={{
            width: 140,
            height: 4,
            backgroundColor: BRAND_COLORS.red,
            borderRadius: 2,
            transform: `scaleX(${lineScaleX})`,
            transformOrigin: "center",
          }}
        />
        {headline && (
          <div
            style={{
              opacity: headlineOpacity,
              transform: `translateY(${headlineY}px)`,
              fontFamily: FONT_BODY,
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: "0.04em",
              color: BRAND_COLORS.ivory,
              textAlign: "center",
              padding: "14px 36px",
              borderRadius: 16,
              border: `1.5px solid ${BRAND_COLORS.hairlineLight}`,
              backgroundColor: "rgba(255, 255, 255, 0.04)",
            }}
          >
            ¿TENÉS DUDAS?{" "}
            <span style={{ color: BRAND_COLORS.red }}>CONSULTANOS.</span>
          </div>
        )}
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 32,
            fontWeight: 600,
            letterSpacing: "0.04em",
            color: BRAND_COLORS.ivory,
            opacity: 0.92,
            textAlign: "center",
            lineHeight: 1.35,
          }}
        >
          {tagline}
        </span>
        {subTagline && (
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 500,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: BRAND_COLORS.red,
              opacity: headlineOpacity,
            }}
          >
            {subTagline}
          </span>
        )}
      </div>
    </AbsoluteFill>
  );
};

