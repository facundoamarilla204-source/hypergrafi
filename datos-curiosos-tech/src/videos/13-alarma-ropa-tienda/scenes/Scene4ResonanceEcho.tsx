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
import { ALARMA_ROPA_SCENES } from "../script";
import {
  RigidSecurityTagSvg,
  SecurityTowerSvg,
} from "../svg/AlarmaIllustrations";

export const Scene4ResonanceEcho: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ALARMA_ROPA_SCENES.scene4ResonanceEcho;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Etiqueta entra a la zona de ondas azules
  const tagEnter = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Resonancia y emisión del eco coral a partir de frame 105
  const isResonating = frame >= 105;
  const vibrateOffset = isResonating ? Math.sin(frame * 1.15) * 6.5 : 0;

  const echoBadgePop = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 235),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const blueWaveOffset = (frame * 5) % 72;
  const coralWaveOffset = isResonating ? ((frame - 105) * 6.2) % 86 : 0;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.022}
        slideInX={22}
      >
        {/* Diagrama de resonancia y rebote de eco */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 60,
            right: 60,
            height: 825,
            borderRadius: 46,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Ondas azules entrantes desde la izquierda */}
          <svg
            width={340}
            height={440}
            viewBox="0 0 340 440"
            fill="none"
            style={{ position: "absolute", left: 0, top: 185 }}
          >
            {[0, 1, 2, 3].map((i) => {
              const x = -20 + i * 72 + blueWaveOffset;
              const opacity = interpolate(x, [0, 60, 250, 310], [0, 0.85, 0.85, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <path
                  key={i}
                  d={`M ${x} 70 Q ${x + 34} 220 ${x} 370`}
                  stroke={FRIENDLY_COLORS.skyBlue}
                  strokeWidth={8}
                  strokeLinecap="round"
                  opacity={opacity}
                />
              );
            })}
          </svg>

          {/* Badge superior izquierdo: onda entrante */}
          <div
            style={{
              position: "absolute",
              top: 42,
              left: 42,
              backgroundColor: "#DBEAFE",
              color: "#1E40AF",
              padding: "10px 24px",
              borderRadius: 999,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 24,
              fontWeight: 900,
            }}
          >
            Pulso 58 kHz →
          </div>

          {/* Primer plano dinámico del broche en el centro-izquierda */}
          <div
            style={{
              position: "absolute",
              left: 118,
              top: 300,
              transform: `translateY(${interpolate(tagEnter, [0, 1], [90, 0])}px) scale(${interpolate(tagEnter, [0, 1], [0.72, 1])})`,
              opacity: tagEnter,
              zIndex: 12,
            }}
          >
            <RigidSecurityTagSvg
              width={420}
              xrayAmount={1}
              vibrateOffset={vibrateOffset}
              glowCoral={isResonating}
            />
          </div>

          {/* Ondas coral de eco emitidas hacia la antena receptora derecha */}
          {isResonating ? (
            <svg
              width={320}
              height={420}
              viewBox="0 0 320 420"
              fill="none"
              style={{ position: "absolute", left: 505, top: 195, zIndex: 9 }}
            >
              {[0, 1, 2, 3].map((i) => {
                const x = -15 + i * 86 + coralWaveOffset;
                const opacity = interpolate(x, [0, 50, 230, 295], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return (
                  <path
                    key={i}
                    d={`M ${x} 85 Q ${x + 42} 210 ${x} 335`}
                    stroke={FRIENDLY_COLORS.coral}
                    strokeWidth={9}
                    strokeLinecap="round"
                    opacity={opacity}
                  />
                );
              })}
            </svg>
          ) : null}

          {/* Columna receptora a la derecha */}
          <div
            style={{
              position: "absolute",
              right: 36,
              bottom: 130,
              zIndex: 10,
            }}
          >
            <SecurityTowerSvg
              width={118}
              alarmActive={isResonating}
              flashPulse={isResonating ? 0.5 + 0.5 * Math.sin(frame * 0.35) : 0}
              roleLabel="RECEPTORA"
            />
          </div>

          {/* Etiqueta "Eco de resonancia 〰️" */}
          <div
            style={{
              position: "absolute",
              bottom: 46,
              left: "50%",
              transform: `translateX(-50%) scale(${interpolate(echoBadgePop, [0, 1], [0.45, 1])})`,
              opacity: echoBadgePop,
              backgroundColor: FRIENDLY_COLORS.coral,
              color: "#FFFFFF",
              padding: "16px 36px",
              borderRadius: 999,
              border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
              whiteSpace: "nowrap",
              zIndex: 16,
            }}
          >
            Eco de resonancia 〰️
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
            text="Es el mismo principio por el que vibra una copa con la nota justa"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="El metal"
        highlight="vibra y devuelve un eco"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
