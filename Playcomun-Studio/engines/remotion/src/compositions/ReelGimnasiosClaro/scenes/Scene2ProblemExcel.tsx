import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";
import {
  LIGHT_PALETTE,
  LightPlaycomunBackdrop,
  TopPill,
} from "../components/LightPrimitives";

const ROWS = [
  { socio: "Lucas Fernández", plan: "Pase Libre", venc: "04/12", badge: "VENCIDO" as const },
  { socio: "Sofía Morales", plan: "Musculación", venc: "07/12", badge: "SIN COMPROBANTE" as const },
  { socio: "Martín Pereyra", plan: "Full 3x", venc: "09/12", badge: "VENCIDO" as const },
  { socio: "Camila Gómez", plan: "Pase Libre", venc: "11/12", badge: "SIN COMPROBANTE" as const },
];

/**
 * Escena 2 (0:06.50–0:17.62, frames 195–529, duración 334 frames)
 * 0–236: EL PROBLEMA — planilla en #FFFFFF / #F5F3FF con tachado diagonal #7C3AED
 * 236–334: Micro-corte seco — "Para ordenar ese flujo armamos un sistema propio para gimnasios."
 */
export const Scene2ProblemExcel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame >= 236) {
    const local = frame - 236;
    const enter = spring({
      frame: local,
      fps,
      config: { damping: 16, stiffness: 220, mass: 0.7 },
    });
    const badgePop = spring({
      frame: Math.max(0, local - 18),
      fps,
      config: { damping: 18, stiffness: 200, mass: 0.75 },
    });

    return (
      <AbsoluteFill>
        <LightPlaycomunBackdrop />
        <TopPill label="SISTEMA PROPIO" accent delayFrames={0} />

        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 82px 130px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 36,
              opacity: enter,
              transform: `scale(${interpolate(enter, [0, 1], [0.93, 1])})`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 66,
                lineHeight: 1.07,
                letterSpacing: "-0.03em",
                textAlign: "center",
                color: LIGHT_PALETTE.ink,
              }}
            >
              Para ordenar ese flujo armamos un{" "}
              <span style={{ color: LIGHT_PALETTE.primary }}>sistema propio</span>
            </div>

            <div
              style={{
                opacity: badgePop,
                transform: `translateY(${interpolate(badgePop, [0, 1], [20, 0])}px)`,
                padding: "22px 42px",
                borderRadius: 20,
                backgroundColor: LIGHT_PALETTE.surface,
                border: `2px solid ${LIGHT_PALETTE.primary}`,
                boxShadow: LIGHT_PALETTE.shadowSoft,
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 34,
                color: LIGHT_PALETTE.primary,
                textAlign: "center",
              }}
            >
              Pensado 100% para gimnasios
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  const cardEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 195, mass: 0.8 },
  });

  const slashProgress = interpolate(frame, [88, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const footerAlertPop = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: { damping: 17, stiffness: 210, mass: 0.75 },
  });

  return (
    <AbsoluteFill>
      <LightPlaycomunBackdrop />
      <TopPill label="EL PROBLEMA" delayFrames={0} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 64px 140px",
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 26,
            opacity: cardEnter,
            transform: `translateY(${interpolate(cardEnter, [0, 1], [32, 0])}px)`,
          }}
        >
          {/* Planilla / Excel en modo claro */}
          <div
            style={{
              position: "relative",
              borderRadius: 24,
              backgroundColor: LIGHT_PALETTE.bg,
              border: `1.5px solid ${LIGHT_PALETTE.borderStrong}`,
              overflow: "hidden",
              boxShadow: LIGHT_PALETTE.shadowSoft,
            }}
          >
            <div
              style={{
                padding: "18px 26px",
                backgroundColor: LIGHT_PALETTE.surface,
                borderBottom: `1.5px solid ${LIGHT_PALETTE.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_BODY,
                  fontWeight: 600,
                  fontSize: 22,
                  color: LIGHT_PALETTE.muted,
                }}
              >
                cuotas_diciembre_final_v4.xlsx
              </span>
              <span
                style={{
                  fontFamily: FONT_BODY,
                  fontWeight: 600,
                  fontSize: 19,
                  color: LIGHT_PALETTE.primary,
                }}
              >
                Sin actualizar
              </span>
            </div>

            <div style={{ padding: "16px 22px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
              {ROWS.map((row, idx) => {
                const rowPop = spring({
                  frame: Math.max(0, frame - (10 + idx * 10)),
                  fps,
                  config: { damping: 18, stiffness: 210, mass: 0.7 },
                });
                const isVencido = row.badge === "VENCIDO";

                return (
                  <div
                    key={row.socio}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "20px 22px",
                      borderRadius: 16,
                      backgroundColor: LIGHT_PALETTE.canvas,
                      border: `1.5px solid ${LIGHT_PALETTE.border}`,
                      opacity: rowPop,
                      transform: `translateX(${interpolate(rowPop, [0, 1], [-22, 0])}px)`,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: FONT_DISPLAY,
                          fontWeight: 700,
                          fontSize: 27,
                          color: LIGHT_PALETTE.ink,
                        }}
                      >
                        {row.socio}
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_BODY,
                          fontWeight: 500,
                          fontSize: 21,
                          color: LIGHT_PALETTE.mutedLight,
                          marginTop: 4,
                        }}
                      >
                        {row.plan} · Venc. {row.venc}
                      </div>
                    </div>

                    <span
                      style={{
                        padding: "9px 18px",
                        borderRadius: 10,
                        backgroundColor: isVencido
                          ? LIGHT_PALETTE.dangerBg
                          : LIGHT_PALETTE.surface,
                        border: `1.5px solid ${
                          isVencido ? LIGHT_PALETTE.dangerBorder : LIGHT_PALETTE.borderStrong
                        }`,
                        fontFamily: FONT_DISPLAY,
                        fontWeight: 800,
                        fontSize: 18,
                        letterSpacing: "0.06em",
                        color: isVencido ? LIGHT_PALETTE.dangerText : LIGHT_PALETTE.primary,
                      }}
                    >
                      {row.badge}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Tachado diagonal en #7C3AED */}
            {slashProgress > 0 && (
              <svg
                width="952"
                height="520"
                viewBox="0 0 952 520"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  pointerEvents: "none",
                }}
              >
                <line
                  x1="36"
                  y1="484"
                  x2={36 + (916 - 36) * slashProgress}
                  y2={484 - (484 - 44) * slashProgress}
                  stroke={LIGHT_PALETTE.primary}
                  strokeWidth="11"
                  strokeLinecap="round"
                  opacity={0.9}
                />
              </svg>
            )}
          </div>

          {/* Tarjeta inferior: Control repartido y comprobantes sueltos */}
          <div
            style={{
              opacity: footerAlertPop,
              transform: `translateY(${interpolate(footerAlertPop, [0, 1], [22, 0])}px)`,
              padding: "24px 30px",
              borderRadius: 20,
              backgroundColor: LIGHT_PALETTE.surface,
              border: `1.5px solid ${LIGHT_PALETTE.primary}`,
              boxShadow: LIGHT_PALETTE.shadowCard,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 800,
                  fontSize: 28,
                  color: LIGHT_PALETTE.ink,
                }}
              >
                Control repartido en varios lugares
              </div>
              <div
                style={{
                  fontFamily: FONT_BODY,
                  fontWeight: 500,
                  fontSize: 22,
                  color: LIGHT_PALETTE.muted,
                  marginTop: 4,
                }}
              >
                Comprobantes sin cruzar · Pases sin fecha clara
              </div>
            </div>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 12,
                backgroundColor: LIGHT_PALETTE.primary,
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 22,
                color: "#FFFFFF",
              }}
            >
              CAOS
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
