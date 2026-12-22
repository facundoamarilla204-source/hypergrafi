import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, monoFont } from "../theme";
import { SceneChrome } from "../components/SceneChrome";

const TRAINERS = [
  { initials: "MR", name: "Martín R.", role: "Musculación", delay: 14 },
  { initials: "SL", name: "Sofía L.", role: "Funcional", delay: 22 },
];

const CLIENTS = [
  {
    initials: "FA",
    name: "Facundo Álvarez",
    plan: "Mensual Full",
    status: "AL DÍA",
    delay: 30,
  },
  {
    initials: "VG",
    name: "Valentina Gómez",
    plan: "Pase 3x Semana",
    status: "AL DÍA",
    delay: 40,
  },
  {
    initials: "LM",
    name: "Lucas Méndez",
    plan: "Plan Anual Pro",
    status: "NUEVO",
    delay: 50,
  },
];

export const Scene4TrainersClients: React.FC = () => {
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

  const counterVal = Math.round(
    interpolate(frame, [30, 78], [180, 248], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    })
  );

  return (
    <SceneChrome stepLabel="Paso 2 de 3" stepNumber={2}>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 36,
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
          2. Agregá{" "}
          <span style={{ color: COLORS.orange }}>entrenadores y clientes</span>
        </h2>

        {/* Trainers Section */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.muted,
              letterSpacing: "0.08em",
            }}
          >
            EQUIPO DE ENTRENADORES
          </span>
          <div style={{ display: "flex", gap: 20 }}>
            {TRAINERS.map((t) => {
              const opacity = interpolate(
                frame,
                [t.delay, t.delay + 12],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const scale = interpolate(
                frame,
                [t.delay, t.delay + 14],
                [0.9, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.spring({ damping: 14, stiffness: 160 }),
                  output: "perceptual-scale",
                }
              );

              return (
                <div
                  key={t.name}
                  style={{
                    flex: 1,
                    backgroundColor: COLORS.bgCard,
                    border: `1px solid ${COLORS.borderOrange}`,
                    borderRadius: 24,
                    padding: "24px 26px",
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    opacity,
                    scale,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      backgroundColor: "rgba(255,122,26,0.18)",
                      border: `1.5px solid ${COLORS.orange}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 24,
                      fontWeight: 800,
                      color: COLORS.orangeLight,
                      flexShrink: 0,
                    }}
                  >
                    {t.initials}
                  </div>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 4 }}
                  >
                    <span style={{ fontSize: 30, fontWeight: 700 }}>
                      {t.name}
                    </span>
                    <span style={{ fontSize: 22, color: COLORS.muted }}>
                      {t.role}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clients Panel */}
        <div
          style={{
            backgroundColor: COLORS.bgElevated,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 32,
            padding: 36,
            display: "flex",
            flexDirection: "column",
            gap: 24,
            boxShadow: "0 28px 70px rgba(0,0,0,0.55)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 18,
              borderBottom: `1px solid ${COLORS.border}`,
            }}
          >
            <span style={{ fontSize: 32, fontWeight: 700 }}>
              Socios registrados
            </span>
            <div
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: COLORS.emeraldBg,
                color: COLORS.emerald,
                fontFamily: monoFont,
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              {counterVal} ACTIVOS
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {CLIENTS.map((c) => {
              const opacity = interpolate(
                frame,
                [c.delay, c.delay + 12],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const x = interpolate(frame, [c.delay, c.delay + 15], [50, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 16, stiffness: 150 }),
              });

              return (
                <div
                  key={c.name}
                  style={{
                    backgroundColor: COLORS.bgCard,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 22,
                    padding: "22px 26px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity,
                    translate: `${x}px 0px`,
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 20 }}
                  >
                    <div
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: 18,
                        backgroundColor: "rgba(255,255,255,0.06)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 24,
                        fontWeight: 700,
                        color: COLORS.orangeLight,
                      }}
                    >
                      {c.initials}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 4,
                      }}
                    >
                      <span style={{ fontSize: 32, fontWeight: 700 }}>
                        {c.name}
                      </span>
                      <span style={{ fontSize: 24, color: COLORS.muted }}>
                        {c.plan}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "8px 18px",
                      borderRadius: 999,
                      backgroundColor:
                        c.status === "NUEVO"
                          ? "rgba(255,122,26,0.18)"
                          : COLORS.emeraldBg,
                      color:
                        c.status === "NUEVO"
                          ? COLORS.orangeLight
                          : COLORS.emerald,
                      fontFamily: monoFont,
                      fontSize: 20,
                      fontWeight: 700,
                    }}
                  >
                    {c.status}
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
