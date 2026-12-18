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

export const Scene9WhyStillBeeps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ALARMA_ROPA_SCENES.scene9WhyStillBeeps;

  const leftCardPop = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const rightCardPop = spring({
    frame: Math.max(0, frame - 85),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.28);

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={20}
      >
        {/* Dos tarjetas explicativas claras lado a lado */}
        <div
          style={{
            position: "absolute",
            top: 475,
            left: 56,
            right: 56,
            height: 810,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 28,
          }}
        >
          {/* Tarjeta 1: Etiqueta cosida adentro */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 42,
              border: `6px solid ${FRIENDLY_COLORS.coral}`,
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "32px 26px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `translateY(${interpolate(leftCardPop, [0, 1], [48, 0])}px) scale(${interpolate(leftCardPop, [0, 1], [0.84, 1])})`,
              opacity: leftCardPop,
            }}
          >
            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.coral,
                color: "#FFFFFF",
                padding: "12px 22px",
                borderRadius: 24,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 27,
                fontWeight: 900,
                textAlign: "center",
                lineHeight: 1.2,
              }}
            >
              1. Etiqueta cosida adentro 🧥
            </div>

            {/* Ilustración de campera con etiqueta oculta en costura/bolsillo */}
            <svg width={290} height={310} viewBox="0 0 290 310" fill="none">
              {/* Campera redondeada */}
              <path
                d="M 88 38 L 145 58 L 202 38 L 258 92 L 236 146 L 210 132 V 274 H 80 V 132 L 54 146 L 32 92 Z"
                fill={FRIENDLY_COLORS.skyBlue}
                stroke={FRIENDLY_COLORS.textNavy}
                strokeWidth={7}
                strokeLinejoin="round"
              />
              {/* Cierre central */}
              <line x1={145} y1={58} x2={145} y2={274} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={5} />
              {/* Costura / bolsillo interior resaltado */}
              <rect
                x={158}
                y={168}
                width={42}
                height={54}
                rx={10}
                fill="#FFF9F0"
                stroke={FRIENDLY_COLORS.coral}
                strokeWidth={4.5}
                strokeDasharray="6 4"
              />
              {/* Etiqueta oculta pulsando en coral */}
              <circle
                cx={179}
                cy={195}
                r={20 + pulse * 10}
                fill={FRIENDLY_COLORS.coral}
                opacity={0.28}
              />
              <rect
                x={168}
                y={180}
                width={22}
                height={30}
                rx={5}
                fill={FRIENDLY_COLORS.coral}
                stroke={FRIENDLY_COLORS.textNavy}
                strokeWidth={3}
              />
              <circle cx={179} cy={195} r={4} fill="#FFFFFF" />
            </svg>

            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
                lineHeight: 1.28,
                textAlign: "center",
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Una segunda etiqueta escondida en el bolsillo o costura
            </span>
          </div>

          {/* Tarjeta 2: Lejos del escáner */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 42,
              border: `6px solid ${FRIENDLY_COLORS.yellow}`,
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "32px 26px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `translateY(${interpolate(rightCardPop, [0, 1], [48, 0])}px) scale(${interpolate(rightCardPop, [0, 1], [0.84, 1])})`,
              opacity: rightCardPop,
            }}
          >
            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.yellow,
                color: FRIENDLY_COLORS.textNavy,
                padding: "12px 22px",
                borderRadius: 24,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 27,
                fontWeight: 900,
                textAlign: "center",
                lineHeight: 1.2,
              }}
            >
              2. Lejos del escáner 📏
            </div>

            {/* Ilustración de caja pasando demasiado alto sobre la almohadilla */}
            <svg width={290} height={310} viewBox="0 0 290 310" fill="none">
              {/* Producto arriba (demasiado alto) */}
              <g transform={`translate(0, ${-8 + Math.sin(frame * 0.14) * 6})`}>
                <rect
                  x={70}
                  y={32}
                  width={150}
                  height={92}
                  rx={20}
                  fill="#FFFBEB"
                  stroke={FRIENDLY_COLORS.textNavy}
                  strokeWidth={6}
                />
                {/* Pegatina todavía activa */}
                <rect x={122} y={56} width={46} height={46} rx={8} fill="#FFFFFF" stroke={FRIENDLY_COLORS.coral} strokeWidth={4} />
                <circle cx={145} cy={79} r={8} fill={FRIENDLY_COLORS.coral} />
              </g>

              {/* Flecha vertical de distancia demasiado grande */}
              <line
                x1={145}
                y1={134}
                x2={145}
                y2={224}
                stroke={FRIENDLY_COLORS.coral}
                strokeWidth={6}
                strokeDasharray="10 8"
              />
              <rect x={102} y={162} width={86} height={34} rx={17} fill={FRIENDLY_COLORS.coral} />
              <text
                x={145}
                y={185}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={20}
                fontWeight={900}
              >
                LEJOS
              </text>

              {/* Almohadilla abajo */}
              <rect
                x={42}
                y={236}
                width={206}
                height={48}
                rx={16}
                fill={FRIENDLY_COLORS.bgNight}
                stroke={FRIENDLY_COLORS.textNavy}
                strokeWidth={5}
              />
              <circle cx={72} cy={260} r={8} fill={FRIENDLY_COLORS.yellow} />
              <rect x={92} y={253} width={128} height={14} rx={7} fill="#475569" />
            </svg>

            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
                lineHeight: 1.28,
                textAlign: "center",
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              El producto pasó rápido sin tocar la almohadilla
            </span>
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
            text="No es magia: simplemente quedó una antena activa sin tocar"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Por qué"
        highlight="suena igual"
        suffix="aunque ya pagaste?"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
