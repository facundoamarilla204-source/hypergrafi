import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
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
import { FACE_ID_SCENES } from "../script";
import {
  ConfettiBurstSvg,
  FriendlyBadgePill,
  FriendlyFaceSvg,
  FriendlyLockSvg,
} from "../svg/FriendlyIllustrations";

export const Scene5Unlock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = FACE_ID_SCENES.scene5Unlock;

  const cardPop = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // El candado salta y se abre con rebote alegre
  const unlockProgress = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const lockJumpY = interpolate(unlockProgress, [0, 0.5, 1], [0, -26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const checkPop = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const confettiProgress = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.9 },
  });

  // Dos píldoras informativas finales
  const badge1Pop = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const badge2Pop = spring({
    frame: Math.max(0, frame - 76),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const isSmiling = frame >= 24;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        <div
          style={{
            position: "absolute",
            top: 440,
            left: 100,
            right: 100,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
          }}
        >
          {/* Tarjeta blanca súper redondeada con cara sonriente, gran tilde verde y candado abierto */}
          <div
            style={{
              width: "100%",
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 36,
              padding: "46px 44px",
              boxShadow: CARD_SHADOW_LIGHT,
              border: "4px solid #D1FAE5",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 30,
              opacity: cardPop,
              transform: `scale(${interpolate(cardPop, [0, 1], [0.82, 1])})`,
            }}
          >
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FriendlyFaceSvg
                mood={isSmiling ? "happy" : "neutral"}
                size={330}
              />

              <div
                style={{
                  position: "absolute",
                  right: -24,
                  bottom: 10,
                  width: 112,
                  height: 112,
                  borderRadius: "50%",
                  backgroundColor: FRIENDLY_COLORS.mint,
                  border: "7px solid #FFFFFF",
                  boxShadow: "0 14px 28px rgba(16, 185, 129, 0.32)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${interpolate(checkPop, [0, 1], [0.2, 1])})`,
                  opacity: checkPop,
                }}
              >
                <svg width={58} height={58} viewBox="0 0 64 64" fill="none">
                  <path
                    d="M 14 34 L 27 47 L 52 20"
                    stroke="#FFFFFF"
                    strokeWidth={9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 26,
                transform: `translateY(${lockJumpY}px)`,
              }}
            >
              <FriendlyLockSvg unlockProgress={unlockProgress} size={146} />
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span
                  style={{
                    fontFamily: BLUEPRINT_FONTS.sans,
                    fontSize: 44,
                    fontWeight: 900,
                    color: FRIENDLY_COLORS.mint,
                  }}
                >
                  ¡Desbloqueado!
                </span>
                <span
                  style={{
                    fontFamily: BLUEPRINT_FONTS.sans,
                    fontSize: 28,
                    fontWeight: 700,
                    color: FRIENDLY_COLORS.textMuted,
                  }}
                >
                  Rápido y seguro
                </span>
              </div>
            </div>
          </div>

          {/* Dos píldoras informativas de cierre */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              width: "100%",
            }}
          >
            <div
              style={{
                transform: `scale(${interpolate(badge1Pop, [0, 1], [0.75, 1])})`,
                opacity: badge1Pop,
              }}
            >
              <FriendlyBadgePill
                text="Funciona con lentes o gorra"
                bg={FRIENDLY_COLORS.surfaceWhite}
                textColor={FRIENDLY_COLORS.textNavy}
                borderColor={FRIENDLY_COLORS.skyBlue}
              />
            </div>

            <div
              style={{
                transform: `scale(${interpolate(badge2Pop, [0, 1], [0.75, 1])})`,
                opacity: badge2Pop,
              }}
            >
              <FriendlyBadgePill
                text="Error: 1 en 1.000.000"
                bg={FRIENDLY_COLORS.mint}
                textColor="#FFFFFF"
              />
            </div>
          </div>
        </div>

        {/* Confeti y estrellitas geométricas */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}
        >
          <ConfettiBurstSvg progress={confettiProgress} cx={540} cy={780} />
        </svg>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¡Listo! En"
        highlight="0.2 segundos"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
