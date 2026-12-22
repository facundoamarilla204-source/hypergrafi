import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, monoFont } from "../theme";
import { SceneChrome } from "../components/SceneChrome";

const PLANS = [
  {
    name: "Mensual Full",
    desc: "Acceso libre todos los días + musculación",
    price: "$38.000",
    period: "/ mes",
    badge: "MÁS ELEGIDO",
    highlight: true,
    delay: 18,
  },
  {
    name: "Pase 3x Semana",
    desc: "12 ingresos mensuales + clases grupales",
    price: "$29.000",
    period: "/ mes",
    badge: "ACTIVO",
    highlight: false,
    delay: 30,
  },
  {
    name: "Plan Anual Pro",
    desc: "12 meses con seguimiento de rutina",
    price: "$340.000",
    period: "/ año",
    badge: "ACTIVO",
    highlight: false,
    delay: 42,
  },
];

export const Scene3Plans: React.FC = () => {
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

  const btnScale = interpolate(frame, [52, 58, 66], [1, 0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneChrome stepLabel="Paso 1 de 3" stepNumber={1}>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 44,
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: 78,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            opacity: titleOpacity,
            translate: `0px ${titleY}px`,
          }}
        >
          1. Creá tus{" "}
          <span style={{ color: COLORS.orange }}>planes de membresía</span>
        </h2>

        {/* FitAdmi UI Panel */}
        <div
          style={{
            backgroundColor: COLORS.bgElevated,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 32,
            padding: 38,
            display: "flex",
            flexDirection: "column",
            gap: 28,
            boxShadow: "0 28px 70px rgba(0,0,0,0.55)",
          }}
        >
          {/* App Top Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 20,
              borderBottom: `1px solid ${COLORS.border}`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 20,
                  color: COLORS.muted,
                  letterSpacing: "0.08em",
                }}
              >
                MEMBRESÍAS Y CUOTAS
              </span>
              <span style={{ fontSize: 34, fontWeight: 700 }}>
                Planes del gimnasio
              </span>
            </div>

            <div
              style={{
                padding: "14px 26px",
                borderRadius: 16,
                backgroundColor: COLORS.orange,
                color: "#0A0D14",
                fontSize: 26,
                fontWeight: 800,
                scale: btnScale,
              }}
            >
              + Nuevo plan
            </div>
          </div>

          {/* Membership Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {PLANS.map((plan) => {
              const opacity = interpolate(
                frame,
                [plan.delay, plan.delay + 12],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const y = interpolate(
                frame,
                [plan.delay, plan.delay + 16],
                [48, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.spring({ damping: 16, stiffness: 150 }),
                }
              );

              return (
                <div
                  key={plan.name}
                  style={{
                    backgroundColor: COLORS.bgCard,
                    border: plan.highlight
                      ? `1.5px solid ${COLORS.orange}`
                      : `1px solid ${COLORS.border}`,
                    borderRadius: 24,
                    padding: "28px 30px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 20,
                    opacity,
                    translate: `0px ${y}px`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        alignSelf: "flex-start",
                        padding: "6px 16px",
                        borderRadius: 999,
                        backgroundColor: plan.highlight
                          ? "rgba(255,122,26,0.18)"
                          : COLORS.emeraldBg,
                        color: plan.highlight
                          ? COLORS.orangeLight
                          : COLORS.emerald,
                        fontFamily: monoFont,
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      {plan.badge}
                    </div>
                    <span style={{ fontSize: 38, fontWeight: 700 }}>
                      {plan.name}
                    </span>
                    <span style={{ fontSize: 24, color: COLORS.muted }}>
                      {plan.desc}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 44,
                        fontWeight: 800,
                        color: plan.highlight ? COLORS.orange : COLORS.white,
                      }}
                    >
                      {plan.price}
                    </span>
                    <span style={{ fontSize: 22, color: COLORS.muted }}>
                      {plan.period}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SceneChrome>
  );
};
