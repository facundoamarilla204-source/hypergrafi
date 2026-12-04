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
import {
  FriendlyBadgePill,
  FriendlyPhoneSvg,
} from "../../01-face-id/svg/FriendlyIllustrations";
import { GPS_SCENES } from "../script";
import { FriendlyHeadphonesSvg } from "../svg/GpsIllustrations";

export const Scene2OnlyListens: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = GPS_SCENES.scene2OnlyListens;

  const phonePop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const headphonesPop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Tarjeta izquierda: "No envía señal ❌"
  const sendCardPop = spring({
    frame: Math.max(0, frame - 46),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Cruz coral tachando la flecha hacia arriba
  const crossPop = spring({
    frame: Math.max(0, frame - 74),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Tarjeta derecha: "Solo recibe mensajes ✅"
  const receiveCardPop = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const checkPop = spring({
    frame: Math.max(0, frame - 134),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 170),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Animación continua de ondas suaves bajando
  const wavePhase = (frame % 48) / 48;
  const isBlink = frame % 115 > 109;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={26}
      >
        {/* Comparación visual clara en 2 columnas arriba del celular */}
        <div
          style={{
            position: "absolute",
            top: 445,
            left: 74,
            right: 74,
            display: "flex",
            gap: 28,
            alignItems: "stretch",
            zIndex: 8,
          }}
        >
          {/* Izquierda: Flecha hacia arriba tachada con cruz coral */}
          <div
            style={{
              flex: 1,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 34,
              padding: "28px 20px 26px",
              border: `5px solid ${FRIENDLY_COLORS.coral}`,
              boxShadow: CARD_SHADOW_LIGHT,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              transform: `scale(${interpolate(sendCardPop, [0, 1], [0.76, 1])})`,
              opacity: sendCardPop,
            }}
          >
            <svg width={140} height={140} viewBox="0 0 140 140" fill="none">
              {/* Flecha hacia arriba */}
              <path
                d="M 70 118 V 30"
                stroke="#94A3B8"
                strokeWidth={14}
                strokeLinecap="round"
              />
              <path
                d="M 38 60 L 70 26 L 102 60"
                stroke="#94A3B8"
                strokeWidth={14}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Gran cruz coral encima */}
              <g
                transform={`translate(70, 72) scale(${interpolate(crossPop, [0, 1], [0.1, 1])})`}
                opacity={crossPop}
              >
                <circle
                  cx={0}
                  cy={0}
                  r={46}
                  fill="rgba(255, 107, 74, 0.16)"
                />
                <line
                  x1={-32}
                  y1={-32}
                  x2={32}
                  y2={32}
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth={13}
                  strokeLinecap="round"
                />
                <line
                  x1={32}
                  y1={-32}
                  x2={-32}
                  y2={32}
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth={13}
                  strokeLinecap="round"
                />
              </g>
            </svg>

            <div
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "#FFF1F2",
                color: FRIENDLY_COLORS.coral,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
                textAlign: "center",
              }}
            >
              No envía señal ❌
            </div>
          </div>

          {/* Derecha: Ondas suaves bajando hacia el celular con tilde verde */}
          <div
            style={{
              flex: 1,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 34,
              padding: "28px 20px 26px",
              border: `5px solid ${FRIENDLY_COLORS.mint}`,
              boxShadow: CARD_SHADOW_LIGHT,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              transform: `scale(${interpolate(receiveCardPop, [0, 1], [0.76, 1])})`,
              opacity: receiveCardPop,
            }}
          >
            <svg width={140} height={140} viewBox="0 0 140 140" fill="none">
              {/* 3 ondas suaves bajando */}
              {[0, 1, 2].map((i) => {
                const p = (wavePhase + i / 3) % 1;
                const y = interpolate(p, [0, 1], [18, 92]);
                const op = interpolate(p, [0, 0.2, 0.85, 1], [0, 1, 1, 0]);
                const w = interpolate(p, [0, 1], [44, 18]);
                return (
                  <path
                    key={i}
                    d={`M ${70 - w} ${y} Q 70 ${y + 22} ${70 + w} ${y}`}
                    stroke={FRIENDLY_COLORS.skyBlue}
                    strokeWidth={8}
                    strokeLinecap="round"
                    opacity={op}
                  />
                );
              })}

              {/* Tilde verde menta en esquina */}
              <g
                transform={`translate(104, 102) scale(${interpolate(checkPop, [0, 1], [0.2, 1])})`}
                opacity={checkPop}
              >
                <circle
                  cx={0}
                  cy={0}
                  r={26}
                  fill={FRIENDLY_COLORS.mint}
                  stroke="#FFFFFF"
                  strokeWidth={5}
                />
                <path
                  d="M -11 1 L -3 9 L 12 -8"
                  stroke="#FFFFFF"
                  strokeWidth={6.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </svg>

            <div
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "#ECFDF5",
                color: FRIENDLY_COLORS.mint,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 27,
                fontWeight: 900,
                textAlign: "center",
              }}
            >
              Solo recibe mensajes ✅
            </div>
          </div>
        </div>

        {/* Celular redondeado amigable con auriculares puestos */}
        <div
          style={{
            position: "absolute",
            left: 540 - 118,
            top: 855,
            transform: `scale(${interpolate(phonePop, [0, 1], [0.7, 1])})`,
            opacity: phonePop,
            zIndex: 6,
          }}
        >
          {/* Auriculares abrazando la parte superior del celular */}
          <div
            style={{
              position: "absolute",
              left: -46,
              top: -64,
              transform: `scale(${interpolate(headphonesPop, [0, 1], [0.6, 1])}) translateY(${interpolate(
                headphonesPop,
                [0, 1],
                [-30, 0]
              )}px)`,
              opacity: headphonesPop,
              zIndex: 8,
            }}
          >
            <FriendlyHeadphonesSvg width={328} />
          </div>

          <FriendlyPhoneSvg
            mood="happy"
            blink={isBlink}
            width={236}
            height={416}
          />
        </div>

        {/* Ondas suaves bajando hacia los auriculares desde arriba */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          fill="none"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 5 }}
        >
          {[0, 1].map((idx) => {
            const p = (wavePhase + idx * 0.5) % 1;
            const y = interpolate(p, [0, 1], [740, 825]);
            const op = interpolate(p, [0, 0.25, 0.8, 1], [0, 0.75, 0.75, 0]) * receiveCardPop;
            return (
              <path
                key={idx}
                d={`M ${540 - 52} ${y} Q 540 ${y + 24} ${540 + 52} ${y}`}
                stroke={FRIENDLY_COLORS.skyBlue}
                strokeWidth={7}
                strokeLinecap="round"
                opacity={op}
              />
            );
          })}
        </svg>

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
            text="Por eso el GPS funciona en modo avión"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Tu celular"
        highlight="solo escucha"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
