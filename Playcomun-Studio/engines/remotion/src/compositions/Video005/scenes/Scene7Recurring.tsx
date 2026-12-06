import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";
import { RECURRING_BOOKINGS } from "../shared/mockData";
import { DesktopWindow, SceneHeader, StatusBadge } from "../shared/UiChrome";

/**
 * Escena 7 — Turnos fijos semanales (70.50s – 79.17s, 260 frames)
 * Diferencia visualmente turnos fijos semanales de reservas ocasionales.
 * Muestra solicitud de aprobación → aprobación → envío de solicitud de seña con plazo,
 * y un caso de solicitud vencida por falta de pago dentro del plazo.
 */
export const Scene7Recurring: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Martín Gómez transitions: Pending Approval (0-95) -> Approved & Deposit Requested (95+)
  const approved = frame >= 95;
  const approveSpring = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 15, stiffness: 160 },
  });

  // Highlight expired case around frame 148 (~73.6s)
  const expiredHighlight = spring({
    frame: Math.max(0, frame - 148),
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  return (
    <SceneFade background={COLORS.surface}>
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: "195px 132px 525px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <SceneHeader
          badge="TURNOS FIJOS SEMANALES"
          title={
            <>
              Aprobaciones y <span style={{ color: COLORS.primary }}>señas recurrentes</span> bajo control
            </>
          }
        />

        <DesktopWindow activeNavIndex={3} rightBadge="Recurrentes">
          {/* Type differentiation tabs */}
          <div style={{ display: "flex", gap: 10 }}>
            <div
              style={{
                padding: "9px 16px",
                borderRadius: 12,
                backgroundColor: COLORS.primary,
                color: "#FFFFFF",
                fontFamily: FONT_DISPLAY,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              ↻ Turnos fijos semanales (18)
            </div>
            <div
              style={{
                padding: "9px 16px",
                borderRadius: 12,
                backgroundColor: "#FAFAFE",
                border: "1.5px solid #EDE9FE",
                color: "#4B5563",
                fontFamily: FONT_BODY,
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              Reservas ocasionales (24)
            </div>
          </div>

          {/* Recurring rows */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {/* Card 1: Martín Gómez — Approval -> Deposit Request Flow */}
            <div
              style={{
                padding: "16px 18px",
                borderRadius: 18,
                backgroundColor: approved ? COLORS.surface : "#FFFFFF",
                border: `2px solid ${approved ? COLORS.primary : COLORS.border}`,
                boxShadow: "0 12px 28px rgba(124, 58, 237, 0.1)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 800, color: COLORS.text }}>
                      {RECURRING_BOOKINGS[0].client}
                    </span>
                    <StatusBadge label="↻ Semanal" tone="purple" />
                  </div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: "#4B5563", marginTop: 2 }}>
                    {RECURRING_BOOKINGS[0].schedule} · {RECURRING_BOOKINGS[0].pitch}
                  </div>
                </div>
                <StatusBadge
                  label={approved ? "Solicitud de seña enviada" : "Pendiente de aprobación"}
                  tone={approved ? "purple" : "amber"}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: 8,
                  borderTop: "1.5px solid #EDE9FE",
                }}
              >
                <span style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 600, color: "#4B5563" }}>
                  Seña semanal: {RECURRING_BOOKINGS[0].deposit} · {RECURRING_BOOKINGS[0].deadline}
                </span>
                {!approved ? (
                  <div
                    style={{
                      padding: "7px 14px",
                      borderRadius: 10,
                      backgroundColor: COLORS.primary,
                      color: "#FFFFFF",
                      fontFamily: FONT_DISPLAY,
                      fontSize: 15,
                      fontWeight: 800,
                    }}
                  >
                    Aprobar y pedir seña
                  </div>
                ) : (
                  <span
                    style={{
                      fontFamily: FONT_BODY,
                      fontSize: 15,
                      fontWeight: 700,
                      color: COLORS.primary,
                      opacity: approveSpring,
                    }}
                  >
                    ✓ Aprobado · Link enviado
                  </span>
                )}
              </div>
            </div>

            {/* Card 2: Diego Paredes — Expired Deposit Request */}
            <div
              style={{
                padding: "16px 18px",
                borderRadius: 18,
                backgroundColor: "#FEF2F2",
                border: `2px solid ${frame >= 148 ? "#EF4444" : "#FECACA"}`,
                display: "flex",
                flexDirection: "column",
                gap: 8,
                transform: `scale(${interpolate(expiredHighlight, [0, 1], [1, 1.018])})`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 800, color: COLORS.text }}>
                      {RECURRING_BOOKINGS[1].client}
                    </span>
                    <StatusBadge label="↻ Semanal" tone="neutral" />
                  </div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: "#4B5563", marginTop: 2 }}>
                    {RECURRING_BOOKINGS[1].schedule} · {RECURRING_BOOKINGS[1].pitch}
                  </div>
                </div>
                <StatusBadge label="Seña vencida" tone="red" />
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 600, color: "#B91C1C" }}>
                Plazo de pago expirado sin confirmación · Horario liberado automáticamente
              </div>
            </div>

            {/* Card 3: Sofía Herrera — Active Confirmed Recurring */}
            <div
              style={{
                padding: "16px 18px",
                borderRadius: 18,
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #A7F3D0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 800, color: COLORS.text }}>
                    {RECURRING_BOOKINGS[2].client}
                  </span>
                  <StatusBadge label="↻ Semanal" tone="purple" />
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: "#4B5563", marginTop: 2 }}>
                  {RECURRING_BOOKINGS[2].schedule} · {RECURRING_BOOKINGS[2].pitch}
                </div>
              </div>
              <StatusBadge label="Confirmado ✓" tone="green" />
            </div>
          </div>
        </DesktopWindow>
      </div>
    </SceneFade>
  );
};
