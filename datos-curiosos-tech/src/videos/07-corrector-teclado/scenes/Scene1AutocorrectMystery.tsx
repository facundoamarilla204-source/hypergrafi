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
import { CORRECTOR_TECLADO_SCENES } from "../script";
import { PhoneAutocorrectSvg } from "../svg/TecladoIllustrations";

export const Scene1AutocorrectMystery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CORRECTOR_TECLADO_SCENES.scene1AutocorrectMystery;

  const phoneEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 285),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Escritura progresiva de "hoal" (frames 45, 72, 99, 126)
  const typedCount =
    frame < 45
      ? 0
      : frame < 72
        ? 1
        : frame < 99
          ? 2
          : frame < 126
            ? 3
            : 4;

  // Corrección automática a "hola" en frame 185 con destello
  const isCorrected = frame >= 185;
  const flashProgress = interpolate(frame, [185, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin(frame * 0.06) * 7;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={0}
      >
        <div
          style={{
            position: "absolute",
            left: 540 - 230,
            top: 465 + floatY,
            transform: `scale(${interpolate(phoneEnter, [0, 1], [0.78, 1])}) translateY(${interpolate(phoneEnter, [0, 1], [40, 0])}px)`,
            opacity: phoneEnter,
            zIndex: 8,
          }}
        >
          <PhoneAutocorrectSvg
            typedCount={typedCount}
            isCorrected={isCorrected}
            flashProgress={flashProgress}
            width={460}
          />
        </div>

        <div
          style={{
            position: "absolute",
            top: 1355,
            left: 54,
            right: 54,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="No es magia: hace cálculos en milésimas de segundo"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo adivina"
        highlight="el teclado"
        suffix="lo que querés decir?"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
