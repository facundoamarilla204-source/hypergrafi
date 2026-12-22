import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";
import {
  DARK_PALETTE,
  DarkPlaycomunBackdrop,
  PhoneGlowFrame,
  TopPill,
} from "../components/ReelPrimitives";

const AUTOFILL_FIELDS = [
  { label: "Socio", value: "Lucas Fernández", startFrame: 8 },
  { label: "Plan mensual", value: "Pase Libre", startFrame: 28 },
  { label: "Monto", value: "$38.000", startFrame: 48 },
  { label: "Estado", value: "Pagado · Validado", startFrame: 68 },
];

const LIVE_FEED = [
  { title: "Caja del día", value: "$412.000", meta: "14 cuotas acreditadas hoy" },
  { title: "Asistencias en vivo", value: "64 ingresos", meta: "Validación automática por DNI" },
  { title: "Bajas del mes", value: "2 bajas", meta: "Alerta temprana de retención" },
  { title: "Vencimientos semana", value: "9 avisos", meta: "Recordatorios ya enviados" },
];

/**
 * Escena 4 (0:23.86–0:37.38, frames 716–1121, duración 405 frames)
 * 0–209: Autocompletado de pago + comprobante con código único, ACTIVO y próximo vencimiento
 * 209–405: Scroll suave en caja del día, bajas y asistencias en vivo + portal del socio
 */
export const Scene4LiveFlowPhone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhaseB = frame >= 209;

  // Fase A: comprobante aparece cuando dice "valida el monto, pasa el pase a activo..."
  const receiptPop = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: { damping: 16, stiffness: 210, mass: 0.75 },
  });

  // Fase B: scroll suave + tarjeta del portal del socio
  const localB = Math.max(0, frame - 209);
  const scrollY = interpolate(localB, [12, 115], [0, -140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const portalPop = spring({
    frame: Math.max(0, localB - 96),
    fps,
    config: { damping: 17, stiffness: 200, mass: 0.75 },
  });

  return (
    <AbsoluteFill>
      <DarkPlaycomunBackdrop glowY="48%" glowOpacity={0.38} />
      <TopPill label="FLUJO EN VIVO" variant="dark" delayFrames={0} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "70px 60px 170px",
        }}
      >
        <PhoneGlowFrame
          width={760}
          height={1020}
          delayFrames={0}
          headerTitle={isPhaseB ? "Panel y Portal" : "Registrar pago"}
          headerStatus={isPhaseB ? "EN VIVO" : "1 TOQUE"}
        >
          {!isPhaseB ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {/* Autocompletado campo por campo */}
              {AUTOFILL_FIELDS.map((field) => {
                const progress = interpolate(
                  frame,
                  [field.startFrame, field.startFrame + 14],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                const visibleChars = Math.round(field.value.length * progress);
                const typed = field.value.slice(0, visibleChars);
                const isDone = progress >= 1;

                return (
                  <div
                    key={field.label}
                    style={{
                      padding: "16px 22px",
                      borderRadius: 16,
                      backgroundColor: DARK_PALETTE.surfaceElevated,
                      border: `1.5px solid ${
                        isDone ? DARK_PALETTE.primary : DARK_PALETTE.borderDark
                      }`,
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
                          fontSize: 18,
                          color: DARK_PALETTE.mutedGray,
                          marginBottom: 4,
                        }}
                      >
                        {field.label}
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_DISPLAY,
                          fontWeight: 700,
                          fontSize: 28,
                          color: DARK_PALETTE.inkLight,
                          minHeight: 34,
                        }}
                      >
                        {typed}
                      </div>
                    </div>
                    {isDone && (
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 999,
                          backgroundColor: DARK_PALETTE.primary,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M5 12.5L9.5 17L19 7.5"
                            stroke="#FFFFFF"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Comprobante con código único + ACTIVO + próximo vencimiento */}
              <div
                style={{
                  marginTop: 8,
                  padding: "24px 26px",
                  borderRadius: 20,
                  backgroundColor: DARK_PALETTE.surfaceLight,
                  border: `2px solid ${DARK_PALETTE.primary}`,
                  boxShadow: "0 0 40px rgba(124, 58, 237, 0.35)",
                  opacity: receiptPop,
                  transform: `translateY(${interpolate(receiptPop, [0, 1], [28, 0])}px) scale(${interpolate(
                    receiptPop,
                    [0, 1],
                    [0.95, 1]
                  )})`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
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
                      fontFamily: FONT_BODY,
                      fontWeight: 600,
                      fontSize: 20,
                      color: "#4B5563",
                    }}
                  >
                    Comprobante #GYM-8419
                  </span>
                  <span
                    style={{
                      padding: "7px 18px",
                      borderRadius: 999,
                      backgroundColor: DARK_PALETTE.primary,
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: 20,
                      letterSpacing: "0.08em",
                      color: DARK_PALETTE.inkLight,
                    }}
                  >
                    ACTIVO
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 800,
                    fontSize: 30,
                    color: DARK_PALETTE.inkDark,
                  }}
                >
                  Pago validado · $38.000
                </div>

                <div
                  style={{
                    paddingTop: 12,
                    borderTop: `1.5px solid ${DARK_PALETTE.borderLight}`,
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: FONT_BODY,
                    fontWeight: 600,
                    fontSize: 21,
                    color: DARK_PALETTE.primary,
                  }}
                >
                  <span>Próximo vencimiento</span>
                  <span>21 / 01 / 2027</span>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ position: "relative", height: "100%", overflow: "hidden" }}>
              {/* Lista con scroll suave: caja, bajas y asistencias en vivo */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  transform: `translateY(${scrollY}px)`,
                }}
              >
                {LIVE_FEED.map((item) => (
                  <div
                    key={item.title}
                    style={{
                      padding: "22px 26px",
                      borderRadius: 18,
                      backgroundColor: DARK_PALETTE.surfaceElevated,
                      border: `1.5px solid ${DARK_PALETTE.borderDark}`,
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
                          fontSize: 20,
                          color: DARK_PALETTE.secondary,
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_BODY,
                          fontWeight: 500,
                          fontSize: 20,
                          color: DARK_PALETTE.mutedGray,
                          marginTop: 4,
                        }}
                      >
                        {item.meta}
                      </div>
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontWeight: 800,
                        fontSize: 30,
                        color: DARK_PALETTE.inkLight,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Overlay limpio: Portal del socio */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  padding: "28px 30px",
                  borderRadius: 24,
                  backgroundColor: DARK_PALETTE.surfaceLight,
                  border: `2.5px solid ${DARK_PALETTE.primary}`,
                  boxShadow: "0 -18px 46px rgba(13, 11, 20, 0.72)",
                  opacity: portalPop,
                  transform: `translateY(${interpolate(portalPop, [0, 1], [120, 0])}px)`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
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
                      fontFamily: FONT_BODY,
                      fontWeight: 600,
                      fontSize: 20,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: DARK_PALETTE.primary,
                    }}
                  >
                    Portal del socio
                  </span>
                  <span
                    style={{
                      padding: "6px 16px",
                      borderRadius: 999,
                      backgroundColor: DARK_PALETTE.primary,
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: 18,
                      color: DARK_PALETTE.inkLight,
                    }}
                  >
                    ACTIVO
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 800,
                    fontSize: 32,
                    color: DARK_PALETTE.inkDark,
                  }}
                >
                  Tu pase está al día
                </div>
                <div
                  style={{
                    fontFamily: FONT_BODY,
                    fontWeight: 500,
                    fontSize: 22,
                    color: "#374151",
                  }}
                >
                  Vence el 21/01 · Comprobantes y asistencias disponibles sin preguntar en recepción.
                </div>
              </div>
            </div>
          )}
        </PhoneGlowFrame>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
