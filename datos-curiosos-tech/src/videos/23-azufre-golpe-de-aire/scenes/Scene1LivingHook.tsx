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
 * Escena 1 (Párrafo 1) — Gancho en escena: cuello duro y barra de azufre.
 * Living argentino en corte transversal: personaje agarrándose el cuello con
 * "¡Me agarró aire! 😣", mientras entra una mano con la barrita de azufre (#FBBF24).
 */
export const Scene1LivingHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = AZUFRE_SCENES.scene1LivingHook;

  const charEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Globo "¡Me agarró aire! 😣" sincronizado con "te agarró aire" (~frame 190)
  const bubblePop = spring({
    frame: Math.max(0, frame - 188),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Mano entrando desde la derecha con la barrita de azufre (~frame 305 "te pasan una barrita de azufre")
  const handEnter = spring({
    frame: Math.max(0, frame - 304),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  // Pequeño temblor de molestia en el cuello
  const painWiggle = Math.sin(frame * 0.24) * 3;
  const neckPulse = 0.68 + Math.sin(frame * 0.16) * 0.25;
  const sulfurFloat = Math.sin(frame * 0.12) * 5;

  return (
    <CrossSectionStage
      subtitles={AZUFRE_SUBTITLES.scene1LivingHook}
      durationInFrames={durationInFrames}
    >
      {/* Escenario living en corte transversal con ventana nocturna y lámpara cálida */}
      <LivingCrossSectionBackdrop
        coldDraftOpacity={0.78}
        windPhase={frame * 0.1}
        warmLampIntensity={1}
      />

      {/* Personaje sentado en el sillón agarrándose el cuello */}
      <div
        style={{
          position: "absolute",
          left: 195,
          top: 390,
          transform: `translateY(${interpolate(charEnter, [0, 1], [36, 0])}px) rotate(${painWiggle * 0.35}deg)`,
          opacity: charEnter,
        }}
      >
        <RoundedCharacterSvg
          mood="pain"
          neckGlowColor={AZUFRE_PALETTE.coralHeat}
          neckGlowOpacity={neckPulse}
        />
      </div>

      {/* Globo de diálogo "¡Me agarró aire! 😣" */}
      <div
        style={{
          position: "absolute",
          left: 390,
          top: 230,
          transform: `scale(${interpolate(bubblePop, [0, 1], [0.4, 1])}) translateY(${interpolate(bubblePop, [0, 1], [24, 0])}px)`,
          opacity: bubblePop,
          transformOrigin: "bottom left",
        }}
      >
        <div
          style={{
            backgroundColor: "#FFF9F0",
            borderRadius: 34,
            padding: "22px 34px",
            border: `5px solid ${AZUFRE_PALETTE.coralHeat}`,
            boxShadow:
              "0 18px 38px rgba(0, 0, 0, 0.38), 0 0 24px rgba(255, 107, 74, 0.35)",
            position: "relative",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 40,
              fontWeight: 900,
              color: "#1E293B",
              whiteSpace: "nowrap",
            }}
          >
            ¡Me agarró aire! 😣
          </span>
          {/* Colita del globo */}
          <div
            style={{
              position: "absolute",
              bottom: -18,
              left: 42,
              width: 28,
              height: 28,
              backgroundColor: "#FFF9F0",
              borderRight: `5px solid ${AZUFRE_PALETTE.coralHeat}`,
              borderBottom: `5px solid ${AZUFRE_PALETTE.coralHeat}`,
              transform: "rotate(45deg)",
            }}
          />
        </div>
      </div>

      {/* Mano entrando desde la derecha sosteniendo la barrita de azufre amarilla */}
      <div
        style={{
          position: "absolute",
          right: -20,
          top: 470,
          transform: `translateX(${interpolate(handEnter, [0, 1], [420, -45])}px) translateY(${sulfurFloat}px) rotate(-14deg)`,
          opacity: handEnter,
          display: "flex",
          alignItems: "center",
        }}
      >
        <div style={{ position: "relative", width: 420, height: 180 }}>
          {/* Barrita de azufre brillante */}
          <div style={{ position: "absolute", left: 0, top: 44 }}>
            <SulfurBarSvg width={250} height={86} splitProgress={0} />
          </div>

          {/* Mano y antebrazo minimalista sosteniéndola */}
          <svg
            width={240}
            height={160}
            viewBox="0 0 240 160"
            fill="none"
            style={{ position: "absolute", right: 0, top: 10 }}
          >
            {/* Manga cálida */}
            <rect
              x={110}
              y={42}
              width={150}
              height={76}
              rx={38}
              fill="#F59E0B"
              stroke="#1E293B"
              strokeWidth={6}
            />
            {/* Mano redondeada */}
            <circle
              cx={98}
              cy={80}
              r={44}
              fill="#FBD5B5"
              stroke="#1E293B"
              strokeWidth={6}
            />
            {/* Dedo pulgar arriba */}
            <ellipse
              cx={72}
              cy={56}
              rx={24}
              ry={14}
              fill="#F3BD92"
              stroke="#1E293B"
              strokeWidth={5}
            />
          </svg>

          {/* Etiqueta flotante de la barrita */}
          <div
            style={{
              position: "absolute",
              left: 16,
              top: -24,
              backgroundColor: "rgba(15, 23, 42, 0.88)",
              border: `3px solid ${AZUFRE_PALETTE.sulfurYellow}`,
              borderRadius: 999,
              padding: "8px 22px",
              boxShadow: "0 0 22px rgba(251, 191, 36, 0.45)",
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 26,
                fontWeight: 800,
                color: AZUFRE_PALETTE.sulfurLight,
                whiteSpace: "nowrap",
              }}
            >
              Barrita de azufre ✨
            </span>
          </div>
        </div>
      </div>
    </CrossSectionStage>
  );
};
