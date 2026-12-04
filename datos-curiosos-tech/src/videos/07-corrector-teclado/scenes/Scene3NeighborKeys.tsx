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
import { CORRECTOR_TECLADO_SCENES } from "../script";

export const Scene3NeighborKeys: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CORRECTOR_TECLADO_SCENES.scene3NeighborKeys;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Intercambio animado de A y L entre los frames 150 y 210
  const swapProgress = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const matchBadgePop = spring({
    frame: Math.max(0, frame - 250),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 340),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Posiciones X de las 4 fichas: h(162), o(332), [A/L](502 <-> 672)
  const aX = interpolate(swapProgress, [0, 1], [502, 672]);
  const aY = -Math.sin(Math.min(1, swapProgress) * Math.PI) * 58;
  const lX = interpolate(swapProgress, [0, 1], [672, 502]);
  const lY = Math.sin(Math.min(1, swapProgress) * Math.PI) * 58;

  const isSwapped = swapProgress > 0.65;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={-20}
      >
        {/* Tarjeta limpia con primer plano de las teclas A y L intercambiándose */}
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 68,
            right: 68,
            height: 560,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.85, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
          }}
        >
          <svg width={944} height={560} viewBox="0 0 944 560" fill="none">
            {/* Etiqueta superior de estado */}
            <rect
              x={292}
              y={38}
              width={360}
              height={50}
              rx={25}
              fill={isSwapped ? "#ECFDF5" : "#FEF3C7"}
            />
            <text
              x={472}
              y={71}
              textAnchor="middle"
              fill={isSwapped ? FRIENDLY_COLORS.mint : "#B45309"}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={26}
              fontWeight={900}
            >
              {isSwapped ? "Orden corregido: h - o - l - a" : "Letras cruzadas: h - o - a - l"}
            </text>

            {/* Flechitas redondeadas de intercambio */}
            <path
              d="M 555 152 C 590 116 645 116 680 152"
              stroke={FRIENDLY_COLORS.yellow}
              strokeWidth={8}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 664 152 L 682 154 L 680 136"
              stroke={FRIENDLY_COLORS.yellow}
              strokeWidth={8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 680 398 C 645 434 590 434 555 398"
              stroke={FRIENDLY_COLORS.skyBlue}
              strokeWidth={8}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 571 398 L 553 396 L 555 414"
              stroke={FRIENDLY_COLORS.skyBlue}
              strokeWidth={8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Teclas fijas: h, o */}
            {[
              { char: "h", x: 162 },
              { char: "o", x: 332 },
            ].map((item) => (
              <g key={item.char} transform={`translate(${item.x}, 205)`}>
                <rect
                  width={136}
                  height={146}
                  rx={28}
                  fill="#F1F5F9"
                  stroke="#CBD5E1"
                  strokeWidth={5}
                />
                <text
                  x={68}
                  y={94}
                  textAnchor="middle"
                  fill={FRIENDLY_COLORS.textNavy}
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={66}
                  fontWeight={900}
                >
                  {item.char}
                </text>
              </g>
            ))}

            {/* Tecla móvil: a */}
            <g transform={`translate(${aX}, ${205 + aY})`}>
              <rect
                width={136}
                height={146}
                rx={28}
                fill={isSwapped ? "#ECFDF5" : "#FFF1ED"}
                stroke={isSwapped ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.coral}
                strokeWidth={6}
              />
              <text
                x={68}
                y={94}
                textAnchor="middle"
                fill={isSwapped ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.coral}
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={66}
                fontWeight={900}
              >
                a
              </text>
            </g>

            {/* Tecla móvil: l */}
            <g transform={`translate(${lX}, ${205 + lY})`}>
              <rect
                width={136}
                height={146}
                rx={28}
                fill={isSwapped ? "#ECFDF5" : "#FEF3C7"}
                stroke={isSwapped ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.yellow}
                strokeWidth={6}
              />
              <text
                x={68}
                y={94}
                textAnchor="middle"
                fill={isSwapped ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.textNavy}
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={66}
                fontWeight={900}
              >
                l
              </text>
            </g>

            {/* Texto guía inferior */}
            <text
              x={472}
              y={506}
              textAnchor="middle"
              fill={FRIENDLY_COLORS.textMuted}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={25}
              fontWeight={800}
            >
              Intercambia letras invertidas en el diccionario
            </text>
          </svg>
        </div>

        {/* Badge verde "Coincidencia del 98% ✅" */}
        <div
          style={{
            position: "absolute",
            top: 1080,
            left: 110,
            right: 110,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${interpolate(matchBadgePop, [0, 1], [0.45, 1])})`,
            opacity: matchBadgePop,
            zIndex: 14,
          }}
        >
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.mint,
              color: "#FFFFFF",
              borderRadius: 999,
              border: "5px solid #1E293B",
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "20px 44px",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 38,
              fontWeight: 900,
            }}
          >
            Coincidencia del 98% ✅
          </div>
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
            text="Sabe qué letras están pegadas y cuáles solemos invertir"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
            borderColor="#1E293B"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Detecta"
        highlight="teclas vecinas"
        suffix="cruzadas"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
