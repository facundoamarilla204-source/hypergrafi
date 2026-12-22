import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, monoFont } from "../theme";
import { SceneChrome } from "../components/SceneChrome";

const PRODUCTS = [
  {
    name: "Proteína Whey 1kg",
    category: "Suplementos",
    price: "$45.000",
    stock: 24,
    fillPct: 82,
    status: "STOCK OK",
    statusColor: COLORS.emerald,
    statusBg: COLORS.emeraldBg,
    delay: 18,
  },
  {
    name: "Botella Térmica FitAdmi",
    category: "Accesorios",
    price: "$18.500",
    stock: 16,
    fillPct: 60,
    status: "STOCK OK",
    statusColor: COLORS.emerald,
    statusBg: COLORS.emeraldBg,
    delay: 30,
  },
  {
    name: "Creatina Monohidrato 300g",
    category: "Suplementos",
    price: "$32.000",
    stock: 3,
    fillPct: 18,
    status: "REPONER",
    statusColor: COLORS.orangeLight,
    statusBg: "rgba(255,122,26,0.18)",
    delay: 42,
  },
];

export const Scene5Stock: React.FC = () => {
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

  return (
    <SceneChrome stepLabel="Paso 3 de 3" stepNumber={3}>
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
          3. Cargá productos y{" "}
          <span style={{ color: COLORS.orange }}>controlá el stock</span>
        </h2>

        {/* Inventory Panel */}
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
                INVENTARIO Y VENTAS
              </span>
              <span style={{ fontSize: 34, fontWeight: 700 }}>
                Catálogo del gimnasio
              </span>
            </div>

            <div
              style={{
                padding: "12px 22px",
                borderRadius: 16,
                backgroundColor: "rgba(255,122,26,0.16)",
                border: `1px solid ${COLORS.borderOrange}`,
                color: COLORS.orangeLight,
                fontFamily: monoFont,
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              ALERTA AUTO
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {PRODUCTS.map((p) => {
              const opacity = interpolate(
                frame,
                [p.delay, p.delay + 12],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const y = interpolate(frame, [p.delay, p.delay + 16], [44, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 16, stiffness: 150 }),
              });
              const barWidth = interpolate(
                frame,
                [p.delay + 10, p.delay + 34],
                [0, p.fillPct],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.22, 1, 0.36, 1),
                }
              );

              return (
                <div
                  key={p.name}
                  style={{
                    backgroundColor: COLORS.bgCard,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 24,
                    padding: "26px 30px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    opacity,
                    translate: `0px ${y}px`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                      }}
                    >
                      <span style={{ fontSize: 34, fontWeight: 700 }}>
                        {p.name}
                      </span>
                      <span style={{ fontSize: 24, color: COLORS.muted }}>
                        {p.category} · {p.price}
                      </span>
                    </div>

                    <div
                      style={{
                        padding: "8px 18px",
                        borderRadius: 999,
                        backgroundColor: p.statusBg,
                        color: p.statusColor,
                        fontFamily: monoFont,
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      {p.status}
                    </div>
                  </div>

                  {/* Stock bar */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 20,
                    }}
                  >
                    <div
                      style={{
                        flex: 1,
                        height: 14,
                        borderRadius: 999,
                        backgroundColor: "rgba(255,255,255,0.08)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${barWidth}%`,
                          height: "100%",
                          borderRadius: 999,
                          backgroundColor: p.statusColor,
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontFamily: monoFont,
                        fontSize: 24,
                        fontWeight: 700,
                        color: COLORS.white,
                        minWidth: 96,
                        textAlign: "right",
                      }}
                    >
                      {p.stock} u.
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
