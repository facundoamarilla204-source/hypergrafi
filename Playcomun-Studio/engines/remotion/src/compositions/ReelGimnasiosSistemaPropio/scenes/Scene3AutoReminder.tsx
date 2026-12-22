import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";
import {
  DARK_PALETTE,
  DarkPlaycomunBackdrop,
  GlowConnector,
  TopPill,
} from "../components/ReelPrimitives";

/**
 * Escena 3 (0:18.24–0:23.86, frames 547–716, duración 169 frames)
 * "Primero, detecta quién está por vencer y manda el aviso automático al celular antes de que el socio se enfríe."
 */
export const Scene3AutoReminder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 200, mass: 0.75 },
  });

  const phoneEnter = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 16, stiffness: 185, mass: 0.8 },
  });

  const barProgress = interpolate(frame, [52, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const statusLabel =
    barProgress < 0.35
      ? "Detectando vencimiento..."
      : barProgress < 0.75
        ? "Aviso enviado al celular"
        : "Leído por el socio";

  return (
    <AbsoluteFill>
      <DarkPlaycomunBackdrop glowY="52%" glowOpacity={0.4} />
      <TopPill label="AVISO AUTOMÁTICO" variant="dark" delayFrames={0} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 68px 150px",
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Panel detector de vencimientos */}
          <div
            style={{
              width: "100%",
              padding: "28px 32px",
              borderRadius: 24,
              backgroundColor: DARK_PALETTE.surfaceDark,
              border: `1.5px solid ${DARK_PALETTE.primary}`,
              boxShadow: "0 0 40px rgba(124, 58, 237, 0.28)",
              opacity: panelEnter,
              transform: `translateY(${interpolate(panelEnter, [0, 1], [-26, 0])}px)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONT_BODY,
                  fontWeight: 600,
                  fontSize: 20,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: DARK_PALETTE.secondary,
                }}
              >
                Disparador de vencimientos
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 800,
                  fontSize: 34,
                  color: DARK_PALETTE.inkLight,
                  marginTop: 6,
                }}
              >
                Lucas Fernández · Vence en 48 hs
              </div>
            </div>
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 12,
                backgroundColor: "rgba(124, 58, 237, 0.25)",
                border: `1.5px solid ${DARK_PALETTE.secondary}`,
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 22,
                color: DARK_PALETTE.surfaceLight,
              }}
            >
              AUTO
            </div>
          </div>

          {/* Conector SVG con draw-on y pulso luminoso */}
          <div style={{ height: 140, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <GlowConnector
              d="M 100 0 C 100 56, 100 84, 100 140"
              width={200}
              height={140}
              pathLength={150}
              delayFrames={14}
              durationFrames={22}
              strokeWidth={5}
            />
          </div>

          {/* Celular con glow #7C3AED y barra de envío/lectura */}
          <div
            style={{
              width: 760,
              padding: 14,
              borderRadius: 42,
              backgroundColor: "#141020",
              border: `2.5px solid ${DARK_PALETTE.primary}`,
              boxShadow:
                "0 0 65px rgba(124, 58, 237, 0.42), 0 24px 60px rgba(0, 0, 0, 0.55)",
              opacity: phoneEnter,
              transform: `translateY(${interpolate(phoneEnter, [0, 1], [34, 0])}px) scale(${interpolate(
                phoneEnter,
                [0, 1],
                [0.95, 1]
              )})`,
            }}
          >
            <div
              style={{
                borderRadius: 30,
                backgroundColor: "#0F0C18",
                padding: "32px 34px",
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 800,
                    fontSize: 24,
                    color: DARK_PALETTE.secondary,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Recordatorio de renovación
                </span>
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontWeight: 600,
                    fontSize: 20,
                    color: DARK_PALETTE.mutedGray,
                  }}
                >
                  Ahora
                </span>
              </div>

              {/* Burbuja de mensaje clara */}
              <div
                style={{
                  padding: "24px 28px",
                  borderRadius: 20,
                  backgroundColor: DARK_PALETTE.surfaceLight,
                  border: `1.5px solid ${DARK_PALETTE.borderLight}`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 800,
                    fontSize: 28,
                    color: DARK_PALETTE.inkDark,
                    marginBottom: 8,
                  }}
                >
                  Hola Lucas, tu pase vence en 2 días.
                </div>
                <div
                  style={{
                    fontFamily: FONT_BODY,
                    fontWeight: 500,
                    fontSize: 23,
                    lineHeight: 1.4,
                    color: "#374151",
                  }}
                >
                  Renová tu Pase Libre antes del viernes y mantené tu acceso activo sin filas.
                </div>
              </div>

              {/* Barra de envío / lectura */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: FONT_BODY,
                    fontWeight: 600,
                    fontSize: 22,
                    color: DARK_PALETTE.inkLight,
                  }}
                >
                  <span>{statusLabel}</span>
                  <span style={{ color: DARK_PALETTE.secondary }}>
                    {Math.round(barProgress * 100)}%
                  </span>
                </div>
                <div
                  style={{
                    height: 14,
                    borderRadius: 999,
                    backgroundColor: "#221C35",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${barProgress * 100}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${DARK_PALETTE.primary}, ${DARK_PALETTE.secondary})`,
                      boxShadow: "0 0 18px rgba(167, 139, 250, 0.7)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
