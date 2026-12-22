import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, TILDE_PALETTE } from "../components/FullBleedStage";
import { TILDE_AZUL_SCENES, TILDE_AZUL_SUBTITLES } from "../script";

export const Scene4OpenVsClosedTasks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const topFade = interpolate(frame, [180, 340], [0.85, 0.32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bottomPop = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  const blink = 0.65 + Math.sin(frame * 0.25) * 0.35;

  return (
    <FullBleedStage
      subtitles={TILDE_AZUL_SUBTITLES.scene4OpenVsClosedTasks}
      durationInFrames={TILDE_AZUL_SCENES.scene4OpenVsClosedTasks.durationInFrames}
      transitionIn="slideUp"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #0D1B2A 0%, #10192B 52%, #241219 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 56,
          padding: "360px 76px 200px 76px",
        }}
      >
        {/* Plano superior: Tareas cerradas = olvidadas (verde menta apagándose) */}
        <div
          style={{
            padding: "34px 36px",
            borderRadius: 34,
            backgroundColor: "rgba(15, 23, 42, 0.78)",
            border: `3px solid rgba(52, 211, 153, ${topFade * 0.7})`,
            opacity: topFade,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 34,
              fontWeight: 900,
              color: TILDE_PALETTE.mintRelief,
            }}
          >
            Cerradas = Olvidadas ✅
          </div>
          {["Enviar mail de trabajo", "Pagar factura de luz", "Comprar café"].map(
            (task, i) => (
              <div
                key={i}
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 30,
                  fontWeight: 700,
                  color: "#94A3B8",
                  textDecoration: "line-through",
                }}
              >
                ✓ {task}
              </div>
            )
          )}
        </div>

        {/* Plano inferior: Tarea pendiente parpadeando en coral */}
        <div
          style={{
            padding: "38px 40px",
            borderRadius: 34,
            backgroundColor: "rgba(38, 14, 20, 0.92)",
            border: `4px solid ${TILDE_PALETTE.coralAnxiety}`,
            boxShadow: `0 0 ${32 + blink * 24}px rgba(255, 107, 74, ${0.4 + blink * 0.35})`,
            transform: `scale(${interpolate(bottomPop, [0, 1], [0.85, 1])})`,
            opacity: bottomPop,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 38,
              fontWeight: 900,
              color: TILDE_PALETTE.coralAnxiety,
            }}
          >
            Pendiente = Activa ⚠️
          </div>
          <div
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 800,
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>Esperando respuesta...</span>
            <span style={{ color: TILDE_PALETTE.cyanTicks, fontSize: 38 }}>✓✓</span>
          </div>
        </div>
      </div>
    </FullBleedStage>
  );
};
