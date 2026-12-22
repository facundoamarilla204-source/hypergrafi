import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS, monoFont } from "../theme";
import { SceneChrome } from "../components/SceneChrome";

const MODULES = [
  {
    label: "CLIENTES",
    value: "248",
    sub: "Socios activos",
    accent: COLORS.orange,
    delay: 14,
  },
  {
    label: "MEMBRESÍAS",
    value: "96%",
    sub: "Cuotas al día",
    accent: COLORS.emerald,
    delay: 22,
  },
  {
    label: "CAJA",
    value: "$2.45M",
    sub: "Ingresos del mes",
    accent: COLORS.orangeLight,
    delay: 30,
  },
  {
    label: "ASISTENCIA",
    value: "84",
    sub: "Check-ins hoy",
    accent: COLORS.emerald,
    delay: 38,
  },
];

export const Scene6Dashboard: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [0, 18], [36, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const badgeOpacity = interpolate(frame, [48, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneChrome accentColor={COLORS.orange}>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 36,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              alignSelf: "flex-start",
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: COLORS.emeraldBg,
              border: "1px solid rgba(16, 185, 129, 0.4)",
              opacity: titleOpacity,
            }}
          >
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 22,
                fontWeight: 700,
                color: COLORS.emerald,
                letterSpacing: "0.08em",
              }}
            >
              PANEL EN TIEMPO REAL
            </span>
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: 80,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              opacity: titleOpacity,
              translate: `0px ${titleY}px`,
            }}
          >
            Gestioná todo{" "}
            <span style={{ color: COLORS.orange }}>desde un solo lugar</span>
          </h2>
        </div>

        {/* 2x2 Bento Grid of Modules */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            flex: 1,
          }}
        >
          {MODULES.map((mod) => {
            const opacity = interpolate(
              frame,
              [mod.delay, mod.delay + 12],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const scale = interpolate(
              frame,
              [mod.delay, mod.delay + 16],
              [0.86, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 14, stiffness: 150 }),
                output: "perceptual-scale",
              }
            );

            return (
              <div
                key={mod.label}
                style={{
                  backgroundColor: COLORS.bgCard,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 30,
                  padding: "38px 32px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  opacity,
                  scale,
                  boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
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
                      fontFamily: monoFont,
                      fontSize: 24,
                      fontWeight: 700,
                      color: mod.accent,
                      letterSpacing: "0.08em",
                    }}
                  >
                    {mod.label}
                  </span>
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      backgroundColor: mod.accent,
                    }}
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 74,
                      fontWeight: 800,
                      letterSpacing: "-0.03em",
                      color: COLORS.white,
                      lineHeight: 1,
                    }}
                  >
                    {mod.value}
                  </span>
                  <span style={{ fontSize: 28, color: COLORS.muted }}>
                    {mod.sub}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom unified bar */}
        <div
          style={{
            backgroundColor: COLORS.bgElevated,
            border: `1px solid ${COLORS.borderOrange}`,
            borderRadius: 24,
            padding: "24px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: badgeOpacity,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Img
              src={staticFile("brand/fitadmi-icon.png")}
              style={{ width: 48, height: 48, objectFit: "contain" }}
            />
            <span style={{ fontSize: 30, fontWeight: 700 }}>
              Control total web y app móvil
            </span>
          </div>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.emerald,
            }}
          >
            100% ONLINE
          </span>
        </div>
      </div>
    </SceneChrome>
  );
};
