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

/**
 * Escena 3 (Párrafo 3) — Radiografía del cuello: qué es realmente el "aire".
 * Zoom en transparencia al hombro y cuello: ráfaga de aire frío cian (#38BDF8)
 * choca contra el músculo, las fibras musculares se encojen y se ponen coral (#FF6B4A)
 * con la etiqueta "Contractura muscular".
 */
export const Scene3MuscleXray: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = AZUFRE_SCENES.scene3MuscleXray;

  // Etiqueta "Contractura muscular" sincronizada con frame 172
  const labelPop = spring({
    frame: Math.max(0, frame - 170),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Ráfaga fría cian entrando en "del calor al frío" (~frame 305)
  const coldGustProgress = interpolate(frame, [295, 420], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Contracción muscular ("el músculo se defiende tensándose de golpe" ~frame 385)
  const tensionProgress = spring({
    frame: Math.max(0, frame - 385),
    fps,
    config: { damping: 12, stiffness: 190, mass: 0.7 },
  });

  // Intensidad de rojo/coral en las fibras (ya empieza algo tenso, y se dispara con el frío)
  const stressLevel =
    0.35 +
    interpolate(frame, [170, 260], [0, 0.2], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    tensionProgress * 0.45;

  // Escala horizontal de las fibras al encogerse de golpe
  const fiberScaleX = interpolate(tensionProgress, [0, 1], [1, 0.84]);
  const fiberVibration =
    frame >= 385 ? Math.sin(frame * 0.9) * (1 - tensionProgress * 0.5) * 4 : 0;

  return (
    <CrossSectionStage
      subtitles={AZUFRE_SUBTITLES.scene3MuscleXray}
      durationInFrames={durationInFrames}
      stageBackground="radial-gradient(circle at 52% 48%, #1C2B44 0%, #111A2E 68%, #0B1220 100%)"
      stageBorderColor="rgba(56, 189, 248, 0.32)"
    >
      {/* Grilla sutil de radiografía / corte anatómico */}
      <svg
        width={992}
        height={1100}
        viewBox="0 0 992 1100"
        fill="none"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="muscleHotSpot" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={AZUFRE_PALETTE.coralHeat}
              stopOpacity={0.75 * stressLevel}
            />
            <stop
              offset="60%"
              stopColor={AZUFRE_PALETTE.coralHeat}
              stopOpacity={0.2 * stressLevel}
            />
            <stop offset="100%" stopColor={AZUFRE_PALETTE.coralHeat} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="bodySilhouette" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#334155" stopOpacity={0.72} />
            <stop offset="100%" stopColor="#1E293B" stopOpacity={0.85} />
          </linearGradient>
        </defs>

        {/* Líneas de mira radiográfica sutiles */}
        <circle cx={530} cy={560} r={340} stroke="#38BDF8" strokeWidth={2} strokeDasharray="10 14" opacity={0.18} />
        <circle cx={530} cy={560} r={240} stroke="#38BDF8" strokeWidth={2} opacity={0.14} />

        {/* Silueta en corte transversal transparente de cabeza, cuello y hombro */}
        <g transform="translate(80, 90)">
          {/* Cabeza y cuello */}
          <path
            d="M 290 60 C 390 60 450 135 450 245 C 450 325 415 375 395 415 L 405 495 C 495 515 620 555 680 650 L 720 880 L 160 880 L 185 570 C 205 515 245 485 280 465 L 285 380 C 235 340 205 280 205 210 C 205 120 235 60 290 60 Z"
            fill="url(#bodySilhouette)"
            stroke="#64748B"
            strokeWidth={6}
            strokeLinejoin="round"
          />

          {/* Columna cervical sutil (vértebras estilizadas) */}
          {[0, 1, 2, 3, 4].map((v) => (
            <rect
              key={v}
              x={318}
              y={345 + v * 46}
              width={42}
              height={28}
              rx={10}
              fill="#CBD5E1"
              opacity={0.35}
            />
          ))}

          {/* Halo cálido/coral de la contractura en el trapecio */}
          <circle cx={465} cy={540} r={195} fill="url(#muscleHotSpot)" />

          {/* Haz de fibras musculares del cuello y trapecio */}
          <g
            transform={`translate(${465 + fiberVibration}, 540) scale(${fiberScaleX}, ${1 + (1 - fiberScaleX) * 0.55}) translate(-465, -540)`}
            style={{
              filter: `drop-shadow(0 0 ${14 + tensionProgress * 18}px rgba(255, 107, 74, 0.78))`,
            }}
          >
            {/* Contorno del músculo trapecio */}
            <path
              d="M 358 370 C 425 425 520 478 628 566 C 600 622 528 656 440 652 C 388 575 352 475 358 370 Z"
              fill={AZUFRE_PALETTE.coralHeat}
              fillOpacity={0.34 + stressLevel * 0.42}
              stroke={AZUFRE_PALETTE.coralHeat}
              strokeWidth={6}
              strokeLinejoin="round"
            />
            {/* Fibras musculares internas que se tensan/ondulan */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const offset = i * 18;
              const pinch = tensionProgress * 14;
              return (
                <path
                  key={i}
                  d={`M ${368 + i * 6} ${396 + offset} Q ${455 - pinch} ${480 + offset * 0.7} ${588 - i * 16} ${568 + offset * 0.55}`}
                  stroke="#FFF1F2"
                  strokeWidth={5}
                  strokeLinecap="round"
                  fill="none"
                  opacity={0.75}
                />
              );
            })}

            {/* Nudo central de contractura */}
            <circle
              cx={465}
              cy={535}
              r={26 + tensionProgress * 14}
              fill={AZUFRE_PALETTE.coralHeat}
              stroke="#FFF9F0"
              strokeWidth={4}
              opacity={0.85}
            />
          </g>
        </g>

        {/* Ráfaga de aire frío cian (#38BDF8) impactando desde la derecha */}
        <g
          opacity={interpolate(coldGustProgress, [0, 0.15, 1], [0, 1, 0.95])}
          style={{
            filter: `drop-shadow(0 0 18px ${AZUFRE_PALETTE.cyanCold})`,
          }}
        >
          {[0, 1, 2, 3].map((idx) => {
            const y = 410 + idx * 66;
            const xStart = interpolate(coldGustProgress, [0, 1], [1020, 620]);
            const xTip = xStart - 190 - (idx % 2) * 35;
            return (
              <g key={idx}>
                <path
                  d={`M ${xStart} ${y} Q ${(xStart + xTip) / 2} ${y - 26} ${xTip} ${y + 10}`}
                  stroke={AZUFRE_PALETTE.cyanCold}
                  strokeWidth={idx === 1 || idx === 2 ? 9 : 6}
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Punta de flecha de la corriente */}
                <path
                  d={`M ${xTip + 18} ${y - 4} L ${xTip} ${y + 10} L ${xTip + 20} ${y + 22}`}
                  stroke={AZUFRE_PALETTE.cyanCold}
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Pill de aire frío entrando */}
      {frame >= 300 ? (
        <div
          style={{
            position: "absolute",
            right: 54,
            top: 295,
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            border: `4px solid ${AZUFRE_PALETTE.cyanCold}`,
            borderRadius: 999,
            padding: "12px 28px",
            boxShadow: "0 0 26px rgba(56, 189, 248, 0.5)",
            opacity: interpolate(frame, [300, 320], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
              color: AZUFRE_PALETTE.cyanCold,
            }}
          >
            ❄️ Golpe de frío
          </span>
        </div>
      ) : null}

      {/* Etiqueta principal "Contractura muscular" */}
      <div
        style={{
          position: "absolute",
          bottom: 78,
          left: 76,
          right: 76,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${interpolate(labelPop, [0, 1], [0.6, 1])}) translateY(${interpolate(labelPop, [0, 1], [30, 0])}px)`,
          opacity: labelPop,
        }}
      >
        <div
          style={{
            backgroundColor: AZUFRE_PALETTE.coralHeat,
            border: "5px solid #FFF9F0",
            borderRadius: 34,
            padding: "22px 46px",
            boxShadow:
              "0 20px 44px rgba(0,0,0,0.45), 0 0 36px rgba(255, 107, 74, 0.55)",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 44,
              fontWeight: 900,
              color: "#FFF9F0",
              letterSpacing: "0.01em",
            }}
          >
            ⚡ Contractura muscular
          </span>
        </div>
      </div>
    </CrossSectionStage>
  );
};
