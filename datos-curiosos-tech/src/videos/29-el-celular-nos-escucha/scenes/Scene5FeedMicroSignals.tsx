import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CELULAR_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import { CELULAR_ESCUCHA_SCENES, CELULAR_ESCUCHA_SUBTITLES } from "../script";

export const Scene5FeedMicroSignals: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scroll vertical rápido que se detiene (pausa) en frame 100 ("qué pausás")
  const scrollY = interpolate(frame, [0, 95, 452], [320, 0, -25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cronómetro subiendo desde 0.0 hasta 4.2 seg mientras el usuario pausa
  const watchSeconds = interpolate(frame, [105, 340], [0.4, 4.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }).toFixed(1);

  const timerEnter = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  const noLikeEnter = spring({
    frame: Math.max(0, frame - 355),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={CELULAR_ESCUCHA_SUBTITLES.scene5FeedMicroSignals}
      durationInFrames={CELULAR_ESCUCHA_SCENES.scene5FeedMicroSignals.durationInFrames}
      transitionIn="slideUp"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 52%, #132238 0%, #0B1220 68%, #070C17 100%)",
        }}
      />

      {/* Feed vertical full-bleed dentro de pantalla flotante gigante */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: "50%",
          width: 680,
          transform: `translate(-50%, ${scrollY}px)`,
          display: "flex",
          flexDirection: "column",
          gap: 36,
        }}
      >
        {/* Posteo superior (pasando) */}
        <div
          style={{
            height: 220,
            borderRadius: 32,
            backgroundColor: "rgba(30, 41, 59, 0.45)",
            border: "2px solid rgba(148, 163, 184, 0.2)",
            padding: 28,
            opacity: 0.45,
          }}
        >
          <div style={{ width: 220, height: 22, borderRadius: 10, backgroundColor: "#475569" }} />
        </div>

        {/* Posteo protagonista donde el usuario PAUSA */}
        <div
          style={{
            borderRadius: 38,
            backgroundColor: "#152136",
            border: `4px solid ${frame >= 105 ? CELULAR_PALETTE.amberHighlight : "#334155"}`,
            padding: 36,
            boxShadow:
              frame >= 105
                ? "0 0 44px rgba(251, 191, 36, 0.42)"
                : "0 20px 50px rgba(0,0,0,0.45)",
          }}
        >
          {/* Imagen simulada de playa/viaje */}
          <div
            style={{
              height: 360,
              borderRadius: 26,
              background:
                "linear-gradient(180deg, #0EA5E9 0%, #38BDF8 58%, #FDE68A 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 120,
              position: "relative",
              overflow: "hidden",
            }}
          >
            🏖️
            {/* Marco de escaneo del algoritmo */}
            {frame >= 105 && (
              <div
                style={{
                  position: "absolute",
                  top: 20,
                  right: 20,
                  padding: "10px 20px",
                  borderRadius: 999,
                  backgroundColor: "rgba(11, 18, 32, 0.88)",
                  border: `2.5px solid ${CELULAR_PALETTE.amberHighlight}`,
                  color: CELULAR_PALETTE.amberHighlight,
                  fontFamily: "monospace",
                  fontSize: 28,
                  fontWeight: 900,
                }}
              >
                ⏸ PAUSA DETECTADA
              </div>
            )}
          </div>

          {/* Barra inferior del posteo: corazón SIN like */}
          <div
            style={{
              marginTop: 26,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span style={{ fontSize: 46, opacity: 0.45 }}>🤍</span>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 30,
                  fontWeight: 800,
                  color: "#94A3B8",
                }}
              >
                Sin like
              </span>
            </div>
            {frame >= 350 && (
              <div
                style={{
                  padding: "10px 22px",
                  borderRadius: 16,
                  backgroundColor: "rgba(52, 211, 153, 0.16)",
                  border: `2.5px solid ${CELULAR_PALETTE.mintAlgo}`,
                  color: CELULAR_PALETTE.mintAlgo,
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 26,
                  fontWeight: 800,
                  opacity: noLikeEnter,
                }}
              >
                Interés guardado ✅
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Cronómetro flotante "Miraste esto 4.2 seg ⏱️" */}
      {frame >= 108 && (
        <div
          style={{
            position: "absolute",
            bottom: 300,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(timerEnter, [0, 1], [0.75, 1])})`,
            opacity: timerEnter,
            padding: "18px 38px",
            borderRadius: 999,
            backgroundColor: "rgba(11, 18, 32, 0.94)",
            border: `3.5px solid ${CELULAR_PALETTE.amberHighlight}`,
            color: CELULAR_PALETTE.amberLight,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: "0 0 36px rgba(251, 191, 36, 0.5)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Miraste esto {watchSeconds} seg ⏱️
        </div>
      )}
    </FullBleedStage>
  );
};
