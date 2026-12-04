import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BlueprintBackground,
  BlueprintCamera,
  EditorialHeadline,
} from "../../../components";
import { FRIENDLY_COLORS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { PULSE_WATCH_SCENES } from "../script";
import { SmartwatchOnWristSvg } from "../svg/PulseWatchIllustrations";

export const Scene1WristMystery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PULSE_WATCH_SCENES.scene1WristMystery;

  const watchEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Latido doble natural (~78 BPM => ciclo cada ~46 frames a 60fps)
  const beatCycle = frame % 46;
  const lub =
    beatCycle < 10
      ? Math.sin((beatCycle / 10) * Math.PI) * 0.16
      : 0;
  const dub =
    beatCycle >= 12 && beatCycle < 22
      ? Math.sin(((beatCycle - 12) / 10) * Math.PI) * 0.09
      : 0;
  const heartScale = 1 + lub + dub;
  const pulseGlow = 0.2 + (lub + dub) * 1.4;

  // Anillo suave expansivo en cada latido
  const ringProgress = interpolate(beatCycle, [0, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringOpacity = interpolate(ringProgress, [0, 0.2, 1], [0, 0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Número 78 BPM subiendo y bajando suavemente (77 -> 78 -> 79 -> 78)
  const bpmWave = Math.round(78 + Math.sin(frame * 0.065) * 1);
  const floatY = Math.sin(frame * 0.06) * 8;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.022}
        slideInX={0}
      >
        {/* Anillos suaves de pulso alrededor del reloj */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          fill="none"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <g
            transform={`translate(540, ${885 + floatY})`}
            opacity={watchEnter * ringOpacity}
          >
            <circle
              cx={0}
              cy={0}
              r={interpolate(ringProgress, [0, 1], [175, 315])}
              stroke={FRIENDLY_COLORS.coral}
              strokeWidth={6}
              strokeDasharray="16 14"
            />
          </g>
        </svg>

        {/* Reloj inteligente redondeado sobre muñeca ilustrada limpia */}
        <div
          style={{
            position: "absolute",
            left: 540 - 410,
            top: 600 + floatY,
            transform: `scale(${interpolate(watchEnter, [0, 1], [0.76, 1])}) translateY(${interpolate(watchEnter, [0, 1], [44, 0])}px)`,
            opacity: watchEnter,
            zIndex: 8,
          }}
        >
          <SmartwatchOnWristSvg
            bpm={bpmWave}
            heartScale={heartScale}
            pulseGlow={pulseGlow}
            width={820}
          />
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1350,
            left: 64,
            right: 64,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="Lo calcula en segundos a través de tu piel"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo mide"
        highlight="tu pulso"
        suffix="un reloj?"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
