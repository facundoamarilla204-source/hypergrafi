import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, TILDE_PALETTE } from "../components/FullBleedStage";
import { TILDE_AZUL_SCENES, TILDE_AZUL_SUBTITLES } from "../script";

export const Scene1BlueTicksHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const msgPop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.65 },
  });

  // Los dos tildes azules aparecen en frame 160 ("dos tildes azules")
  const blueTicksOn = frame >= 160;
  const ticksPop = spring({
    frame: Math.max(0, frame - 160),
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.6 },
  });

  // Reloj avanzando rápido de 20:00 a 20:20 entre frame 250 y 380
  const minutes = Math.round(
    interpolate(frame, [250, 380], [0, 20], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const clockStr = `20:${minutes < 10 ? `0${minutes}` : minutes}`;

  // Tinte coral sutil de ansiedad al avanzar el tiempo sin respuesta
  const anxietyGlow = interpolate(frame, [260, 440], [0, 0.36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const camZoom = interpolate(frame, [0, 553], [0.96, 1.08]);

  return (
    <FullBleedStage
      subtitles={TILDE_AZUL_SUBTITLES.scene1BlueTicksHook}
      durationInFrames={TILDE_AZUL_SCENES.scene1BlueTicksHook.durationInFrames}
      transitionIn="zoom"
    >
      {/* Fondo cuarto oscuro iluminado por el celular + tinte coral de ansiedad */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 56%, #132A3E 0%, #0B1220 58%, #060A14 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 58%, rgba(255, 107, 74, ${anxietyGlow}) 0%, rgba(11, 18, 32, 0) 68%)`,
        }}
      />

      {/* Celular protagonista full-bleed */}
      <div
        style={{
          position: "absolute",
          top: 560,
          left: "50%",
          width: 720,
          height: 980,
          transform: `translate(-50%, 0) scale(${camZoom})`,
          borderRadius: 56,
          backgroundColor: "#0F172A",
          border: `6px solid ${frame >= 340 ? TILDE_PALETTE.coralAnxiety : "#334155"}`,
          boxShadow:
            frame >= 340
              ? "0 0 60px rgba(255, 107, 74, 0.42)"
              : "0 0 54px rgba(56, 189, 248, 0.3)",
          padding: 40,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Header del chat */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 24,
            borderBottom: "2px solid rgba(148, 163, 184, 0.16)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                backgroundColor: "#334155",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 34,
              }}
            >
              👤
            </div>
            <div>
              <div
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 32,
                  fontWeight: 800,
                  color: "#FFFFFF",
                }}
              >
                Contacto
              </div>
              <div
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 22,
                  fontWeight: 600,
                  color: "#94A3B8",
                }}
              >
                últ. vez hoy a las 20:01
              </div>
            </div>
          </div>

          {/* Reloj digital avanzando rápido */}
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 16,
              backgroundColor: "rgba(15, 23, 42, 0.9)",
              border: `2.5px solid ${frame >= 260 ? TILDE_PALETTE.coralAnxiety : "#475569"}`,
              color: frame >= 260 ? TILDE_PALETTE.coralAnxiety : "#E2E8F0",
              fontFamily: "monospace",
              fontSize: 32,
              fontWeight: 900,
            }}
          >
            {clockStr}
          </div>
        </div>

        {/* Burbuja de mensaje enviado + doble tilde azul */}
        <div
          style={{
            alignSelf: "flex-end",
            marginTop: 80,
            padding: "28px 34px",
            borderRadius: "32px 32px 8px 32px",
            backgroundColor: "#065F46",
            border: "3px solid #10B981",
            maxWidth: 540,
            opacity: msgPop,
            transform: `scale(${interpolate(msgPop, [0, 1], [0.75, 1])})`,
            boxShadow: "0 14px 36px rgba(0, 0, 0, 0.35)",
          }}
        >
          <div
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 40,
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            ¿Hablamos hoy?
          </div>
          <div
            style={{
              marginTop: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 24,
                color: "rgba(255,255,255,0.7)",
              }}
            >
              20:00
            </span>
            <span
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: blueTicksOn ? TILDE_PALETTE.cyanTicks : "#94A3B8",
                transform: `scale(${blueTicksOn ? interpolate(ticksPop, [0, 1], [0.7, 1.15]) : 1})`,
                textShadow: blueTicksOn
                  ? "0 0 20px rgba(56, 189, 248, 0.95)"
                  : "none",
              }}
            >
              ✓✓
            </span>
          </div>
        </div>

        {/* Cartel "Sin respuesta..." */}
        <div
          style={{
            marginTop: "auto",
            marginBottom: 24,
            alignSelf: "center",
            padding: "16px 34px",
            borderRadius: 999,
            backgroundColor: "rgba(38, 16, 20, 0.92)",
            border: `3px solid ${TILDE_PALETTE.coralAnxiety}`,
            color: TILDE_PALETTE.coralAnxiety,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 34,
            fontWeight: 900,
            opacity: interpolate(frame, [320, 360], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            boxShadow: "0 0 30px rgba(255, 107, 74, 0.45)",
          }}
        >
          Sin respuesta... ⏳
        </div>
      </div>
    </FullBleedStage>
  );
};
