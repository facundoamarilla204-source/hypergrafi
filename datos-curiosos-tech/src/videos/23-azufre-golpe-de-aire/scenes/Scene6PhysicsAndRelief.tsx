import React from "react";
import {
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import {
  AZUFRE_PALETTE,
  CrossSectionStage,
} from "../components/CrossSectionStage";
import { AZUFRE_SCENES, AZUFRE_SUBTITLES } from "../script";
import {
  LivingCrossSectionBackdrop,
  RoundedCharacterSvg,
} from "../svg/AzufreIllustrations";

/**
 * Escena 6 (Párrafo 6) — Pura física + masaje y alivio.
 * El personaje sonríe más relajado mientras el músculo coral (#FF6B4A) vuelve
 * suavemente a verde menta (#34D399). Dos etiquetas limpias al costado:
 * - "El ruido = física térmica 🔬"
 * - "El alivio = masaje suave + placebo ✅"
 */
export const Scene6PhysicsAndRelief: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = AZUFRE_SCENES.scene6PhysicsAndRelief;

  // Transición suave de coral (#FF6B4A) -> verde menta (#34D399) durante "masaje suave y efecto placebo"
  const reliefProgress = interpolate(frame, [355, 480], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const muscleColor = interpolateColors(
    reliefProgress,
    [0, 1],
    [AZUFRE_PALETTE.coralHeat, AZUFRE_PALETTE.mintRelief]
  );

  // Tarjeta 1: "El ruido = física térmica 🔬" (~frame 200 "es pura física de temperatura")
  const card1Pop = spring({
    frame: Math.max(0, frame - 200),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Tarjeta 2: "El alivio = masaje suave + placebo ✅" (~frame 365 "el masaje suave y el efecto placebo")
  const card2Pop = spring({
    frame: Math.max(0, frame - 365),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Pulso cálido expansivo de alivio (sincronizado con warm-pulse.mp3 en frame 365)
  const pulseProgress = interpolate(frame, [365, 470], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulseOpacity = interpolate(pulseProgress, [0, 0.25, 1], [0, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const breatheY = Math.sin(frame * 0.08) * 5;

  return (
    <CrossSectionStage
      subtitles={AZUFRE_SUBTITLES.scene6PhysicsAndRelief}
      durationInFrames={durationInFrames}
      stageBorderColor={
        reliefProgress > 0.45
          ? "rgba(52, 211, 153, 0.36)"
          : "rgba(255, 249, 240, 0.16)"
      }
    >
      {/* Living cálido con aire frío ya disipado */}
      <LivingCrossSectionBackdrop
        coldDraftOpacity={interpolate(reliefProgress, [0, 1], [0.22, 0.04])}
        windPhase={frame * 0.05}
        warmLampIntensity={1.15}
      />

      {/* Onda circular verde menta de relajación */}
      {pulseOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 115,
            top: 470,
            width: 340,
            height: 340,
            borderRadius: "50%",
            border: `7px solid ${AZUFRE_PALETTE.mintRelief}`,
            transform: `scale(${interpolate(pulseProgress, [0, 1], [0.55, 1.55])})`,
            opacity: pulseOpacity,
            pointerEvents: "none",
          }}
        />
      ) : null}

      {/* Personaje a la izquierda relajándose suavemente */}
      <div
        style={{
          position: "absolute",
          left: 55,
          top: 390 + breatheY,
        }}
      >
        <RoundedCharacterSvg
          mood={reliefProgress > 0.25 ? "relaxed" : "surprised"}
          neckGlowColor={muscleColor}
          neckGlowOpacity={0.9}
        />

        {/* Mini insignia de músculo pasando de coral a verde menta */}
        <div
          style={{
            position: "absolute",
            left: 192,
            top: 210,
            width: 64,
            height: 64,
            borderRadius: "50%",
            backgroundColor: muscleColor,
            border: "4px solid #FFF9F0",
            boxShadow: `0 0 24px ${muscleColor}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ fontSize: 30 }}>
            {reliefProgress > 0.5 ? "😌" : "🔥"}
          </span>
        </div>
      </div>

      {/* Dos etiquetas limpias al costado derecho */}
      <div
        style={{
          position: "absolute",
          right: 54,
          top: 230,
          width: 495,
          display: "flex",
          flexDirection: "column",
          gap: 30,
        }}
      >
        {/* Etiqueta 1: El ruido = física térmica 🔬 */}
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: `4px solid ${AZUFRE_PALETTE.sulfurYellow}`,
            borderRadius: 30,
            padding: "26px 32px",
            boxShadow:
              "0 18px 36px rgba(0, 0, 0, 0.42), 0 0 24px rgba(251, 191, 36, 0.26)",
            transform: `translateX(${interpolate(card1Pop, [0, 1], [70, 0])}px) scale(${interpolate(card1Pop, [0, 1], [0.85, 1])})`,
            opacity: card1Pop,
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 36,
              fontWeight: 900,
              lineHeight: 1.25,
              color: AZUFRE_PALETTE.sulfurLight,
              display: "block",
            }}
          >
            El ruido = física térmica 🔬
          </span>
        </div>

        {/* Etiqueta 2: El alivio = masaje suave + placebo ✅ */}
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: `4px solid ${AZUFRE_PALETTE.mintRelief}`,
            borderRadius: 30,
            padding: "26px 32px",
            boxShadow:
              "0 18px 36px rgba(0, 0, 0, 0.42), 0 0 28px rgba(52, 211, 153, 0.32)",
            transform: `translateX(${interpolate(card2Pop, [0, 1], [70, 0])}px) scale(${interpolate(card2Pop, [0, 1], [0.85, 1])})`,
            opacity: card2Pop,
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 36,
              fontWeight: 900,
              lineHeight: 1.25,
              color: AZUFRE_PALETTE.mintRelief,
              display: "block",
            }}
          >
            El alivio = masaje suave + placebo ✅
          </span>
        </div>
      </div>
    </CrossSectionStage>
  );
};
