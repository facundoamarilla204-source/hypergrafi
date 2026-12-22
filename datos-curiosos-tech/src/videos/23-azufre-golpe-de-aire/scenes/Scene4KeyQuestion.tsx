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
import { SulfurBarSvg } from "../svg/AzufreIllustrations";

/**
 * Escena 4 (Párrafo 4) — La pregunta clave sobre la barrita.
 * Fondo oscuro limpio dentro del corte transversal con la barrita amarilla
 * flotando en primer plano, una lupa encima y "¿Por qué se parte sola? 🤔".
 */
export const Scene4KeyQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = AZUFRE_SCENES.scene4KeyQuestion;

  const barEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const lensEnter = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const questionPop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Flotación suave de la barra y escaneo orbital de la lupa
  const floatY = Math.sin(frame * 0.08) * 14;
  const lensX = Math.sin(frame * 0.055) * 95;
  const lensY = Math.cos(frame * 0.07) * 26;

  return (
    <CrossSectionStage
      subtitles={AZUFRE_SUBTITLES.scene4KeyQuestion}
      durationInFrames={durationInFrames}
      stageBackground="radial-gradient(circle at 50% 48%, #1E293B 0%, #111827 72%, #0B1120 100%)"
      stageBorderColor="rgba(251, 191, 36, 0.3)"
    >
      {/* Halo ambiental amarillo detrás de la barrita */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "47%",
          width: 620,
          height: 620,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(251, 191, 36, 0.24) 0%, rgba(251, 191, 36, 0.06) 45%, rgba(251, 191, 36, 0) 72%)",
          pointerEvents: "none",
        }}
      />

      {/* Aros sutiles de inspección */}
      <svg
        width={992}
        height={1100}
        viewBox="0 0 992 1100"
        fill="none"
        style={{ position: "absolute", inset: 0 }}
      >
        <circle
          cx={496}
          cy={505}
          r={275}
          stroke="#FBBF24"
          strokeWidth={2}
          strokeDasharray="12 16"
          opacity={0.22}
        />
        <circle
          cx={496}
          cy={505}
          r={350}
          stroke="#38BDF8"
          strokeWidth={2}
          opacity={0.14}
        />
      </svg>

      {/* Barrita de azufre gigante flotando en primer plano */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "47%",
          transform: `translate(-50%, -50%) translateY(${floatY}px) scale(${interpolate(barEnter, [0, 1], [0.55, 1])}) rotate(-7deg)`,
          opacity: barEnter,
        }}
      >
        <SulfurBarSvg
          width={560}
          height={194}
          splitProgress={0}
          showCracks={interpolate(frame, [90, 175], [0, 0.65], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      </div>

      {/* Lupa animada inspeccionando el centro de la barra */}
      <div
        style={{
          position: "absolute",
          left: 496 + lensX - 115,
          top: 430 + lensY - 115,
          transform: `scale(${interpolate(lensEnter, [0, 1], [0.35, 1])})`,
          opacity: lensEnter,
          pointerEvents: "none",
        }}
      >
        <svg
          width={290}
          height={290}
          viewBox="0 0 290 290"
          fill="none"
          style={{
            filter: "drop-shadow(0 18px 34px rgba(0, 0, 0, 0.55))",
          }}
        >
          {/* Mango */}
          <line
            x1={182}
            y1={182}
            x2={256}
            y2={256}
            stroke="#334155"
            strokeWidth={26}
            strokeLinecap="round"
          />
          <line
            x1={182}
            y1={182}
            x2={256}
            y2={256}
            stroke="#64748B"
            strokeWidth={10}
            strokeLinecap="round"
          />
          {/* Lente translúcido */}
          <circle
            cx={118}
            cy={118}
            r={92}
            fill="rgba(56, 189, 248, 0.14)"
            stroke="#E2E8F0"
            strokeWidth={14}
          />
          <circle
            cx={118}
            cy={118}
            r={78}
            stroke={AZUFRE_PALETTE.cyanCold}
            strokeWidth={3}
            opacity={0.75}
          />
          {/* Brillo de cristal */}
          <path
            d="M 68 78 A 62 62 0 0 1 134 56"
            stroke="#FFFFFF"
            strokeWidth={9}
            strokeLinecap="round"
            opacity={0.75}
          />
        </svg>
      </div>

      {/* Tarjeta pregunta principal "¿Por qué se parte sola? 🤔" */}
      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${interpolate(questionPop, [0, 1], [0.65, 1])}) translateY(${interpolate(questionPop, [0, 1], [32, 0])}px)`,
          opacity: questionPop,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: `5px solid ${AZUFRE_PALETTE.sulfurYellow}`,
            borderRadius: 34,
            padding: "24px 44px",
            boxShadow:
              "0 20px 44px rgba(0,0,0,0.45), 0 0 32px rgba(251, 191, 36, 0.38)",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 44,
              fontWeight: 900,
              color: "#FFF9F0",
            }}
          >
            ¿Por qué se parte sola? 🤔
          </span>
        </div>
      </div>
    </CrossSectionStage>
  );
};
