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

export const Scene6CartridgeProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TOCADISCOS_VINILO_SCENES.scene6CartridgeProblem;

  const cardEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Zoom suave desde la punta de la aguja (abajo) hacia la cápsula superior
  const focusUp = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const cartridgeBadgePop = spring({
    frame: Math.max(0, frame - 72),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const transformPop = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 190),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const needleVibe = Math.sin(frame * 0.85) * 4;
  const glowPulse = 0.5 + 0.5 * Math.sin(frame * 0.22);

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.022}
        slideInX={0}
      >
        {/* Escenario oscuro con zoom de la aguja hacia la cápsula fonocaptora */}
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
            padding: "36px 36px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            overflow: "hidden",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Halo amarillo sutil sobre la cápsula */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 34%, rgba(251, 191, 36, 0.22), transparent 60%)",
              opacity: focusUp * (0.65 + glowPulse * 0.35),
              pointerEvents: "none",
            }}
          />

          {/* Badge superior "Cápsula fonocaptora 🎛️" */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.yellow,
              color: FRIENDLY_COLORS.textNavy,
              padding: "14px 34px",
              borderRadius: 999,
              border: "5px solid #FFF9F0",
              boxShadow: CARD_SHADOW_DARK,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
              transform: `scale(${interpolate(cartridgeBadgePop, [0, 1], [0.45, 1])})`,
              opacity: cartridgeBadgePop,
              zIndex: 8,
            }}
          >
            Cápsula fonocaptora 🎛️
          </div>

          {/* Ilustración SVG: brazo + cápsula iluminada + varilla + aguja vibrando */}
          <div
            style={{
              transform: `scale(${interpolate(focusUp, [0, 1], [0.92, 1.06])}) translateY(${interpolate(focusUp, [0, 1], [16, -6])}px)`,
              zIndex: 4,
            }}
          >
            <svg
              width={720}
              height={430}
              viewBox="0 0 720 430"
              fill="none"
              style={{ overflow: "visible" }}
            >
              {/* Tubo del brazo entrando por la derecha */}
              <path
                d="M 700 105 H 495"
                stroke="#94A3B8"
                strokeWidth="30"
                strokeLinecap="round"
              />
              <path
                d="M 700 105 H 495"
                stroke="#CBD5E1"
                strokeWidth="12"
                strokeLinecap="round"
              />

              {/* Anillo de destaque pulsante alrededor de la cápsula */}
              <rect
                x="188"
                y="46"
                width="330"
                height="204"
                rx="44"
                stroke={FRIENDLY_COLORS.yellow}
                strokeWidth="6"
                strokeDasharray="16 12"
                opacity={focusUp * (0.5 + glowPulse * 0.5)}
              />

              {/* Cuerpo principal redondeado de la cápsula */}
              <rect
                x="208"
                y="64"
                width="290"
                height="168"
                rx="36"
                fill={FRIENDLY_COLORS.coral}
                stroke="#FFF9F0"
                strokeWidth="7"
              />
              {/* Ventana interior misteriosa con rayo amarillo */}
              <rect
                x="244"
                y="94"
                width="218"
                height="108"
                rx="24"
                fill={FRIENDLY_COLORS.bgNight}
                stroke={FRIENDLY_COLORS.yellow}
                strokeWidth="5"
              />
              {/* Rayo eléctrico central */}
              <path
                d="M 366 112 L 328 154 H 356 L 342 186 L 384 142 H 356 L 366 112 Z"
                fill={FRIENDLY_COLORS.yellow}
              />

              {/* Flecha ascendente indicando que la vibración sube hacia la cápsula */}
              <path
                d="M 136 332 Q 124 246 176 196"
                stroke={FRIENDLY_COLORS.yellow}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="12 10"
                opacity={focusUp}
              />
              <path
                d="M 156 196 L 180 192 L 178 216"
                stroke={FRIENDLY_COLORS.yellow}
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={focusUp}
              />

              {/* Varilla + punta de aguja vibrando abajo */}
              <g transform={`translate(${needleVibe}, 0)`}>
                <line
                  x1="286"
                  y1="232"
                  x2="210"
                  y2="342"
                  stroke="#E2E8F0"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                <polygon
                  points="192,338 228,338 210,388"
                  fill="#BAE6FD"
                  stroke="#FFF9F0"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                {/* Superficie del vinilo */}
                <line
                  x1="80"
                  y1="392"
                  x2="640"
                  y2="392"
                  stroke="#64748B"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          </div>

          {/* Tarjeta de transformación "Movimiento ➔ Electricidad" */}
          <div
            style={{
              width: "100%",
              backgroundColor: FRIENDLY_COLORS.bgNight,
              borderRadius: 32,
              border: `5px solid ${FRIENDLY_COLORS.skyBlue}`,
              padding: "20px 30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 22,
              transform: `scale(${interpolate(transformPop, [0, 1], [0.5, 1])})`,
              opacity: transformPop,
              zIndex: 8,
            }}
          >
            <span
              style={{
                backgroundColor: FRIENDLY_COLORS.coral,
                color: "#FFFFFF",
                padding: "10px 26px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
              }}
            >
              Movimiento 〰️
            </span>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 40,
                fontWeight: 900,
                color: FRIENDLY_COLORS.yellow,
              }}
            >
              ➔
            </span>
            <span
              style={{
                backgroundColor: FRIENDLY_COLORS.skyBlue,
                color: "#FFFFFF",
                padding: "10px 26px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
              }}
            >
              Electricidad ⚡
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
            text="Aquí ocurre el truco electromagnético"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo convierte esa vibración en"
        highlight="sonido fuerte"
        suffix="?"
        accent="yellow"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
