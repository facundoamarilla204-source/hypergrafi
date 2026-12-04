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
import {
  FriendlyBadgePill,
  FriendlyPhoneSvg,
} from "../../01-face-id/svg/FriendlyIllustrations";
import { GPS_SCENES } from "../script";
import { FriendlySatelliteSvg } from "../svg/GpsIllustrations";

export const Scene4TimeDistance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = GPS_SCENES.scene4TimeDistance;

  const actorsPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Pulso luminoso coral viajando del satélite al celular (repite suavemente)
  const firstTrip = interpolate(frame, [30, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const repeatTrip =
    frame > 130 ? ((frame - 130) % 90) / 90 : firstTrip;
  const pulseProgress = frame <= 130 ? firstTrip : repeatTrip;

  const pulseY = interpolate(pulseProgress, [0, 1], [635, 1020]);
  const dashScroll = -(frame * 2.2) % 28;

  // Aparición escalonada de la tarjeta de fórmula
  const cardPop = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: FRIENDLY_SPRING.pop,
  });
  const step1Pop = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const step2Pop = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const resultPop = spring({
    frame: Math.max(0, frame - 128),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={26}
      >
        {/* Columna izquierda: Satélite arriba -> línea punteada + pulso coral -> Celular abajo */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          fill="none"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Línea punteada vertical entre satélite (x=250, y=625) y celular (x=250, y=1030) */}
          <line
            x1={250}
            y1={625}
            x2={250}
            y2={1030}
            stroke="#94A3B8"
            strokeWidth={7}
            strokeDasharray="14 14"
            strokeDashoffset={dashScroll}
            strokeLinecap="round"
            opacity={actorsPop}
          />

          {/* Pulso luminoso coral viajando */}
          {frame >= 28 ? (
            <g>
              <circle
                cx={250}
                cy={pulseY}
                r={36}
                fill={FRIENDLY_COLORS.coral}
                opacity={0.22}
              />
              <circle
                cx={250}
                cy={pulseY}
                r={22}
                fill={FRIENDLY_COLORS.coral}
                opacity={0.45}
              />
              <circle
                cx={250}
                cy={pulseY}
                r={13}
                fill={FRIENDLY_COLORS.coral}
                stroke="#FFFFFF"
                strokeWidth={4}
              />
            </g>
          ) : null}
        </svg>

        {/* Satélite arriba izquierda */}
        <div
          style={{
            position: "absolute",
            left: 250 - 115,
            top: 470,
            transform: `scale(${interpolate(actorsPop, [0, 1], [0.6, 1])})`,
            opacity: actorsPop,
            zIndex: 8,
          }}
        >
          <FriendlySatelliteSvg
            size={230}
            tiltDeg={-6}
            accentColor={FRIENDLY_COLORS.coral}
          />
        </div>

        {/* Celular abajo izquierda */}
        <div
          style={{
            position: "absolute",
            left: 250 - 80,
            top: 1015,
            transform: `scale(${interpolate(actorsPop, [0, 1], [0.6, 1])})`,
            opacity: actorsPop,
            zIndex: 8,
          }}
        >
          <FriendlyPhoneSvg mood="scanning" width={160} height={282} />
        </div>

        {/* Tarjeta limpia tipo fórmula simple a la derecha */}
        <div
          style={{
            position: "absolute",
            top: 525,
            left: 420,
            right: 76,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            borderRadius: 38,
            padding: "36px 32px",
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            transform: `scale(${interpolate(cardPop, [0, 1], [0.8, 1])})`,
            opacity: cardPop,
            zIndex: 10,
          }}
        >
          {/* Elemento 1: Tiempo de viaje ⚡ */}
          <div
            style={{
              width: "100%",
              padding: "20px 24px",
              borderRadius: 24,
              backgroundColor: "#FFF1F2",
              border: `4px solid ${FRIENDLY_COLORS.coral}`,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
              color: FRIENDLY_COLORS.textNavy,
              textAlign: "center",
              transform: `scale(${interpolate(step1Pop, [0, 1], [0.75, 1])})`,
              opacity: step1Pop,
            }}
          >
            Tiempo de viaje ⚡
          </div>

          {/* Signo + */}
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: "50%",
              backgroundColor: "#F1F5F9",
              border: "4px solid #1E293B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 36,
              fontWeight: 900,
              color: FRIENDLY_COLORS.textNavy,
              opacity: step2Pop,
            }}
          >
            +
          </div>

          {/* Elemento 2: Velocidad de la luz */}
          <div
            style={{
              width: "100%",
              padding: "20px 24px",
              borderRadius: 24,
              backgroundColor: "#FFFBEB",
              border: `4px solid ${FRIENDLY_COLORS.yellow}`,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
              color: FRIENDLY_COLORS.textNavy,
              textAlign: "center",
              transform: `scale(${interpolate(step2Pop, [0, 1], [0.75, 1])})`,
              opacity: step2Pop,
            }}
          >
            Velocidad de la luz
          </div>

          {/* Signo = */}
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: "50%",
              backgroundColor: FRIENDLY_COLORS.skyBlue,
              border: "4px solid #1E293B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 36,
              fontWeight: 900,
              color: "#FFFFFF",
              opacity: resultPop,
            }}
          >
            =
          </div>

          {/* Resultado en azul */}
          <div
            style={{
              width: "100%",
              padding: "24px 22px",
              borderRadius: 26,
              backgroundColor: FRIENDLY_COLORS.skyBlue,
              border: "5px solid #1E293B",
              boxShadow: "0 12px 24px rgba(59, 130, 246, 0.25)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              transform: `scale(${interpolate(resultPop, [0, 1], [0.7, 1])})`,
              opacity: resultPop,
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 34,
                fontWeight: 900,
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              Distancia exacta
            </span>
            <span
              style={{
                padding: "6px 18px",
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.22)",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 27,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              (ej. 20.200 km)
            </span>
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1355,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
          }}
        >
          <FriendlyBadgePill
            text="Más demora = el satélite está más lejos"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Mide"
        highlight="cuánto tarda"
        suffix="la señal"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
