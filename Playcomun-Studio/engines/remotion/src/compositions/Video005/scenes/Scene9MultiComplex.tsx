import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";
import { COMPLEXES } from "../shared/mockData";
import { DesktopWindow, SceneHeader, StatusBadge } from "../shared/UiChrome";

/**
 * Escena 9 — Administración de varios complejos (87.83s – 96.17s, 250 frames)
 * Regresa al dashboard general con un selector animado que alterna entre
 * Complejo Norte → Complejo Sur → Complejo Oeste, actualizando métricas y barras en vivo.
 */
export const Scene9MultiComplex: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Switch active complex smoothly: 0 (0..73) -> 1 (74..147) -> 2 (148..223)
  const activeIdx = frame < 74 ? 0 : frame < 148 ? 1 : 2;
  const activeComplex = COMPLEXES[activeIdx];
  const localStart = activeIdx === 0 ? 0 : activeIdx === 1 ? 74 : 148;
  const switchSpring = spring({
    frame: Math.max(0, frame - localStart),
    fps,
    config: { damping: 16, stiffness: 160 },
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
          badge="MULTICOMPLEJO"
          title={
            <>
              Todos tus complejos desde{" "}
              <span style={{ color: COLORS.primary }}>una sola plataforma</span>
            </>
          }
        />

        <DesktopWindow
          activeNavIndex={5}
          complexName={activeComplex.name}
          rightBadge="3 sedes conectadas"
        >
          {/* Complex Switcher Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
            {COMPLEXES.map((c, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <div
                  key={c.id}
                  style={{
                    padding: "12px 12px",
                    borderRadius: 16,
                    backgroundColor: isSelected ? COLORS.primary : "#FAFAFE",
                    border: `2px solid ${isSelected ? COLORS.primary : "#EDE9FE"}`,
                    color: isSelected ? "#FFFFFF" : COLORS.text,
                    boxShadow: isSelected ? "0 12px 26px rgba(124, 58, 237, 0.25)" : "none",
                    transform: isSelected ? "scale(1.03)" : "scale(1)",
                  }}
                >
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800 }}>
                    {c.name}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_BODY,
                      fontSize: 14,
                      fontWeight: 600,
                      color: isSelected ? "#EDE9FE" : "#4B5563",
                      marginTop: 2,
                    }}
                  >
                    {c.pitchesCount} canchas · {c.occupancyPct}%
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dynamic KPIs for selected complex */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              opacity: interpolate(switchSpring, [0, 1], [0.6, 1]),
              transform: `translateY(${interpolate(switchSpring, [0, 1], [10, 0])}px)`,
            }}
          >
            <div
              style={{
                padding: "14px 16px",
                borderRadius: 18,
                backgroundColor: COLORS.surface,
                border: `1.5px solid ${COLORS.border}`,
              }}
            >
              <div style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: "#4B5563" }}>
                Reservas de hoy
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 800, color: COLORS.text }}>
                {activeComplex.bookingsToday}
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 600, color: COLORS.primary }}>
                Ocupación {activeComplex.occupancyPct}%
              </div>
            </div>

            <div
              style={{
                padding: "14px 16px",
                borderRadius: 18,
                backgroundColor: COLORS.surface,
                border: `1.5px solid ${COLORS.border}`,
              }}
            >
              <div style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: "#4B5563" }}>
                Señas acreditadas
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 800, color: COLORS.text }}>
                {activeComplex.depositsToday}
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 600, color: COLORS.primary }}>
                {activeComplex.recurringCount} turnos fijos activos
              </div>
            </div>
          </div>

          {/* Dynamic Occupation Bars */}
          <div
            style={{
              padding: "14px 18px",
              borderRadius: 18,
              backgroundColor: "#FFFFFF",
              border: "2px solid #EDE9FE",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 19, fontWeight: 800, color: COLORS.text }}>
                {activeComplex.name} · Actividad semanal
              </span>
              <StatusBadge label={activeComplex.publicUrl} tone="purple" />
            </div>

            <div style={{ height: 118, display: "flex", alignItems: "flex-end", gap: 12 }}>
              {activeComplex.bars.map((b) => (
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
                      height: `${b.pct * switchSpring}%`,
                      borderRadius: "10px 10px 5px 5px",
                      backgroundColor: b.peak ? COLORS.primary : COLORS.secondary,
                    }}
                  />
                  <span style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 600, color: "#4B5563" }}>
                    {b.day}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </DesktopWindow>
      </div>
    </SceneFade>
  );
};
