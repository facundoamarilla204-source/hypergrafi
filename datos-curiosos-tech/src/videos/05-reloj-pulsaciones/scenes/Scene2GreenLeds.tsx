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
import { SmartwatchBackLedsSvg } from "../svg/PulseWatchIllustrations";

export const Scene2GreenLeds: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PULSE_WATCH_SCENES.scene2GreenLeds;

  // Entrada con pequeño giro suave del reloj mostrando su parte trasera
  const flipEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Encendido de los 2 LEDs verdes brillantes en frame 42
  const ledPower = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 108),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const beamPulse = 0.5 + Math.sin(frame * 0.16) * 0.5;
  const watchRotate = interpolate(flipEnter, [0, 1], [-12, 0]);
  const watchScaleY = interpolate(flipEnter, [0, 1], [0.45, 1]);

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Ilustración central: parte trasera del reloj + 2 LEDs verdes + haz sobre piel */}
        <div
          style={{
            position: "absolute",
            left: 540 - 430,
            top: 470,
            transform: `scale(${interpolate(flipEnter, [0, 1], [0.82, 1])}) scaleY(${watchScaleY}) rotate(${watchRotate}deg)`,
            transformOrigin: "center 32%",
            opacity: flipEnter,
            zIndex: 8,
          }}
        >
          <SmartwatchBackLedsSvg
            ledPower={ledPower}
            beamPulse={beamPulse}
            width={860}
          />
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1350,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="La luz atraviesa la piel hasta los vasos sanguíneos"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Usa"
        highlight="luces LED verdes"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
