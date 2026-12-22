import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";
import {
  DashedConnector,
  LIGHT_PALETTE,
  LightPlaycomunBackdrop,
  PanelCardFrame,
  TopPill,
} from "../components/LightPrimitives";

const MEMBERS = [
  { name: "Lucas Fernández", plan: "Pase Libre", status: "AL DÍA" as const, due: "21/01" },
  { name: "Sofía Morales", plan: "Musculación", status: "POR VENCER" as const, due: "En 3 días" },
  { name: "Martín Pereyra", plan: "Full 3x", status: "VENCIDO" as const, due: "Hace 2 días" },
];

const STATUS_STYLE = {
  "AL DÍA": {
    bg: "#ECFDF5",
    border: "#6EE7B7",
    color: "#047857",
  },
  "POR VENCER": {
    bg: "#F5F3FF",
    border: "#A78BFA",
    color: "#7C3AED",
  },
  VENCIDO: {
    bg: "#FEF2F2",
    border: "#FCA5A5",
    color: "#B91C1C",
  },
} as const;

/**
 * Escena 3 (0:17.62–0:24.10, frames 529–723, duración 194 frames)
 * "Primero, centralizás socios, planes y estados en un panel claro: al día, por vencer o vencido, de un vistazo."
 */
export const Scene3PanelEstados: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 200, mass: 0.75 },
  });

  const activeFilterIdx = frame < 80 ? 0 : frame < 130 ? 1 : 2;
  const filters = ["AL DÍA · 118", "POR VENCER · 14", "VENCIDO · 6"];

  return (
    <AbsoluteFill>
      <LightPlaycomunBackdrop />
      <TopPill label="PANEL CLARO" delayFrames={0} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 64px 150px",
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Resumen superior conectado al panel */}
          <div
            style={{
              width: "100%",
              padding: "24px 30px",
              borderRadius: 22,
              backgroundColor: LIGHT_PALETTE.bg,
              border: `1.5px solid ${LIGHT_PALETTE.borderStrong}`,
              boxShadow: LIGHT_PALETTE.shadowCard,
              opacity: headerPop,
              transform: `translateY(${interpolate(headerPop, [0, 1], [-22, 0])}px)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONT_BODY,
                  fontWeight: 600,
                  fontSize: 19,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: LIGHT_PALETTE.primary,
                }}
              >
                Base centralizada
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 800,
                  fontSize: 32,
                  color: LIGHT_PALETTE.ink,
                  marginTop: 4,
                }}
              >
                Socios, planes y estados en un solo lugar
              </div>
            </div>
          </div>

          {/* Conector punteado SVG draw-on */}
          <div style={{ height: 96, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <DashedConnector
              d="M 100 0 L 100 92"
              width={200}
              height={96}
              pathLength={100}
              delayFrames={10}
              durationFrames={20}
              endDot={{ cx: 100, cy: 92 }}
            />
          </div>

          {/* Panel de estados */}
          <PanelCardFrame
            title="Estados de socios"
            subtitle="Vista en tiempo real"
            badge="138 SOCIOS"
            delayFrames={18}
          >
            {/* Filtros */}
            <div style={{ display: "flex", gap: 12, marginBottom: 22 }}>
              {filters.map((label, idx) => {
                const isActive = idx === activeFilterIdx;
                return (
                  <span
                    key={label}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      padding: "12px 14px",
                      borderRadius: 12,
                      backgroundColor: isActive ? LIGHT_PALETTE.primary : LIGHT_PALETTE.surface,
                      border: `1.5px solid ${
                        isActive ? LIGHT_PALETTE.primary : LIGHT_PALETTE.borderStrong
                      }`,
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: 18,
                      color: isActive ? "#FFFFFF" : LIGHT_PALETTE.ink,
                    }}
                  >
                    {label}
                  </span>
                );
              })}
            </div>

            {/* Filas */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {MEMBERS.map((m, idx) => {
                const rowPop = spring({
                  frame: Math.max(0, frame - (32 + idx * 14)),
                  fps,
                  config: { damping: 18, stiffness: 210, mass: 0.7 },
                });
                const st = STATUS_STYLE[m.status];

                return (
                  <div
                    key={m.name}
                    style={{
                      padding: "20px 24px",
                      borderRadius: 16,
                      backgroundColor: LIGHT_PALETTE.canvas,
                      border: `1.5px solid ${LIGHT_PALETTE.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      opacity: rowPop,
                      transform: `translateY(${interpolate(rowPop, [0, 1], [18, 0])}px)`,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: FONT_DISPLAY,
                          fontWeight: 700,
                          fontSize: 27,
                          color: LIGHT_PALETTE.ink,
                        }}
                      >
                        {m.name}
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_BODY,
                          fontWeight: 500,
                          fontSize: 21,
                          color: LIGHT_PALETTE.mutedLight,
                          marginTop: 4,
                        }}
                      >
                        {m.plan} · {m.due}
                      </div>
                    </div>

                    <span
                      style={{
                        padding: "9px 18px",
                        borderRadius: 10,
                        backgroundColor: st.bg,
                        border: `1.5px solid ${st.border}`,
                        fontFamily: FONT_DISPLAY,
                        fontWeight: 800,
                        fontSize: 18,
                        letterSpacing: "0.05em",
                        color: st.color,
                      }}
                    >
                      {m.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </PanelCardFrame>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
