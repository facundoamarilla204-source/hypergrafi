import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";

const KPIS = [
  { label: "Socios activos", val: "184", sub: "+12 este mes", delay: 14 },
  { label: "Asistencias hoy", val: "62", sub: "Check-in por DNI", delay: 20 },
  { label: "Membresías al día", val: "92%", sub: "8 por vencer", delay: 26 },
  { label: "Ingresos del mes", val: "$2.4M", sub: "Caja registrada", delay: 32 },
];

const BARS = [
  { day: "Lun", pct: 58, peak: false },
  { day: "Mar", pct: 74, peak: false },
  { day: "Mié", pct: 92, peak: true },
  { day: "Jue", pct: 68, peak: false },
  { day: "Vie", pct: 86, peak: true },
  { day: "Sáb", pct: 52, peak: false },
];

const NAV = ["Panel", "Socios", "Membresías", "Asistencia", "Clases", "Caja", "Reportes"];

export const Scene3Dashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const winEnter = spring({ frame, fps, config: { damping: 18, stiffness: 140 } });
  const cameraZoom = interpolate(frame, [20, 175], [1, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              border: `2px solid ${COLORS.border}`,
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 600,
              color: COLORS.primary,
              letterSpacing: "0.05em",
            }}
          >
            <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: COLORS.primary }} />
            <span>PANEL PRINCIPAL</span>
          </div>
          <h2
            style={{
              margin: "12px 0 0 0",
              fontFamily: FONT_DISPLAY,
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.08,
              color: COLORS.text,
              letterSpacing: "-0.025em",
            }}
          >
            Todo tu gimnasio <span style={{ color: COLORS.primary }}>de un vistazo</span>
          </h2>
        </div>

        <div
          style={{
            width: "100%",
            flex: 1,
            marginTop: 22,
            borderRadius: 32,
            backgroundColor: "#FFFFFF",
            border: `2px solid ${COLORS.border}`,
            boxShadow: "0 28px 72px rgba(124, 58, 237, 0.12)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            opacity: winEnter,
            transform: `scale(${interpolate(winEnter, [0, 1], [0.94, 1]) * cameraZoom})`,
          }}
        >
          <div style={{ height: 70, padding: "0 28px", borderBottom: "2px solid #F3F4F6", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_DISPLAY, fontSize: 26, fontWeight: 800 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: COLORS.primary }} />
              <span>GymPanel · Demo</span>
            </div>
            <span style={{ padding: "6px 16px", borderRadius: 999, backgroundColor: COLORS.surface, color: COLORS.primary, fontFamily: FONT_BODY, fontSize: 20, fontWeight: 600 }}>
              Datos ilustrativos
            </span>
          </div>

          <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
            <aside style={{ width: 205, backgroundColor: "#FAFAFE", borderRight: "2px solid #F3F4F6", padding: "22px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
              {NAV.map((item, idx) => (
                <div
                  key={item}
                  style={{
                    padding: "13px 16px",
                    borderRadius: 14,
                    fontFamily: FONT_BODY,
                    fontSize: 22,
                    fontWeight: 600,
                    backgroundColor: idx === 0 ? COLORS.primary : "transparent",
                    color: idx === 0 ? "#FFFFFF" : "#4B5563",
                  }}
                >
                  {item}
                </div>
              ))}
            </aside>

            <main style={{ flex: 1, padding: "24px 26px", display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {KPIS.map((k) => {
                  const p = spring({ frame: Math.max(0, frame - k.delay), fps, config: { damping: 16, stiffness: 160 } });
                  return (
                    <div
                      key={k.label}
                      style={{
                        padding: "18px 20px",
                        borderRadius: 20,
                        backgroundColor: COLORS.surface,
                        border: `1.5px solid ${COLORS.border}`,
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                        opacity: p,
                        transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
                      }}
                    >
                      <span style={{ fontFamily: FONT_BODY, fontSize: 20, fontWeight: 600, color: "#4B5563" }}>{k.label}</span>
                      <span style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800, color: COLORS.text, lineHeight: 1.05 }}>{k.val}</span>
                      <span style={{ fontFamily: FONT_BODY, fontSize: 19, fontWeight: 600, color: COLORS.primary }}>{k.sub}</span>
                    </div>
                  );
                })}
              </div>

              <div style={{ padding: "18px 22px", borderRadius: 22, backgroundColor: "#FFFFFF", border: "2px solid #EDE9FE", display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800 }}>Actividad semanal</span>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 20, fontWeight: 600, color: COLORS.primary }}>Asistencias por día</span>
                </div>
                <div style={{ height: 155, display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 14 }}>
                  {BARS.map((b, i) => {
                    const grow = spring({ frame: Math.max(0, frame - (38 + i * 4)), fps, config: { damping: 18, stiffness: 140 } });
                    return (
                      <div key={b.day} style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", gap: 8 }}>
                        <div
                          style={{
                            width: "100%",
                            height: `${b.pct * grow}%`,
                            borderRadius: "12px 12px 6px 6px",
                            backgroundColor: b.peak ? COLORS.primary : COLORS.secondary,
                          }}
                        />
                        <span style={{ fontFamily: FONT_BODY, fontSize: 19, fontWeight: 600, color: "#4B5563" }}>{b.day}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={{ padding: "15px 20px", borderRadius: 18, backgroundColor: "#FAFAFE", border: "1.5px solid #EDE9FE", display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 21, fontWeight: 600 }}>
                <span>Último ingreso: Sofía Martínez</span>
                <span style={{ color: COLORS.primary }}>18:42 hs · Activa</span>
              </div>
            </main>
          </div>
        </div>
      </div>
    </SceneFade>
  );
};
