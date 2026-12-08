import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BlueprintBackground,
  BlueprintCamera,
  EditorialHeadline,
} from "../../../components";
import {
  BLUEPRINT_FONTS,
  CARD_SHADOW_LIGHT,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { RAYAS_PANTALLA_SCENES } from "../script";

const STRIPS = [
  { label: "Tira 1", ms: "0 ms" },
  { label: "Tira 2", ms: "3 ms" },
  { label: "Tira 3", ms: "6 ms" },
  { label: "Tira 4", ms: "9 ms" },
  { label: "Tira 5", ms: "12 ms" },
  { label: "Tira 6", ms: "15 ms" },
] as const;

export const Scene3RollingShutterScan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = RAYAS_PANTALLA_SCENES.scene3RollingShutterScan;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 235),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Franja amarilla de obturador electrónico barriendo de arriba hacia abajo
  const scanProgress = interpolate(frame, [32, 230], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const activeStripIdx = Math.min(
    STRIPS.length - 1,
    Math.floor(scanProgress * STRIPS.length)
  );
  const shutterY = 16 + scanProgress * 412;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Tarjeta principal: Sensor de cámara leyendo por tiras horizontales */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 68,
            right: 68,
            height: 710,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "28px 32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
          }}
        >
          {/* Encabezado con ícono de lente + badge amarillo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {/* Lente redondeado SVG */}
              <svg width={58} height={58} viewBox="0 0 58 58" fill="none">
                <circle
                  cx={29}
                  cy={29}
                  r={25}
                  fill={FRIENDLY_COLORS.bgNight}
                  stroke={FRIENDLY_COLORS.textNavy}
                  strokeWidth={4}
                />
                <circle cx={29} cy={29} r={15} fill={FRIENDLY_COLORS.skyBlue} />
                <circle cx={29} cy={29} r={8} fill="#0F172A" />
                <circle cx={24} cy={23} r={3.5} fill="#FFFFFF" />
              </svg>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 28,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.textNavy,
                }}
              >
                Sensor de cámara
              </span>
            </div>

            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.yellow,
                color: FRIENDLY_COLORS.textNavy,
                padding: "10px 22px",
                borderRadius: 999,
                border: `3px solid ${FRIENDLY_COLORS.textNavy}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 900,
                transform: `scale(${interpolate(badgePop, [0, 1], [0.55, 1])})`,
                opacity: badgePop,
              }}
            >
              Obturador electrónico 📷
            </div>
          </div>

          {/* Área de captura dividida en 6 tiras horizontales */}
          <div
            style={{
              position: "relative",
              height: 468,
              borderRadius: 30,
              backgroundColor: "#F8FAFC",
              border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
              padding: 18,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              overflow: "hidden",
            }}
          >
            {STRIPS.map((strip, idx) => {
              const captured = scanProgress >= (idx + 0.35) / STRIPS.length;
              const isCurrent = idx === activeStripIdx && scanProgress > 0.02 && scanProgress < 0.99;

              return (
                <div
                  key={strip.label}
                  style={{
                    height: 60,
                    borderRadius: 16,
                    backgroundColor: isCurrent
                      ? "#FEF3C7"
                      : captured
                      ? "#DBEAFE"
                      : "#E2E8F0",
                    border: `3.5px solid ${
                      isCurrent
                        ? FRIENDLY_COLORS.yellow
                        : captured
                        ? FRIENDLY_COLORS.skyBlue
                        : "#CBD5E1"
                    }`,
                    padding: "0 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontFamily: BLUEPRINT_FONTS.sans,
                      fontSize: 25,
                      fontWeight: 900,
                      color: FRIENDLY_COLORS.textNavy,
                    }}
                  >
                    {strip.label} {captured ? "✓" : ""}
                  </span>
                  <span
                    style={{
                      fontFamily: BLUEPRINT_FONTS.sans,
                      fontSize: 22,
                      fontWeight: 900,
                      color: isCurrent
                        ? "#B45309"
                        : captured
                        ? "#1D4ED8"
                        : FRIENDLY_COLORS.textMuted,
                    }}
                  >
                    {captured ? `Guardada (${strip.ms})` : "Esperando..."}
                  </span>
                </div>
              );
            })}

            {/* Franja amarilla brillante descendiendo */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: shutterY,
                height: 22,
                backgroundColor: "rgba(251, 191, 36, 0.72)",
                borderTop: `4px solid ${FRIENDLY_COLORS.yellow}`,
                borderBottom: `4px solid ${FRIENDLY_COLORS.yellow}`,
                boxShadow: "0 0 22px rgba(251, 191, 36, 0.7)",
                pointerEvents: "none",
              }}
            />
          </div>

          {/* Nota inferior dentro de la tarjeta */}
          <div
            style={{
              textAlign: "center",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 24,
              fontWeight: 800,
              color: FRIENDLY_COLORS.textMuted,
            }}
          >
            No saca toda la foto a la vez: la barre de arriba a abajo ↓
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1365,
            left: 54,
            right: 54,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="Cada fila de píxeles se guarda unos milisegundos después"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Tu cámara lee la imagen"
        highlight="en barrido"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
