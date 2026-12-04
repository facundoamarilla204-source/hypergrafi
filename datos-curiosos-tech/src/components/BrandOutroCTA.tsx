import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BLUEPRINT_FONTS,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../theme/tokens";
import { BlueprintBackground } from "./BlueprintBackground";

type BrandOutroCTAProps = {
  /** Texto principal del botón CTA (por defecto: "Seguime para más datos") */
  label?: string;
  /** Duración de la escena en frames (por defecto: 120 frames = 2s a 60fps) */
  durationInFrames?: number;
};

/**
 * Escena reutilizable de cierre CTA directo para toda la serie "Friendly Everyday Explainer".
 * Fondo azul noche cálido (#1E293B) con círculos flotantes, botón coral vibrante y badge `+` animado.
 */
export const BrandOutroCTA: React.FC<BrandOutroCTAProps> = ({
  label = "Seguime para más datos",
  durationInFrames = 120,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrada elástica limpia del botón CTA
  const cardEnter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Aparición del ícono/badge `+` superior
  const badgeEnter = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Pequeño pulso/rebote del badge sincronizado con el sonido limpio (frame ~32)
  const badgePulse = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: { damping: 9, stiffness: 220, mass: 0.6 },
  });
  const pulseBump =
    frame >= 32
      ? 1 + Math.sin(Math.min(1, badgePulse) * Math.PI) * 0.16
      : 1;

  // Ondita expansiva suave detrás del badge en el momento del pulso
  const ringProgress = interpolate(frame, [32, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringOpacity = interpolate(ringProgress, [0, 0.2, 1], [0, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Respiración muy suave de la tarjeta mientras se mantiene en pantalla
  const cardBreath = 1 + Math.sin(frame * 0.1) * 0.012;

  // Salida muy limpia al final para loop fluido
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0.92],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ opacity: exitOpacity }}>
      <BlueprintBackground mode="dark" />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 38,
          padding: "0 76px",
        }}
      >
        {/* Ícono amigable de perfil + signo "+" con pulso sincronizado */}
        <div
          style={{
            position: "relative",
            width: 156,
            height: 156,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${interpolate(badgeEnter, [0, 1], [0.35, 1]) * pulseBump})`,
            opacity: badgeEnter,
          }}
        >
          {/* Halo expansivo del pulso */}
          {ringOpacity > 0.01 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                border: `6px solid ${FRIENDLY_COLORS.coral}`,
                transform: `scale(${interpolate(ringProgress, [0, 1], [0.95, 1.55])})`,
                opacity: ringOpacity,
              }}
            />
          ) : null}

          <svg
            width={156}
            height={156}
            viewBox="0 0 156 156"
            fill="none"
            style={{ overflow: "visible" }}
          >
            {/* Círculo principal crema cálido con borde suave */}
            <circle
              cx={78}
              cy={78}
              r={68}
              fill={FRIENDLY_COLORS.bgCream}
              stroke="#0F172A"
              strokeWidth={6}
            />
            {/* Silueta amigable de perfil */}
            <circle cx={78} cy={58} r={20} fill={FRIENDLY_COLORS.bgNight} />
            <path
              d="M 44 114 C 46 91 60 82 78 82 C 96 82 110 91 112 114"
              fill={FRIENDLY_COLORS.bgNight}
              stroke={FRIENDLY_COLORS.bgNight}
              strokeWidth={4}
              strokeLinecap="round"
            />
            {/* Badge "+" en esquina inferior derecha */}
            <circle
              cx={124}
              cy={118}
              r={26}
              fill={FRIENDLY_COLORS.mint}
              stroke={FRIENDLY_COLORS.bgNight}
              strokeWidth={6}
            />
            <path
              d="M 124 106 V 130 M 112 118 H 136"
              stroke="#FFF9F0"
              strokeWidth={7}
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Botón / tarjeta central grande en coral vibrante */}
        <div
          style={{
            backgroundColor: FRIENDLY_COLORS.coral,
            borderRadius: 44,
            padding: "44px 62px",
            boxShadow:
              "0 24px 54px rgba(15, 23, 42, 0.42), 0 12px 28px rgba(255, 107, 74, 0.34)",
            border: "6px solid #FFF9F0",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.76, 1]) * cardBreath}) translateY(${interpolate(cardEnter, [0, 1], [34, 0])}px)`,
            opacity: cardEnter,
            maxWidth: 880,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: "0.005em",
              color: FRIENDLY_COLORS.textCream,
              display: "block",
            }}
          >
            {label}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
