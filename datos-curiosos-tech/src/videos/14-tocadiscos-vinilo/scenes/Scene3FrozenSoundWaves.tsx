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
import {
  BLUEPRINT_FONTS,
  CARD_SHADOW_LIGHT,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { TOCADISCOS_VINILO_SCENES } from "../script";
import { GrooveWaveComparisonSvg } from "../svg/TocadiscosIllustrations";

export const Scene3FrozenSoundWaves: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TOCADISCOS_VINILO_SCENES.scene3FrozenSoundWaves;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Transformación progresiva de la onda superior al relieve tallado abajo
  const carveProgress = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const labelTopPop = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const labelBottomPop = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 180),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={-22}
      >
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 58,
            right: 58,
            height: 830,
            borderRadius: 46,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "36px 36px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Etiqueta superior: Voz e instrumentos */}
          <div
            style={{
              alignSelf: "flex-start",
              backgroundColor: FRIENDLY_COLORS.skyBlue,
              color: "#FFFFFF",
              padding: "12px 28px",
              borderRadius: 999,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 28,
              fontWeight: 900,
              transform: `scale(${interpolate(labelTopPop, [0, 1], [0.5, 1])})`,
              opacity: labelTopPop,
            }}
          >
            Voz e instrumentos 🎵
          </div>

          {/* Diagrama comparativo onda -> relieve */}
          <GrooveWaveComparisonSvg
            width={820}
            phase={frame * 0.08}
            carveProgress={carveProgress}
          />

          {/* Etiqueta inferior: Relieve microscópico */}
          <div
            style={{
              alignSelf: "flex-end",
              backgroundColor: FRIENDLY_COLORS.yellow,
              color: FRIENDLY_COLORS.textNavy,
              padding: "12px 30px",
              borderRadius: 999,
              border: `4px solid ${FRIENDLY_COLORS.textNavy}`,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 28,
              fontWeight: 900,
              transform: `scale(${interpolate(labelBottomPop, [0, 1], [0.5, 1])})`,
              opacity: labelBottomPop,
            }}
          >
            Relieve microscópico
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1365,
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
            text="Cada curva del camino es una nota musical grabada"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Son"
        highlight="ondas de sonido"
        suffix="talladas en el disco"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
