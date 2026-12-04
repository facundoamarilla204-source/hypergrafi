import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";

const PAPERS = [
  {
    tag: "Sin actualizar",
    tagBg: "#FEE2E2",
    tagColor: "#B91C1C",
    title: "Planilla_Socios_FINAL2.xlsx",
    rows: [
      ["Sofía Martínez", "¿Pagó?"],
      ["Martín Gómez", "Vencida (?)"],
    ],
    rot: -1.6,
    delay: 6,
  },
  {
    tag: "Anotación manual",
    tagBg: "#FEF3C7",
    tagColor: "#B45309",
    title: "Cuaderno de asistencias",
    rows: [
      ["18:10 — Juan P.", "Sin validar"],
      ["18:25 — Ana R.", "¿Plan activo?"],
    ],
    rot: 1.6,
    delay: 18,
  },
  {
    tag: "Datos dispersos",
    tagBg: "#FEE2E2",
    tagColor: "#B91C1C",
    title: "Control de cuotas e ingresos",
    rows: [
      ["Efectivo y transferencias", "$ ???"],
      ["Vencimientos del mes", "Revisar papel"],
    ],
    rot: -1.2,
    delay: 30,
  },
];

export const Scene2Complexity: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // At frame 195 (~6.5s into scene, right as "También necesitás controlar..." starts), papers collapse into digital platform
  const chaosExit = interpolate(frame, [186, 200], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const digitalEnter = spring({
    frame: Math.max(0, frame - 196),
    fps,
    config: { damping: 18, stiffness: 140 },
  });

  return (
    <SceneFade background="#FFFFFF">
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
              backgroundColor: COLORS.surface,
              border: `2px solid ${COLORS.border}`,
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 600,
              color: COLORS.primary,
              letterSpacing: "0.05em",
            }}
          >
            <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: COLORS.primary }} />
            <span>EL DESAFÍO DIARIO</span>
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
            De planillas sueltas a <span style={{ color: COLORS.primary }}>un solo sistema</span>
          </h2>
        </div>

        <div style={{ position: "relative", width: "100%", height: 820 }}>
          {/* Chaos layer */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 18,
              padding: "12px 8px",
              opacity: chaosExit,
              transform: `scale(${interpolate(chaosExit, [0, 1], [0.88, 1])})`,
            }}
          >
            {PAPERS.map((card) => {
              const p = spring({ frame: Math.max(0, frame - card.delay), fps, config: { damping: 16, stiffness: 150 } });
              return (
                <div
                  key={card.title}
                  style={{
                    padding: "20px 26px",
                    borderRadius: 24,
                    backgroundColor: "#FFFFFF",
                    border: "2px solid #E5E7EB",
                    boxShadow: "0 18px 42px rgba(17, 17, 17, 0.08)",
                    opacity: p,
                    transform: `rotate(${card.rot}deg) translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: card.tagBg,
                      color: card.tagColor,
                      fontFamily: FONT_BODY,
                      fontSize: 22,
                      fontWeight: 600,
                      marginBottom: 10,
                    }}
                  >
                    {card.tag}
                  </span>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 800, color: COLORS.text, marginBottom: 10 }}>
                    {card.title}
                  </div>
                  {card.rows.map(([left, right]) => (
                    <div
                      key={left}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "9px 0",
                        borderBottom: "1px dashed #E5E7EB",
                        fontFamily: FONT_BODY,
                        fontSize: 24,
                        color: "#4B5563",
                      }}
                    >
                      <span>{left}</span>
                      <span>{right}</span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Clean digital reveal */}
          <div
            style={{
              position: "absolute",
              inset: "36px 0",
              borderRadius: 34,
              backgroundColor: "#FFFFFF",
              border: `3px solid ${COLORS.primary}`,
              boxShadow: "0 34px 80px rgba(124, 58, 237, 0.16)",
              padding: 36,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: digitalEnter,
              transform: `scale(${interpolate(digitalEnter, [0, 1], [0.92, 1])}) translateY(${interpolate(digitalEnter, [0, 1], [26, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", gap: 10 }}>
                <span style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: COLORS.primary }} />
                <span style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: COLORS.border }} />
                <span style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: COLORS.border }} />
              </div>
              <span style={{ padding: "6px 16px", borderRadius: 999, backgroundColor: COLORS.surface, color: COLORS.primary, fontFamily: FONT_BODY, fontSize: 20, fontWeight: 600 }}>
                Plataforma centralizada
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800, lineHeight: 1.1, color: COLORS.text }}>
                Toda la gestión ordenada en <span style={{ color: COLORS.primary }}>tiempo real</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ padding: 22, borderRadius: 20, backgroundColor: COLORS.surface, border: `1.5px solid ${COLORS.border}` }}>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 22, fontWeight: 600, color: COLORS.primary }}>SOCIOS Y PLANES</div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 800, marginTop: 6 }}>Estado al instante</div>
                </div>
                <div style={{ padding: 22, borderRadius: 20, backgroundColor: COLORS.surface, border: `1.5px solid ${COLORS.border}` }}>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 22, fontWeight: 600, color: COLORS.primary }}>INGRESOS Y CAJA</div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 800, marginTop: 6 }}>Registro claro</div>
                </div>
                <div style={{ padding: 22, borderRadius: 20, backgroundColor: COLORS.surface, border: `1.5px solid ${COLORS.border}`, gridColumn: "span 2" }}>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 22, fontWeight: 600, color: COLORS.primary }}>CONTROL DE ASISTENCIA</div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 800, marginTop: 6 }}>Validación automática por DNI</div>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 16, borderTop: "2px solid #F3F4F6" }}>
              <span style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: "#4B5563" }}>Una sola interfaz · Cero papel</span>
              <span style={{ padding: "10px 22px", borderRadius: 999, backgroundColor: COLORS.primary, color: "#FFFFFF", fontFamily: FONT_BODY, fontSize: 22, fontWeight: 600 }}>Listo para operar</span>
            </div>
          </div>
        </div>
      </div>
    </SceneFade>
  );
};
