import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, TILDE_PALETTE } from "../components/FullBleedStage";
import { TILDE_AZUL_SCENES, TILDE_AZUL_SUBTITLES } from "../script";

export const Scene5OpenBrainTab: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tabVibX = frame >= 210 ? Math.sin(frame * 1.4) * 5 : 0;
  const batteryPct = Math.round(
    interpolate(frame, [260, 440], [100, 70], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const drainDelta = 100 - batteryPct;

  const batteryEnter = spring({
    frame: Math.max(0, frame - 290),
    fps,
    config: { damping: 14, stiffness: 205, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={TILDE_AZUL_SUBTITLES.scene5OpenBrainTab}
      durationInFrames={TILDE_AZUL_SCENES.scene5OpenBrainTab.durationInFrames}
      transitionIn="zoom"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, #162640 0%, #0B1220 64%, #070B14 100%)",
        }}
      />

      {/* Pestañas flotantes de navegador dentro de la mente */}
      <div
        style={{
          position: "absolute",
          top: 640,
          left: 84,
          right: 84,
          display: "flex",
          flexDirection: "column",
          gap: 28,
          zIndex: 20,
        }}
      >
        {/* Pestañas secundarias tenues */}
        {["Trabajo • Pendientes", "Compras del súper"].map((title, idx) => (
          <div
            key={idx}
            style={{
              padding: "22px 32px",
              borderRadius: 24,
              backgroundColor: "rgba(30, 41, 59, 0.55)",
              border: "2px solid rgba(148, 163, 184, 0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: 0.55,
            }}
          >
            <span style={{ fontFamily: BLUEPRINT_FONTS.sans, fontSize: 30, fontWeight: 700, color: "#CBD5E1" }}>
              🗂️ {title}
            </span>
            <span style={{ color: "#64748B", fontSize: 28 }}>✕</span>
          </div>
        ))}

        {/* Pestaña protagonista vibrando: "✓✓ Visto" */}
        <div
          style={{
            padding: "32px 36px",
            borderRadius: 30,
            backgroundColor: "rgba(15, 23, 42, 0.96)",
            border: `4px solid ${TILDE_PALETTE.cyanTicks}`,
            boxShadow: "0 0 46px rgba(56, 189, 248, 0.55)",
            transform: `translateX(${tabVibX}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span
                style={{
                  fontSize: 40,
                  fontWeight: 900,
                  color: TILDE_PALETTE.cyanTicks,
                  textShadow: "0 0 18px rgba(56, 189, 248, 0.9)",
                }}
              >
                ✓✓
              </span>
              <span style={{ fontFamily: BLUEPRINT_FONTS.sans, fontSize: 38, fontWeight: 900, color: "#FFFFFF" }}>
                Visto • Sin respuesta
              </span>
            </div>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 10,
                backgroundColor: "rgba(255, 107, 74, 0.22)",
                color: TILDE_PALETTE.coralAnxiety,
                fontFamily: "monospace",
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              ACTIVA
            </span>
          </div>
          <div style={{ fontFamily: BLUEPRINT_FONTS.sans, fontSize: 26, fontWeight: 600, color: "#94A3B8" }}>
            Ejecutándose en segundo plano en tu cabeza...
          </div>
        </div>
      </div>

      {/* Barra de batería mental drenándose */}
      {frame >= 285 && (
        <div
          style={{
            position: "absolute",
            bottom: 310,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(batteryEnter, [0, 1], [0.78, 1])})`,
            opacity: batteryEnter,
            padding: "20px 38px",
            borderRadius: 26,
            backgroundColor: "rgba(32, 14, 18, 0.94)",
            border: `3.5px solid ${TILDE_PALETTE.coralAnxiety}`,
            color: TILDE_PALETTE.coralAnxiety,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 38,
            fontWeight: 900,
            boxShadow: "0 0 36px rgba(255, 107, 74, 0.5)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Energía mental: -{drainDelta}% 🔋
        </div>
      )}
    </FullBleedStage>
  );
};
