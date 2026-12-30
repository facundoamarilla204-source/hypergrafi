import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BrandOutroCTA } from "../../../components";
import {
  CartoonStickman,
  RAYOS_PALETTE,
  StormCartoonStage,
} from "../components/StormCartoonStage";
import {
  RAYOS_CTA_START_LOCAL,
  RAYOS_OUTRO_SUBTITLES,
  RAYOS_SCENES,
} from "../script";

/**
 * ESCENA 8 (Párrafo 8):
 * Cielo de tormenta despejándose con pregunta final + cierre reutilizando
 * components/BrandOutroCTA.tsx ("Seguime para más datos").
 */
export const Scene8OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = RAYOS_SCENES.scene8OutroCTA;

  // Nubes abriéndose hacia los costados para despejar el cielo
  const partClouds = interpolate(frame, [0, RAYOS_CTA_START_LOCAL], [0, 320], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const skyGlow = interpolate(frame, [0, RAYOS_CTA_START_LOCAL], [0.2, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: RAYOS_PALETTE.skyTop }}>
      {frame < RAYOS_CTA_START_LOCAL ? (
        <StormCartoonStage
          durationInFrames={RAYOS_CTA_START_LOCAL}
          subtitles={RAYOS_OUTRO_SUBTITLES}
          transitionIn="zoom"
        >
          <svg width={1080} height={1920} viewBox="0 0 1080 1920">
            <defs>
              <linearGradient id="s8ClearingSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F1C3F" />
                <stop offset="52%" stopColor="#1E3F73" />
                <stop offset="82%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
              <radialGradient id="s8SunGlow" cx="50%" cy="62%" r="42%">
                <stop offset="0%" stopColor="rgba(253, 224, 71, 0.58)" />
                <stop offset="55%" stopColor="rgba(56, 189, 248, 0.25)" />
                <stop offset="100%" stopColor="rgba(15, 28, 63, 0)" />
              </radialGradient>
            </defs>

            <rect x={0} y={0} width={1080} height={1920} fill="url(#s8ClearingSky)" />
            <rect
              x={0}
              y={0}
              width={1080}
              height={1920}
              fill="url(#s8SunGlow)"
              opacity={skyGlow}
            />

            {/* Rayos suaves de sol asomando tras la tormenta */}
            <g opacity={skyGlow * 0.45}>
              <polygon points="540,1080 280,380 420,380" fill="#FEF08A" />
              <polygon points="540,1080 660,380 800,380" fill="#FEF08A" />
              <polygon points="540,1080 490,380 590,380" fill="#FFFDF5" />
            </g>

            {/* Nubes apartándose hacia izquierda y derecha */}
            <g transform={`translate(${-partClouds}, 0)`}>
              <path
                d="M -120 460 Q 60 355 240 415 Q 380 340 520 440 L 520 120 L -120 120 Z"
                fill={RAYOS_PALETTE.cloudMid}
                stroke={RAYOS_PALETTE.ink}
                strokeWidth={9}
              />
            </g>
            <g transform={`translate(${partClouds}, 0)`}>
              <path
                d="M 560 440 Q 720 340 880 410 Q 1030 350 1200 460 L 1200 120 L 560 120 Z"
                fill={RAYOS_PALETTE.cloudMid}
                stroke={RAYOS_PALETTE.ink}
                strokeWidth={9}
              />
            </g>

            {/* Colina limpia con el stickman saludando */}
            <path
              d="M -20 1535 Q 540 1445 1100 1535 L 1100 1940 L -20 1940 Z"
              fill="#1E3A5F"
              stroke={RAYOS_PALETTE.ink}
              strokeWidth={10}
            />
            <CartoonStickman
              x={540}
              y={1465}
              scale={1.65}
              pose="wave"
              shirtColor="#F97316"
              frame={frame}
            />
          </svg>
        </StormCartoonStage>
      ) : null}

      <Sequence
        from={RAYOS_CTA_START_LOCAL}
        durationInFrames={sc.durationInFrames - RAYOS_CTA_START_LOCAL}
        name="BrandOutroCTA"
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={sc.durationInFrames - RAYOS_CTA_START_LOCAL}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
