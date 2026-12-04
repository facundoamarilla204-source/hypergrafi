import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";

const MEMBERS = [
  { name: "Sofía Martínez", meta: "DNI 34.812.450 · Mensual Libre", status: "Activa", bg: "#7C3AED", color: "#FFFFFF" },
  { name: "Lucas Ramírez", meta: "DNI 36.215.890 · 3 días / sem", status: "Activa", bg: "#7C3AED", color: "#FFFFFF" },
  { name: "Valentina Cruz", meta: "DNI 40.118.302 · Mensual Libre", status: "Por vencer", bg: "#FEF3C7", color: "#B45309" },
  { name: "Martín Gómez", meta: "DNI 38.940.112 · Sin plan activo", status: "Vencida", bg: "#FEE2E2", color: "#B91C1C" },
];

const NAV = ["Panel", "Socios", "Membresías", "Asistencia", "Clases", "Caja"];

export const Scene4Members: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const selected = frame >= 75;
  const detailEnter = spring({ frame: Math.max(0, frame - 80), fps, config: { damping: 16, stiffness: 150 } });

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
            <span>SOCIOS Y MEMBRESÍAS</span>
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
            Consultá planes y <span style={{ color: COLORS.primary }}>estados al instante</span>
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
          }}
        >
          <div style={{ height: 70, padding: "0 28px", borderBottom: "2px solid #F3F4F6", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: 26, fontWeight: 800 }}>Socios · 184 registrados</span>
            <span style={{ padding: "6px 16px", borderRadius: 999, backgroundColor: COLORS.surface, color: COLORS.primary, fontFamily: FONT_BODY, fontSize: 20, fontWeight: 600 }}>
              Vista ilustrativa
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
                    backgroundColor: idx === 1 ? COLORS.primary : "transparent",
                    color: idx === 1 ? "#FFFFFF" : "#4B5563",
                  }}
                >
                  {item}
                </div>
              ))}
            </aside>

            <main style={{ flex: 1, padding: "22px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ padding: "12px 18px", borderRadius: 16, backgroundColor: "#F9FAFB", border: "2px solid #E5E7EB", fontFamily: FONT_BODY, fontSize: 22, color: "#4B5563" }}>
                Buscar por nombre o DNI...
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                {MEMBERS.map((m, idx) => {
                  const rowP = spring({ frame: Math.max(0, frame - (14 + idx * 6)), fps, config: { damping: 17, stiffness: 150 } });
                  const isHighlighted = idx === 0 && selected;
                  return (
                    <div
                      key={m.name}
                      style={{
                        padding: "14px 18px",
                        borderRadius: 18,
                        backgroundColor: isHighlighted ? COLORS.surface : "#FFFFFF",
                        border: `2px solid ${isHighlighted ? COLORS.primary : "#EDE9FE"}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        opacity: rowP,
                        transform: `translateX(${interpolate(rowP, [0, 1], [-22, 0])}px)`,
                      }}
                    >
                      <div>
                        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: COLORS.text }}>{m.name}</div>
                        <div style={{ fontFamily: FONT_BODY, fontSize: 20, color: "#4B5563", marginTop: 2 }}>{m.meta}</div>
                      </div>
                      <span style={{ padding: "7px 15px", borderRadius: 999, backgroundColor: m.bg, color: m.color, fontFamily: FONT_BODY, fontSize: 19, fontWeight: 600 }}>
                        {m.status}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  padding: "20px 22px",
                  borderRadius: 22,
                  backgroundColor: "#FFFFFF",
                  border: `2.5px solid ${COLORS.primary}`,
                  boxShadow: "0 18px 40px rgba(124, 58, 237, 0.14)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  opacity: detailEnter,
                  transform: `translateY(${interpolate(detailEnter, [0, 1], [24, 0])}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 50, height: 50, borderRadius: 14, backgroundColor: COLORS.primary, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800 }}>
                      SM
                    </div>
                    <div>
                      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 26, fontWeight: 800 }}>Sofía Martínez</div>
                      <div style={{ fontFamily: FONT_BODY, fontSize: 19, color: "#4B5563" }}>DNI 34.812.450 · Ficha de socia</div>
                    </div>
                  </div>
                  <span style={{ padding: "7px 15px", borderRadius: 999, backgroundColor: COLORS.primary, color: "#FFFFFF", fontFamily: FONT_BODY, fontSize: 19, fontWeight: 600 }}>
                    Membresía Activa
                  </span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div style={{ padding: "12px 16px", borderRadius: 14, backgroundColor: COLORS.surface }}>
                    <div style={{ fontFamily: FONT_BODY, fontSize: 17, color: "#4B5563", fontWeight: 600 }}>PLAN ACTUAL</div>
                    <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800, marginTop: 4 }}>Mensual Libre</div>
                  </div>
                  <div style={{ padding: "12px 16px", borderRadius: 14, backgroundColor: COLORS.surface }}>
                    <div style={{ fontFamily: FONT_BODY, fontSize: 17, color: "#4B5563", fontWeight: 600 }}>VENCIMIENTO</div>
                    <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800, color: COLORS.primary, marginTop: 4 }}>Vigente · 24 días</div>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </SceneFade>
  );
};
