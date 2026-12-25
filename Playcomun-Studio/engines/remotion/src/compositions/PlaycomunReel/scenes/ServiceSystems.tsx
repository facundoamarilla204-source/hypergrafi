import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CornerBrandMark,
  EditorialLightBackdrop,
  PhoneDeviceFrame,
  StackedServiceRail,
} from "../components/PlaycomunPrimitives";
import {
  REEL_COLORS,
  REEL_EASE,
  REEL_FONTS,
  REEL_SAFE_ZONE,
  REEL_SPRING,
} from "../tokens";

const MEMBERS_MOCK = [
  {
    name: "Lucía Fernández",
    detail: "Turno 18:00 — Musculación",
    status: "Al día",
    ok: true,
  },
  {
    name: "Tomás Álvarez",
    detail: "Turno 19:00 — Funcional",
    status: "Al día",
    ok: true,
  },
  {
    name: "Carla Benítez",
    detail: "Cuota mensual — Abril",
    status: "Pendiente",
    ok: false,
  },
] as const;

const ATTENDANCE_BARS = [
  { day: "Lun", pct: 74 },
  { day: "Mar", pct: 86 },
  { day: "Mié", pct: 92 },
  { day: "Jue", pct: 80 },
  { day: "Vie", pct: 96 },
] as const;

/**
 * Escena 4 — ServiceSystems (11–15 s | 120 frames @ 30 fps)
 * 03 Sistemas de gestión: foco activo en 03 + panel de socios, cuotas,
 * turnos y asistencias con nota discreta "Pantallas con datos de ejemplo".
 */
export const ServiceSystems: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({
    frame,
    fps,
    config: REEL_SPRING.crisp,
  });

  const phoneEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: REEL_SPRING.smooth,
  });

  const barGrowth = interpolate(frame, [18, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: REEL_EASE.editorial,
  });

  const fadeOut = interpolate(frame, [112, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <EditorialLightBackdrop />
      <CornerBrandMark rightLabel="03 / 03" />

      <AbsoluteFill
        style={{
          paddingTop: 226,
          paddingBottom: 380,
          paddingLeft: REEL_SAFE_ZONE.left,
          paddingRight: REEL_SAFE_ZONE.right,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 44,
        }}
      >
        {/* Encabezado editorial limpio */}
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [18, 0])}px`,
          }}
        >
          <div
            style={{
              fontFamily: REEL_FONTS.body,
              fontSize: 22,
              fontWeight: 600,
              color: REEL_COLORS.inkSoft,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Servicios
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: REEL_FONTS.display,
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              color: REEL_COLORS.ink,
            }}
          >
            Lo que hacemos
            <span style={{ color: REEL_COLORS.primary }}>.</span>
          </h2>
        </div>

        {/* Layout 2 columnas */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 34,
          }}
        >
          <StackedServiceRail activeIndex={2} />

          <div
            style={{
              flex: 1,
              opacity: phoneEnter,
              translate: `0px ${interpolate(phoneEnter, [0, 1], [24, 0])}px`,
            }}
          >
            <PhoneDeviceFrame>
              {/* Encabezado del panel */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 20,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: REEL_FONTS.display,
                      fontSize: 26,
                      fontWeight: 800,
                      letterSpacing: "-0.02em",
                      color: REEL_COLORS.ink,
                    }}
                  >
                    Panel de gestión
                  </div>
                  <div
                    style={{
                      fontFamily: REEL_FONTS.body,
                      fontSize: 15,
                      fontWeight: 500,
                      color: REEL_COLORS.inkMuted,
                    }}
                  >
                    Socios, cuotas y turnos
                  </div>
                </div>
                <div
                  style={{
                    padding: "5px 12px",
                    borderRadius: 999,
                    backgroundColor: REEL_COLORS.surface,
                    fontFamily: REEL_FONTS.body,
                    fontSize: 13,
                    fontWeight: 600,
                    color: REEL_COLORS.primary,
                  }}
                >
                  En vivo
                </div>
              </div>

              {/* KPIs compactos */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 10,
                  marginBottom: 18,
                }}
              >
                {[
                  { label: "Socios", value: "248" },
                  { label: "Al día", value: "91%" },
                  { label: "Turnos", value: "36" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    style={{
                      padding: "12px 10px",
                      borderRadius: 16,
                      backgroundColor: REEL_COLORS.surface,
                      border: `1px solid ${REEL_COLORS.border}`,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: REEL_FONTS.body,
                        fontSize: 13,
                        fontWeight: 600,
                        color: REEL_COLORS.inkMuted,
                        marginBottom: 4,
                      }}
                    >
                      {kpi.label}
                    </div>
                    <div
                      style={{
                        fontFamily: REEL_FONTS.display,
                        fontSize: 26,
                        fontWeight: 800,
                        color: REEL_COLORS.primary,
                        lineHeight: 1.05,
                      }}
                    >
                      {kpi.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Filas de socios y cuotas */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  marginBottom: 18,
                }}
              >
                {MEMBERS_MOCK.map((member, idx) => {
                  const rowEnter = spring({
                    frame: Math.max(0, frame - (14 + idx * 6)),
                    fps,
                    config: REEL_SPRING.crisp,
                  });

                  return (
                    <div
                      key={member.name}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "12px 14px",
                        borderRadius: 16,
                        backgroundColor: REEL_COLORS.bg,
                        border: `1px solid ${REEL_COLORS.border}`,
                        opacity: rowEnter,
                        translate: `0px ${interpolate(rowEnter, [0, 1], [10, 0])}px`,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: REEL_FONTS.display,
                            fontSize: 16,
                            fontWeight: 700,
                            color: REEL_COLORS.ink,
                          }}
                        >
                          {member.name}
                        </div>
                        <div
                          style={{
                            fontFamily: REEL_FONTS.body,
                            fontSize: 13,
                            fontWeight: 500,
                            color: REEL_COLORS.inkMuted,
                          }}
                        >
                          {member.detail}
                        </div>
                      </div>

                      <div
                        style={{
                          padding: "4px 10px",
                          borderRadius: 999,
                          backgroundColor: member.ok
                            ? REEL_COLORS.successBg
                            : REEL_COLORS.warningBg,
                          border: `1px solid ${
                            member.ok
                              ? REEL_COLORS.successBorder
                              : REEL_COLORS.warningBorder
                          }`,
                          fontFamily: REEL_FONTS.body,
                          fontSize: 12,
                          fontWeight: 600,
                          color: member.ok
                            ? REEL_COLORS.success
                            : REEL_COLORS.warning,
                        }}
                      >
                        {member.status}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Asistencias semanales */}
              <div
                style={{
                  padding: "14px 16px",
                  borderRadius: 18,
                  backgroundColor: REEL_COLORS.surfaceSubtle,
                  border: `1px solid ${REEL_COLORS.border}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 12,
                  }}
                >
                  <span
                    style={{
                      fontFamily: REEL_FONTS.body,
                      fontSize: 14,
                      fontWeight: 600,
                      color: REEL_COLORS.ink,
                    }}
                  >
                    Asistencias
                  </span>
                  <span
                    style={{
                      fontFamily: REEL_FONTS.body,
                      fontSize: 13,
                      fontWeight: 600,
                      color: REEL_COLORS.primary,
                    }}
                  >
                    Semana activa
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    height: 82,
                    gap: 10,
                  }}
                >
                  {ATTENDANCE_BARS.map((bar, idx) => (
                    <div
                      key={bar.day}
                      style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 6,
                        height: "100%",
                        justifyContent: "flex-end",
                      }}
                    >
                      <div
                        style={{
                          width: "100%",
                          height: `${Math.round(bar.pct * 0.62 * barGrowth)}px`,
                          borderRadius: 8,
                          backgroundColor:
                            idx === ATTENDANCE_BARS.length - 1
                              ? REEL_COLORS.primary
                              : REEL_COLORS.secondary,
                          opacity: idx === ATTENDANCE_BARS.length - 1 ? 1 : 0.65,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: REEL_FONTS.body,
                          fontSize: 12,
                          fontWeight: 600,
                          color: REEL_COLORS.inkMuted,
                        }}
                      >
                        {bar.day}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </PhoneDeviceFrame>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
