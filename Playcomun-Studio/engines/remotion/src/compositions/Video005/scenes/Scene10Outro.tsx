import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";

const SYSTEM_MODULES = [
  { title: "Dashboard", sub: "Actividad en vivo", delay: 10 },
  { title: "Calendario de canchas", sub: "Horarios y combinación", delay: 20 },
  { title: "Reservas online", sub: "Enlace público móvil", delay: 30 },
  { title: "Pagos y señas", sub: "Bloqueo 10 min + MP", delay: 40 },
  { title: "Turnos fijos", sub: "Aprobación y plazos", delay: 50 },
  { title: "Varios complejos", sub: "Gestión centralizada", delay: 60 },
];

/**
 * Escena 10 — Cierre Playcomun (96.17s – 111.27s, 453 frames)
 * Fase A (0–195): Integración visual de las 6 partes del sistema como una solución conectada.
 * Fase B (195–453): Cierre de marca Playcomun con logotipo oficial y mensaje final.
 */
export const Scene10Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showBrandCard = frame >= 172;
  const brandEnter = spring({
    frame: Math.max(0, frame - 172),
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  const ecoFadeOut = interpolate(frame, [154, 172], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneFade fadeOutFrames={0} background="linear-gradient(180deg, #FFFFFF 0%, #F5F3FF 100%)">
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: "195px 132px 525px 72px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {!showBrandCard ? (
          /* Phase A: Connected 6-Module Ecosystem */
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 24,
              opacity: ecoFadeOut,
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "9px 20px",
                  borderRadius: 999,
                  backgroundColor: COLORS.surface,
                  border: `2px solid ${COLORS.border}`,
                  fontFamily: FONT_BODY,
                  fontSize: 22,
                  fontWeight: 600,
                  color: COLORS.primary,
                  letterSpacing: "0.05em",
                }}
              >
                <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: COLORS.primary }} />
                <span>SOLUCIÓN CONECTADA</span>
              </div>
              <h2
                style={{
                  margin: "14px 0 0 0",
                  fontFamily: FONT_DISPLAY,
                  fontSize: 54,
                  fontWeight: 800,
                  lineHeight: 1.08,
                  color: COLORS.text,
                  letterSpacing: "-0.025em",
                }}
              >
                Más organización, menos{" "}
                <span style={{ color: COLORS.primary }}>tareas manuales</span>
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {SYSTEM_MODULES.map((m) => {
                const p = spring({
                  frame: Math.max(0, frame - m.delay),
                  fps,
                  config: { damping: 15, stiffness: 160 },
                });
                return (
                  <div
                    key={m.title}
                    style={{
                      padding: "22px 22px",
                      borderRadius: 24,
                      backgroundColor: "#FFFFFF",
                      border: `2px solid ${COLORS.border}`,
                      boxShadow: "0 18px 44px rgba(124, 58, 237, 0.1)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                      opacity: p,
                      transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 6,
                        borderRadius: 99,
                        backgroundColor: COLORS.primary,
                        marginBottom: 4,
                      }}
                    />
                    <span style={{ fontFamily: FONT_DISPLAY, fontSize: 26, fontWeight: 800, color: COLORS.text }}>
                      {m.title}
                    </span>
                    <span style={{ fontFamily: FONT_BODY, fontSize: 19, fontWeight: 600, color: "#4B5563" }}>
                      {m.sub}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Phase B: Playcomun Brand Closing Card */
          <div
            style={{
              width: "100%",
              padding: "64px 44px",
              borderRadius: 40,
              backgroundColor: "#FFFFFF",
              border: `2.5px solid ${COLORS.border}`,
              boxShadow: "0 32px 84px rgba(124, 58, 237, 0.14)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 30,
              opacity: brandEnter,
              transform: `scale(${interpolate(brandEnter, [0, 1], [0.94, 1])}) translateY(${interpolate(brandEnter, [0, 1], [24, 0])}px)`,
            }}
          >
            <Img src={staticFile("logos/logo.png")} style={{ width: 360, height: "auto" }} />
            <div style={{ width: 120, height: 6, borderRadius: 99, backgroundColor: COLORS.secondary }} />
            <h2
              style={{
                margin: 0,
                fontFamily: FONT_DISPLAY,
                fontSize: 58,
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                color: COLORS.text,
              }}
            >
              DESARROLLAMOS{" "}
              <span style={{ color: COLORS.primary }}>SISTEMAS A MEDIDA</span>
            </h2>
            <p
              style={{
                margin: 0,
                fontFamily: FONT_BODY,
                fontSize: 34,
                fontWeight: 600,
                color: "#4B5563",
              }}
            >
              Soluciones digitales para necesidades reales.
            </p>
          </div>
        )}
      </div>
    </SceneFade>
  );
};
