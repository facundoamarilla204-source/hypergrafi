import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";
import {
  DARK_PALETTE,
  DarkPlaycomunBackdrop,
  TopPill,
} from "../components/ReelPrimitives";

interface SheetRow {
  socio: string;
  plan: string;
  venc: string;
  badge: "VENCIDO" | "SIN COMPROBANTE";
}

const ROWS: SheetRow[] = [
  { socio: "Lucas Fernández", plan: "Pase Libre", venc: "04/12", badge: "VENCIDO" },
  { socio: "Sofía Morales", plan: "Musculación", venc: "07/12", badge: "SIN COMPROBANTE" },
  { socio: "Martín Pereyra", plan: "Full 3x", venc: "09/12", badge: "VENCIDO" },
  { socio: "Camila Gómez", plan: "Pase Libre", venc: "11/12", badge: "SIN COMPROBANTE" },
];

/**
 * Escena 2 (0:04.94–0:18.24, frames 148–547, duración 399 frames)
 * 0–269: EL PROBLEMA — Excel simulado con tachado diagonal #7C3AED + VENCIDO / SIN COMPROBANTE
 * 269–399: Micro-corte seco — "Para cortar ese caos armamos un sistema propio pensado para gimnasios."
 */
export const Scene2ProblemExcel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPivot = frame >= 269;

  if (isPivot) {
    const local = frame - 269;
    const enter = spring({
      frame: local,
      fps,
      config: { damping: 16, stiffness: 220, mass: 0.7 },
    });

    const pillEnter = spring({
      frame: Math.max(0, local - 18),
      fps,
      config: { damping: 18, stiffness: 200, mass: 0.75 },
    });

    return (
      <AbsoluteFill>
        <DarkPlaycomunBackdrop glowY="48%" glowOpacity={0.44} />
        <TopPill label="SISTEMA PROPIO" variant="primary" delayFrames={0} />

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
              transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 66,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                textAlign: "center",
                color: DARK_PALETTE.inkLight,
              }}
            >
              Para cortar ese caos armamos un{" "}
              <span style={{ color: DARK_PALETTE.secondary }}>sistema propio</span>
            </div>

            <div
              style={{
                opacity: pillEnter,
                transform: `translateY(${interpolate(pillEnter, [0, 1], [20, 0])}px)`,
                padding: "22px 40px",
                borderRadius: 20,
                backgroundColor: DARK_PALETTE.surfaceLight,
                border: `2px solid ${DARK_PALETTE.primary}`,
                boxShadow: "0 0 50px rgba(124, 58, 237, 0.45)",
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 34,
                color: DARK_PALETTE.inkDark,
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

  // Sub-escena 2A: Planilla Excel con tachado diagonal #7C3AED
  const tableEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 190, mass: 0.8 },
  });

  // Tachado diagonal progresivo sobre la planilla (cuando dice "Excel que nadie actualiza")
  const slashProgress = interpolate(frame, [105, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const whatsappAlertEnter = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: { damping: 16, stiffness: 210, mass: 0.75 },
  });

  return (
    <AbsoluteFill>
      <DarkPlaycomunBackdrop glowY="46%" glowOpacity={0.32} />
      <TopPill label="EL PROBLEMA" variant="dark" delayFrames={0} />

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
            gap: 28,
            opacity: tableEnter,
            transform: `translateY(${interpolate(tableEnter, [0, 1], [34, 0])}px)`,
          }}
        >
          {/* Planilla / Excel simulada */}
          <div
            style={{
              position: "relative",
              borderRadius: 24,
              backgroundColor: DARK_PALETTE.surfaceDark,
              border: `1.5px solid ${DARK_PALETTE.borderDark}`,
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.48)",
            }}
          >
            {/* Header tipo planilla */}
            <div
              style={{
                padding: "18px 26px",
                backgroundColor: "#1F1B2E",
                borderBottom: `1px solid ${DARK_PALETTE.borderDark}`,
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
                  color: DARK_PALETTE.mutedGray,
                }}
              >
                cuotas_diciembre_final_v4.xlsx
              </span>
              <span
                style={{
                  fontFamily: FONT_BODY,
                  fontWeight: 600,
                  fontSize: 18,
                  color: DARK_PALETTE.secondary,
                }}
              >
                Sin actualizar
              </span>
            </div>

            {/* Filas */}
            <div style={{ padding: "14px 22px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
              {ROWS.map((row, idx) => {
                const rowPop = spring({
                  frame: Math.max(0, frame - (12 + idx * 10)),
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
                      backgroundColor: DARK_PALETTE.surfaceElevated,
                      border: `1px solid rgba(167, 139, 250, 0.16)`,
                      opacity: rowPop,
                      transform: `translateX(${interpolate(rowPop, [0, 1], [-24, 0])}px)`,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: FONT_DISPLAY,
                          fontWeight: 700,
                          fontSize: 27,
                          color: DARK_PALETTE.inkLight,
                        }}
                      >
                        {row.socio}
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_BODY,
                          fontWeight: 500,
                          fontSize: 21,
                          color: DARK_PALETTE.mutedGray,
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
                          ? "rgba(239, 68, 68, 0.16)"
                          : "rgba(124, 58, 237, 0.22)",
                        border: `1.5px solid ${
                          isVencido ? "#EF4444" : DARK_PALETTE.secondary
                        }`,
                        fontFamily: FONT_DISPLAY,
                        fontWeight: 800,
                        fontSize: 18,
                        letterSpacing: "0.06em",
                        color: isVencido ? "#FCA5A5" : DARK_PALETTE.surfaceLight,
                      }}
                    >
                      {row.badge}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Tachado diagonal #7C3AED sobre la planilla */}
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
                  stroke={DARK_PALETTE.primary}
                  strokeWidth="12"
                  strokeLinecap="round"
                  opacity={0.92}
                />
              </svg>
            )}
          </div>

          {/* Tarjeta inferior: Recepcionistas perdiendo horas en WhatsApp */}
          <div
            style={{
              opacity: whatsappAlertEnter,
              transform: `translateY(${interpolate(whatsappAlertEnter, [0, 1], [24, 0])}px)`,
              padding: "24px 30px",
              borderRadius: 20,
              backgroundColor: DARK_PALETTE.surfaceLight,
              border: `2px solid ${DARK_PALETTE.primary}`,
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
                  color: DARK_PALETTE.inkDark,
                }}
              >
                Horas perdidas pidiendo comprobantes
              </div>
              <div
                style={{
                  fontFamily: FONT_BODY,
                  fontWeight: 500,
                  fontSize: 22,
                  color: "#4B5563",
                  marginTop: 4,
                }}
              >
                42 chats sin confirmar · 18 pagos sin conciliar
              </div>
            </div>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 12,
                backgroundColor: DARK_PALETTE.primary,
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 24,
                color: DARK_PALETTE.inkLight,
              }}
            >
              +42
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
