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
  CARD_SHADOW_DARK,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { TOCADISCOS_VINILO_SCENES } from "../script";
import { FriendlyTurntableSvg } from "../svg/TocadiscosIllustrations";

export const Scene1TurntableHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TOCADISCOS_VINILO_SCENES.scene1TurntableHook;

  const cardEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // El plato gira de forma continua a velocidad agradable (~33 1/3 RPM visual)
  const spinDeg = frame * 2.4;

  // El brazo baja suavemente desde reposo (-18°) hasta apoyar en el vinilo (14°) entre frames 30 y 92
  const armDrop = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });
  const armAngleDeg = interpolate(armDrop, [0, 1], [-18, 14]);

  // Al apoyar la aguja (~frame 88), brotan las notas y ondas amarillas
  const playingProgress = spring({
    frame: Math.max(0, frame - 88),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const badge1Pop = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const badge2Pop = spring({
    frame: Math.max(0, frame - 160),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={0}
      >
        {/* Escenario central oscuro con el tocadiscos */}
        <div
          style={{
            position: "absolute",
            top: 468,
            left: 58,
            right: 58,
            height: 830,
            borderRadius: 48,
            backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
            border: `6px solid ${FRIENDLY_COLORS.borderNight}`,
            boxShadow: CARD_SHADOW_DARK,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "46px 36px 40px 36px",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
            overflow: "hidden",
          }}
        >
          {/* Halo cálido cuando suena la música */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 44%, rgba(251, 191, 36, 0.16), transparent 68%)",
              opacity: playingProgress,
              pointerEvents: "none",
            }}
          />

          {/* Ilustración del tocadiscos minimalista */}
          <div style={{ marginTop: 22, zIndex: 4 }}>
            <FriendlyTurntableSvg
              width={740}
              spinDeg={spinDeg}
              armAngleDeg={armAngleDeg}
              playingProgress={playingProgress}
              pulsePhase={frame * 0.14}
            />
          </div>

          {/* Badges "Sin chips ❌" y "Sin batería ❌" */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              zIndex: 8,
            }}
          >
            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.bgNight,
                color: FRIENDLY_COLORS.textCream,
                padding: "16px 32px",
                borderRadius: 999,
                border: `4px solid ${FRIENDLY_COLORS.coral}`,
                boxShadow: CARD_SHADOW_DARK,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                transform: `scale(${interpolate(badge1Pop, [0, 1], [0.4, 1])}) rotate(-2deg)`,
                opacity: badge1Pop,
              }}
            >
              Sin chips ❌
            </div>

            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.bgNight,
                color: FRIENDLY_COLORS.textCream,
                padding: "16px 32px",
                borderRadius: 999,
                border: `4px solid ${FRIENDLY_COLORS.yellow}`,
                boxShadow: CARD_SHADOW_DARK,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                transform: `scale(${interpolate(badge2Pop, [0, 1], [0.4, 1])}) rotate(2deg)`,
                opacity: badge2Pop,
              }}
            >
              Sin batería ❌
            </div>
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
            text="Toda la canción está grabada físicamente en el disco"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo saca música un"
        highlight="tocadiscos"
        suffix="de un plástico?"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
