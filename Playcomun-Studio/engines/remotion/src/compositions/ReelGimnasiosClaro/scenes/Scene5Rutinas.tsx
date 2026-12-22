import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";
import {
  LIGHT_PALETTE,
  LightPlaycomunBackdrop,
  PanelCardFrame,
  TopPill,
} from "../components/LightPrimitives";

const EXERCISES = [
  { block: "Bloque A", name: "Sentadilla con barra", sets: "4 × 8 reps", start: 18 },
  { block: "Bloque B", name: "Press plano con mancuernas", sets: "4 × 10 reps", start: 36 },
  { block: "Bloque C", name: "Remo unilateral en polea", sets: "3 × 12 reps", start: 54 },
];

/**
 * Escena 5 (0:29.48–0:33.62, frames 884–1009, duración 125 frames)
 * "Tercero, le asignás una rutina personalizada a cada socio directo desde el panel."
 */
export const Scene5Rutinas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const assignPop = spring({
    frame: Math.max(0, frame - 74),
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.7 },
  });

  return (
    <AbsoluteFill>
      <LightPlaycomunBackdrop />
      <TopPill label="RUTINAS" delayFrames={0} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "50px 64px 150px",
        }}
      >
        <PanelCardFrame
          title="Asignar rutina personalizada"
          subtitle="Socio: Lucas Fernández · Plan Fuerza 3 días"
          badge="SIN PDFS SUELTOS"
          delayFrames={0}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {EXERCISES.map((ex) => {
              const pop = spring({
                frame: Math.max(0, frame - ex.start),
                fps,
                config: { damping: 17, stiffness: 210, mass: 0.7 },
              });

              return (
                <div
                  key={ex.name}
                  style={{
                    padding: "22px 26px",
                    borderRadius: 18,
                    backgroundColor: LIGHT_PALETTE.canvas,
                    border: `1.5px solid ${LIGHT_PALETTE.borderStrong}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: pop,
                    transform: `translateX(${interpolate(pop, [0, 1], [-24, 0])}px)`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONT_BODY,
                        fontWeight: 600,
                        fontSize: 18,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: LIGHT_PALETTE.primary,
                      }}
                    >
                      {ex.block}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontWeight: 800,
                        fontSize: 28,
                        color: LIGHT_PALETTE.ink,
                        marginTop: 4,
                      }}
                    >
                      {ex.name}
                    </div>
                  </div>
                  <span
                    style={{
                      padding: "10px 18px",
                      borderRadius: 12,
                      backgroundColor: LIGHT_PALETTE.surface,
                      border: `1.5px solid ${LIGHT_PALETTE.borderStrong}`,
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: 22,
                      color: LIGHT_PALETTE.primary,
                    }}
                  >
                    {ex.sets}
                  </span>
                </div>
              );
            })}

            {/* Botón de asignación confirmada */}
            <div
              style={{
                marginTop: 10,
                padding: "22px 28px",
                borderRadius: 18,
                backgroundColor: LIGHT_PALETTE.primary,
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: assignPop,
                transform: `scale(${interpolate(assignPop, [0, 1], [0.94, 1])})`,
                boxShadow: "0 14px 32px rgba(124, 58, 237, 0.28)",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 800,
                  fontSize: 26,
                }}
              >
                Rutina asignada al perfil del socio
              </span>
              <span
                style={{
                  padding: "6px 16px",
                  borderRadius: 999,
                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 800,
                  fontSize: 19,
                }}
              >
                LISTO
              </span>
            </div>
          </div>
        </PanelCardFrame>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
