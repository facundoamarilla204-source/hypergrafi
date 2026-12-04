import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";

const MODULES = [
  { title: "Dashboard", desc: "Actividad diaria, ingresos y resumen general.", delay: 8 },
  { title: "Socios", desc: "Buscador rápido, datos y ficha completa.", delay: 14 },
  { title: "Membresías", desc: "Planes activos, vencimientos y renovaciones.", delay: 20 },
  { title: "Asistencia", desc: "Check-in por DNI con validación automática.", delay: 26 },
];

export const Scene6Centralized: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bannerEnter = spring({ frame: Math.max(0, frame - 34), fps, config: { damping: 16, stiffness: 150 } });
  const drift = interpolate(frame, [0, 180], [0.98, 1.02], { extrapolateRight: "clamp" });

  return (
    <SceneFade background="linear-gradient(180deg, #F5F3FF 0%, #FFFFFF 100%)">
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
            <span>ECOSISTEMA INTEGRADO</span>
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
            Más orden y <span style={{ color: COLORS.primary }}>control diario</span>
          </h2>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 22, transform: `scale(${drift})` }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {MODULES.map((mod) => {
              const p = spring({ frame: Math.max(0, frame - mod.delay), fps, config: { damping: 16, stiffness: 150 } });
              return (
                <div
                  key={mod.title}
                  style={{
                    padding: "26px 24px",
                    borderRadius: 28,
                    backgroundColor: "#FFFFFF",
                    border: `2px solid ${COLORS.border}`,
                    boxShadow: "0 22px 52px rgba(124, 58, 237, 0.11)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    opacity: p,
                    transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)`,
                  }}
                >
                  <div style={{ width: 58, height: 58, borderRadius: 16, backgroundColor: COLORS.surface, border: `2px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 22, height: 22, borderRadius: 6, backgroundColor: COLORS.primary }} />
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 800, color: COLORS.text }}>{mod.title}</div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 22, fontWeight: 500, color: "#4B5563", lineHeight: 1.3 }}>{mod.desc}</div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              padding: "26px 30px",
              borderRadius: 26,
              backgroundColor: COLORS.primary,
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 22px 52px rgba(124, 58, 237, 0.28)",
              opacity: bannerEnter,
              transform: `translateY(${interpolate(bannerEnter, [0, 1], [24, 0])}px)`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 800 }}>Todo en un mismo lugar</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 22, color: "#EDE9FE", marginTop: 4 }}>
                Menos trabajo manual · Mejor experiencia para tus socios
              </div>
            </div>
            <div style={{ width: 52, height: 52, borderRadius: 99, backgroundColor: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 800 }}>
              ✓
            </div>
          </div>
        </div>
      </div>
    </SceneFade>
  );
};
