import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";
import { COMPLEXES } from "../shared/mockData";
import { DesktopWindow, SceneHeader, StatusBadge } from "../shared/UiChrome";

const KPIS = [
  { label: "Reservas de hoy", val: "24", sub: "86% de ocupación", delay: 14 },
  { label: "Señas cobradas", val: "$412.000", sub: "19 confirmadas", delay: 22 },
  { label: "Turnos fijos", val: "18", sub: "3 solicitudes activas", delay: 30 },
  { label: "Canchas activas", val: "4", sub: "F5 y F7 · Combinables", delay: 38 },
];

const UPCOMING = [
  { time: "18:00", pitch: "Cancha 2 (F5)", client: "Sofía Herrera", tag: "Turno fijo", tone: "purple" as const },
  { time: "19:00", pitch: "Cancha 1 (F5)", client: "Tomás Benítez", tag: "Seña paga", tone: "green" as const },
  { time: "20:00", pitch: "Cancha 4 (F7)", client: "Valentín Cruz", tag: "Con parrilla", tone: "amber" as const },
];

/**
 * Escena 2 — Panel de administración (19.33s – 28.33s, 270 frames)
 * Dashboard profesional con selector de complejo, KPIs diarios, actividad semanal
 * y navegación animada hacia la sección de Canchas y Horarios.
 */
export const Scene2Dashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const complex = COMPLEXES[0];
  const cameraZoom = interpolate(frame, [20, 235], [1, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Simulate sidebar navigation moving from Panel (0) → Canchas (1) near the end
  const activeNav = frame > 185 ? 1 : 0;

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
          badge="PANEL DE ADMINISTRACIÓN"
          title={
            <>
              Toda la actividad <span style={{ color: COLORS.primary }}>en un solo panel</span>
            </>
          }
        />

        <DesktopWindow
          activeNavIndex={activeNav}
          complexName={complex.name}
          rightBadge="En vivo · Hoy"
          cameraZoom={cameraZoom}
        >
          {/* 4 KPI cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {KPIS.map((k) => {
              const p = spring({
                frame: Math.max(0, frame - k.delay),
                fps,
                config: { damping: 16, stiffness: 160 },
              });
              return (
                <div
                  key={k.label}
                  style={{
                    padding: "14px 16px",
                    borderRadius: 18,
                    backgroundColor: COLORS.surface,
                    border: `1.5px solid ${COLORS.border}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                    opacity: p,
                    transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)`,
                  }}
                >
                  <span style={{ fontFamily: FONT_BODY, fontSize: 17, fontWeight: 600, color: "#4B5563" }}>
                    {k.label}
                  </span>
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: 36, fontWeight: 800, color: COLORS.text, lineHeight: 1.05 }}>
                    {k.val}
                  </span>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: COLORS.primary }}>
                    {k.sub}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Weekly occupation bar chart */}
          <div
            style={{
              padding: "14px 18px",
              borderRadius: 20,
              backgroundColor: "#FFFFFF",
              border: "2px solid #EDE9FE",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 21, fontWeight: 800, color: COLORS.text }}>
                Ocupación semanal
              </span>
              <span style={{ fontFamily: FONT_BODY, fontSize: 17, fontWeight: 600, color: COLORS.primary }}>
                Turnos por día
              </span>
            </div>
            <div style={{ height: 112, display: "flex", alignItems: "flex-end", gap: 12 }}>
              {complex.bars.map((b, i) => {
                const grow = spring({
                  frame: Math.max(0, frame - (48 + i * 5)),
                  fps,
                  config: { damping: 18, stiffness: 140 },
                });
                return (
                  <div
                    key={b.day}
                    style={{
                      flex: 1,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      gap: 6,
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: `${b.pct * grow}%`,
                        borderRadius: "10px 10px 5px 5px",
                        backgroundColor: b.peak ? COLORS.primary : COLORS.secondary,
                      }}
                    />
                    <span style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: "#4B5563" }}>
                      {b.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming bookings summary */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 800, color: COLORS.text }}>
              Próximas reservas
            </span>
            {UPCOMING.map((item, idx) => {
              const p = spring({
                frame: Math.max(0, frame - (95 + idx * 14)),
                fps,
                config: { damping: 16, stiffness: 160 },
              });
              return (
                <div
                  key={item.time + item.pitch}
                  style={{
                    padding: "11px 16px",
                    borderRadius: 15,
                    backgroundColor: "#FAFAFE",
                    border: "1.5px solid #EDE9FE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: p,
                    transform: `translateX(${interpolate(p, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 8,
                        backgroundColor: "#FFFFFF",
                        border: `1.5px solid ${COLORS.border}`,
                        fontFamily: FONT_DISPLAY,
                        fontSize: 17,
                        fontWeight: 800,
                        color: COLORS.primary,
                      }}
                    >
                      {item.time}
                    </span>
                    <div>
                      <div style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 600, color: COLORS.text }}>
                        {item.client}
                      </div>
                      <div style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 500, color: "#4B5563" }}>
                        {item.pitch}
                      </div>
                    </div>
                  </div>
                  <StatusBadge label={item.tag} tone={item.tone} />
                </div>
              );
            })}
          </div>
        </DesktopWindow>
      </div>
    </SceneFade>
  );
};
