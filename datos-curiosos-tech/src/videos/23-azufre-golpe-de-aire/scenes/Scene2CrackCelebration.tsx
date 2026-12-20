import React from "react";
import {
  interpolate,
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
  SulfurBarSvg,
} from "../svg/AzufreIllustrations";

/**
 * Escena 2 (Párrafo 2) — El clásico "¡CRAC!" y la reacción.
 * La barrita se desliza por la espalda, se parte en dos con destello amarillo y "¡CRAC! 💥",
 * la gente celebra creyendo que salió el aire, y al final aparece el giro de la ciencia.
 */
export const Scene2CrackCelebration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = AZUFRE_SCENES.scene2CrackCelebration;

  // Frame 68 = "se parte y hace ruido" -> quiebre exacto con SFX
  const crackFrame = 68;
  const slideProgress = interpolate(frame, [0, crackFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const splitSpring = spring({
    frame: Math.max(0, frame - crackFrame),
    fps,
    config: { damping: 11, stiffness: 210, mass: 0.65 },
  });

  const cracPop = spring({
    frame: Math.max(0, frame - crackFrame),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Destello amarillo radial en el instante del CRAC
  const flashOpacity = interpolate(
    frame,
    [crackFrame, crackFrame + 6, crackFrame + 26],
    [0, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Celebración sincronizada con "todos celebran" (frame ~150)
  const celebratePop = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Giro "Pero la ciencia tiene otra explicación" (frame ~364)
  const scienceTwist = spring({
    frame: Math.max(0, frame - 364),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const barY = interpolate(slideProgress, [0, 1], [375, 515]);
  const barX = interpolate(slideProgress, [0, 1], [475, 520]);

  return (
    <CrossSectionStage
      subtitles={AZUFRE_SUBTITLES.scene2CrackCelebration}
      durationInFrames={durationInFrames}
    >
      <LivingCrossSectionBackdrop
        coldDraftOpacity={0.35}
        windPhase={frame * 0.08}
        warmLampIntensity={1.08}
      />

      {/* Personaje visto de perfil/espalda sorprendido al escuchar el crac */}
      <div
        style={{
          position: "absolute",
          left: 160,
          top: 380,
        }}
      >
        <RoundedCharacterSvg
          mood={frame >= crackFrame ? "surprised" : "pain"}
          neckGlowColor={
            frame >= crackFrame
              ? AZUFRE_PALETTE.sulfurYellow
              : AZUFRE_PALETTE.coralHeat
          }
          neckGlowOpacity={0.75}
        />
      </div>

      {/* Destello amarillo de impacto en el quiebre */}
      {flashOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: barX - 60,
            top: barY - 120,
            width: 380,
            height: 380,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(254, 240, 138, 0.95) 0%, rgba(251, 191, 36, 0.45) 45%, rgba(251, 191, 36, 0) 75%)",
            opacity: flashOpacity,
            pointerEvents: "none",
          }}
        />
      ) : null}

      {/* Barrita de azufre deslizándose por la espalda y partiéndose en dos */}
      <div
        style={{
          position: "absolute",
          left: barX,
          top: barY,
          transform: `rotate(${interpolate(slideProgress, [0, 1], [-18, -6])}deg)`,
        }}
      >
        <SulfurBarSvg
          width={290}
          height={98}
          splitProgress={frame >= crackFrame ? splitSpring : 0}
          showCracks={interpolate(frame, [crackFrame - 14, crackFrame], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      </div>

      {/* Badge explosivo "¡CRAC! 💥" */}
      {frame >= crackFrame ? (
        <div
          style={{
            position: "absolute",
            left: 510,
            top: 320,
            transform: `scale(${interpolate(cracPop, [0, 1], [0.25, 1])}) rotate(-6deg)`,
            opacity: cracPop,
          }}
        >
          <div
            style={{
              backgroundColor: AZUFRE_PALETTE.sulfurYellow,
              border: "6px solid #FFFBEB",
              borderRadius: 32,
              padding: "18px 36px",
              boxShadow:
                "0 18px 40px rgba(0,0,0,0.45), 0 0 36px rgba(251, 191, 36, 0.7)",
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 56,
                fontWeight: 900,
                color: "#0F172A",
                letterSpacing: "0.02em",
              }}
            >
              ¡CRAC! 💥
            </span>
          </div>
        </div>
      ) : null}

      {/* Globos de celebración popular ("¡Te sacó el aire! 🎉") */}
      {frame >= 150 ? (
        <div
          style={{
            position: "absolute",
            left: 82,
            top: 140,
            right: 82,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: interpolate(
              frame,
              [350, 368],
              [1, 0.35],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            ),
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(30, 41, 59, 0.92)",
              border: "4px solid #34D399",
              borderRadius: 28,
              padding: "16px 28px",
              transform: `scale(${interpolate(celebratePop, [0, 1], [0.4, 1])}) rotate(-3deg)`,
              opacity: celebratePop,
              boxShadow: "0 14px 32px rgba(0,0,0,0.35)",
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 34,
                fontWeight: 800,
                color: "#FFF9F0",
              }}
            >
              🎉 ¡Listo, salió el aire!
            </span>
          </div>

          <div
            style={{
              backgroundColor: "rgba(30, 41, 59, 0.92)",
              border: "4px solid #FBBF24",
              borderRadius: 28,
              padding: "14px 24px",
              transform: `scale(${interpolate(celebratePop, [0, 1], [0.4, 1])}) rotate(4deg)`,
              opacity: celebratePop,
              boxShadow: "0 14px 32px rgba(0,0,0,0.35)",
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 800,
                color: AZUFRE_PALETTE.sulfurLight,
              }}
            >
              👏 ¡Mirá cómo se partió!
            </span>
          </div>
        </div>
      ) : null}

      {/* Etiqueta de giro científico al final de la escena */}
      {frame >= 364 ? (
        <div
          style={{
            position: "absolute",
            bottom: 84,
            left: 96,
            right: 96,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(scienceTwist, [0, 1], [34, 0])}px) scale(${interpolate(scienceTwist, [0, 1], [0.88, 1])})`,
            opacity: scienceTwist,
          }}
        >
          <div
            style={{
              backgroundColor: "#0F172A",
              border: `4px solid ${AZUFRE_PALETTE.cyanCold}`,
              borderRadius: 30,
              padding: "20px 38px",
              boxShadow: "0 0 34px rgba(56, 189, 248, 0.38)",
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 38,
                fontWeight: 900,
                color: AZUFRE_PALETTE.cyanCold,
              }}
            >
              🔬 Pero la ciencia explica otra cosa...
            </span>
          </div>
        </div>
      ) : null}
    </CrossSectionStage>
  );
};
