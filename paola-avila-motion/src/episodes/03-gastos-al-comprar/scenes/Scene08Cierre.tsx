import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_ASSETS, BRAND_COLORS, FONT_BODY } from "../../../theme/brand";
import { EDITORIAL_EASE } from "../../../animations/motion";
import { ISO_PALETTE } from "../illustrations/palette3d";

interface Scene08CierreProps {
  durationInFrames: number;
}

/**
 * ESCENA 8 — CIERRE DE MARCA (46–53s)
 * - Transición suave hacia fondo MARFIL (#FAF7F2).
 * - Aparición directa y elegante del logotipo original completo de PAOLA AVILA PROPIEDADES.
 * - Texto principal: "TE ACOMPAÑAMOS EN CADA PASO"
 * - Texto secundario: "¿TENÉS DUDAS? DEJANOS TU CONSULTA."
 */
export const Scene08Cierre: React.FC<Scene08CierreProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Transición de entrada suave de la escena hacia fondo marfil
  const sceneOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });

  // Aparición directa del logotipo con escala y elevación sutil
  const logoSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 22, stiffness: 135, mass: 0.9 },
  });

  const dividerScaleX = interpolate(frame, [16, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });

  const mainTextSpring = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  const ctaSpring = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 18, stiffness: 145 },
  });

  // Marca de agua sutil 5% en fondo marfil
  const wmScale = interpolate(frame, [0, durationInFrames], [1.0, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND_COLORS.ivory,
        opacity: sceneOpacity,
      }}
    >
      {/* Marca de agua discreta (5%) */}
      <Img
        src={staticFile(BRAND_ASSETS.isotipo)}
        style={{
          position: "absolute",
          right: -130,
          top: 120,
          width: 720,
          height: "auto",
          opacity: 0.045,
          mixBlendMode: "multiply",
          pointerEvents: "none",
          transform: `scale(${wmScale})`,
        }}
      />

      {/* Marco arquitectónico perimetral muy sutil */}
      <div
        style={{
          position: "absolute",
          top: 168,
          left: 68,
          right: 68,
          bottom: 374,
          borderRadius: 36,
          border: `1.5px solid ${BRAND_COLORS.hairline}`,
          backgroundColor: "rgba(255, 255, 255, 0.56)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "56px 56px",
          gap: 34,
        }}
      >
        {/* Zona superior: Aparición directa del logotipo completo original */}
        <div
          style={{
            width: 540,
            height: 360,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: logoSpring,
            transform: `translateY(${interpolate(logoSpring, [0, 1], [18, 0])}px) scale(${interpolate(logoSpring, [0, 1], [0.92, 1])})`,
          }}
        >
          <Img
            src={staticFile(BRAND_ASSETS.logoMain)}
            style={{
              width: 490,
              height: "auto",
              mixBlendMode: "multiply",
            }}
          />
        </div>

        {/* Línea divisoria roja institucional */}
        <div
          style={{
            width: 160,
            height: 4.5,
            borderRadius: 3,
            backgroundColor: BRAND_COLORS.red,
            transform: `scaleX(${dividerScaleX})`,
            transformOrigin: "center",
          }}
        />

        {/* Texto principal */}
        <div
          style={{
            opacity: mainTextSpring,
            transform: `translateY(${interpolate(mainTextSpring, [0, 1], [18, 0])}px)`,
            fontFamily: FONT_BODY,
            fontSize: 44,
            fontWeight: 800,
            letterSpacing: "0.02em",
            lineHeight: 1.15,
            color: BRAND_COLORS.graphite,
            textAlign: "center",
          }}
        >
          TE ACOMPAÑAMOS{" "}
          <span style={{ color: BRAND_COLORS.red }}>EN CADA PASO</span>
        </div>

        {/* Texto secundario / CTA elegante */}
        <div
          style={{
            opacity: ctaSpring,
            transform: `translateY(${interpolate(ctaSpring, [0, 1], [18, 0])}px)`,
            padding: "20px 36px",
            borderRadius: 22,
            backgroundColor: BRAND_COLORS.white,
            border: `2px solid ${BRAND_COLORS.red}`,
            boxShadow: ISO_PALETTE.shadowCard,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: "0.02em",
              color: BRAND_COLORS.graphite,
            }}
          >
            ¿TENÉS DUDAS?{" "}
            <span style={{ color: BRAND_COLORS.red }}>
              DEJANOS TU CONSULTA.
            </span>
          </span>
        </div>

        <span
          style={{
            opacity: ctaSpring,
            fontFamily: FONT_BODY,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: BRAND_COLORS.graphiteMuted,
          }}
        >
          Asesoramiento Inmobiliario Integral
        </span>
      </div>
    </AbsoluteFill>
  );
};
