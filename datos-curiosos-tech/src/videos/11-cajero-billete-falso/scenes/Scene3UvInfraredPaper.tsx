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
import { CAJERO_BILLETE_SCENES } from "../script";
import { BanknoteSvg } from "../svg/CajeroIllustrations";

export const Scene3UvInfraredPaper: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CAJERO_BILLETE_SCENES.scene3UvInfraredPaper;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const rulerPop = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Haz de luz UV/violeta-azul barriendo el billete de izquierda a derecha
  const scanX = interpolate(frame, [78, 225], [85, 760], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beamVisible = interpolate(frame, [68, 86, 225, 255], [0, 1, 1, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Aparición progresiva de marcas ocultas UV cuando el haz pasa
  const uvReveal = interpolate(frame, [95, 190], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const uvBadgePop = spring({
    frame: Math.max(0, frame - 175),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 245),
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
        slideInX={22}
      >
        {/* Tarjeta central de primer plano del billete */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 68,
            right: 68,
            height: 705,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "30px 30px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
            overflow: "hidden",
          }}
        >
          {/* Insignia superior con medidas exactas */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: "#FEF3C7",
                color: FRIENDLY_COLORS.textNavy,
                padding: "10px 24px",
                borderRadius: 999,
                border: `3.5px solid ${FRIENDLY_COLORS.yellow}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
                transform: `scale(${interpolate(rulerPop, [0, 1], [0.6, 1])})`,
                opacity: rulerPop,
              }}
            >
              155 × 65 mm 📏
            </div>

            <div
              style={{
                backgroundColor: "#EFF6FF",
                color: "#1D4ED8",
                padding: "10px 22px",
                borderRadius: 999,
                border: `3px solid ${FRIENDLY_COLORS.skyBlue}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 22,
                fontWeight: 900,
              }}
            >
              UV + Infrarrojo
            </div>
          </div>

          {/* Billete en primer plano con reglas geométricas y haz de luz azul/violeta */}
          <div
            style={{
              position: "relative",
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width={860}
              height={430}
              viewBox="0 0 860 430"
              fill="none"
              style={{ overflow: "visible" }}
            >
              <defs>
                <linearGradient id="uv-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity="0" />
                  <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Regla horizontal superior */}
              <g opacity={rulerPop}>
                <line
                  x1={115}
                  y1={54}
                  x2={745}
                  y2={54}
                  stroke={FRIENDLY_COLORS.textNavy}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <line x1={115} y1={40} x2={115} y2={68} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={4} strokeLinecap="round" />
                <line x1={745} y1={40} x2={745} y2={68} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={4} strokeLinecap="round" />
                <rect x={355} y={32} width={150} height={42} rx={14} fill={FRIENDLY_COLORS.yellow} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={3.5} />
                <text
                  x={430}
                  y={61}
                  textAnchor="middle"
                  fill={FRIENDLY_COLORS.textNavy}
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={24}
                  fontWeight={900}
                >
                  155 mm
                </text>
              </g>

              {/* Regla vertical izquierda */}
              <g opacity={rulerPop}>
                <line
                  x1={76}
                  y1={96}
                  x2={76}
                  y2={372}
                  stroke={FRIENDLY_COLORS.textNavy}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <line x1={62} y1={96} x2={90} y2={96} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={4} strokeLinecap="round" />
                <line x1={62} y1={372} x2={90} y2={372} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={4} strokeLinecap="round" />
                <text
                  x={44}
                  y={242}
                  textAnchor="middle"
                  fill={FRIENDLY_COLORS.textNavy}
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={22}
                  fontWeight={900}
                  transform="rotate(-90 44 242)"
                >
                  65 mm
                </text>
              </g>

              {/* Billete grande en primer plano */}
              <g transform="translate(115, 92)">
                <BanknoteSvg
                  width={630}
                  height={300}
                  showUvMarks={uvReveal}
                />
              </g>

              {/* Haz de luz violeta/azul escaneando */}
              {beamVisible > 0.01 ? (
                <g opacity={beamVisible}>
                  <rect
                    x={scanX - 75}
                    y={74}
                    width={150}
                    height={322}
                    rx={24}
                    fill="url(#uv-beam-grad)"
                  />
                  <line
                    x1={scanX}
                    y1={76}
                    x2={scanX}
                    y2={394}
                    stroke={FRIENDLY_COLORS.skyBlue}
                    strokeWidth={6}
                    strokeLinecap="round"
                  />
                  <circle
                    cx={scanX}
                    cy={76}
                    r={11}
                    fill="#8B5CF6"
                    stroke="#FFFFFF"
                    strokeWidth={3.5}
                  />
                </g>
              ) : null}
            </svg>
          </div>

          {/* Insignia inferior dentro de la tarjeta: "Marca de agua + UV ✨" */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              transform: `scale(${interpolate(uvBadgePop, [0, 1], [0.5, 1])})`,
              opacity: uvBadgePop,
            }}
          >
            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.skyBlue,
                color: "#FFFFFF",
                padding: "14px 34px",
                borderRadius: 999,
                border: "4px solid #DBEAFE",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                boxShadow: CARD_SHADOW_LIGHT,
              }}
            >
              Marca de agua + UV ✨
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
            text="El papel común brilla distinto que el algodón de los billetes"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Mide el"
        highlight="papel"
        suffix="con luz invisible"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
