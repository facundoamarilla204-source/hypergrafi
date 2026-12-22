import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";
import {
  LIGHT_PALETTE,
  LightPlaycomunBackdrop,
  PhoneCardFrame,
  TopPill,
} from "../components/LightPrimitives";

const AUTOFILL_FIELDS = [
  { label: "Socio", value: "Lucas Fernández", startFrame: 6 },
  { label: "Plan mensual", value: "Pase Libre", startFrame: 22 },
  { label: "Monto", value: "$38.000", startFrame: 38 },
  { label: "Registro", value: "Cobro en 1 toque", startFrame: 54 },
];

/**
 * Escena 4 (0:24.10–0:29.48, frames 723–884, duración 161 frames)
 * "Segundo, registrás pagos en un toque y el sistema actualiza el estado y calcula el próximo vencimiento solo."
 */
export const Scene4Cobros: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const receiptPop = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: { damping: 16, stiffness: 210, mass: 0.75 },
  });

  return (
    <AbsoluteFill>
      <LightPlaycomunBackdrop />
      <TopPill label="COBROS" delayFrames={0} />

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
          headerTitle="Registrar pago"
          headerStatus="1 TOQUE"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {AUTOFILL_FIELDS.map((field) => {
              const progress = interpolate(
                frame,
                [field.startFrame, field.startFrame + 12],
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
                    backgroundColor: LIGHT_PALETTE.bg,
                    border: `1.5px solid ${
                      isDone ? LIGHT_PALETTE.primary : LIGHT_PALETTE.border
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
                        color: LIGHT_PALETTE.mutedLight,
                        marginBottom: 4,
                      }}
                    >
                      {field.label}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontWeight: 700,
                        fontSize: 27,
                        color: LIGHT_PALETTE.ink,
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
                        backgroundColor: LIGHT_PALETTE.primary,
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
                backgroundColor: LIGHT_PALETTE.surface,
                border: `2px solid ${LIGHT_PALETTE.primary}`,
                boxShadow: LIGHT_PALETTE.shadowCard,
                opacity: receiptPop,
                transform: `translateY(${interpolate(receiptPop, [0, 1], [26, 0])}px) scale(${interpolate(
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
                    color: LIGHT_PALETTE.muted,
                  }}
                >
                  Comprobante #GYM-8419
                </span>
                <span
                  style={{
                    padding: "7px 18px",
                    borderRadius: 999,
                    backgroundColor: LIGHT_PALETTE.primary,
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 800,
                    fontSize: 20,
                    letterSpacing: "0.08em",
                    color: "#FFFFFF",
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
                  color: LIGHT_PALETTE.ink,
                }}
              >
                Estado actualizado · $38.000
              </div>

              <div
                style={{
                  paddingTop: 12,
                  borderTop: `1.5px solid ${LIGHT_PALETTE.borderStrong}`,
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: FONT_BODY,
                  fontWeight: 600,
                  fontSize: 21,
                  color: LIGHT_PALETTE.primary,
                }}
              >
                <span>Próximo vencimiento</span>
                <span>21 / 01 / 2027</span>
              </div>
            </div>
          </div>
        </PhoneCardFrame>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
