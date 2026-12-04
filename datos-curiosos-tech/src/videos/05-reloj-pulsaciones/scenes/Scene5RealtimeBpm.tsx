import React from "react";
import {
  AbsoluteFill,
  Easing,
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
import { PULSE_WATCH_SCENES } from "../script";
import {
  RunningShoeIconSvg,
  SmartwatchFrontCardSvg,
} from "../svg/PulseWatchIllustrations";

export const Scene5RealtimeBpm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PULSE_WATCH_SCENES.scene5RealtimeBpm;

  const watchEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const restBadgeEnter = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Cambio suave de "78 BPM • Reposo" a "135 BPM • Entrenando" al hablar de cambios al caminar/entrenar
  const trainingTransition = interpolate(frame, [148, 190], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const trainingBadgePop = spring({
    frame: Math.max(0, frame - 158),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 205),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const isTraining = trainingTransition > 0.5;
  const currentBpm = Math.round(
    interpolate(trainingTransition, [0, 1], [78, 135])
  );

  // Frecuencia de latido sincronizada: más tranquila en reposo, más rápida entrenando
  const beatPeriod = isTraining ? 26 : 46;
  const beatPhase = frame % beatPeriod;
  const heartBump =
    beatPhase < 9
      ? Math.sin((beatPhase / 9) * Math.PI) * (isTraining ? 0.22 : 0.14)
      : 0;
  const heartScale = 1 + heartBump;

  // Rebote suave del ícono de zapatilla al entrenar
  const shoeBounceY = isTraining ? Math.abs(Math.sin(frame * 0.24)) * -10 : 0;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={-18}
      >
        {/* Pantalla frontal del smartwatch */}
        <div
          style={{
            position: "absolute",
            left: 540 - 230,
            top: 445,
            transform: `scale(${interpolate(watchEnter, [0, 1], [0.78, 1])})`,
            opacity: watchEnter,
            zIndex: 8,
          }}
        >
          <SmartwatchFrontCardSvg
            bpm={currentBpm}
            heartScale={heartScale}
            isTraining={isTraining}
            width={460}
          />
        </div>

        {/* Badge de estado sincronizado: "78 BPM • Reposo" -> "135 BPM • Entrenando" + zapatilla */}
        <div
          style={{
            position: "absolute",
            top: 1030,
            left: 64,
            right: 64,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          {!isTraining ? (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 18,
                padding: "22px 42px",
                borderRadius: 999,
                backgroundColor: FRIENDLY_COLORS.mint,
                border: "5px solid #1E293B",
                boxShadow: CARD_SHADOW_LIGHT,
                transform: `scale(${interpolate(restBadgeEnter, [0, 1], [0.65, 1])})`,
                opacity: restBadgeEnter,
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  backgroundColor: "#FFF9F0",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                }}
              >
                78 BPM • Reposo
              </span>
            </div>
          ) : (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 20,
                padding: "16px 40px 16px 26px",
                borderRadius: 999,
                backgroundColor: FRIENDLY_COLORS.coral,
                border: "5px solid #1E293B",
                boxShadow: "0 18px 36px rgba(255, 107, 74, 0.34)",
                transform: `scale(${interpolate(trainingBadgePop, [0, 1], [0.7, 1])})`,
                opacity: trainingBadgePop,
              }}
            >
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: "50%",
                  backgroundColor: "#FFF9F0",
                  border: "4px solid #1E293B",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `translateY(${shoeBounceY}px)`,
                }}
              >
                <RunningShoeIconSvg size={64} />
              </div>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                }}
              >
                135 BPM • Entrenando
              </span>
            </div>
          )}
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1345,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="Todo gracias a un simple juego de luces y sombras"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
            borderColor="#1E293B"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Calcula tus"
        highlight="latidos por minuto"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
