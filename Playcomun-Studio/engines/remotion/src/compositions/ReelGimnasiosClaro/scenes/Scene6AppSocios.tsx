import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";
import {
  LIGHT_PALETTE,
  LightPlaycomunBackdrop,
  PhoneCardFrame,
  TopPill,
} from "../components/LightPrimitives";

/**
 * Escena 6 (0:33.62–0:39.58, frames 1009–1187, duración 178 frames)
 * "Cuarto, desde su app el socio entra y ve toda su información al instante, sin depender de que recepción le mande nada."
 */
export const Scene6AppSocios: React.FC = () => {
  const frame = useCurrentFrame();

  const scrollY = interpolate(frame, [26, 138], [0, -230], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <LightPlaycomunBackdrop />
      <TopPill label="APP DE SOCIOS" delayFrames={0} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "70px 60px 170px",
        }}
      >
        <PhoneCardFrame
          width={760}
          height={1010}
          delayFrames={0}
          headerTitle="Mi Gimnasio · Lucas"
          headerStatus="ACTIVO"
        >
          <div style={{ position: "relative", height: "100%", overflow: "hidden" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 18,
                transform: `translateY(${scrollY}px)`,
              }}
            >
              {/* Estado del pase */}
              <div
                style={{
                  padding: "24px 26px",
                  borderRadius: 20,
                  backgroundColor: LIGHT_PALETTE.surface,
                  border: `2px solid ${LIGHT_PALETTE.primary}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_BODY,
                      fontWeight: 600,
                      fontSize: 19,
                      color: LIGHT_PALETTE.primary,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    Estado de tu pase
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: 32,
                      color: LIGHT_PALETTE.ink,
                      marginTop: 4,
                    }}
                  >
                    Pase Libre · Al día
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_BODY,
                      fontWeight: 500,
                      fontSize: 21,
                      color: LIGHT_PALETTE.muted,
                      marginTop: 4,
                    }}
                  >
                    Próximo vencimiento: 21/01/2027
                  </div>
                </div>
                <span
                  style={{
                    padding: "9px 20px",
                    borderRadius: 999,
                    backgroundColor: LIGHT_PALETTE.primary,
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 800,
                    fontSize: 19,
                    color: "#FFFFFF",
                  }}
                >
                  ACTIVO
                </span>
              </div>

              {/* Rutina del día */}
              <div
                style={{
                  padding: "24px 26px",
                  borderRadius: 20,
                  backgroundColor: LIGHT_PALETTE.bg,
                  border: `1.5px solid ${LIGHT_PALETTE.borderStrong}`,
                  boxShadow: LIGHT_PALETTE.shadowCard,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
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
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: 26,
                      color: LIGHT_PALETTE.ink,
                    }}
                  >
                    Rutina de hoy · Día 1
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_BODY,
                      fontWeight: 600,
                      fontSize: 19,
                      color: LIGHT_PALETTE.primary,
                    }}
                  >
                    3 bloques
                  </span>
                </div>

                {[
                  "Sentadilla con barra · 4 × 8",
                  "Press plano con mancuernas · 4 × 10",
                  "Remo unilateral en polea · 3 × 12",
                ].map((line) => (
                  <div
                    key={line}
                    style={{
                      padding: "14px 18px",
                      borderRadius: 12,
                      backgroundColor: LIGHT_PALETTE.canvas,
                      border: `1px solid ${LIGHT_PALETTE.border}`,
                      fontFamily: FONT_BODY,
                      fontWeight: 600,
                      fontSize: 21,
                      color: LIGHT_PALETTE.ink,
                    }}
                  >
                    {line}
                  </div>
                ))}
              </div>

              {/* Historial de pagos y comprobantes */}
              <div
                style={{
                  padding: "24px 26px",
                  borderRadius: 20,
                  backgroundColor: LIGHT_PALETTE.bg,
                  border: `1.5px solid ${LIGHT_PALETTE.border}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 800,
                    fontSize: 25,
                    color: LIGHT_PALETTE.ink,
                  }}
                >
                  Historial de pagos
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: FONT_BODY,
                    fontWeight: 600,
                    fontSize: 21,
                    color: LIGHT_PALETTE.muted,
                  }}
                >
                  <span>Dic 2026 · #GYM-8419</span>
                  <span style={{ color: LIGHT_PALETTE.primary }}>$38.000 · Pagado</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: FONT_BODY,
                    fontWeight: 500,
                    fontSize: 21,
                    color: LIGHT_PALETTE.mutedLight,
                  }}
                >
                  <span>Nov 2026 · #GYM-7904</span>
                  <span>$38.000 · Pagado</span>
                </div>
              </div>
            </div>
          </div>
        </PhoneCardFrame>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
