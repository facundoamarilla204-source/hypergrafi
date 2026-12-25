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
  REEL_FONTS,
  REEL_SAFE_ZONE,
  REEL_SPRING,
} from "../tokens";

const USERS_MOCK = [
  {
    initials: "ML",
    name: "Martín López",
    role: "Admin",
    access: "Control total",
  },
  {
    initials: "SR",
    name: "Sofía Romero",
    role: "Equipo",
    access: "Pedidos y entregas",
  },
  {
    initials: "DG",
    name: "Diego Gómez",
    role: "Cliente",
    access: "Historial y facturas",
  },
] as const;

const PERMISSIONS_MOCK = [
  { label: "Ver estado de cuenta", enabled: true },
  { label: "Descargar comprobantes", enabled: true },
  { label: "Administrar usuarios", enabled: false },
] as const;

/**
 * Escena 3 — ServiceApps (07–11 s | 120 frames @ 30 fps)
 * 02 Aplicaciones web: foco activo en 02 + vista limpia de portal de clientes
 * con usuarios, roles y permisos dentro del marco móvil.
 */
export const ServiceApps: React.FC = () => {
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

  const activeRoleIndex = frame < 44 ? 0 : frame < 82 ? 1 : 2;

  const fadeOut = interpolate(frame, [112, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <EditorialLightBackdrop />
      <CornerBrandMark rightLabel="02 / 03" />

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
          <StackedServiceRail activeIndex={1} />

          <div
            style={{
              flex: 1,
              opacity: phoneEnter,
              translate: `0px ${interpolate(phoneEnter, [0, 1], [24, 0])}px`,
            }}
          >
            <PhoneDeviceFrame>
              {/* Encabezado del portal */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 22,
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
                    Portal de clientes
                  </div>
                  <div
                    style={{
                      fontFamily: REEL_FONTS.body,
                      fontSize: 15,
                      fontWeight: 500,
                      color: REEL_COLORS.inkMuted,
                    }}
                  >
                    Usuarios, roles y permisos
                  </div>
                </div>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: REEL_COLORS.primary,
                  }}
                />
              </div>

              {/* Lista de usuarios y roles */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  marginBottom: 22,
                }}
              >
                {USERS_MOCK.map((user, idx) => {
                  const rowEnter = spring({
                    frame: Math.max(0, frame - (12 + idx * 7)),
                    fps,
                    config: REEL_SPRING.crisp,
                  });
                  const isSelected = idx === activeRoleIndex;

                  return (
                    <div
                      key={user.name}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "14px 16px",
                        borderRadius: 18,
                        backgroundColor: isSelected
                          ? REEL_COLORS.surface
                          : REEL_COLORS.bg,
                        border: isSelected
                          ? `1.5px solid ${REEL_COLORS.borderActive}`
                          : `1px solid ${REEL_COLORS.border}`,
                        opacity: rowEnter,
                        translate: `0px ${interpolate(rowEnter, [0, 1], [10, 0])}px`,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div
                          style={{
                            width: 38,
                            height: 38,
                            borderRadius: 12,
                            backgroundColor: isSelected
                              ? REEL_COLORS.primary
                              : REEL_COLORS.surface,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: REEL_FONTS.display,
                            fontSize: 15,
                            fontWeight: 800,
                            color: isSelected
                              ? REEL_COLORS.bg
                              : REEL_COLORS.primary,
                          }}
                        >
                          {user.initials}
                        </div>
                        <div>
                          <div
                            style={{
                              fontFamily: REEL_FONTS.display,
                              fontSize: 17,
                              fontWeight: 700,
                              color: REEL_COLORS.ink,
                            }}
                          >
                            {user.name}
                          </div>
                          <div
                            style={{
                              fontFamily: REEL_FONTS.body,
                              fontSize: 14,
                              fontWeight: 500,
                              color: REEL_COLORS.inkMuted,
                            }}
                          >
                            {user.access}
                          </div>
                        </div>
                      </div>

                      <div
                        style={{
                          padding: "5px 11px",
                          borderRadius: 999,
                          backgroundColor: isSelected
                            ? REEL_COLORS.primary
                            : REEL_COLORS.surface,
                          fontFamily: REEL_FONTS.body,
                          fontSize: 13,
                          fontWeight: 600,
                          color: isSelected
                            ? REEL_COLORS.bg
                            : REEL_COLORS.primary,
                        }}
                      >
                        {user.role}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Permisos del rol activo */}
              <div
                style={{
                  padding: "18px 18px",
                  borderRadius: 20,
                  backgroundColor: REEL_COLORS.surfaceSubtle,
                  border: `1px solid ${REEL_COLORS.border}`,
                }}
              >
                <div
                  style={{
                    fontFamily: REEL_FONTS.body,
                    fontSize: 13,
                    fontWeight: 600,
                    color: REEL_COLORS.inkSoft,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: 14,
                  }}
                >
                  Permisos activos
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {PERMISSIONS_MOCK.map((perm, idx) => {
                    const activeToggle =
                      activeRoleIndex === 0 ? true : perm.enabled;
                    return (
                      <div
                        key={perm.label}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          paddingTop: idx > 0 ? 10 : 0,
                          borderTop:
                            idx > 0 ? `1px solid ${REEL_COLORS.border}` : "none",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: REEL_FONTS.body,
                            fontSize: 16,
                            fontWeight: 500,
                            color: REEL_COLORS.ink,
                          }}
                        >
                          {perm.label}
                        </span>
                        <div
                          style={{
                            width: 42,
                            height: 24,
                            borderRadius: 999,
                            backgroundColor: activeToggle
                              ? REEL_COLORS.primary
                              : REEL_COLORS.border,
                            padding: 3,
                            display: "flex",
                            justifyContent: activeToggle
                              ? "flex-end"
                              : "flex-start",
                            alignItems: "center",
                          }}
                        >
                          <div
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: 999,
                              backgroundColor: REEL_COLORS.bg,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </PhoneDeviceFrame>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
