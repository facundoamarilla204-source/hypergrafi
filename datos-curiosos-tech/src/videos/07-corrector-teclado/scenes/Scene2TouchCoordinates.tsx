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

const KEY_ROW_1 = ["U", "I", "O", "P"];
const KEY_ROW_2 = ["H", "J", "K", "L"];

export const Scene2TouchCoordinates: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CORRECTOR_TECLADO_SCENES.scene2TouchCoordinates;

  const boardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Impacto del dedo entre K y L en el frame 65
  const tapImpact = spring({
    frame: Math.max(0, frame - 65),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Líneas de distancia hacia las teclas vecinas
  const linesGrow = interpolate(frame, [90, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Badge "65% L • 35% K"
  const probBadgePop = spring({
    frame: Math.max(0, frame - 145),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 220),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const radarRing = ((Math.max(0, frame - 65)) % 56) / 56;

  // Coordenadas dentro del SVG (944x560)
  // Fila 2 teclas: H(160), J(368), K(576), L(784) - centros en Y=370
  const tapX = 708; // Más cerca de L (784) que de K (576) -> 65% L, 35% K
  const tapY = 368;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={20}
      >
        {/* Vista ampliada y limpia de teclado móvil minimalista */}
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 68,
            right: 68,
            height: 580,
            borderRadius: 44,
            backgroundColor: "#E2E8F0",
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(boardEnter, [0, 1], [0.86, 1])})`,
            opacity: boardEnter,
            zIndex: 8,
          }}
        >
          <svg width={944} height={580} viewBox="0 0 944 580" fill="none">
            {/* Zona superior con ejes sutiles de coordenadas */}
            <rect x={28} y={24} width={888} height={74} rx={22} fill="#F8FAFC" />
            <text
              x={64}
              y={71}
              fill={FRIENDLY_COLORS.textMuted}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={26}
              fontWeight={800}
            >
              Zona táctil • Coordenadas (X, Y)
            </text>
            <circle cx={855} cy={61} r={14} fill={FRIENDLY_COLORS.skyBlue} />

            {/* Fila 1 de teclas */}
            {KEY_ROW_1.map((letter, idx) => {
              const x = 66 + idx * 208;
              return (
                <g key={letter} transform={`translate(${x}, 126)`}>
                  <rect
                    width={186}
                    height={146}
                    rx={28}
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                    strokeWidth={4}
                  />
                  <text
                    x={93}
                    y={92}
                    textAnchor="middle"
                    fill={FRIENDLY_COLORS.textNavy}
                    fontFamily={BLUEPRINT_FONTS.sans}
                    fontSize={58}
                    fontWeight={900}
                  >
                    {letter}
                  </text>
                </g>
              );
            })}

            {/* Fila 2 de teclas (H, J, K, L) */}
            {KEY_ROW_2.map((letter, idx) => {
              const x = 66 + idx * 208;
              const isK = letter === "K";
              const isL = letter === "L";
              const highlightFill = isL
                ? "#DBEAFE"
                : isK
                  ? "#FEF3C7"
                  : "#FFFFFF";
              const highlightStroke = isL
                ? FRIENDLY_COLORS.skyBlue
                : isK
                  ? FRIENDLY_COLORS.yellow
                  : "#CBD5E1";

              return (
                <g key={letter} transform={`translate(${x}, 296)`}>
                  {/* Área invisible de probabilidad punteada alrededor de K y L */}
                  {(isK || isL) && tapImpact > 0.1 ? (
                    <rect
                      x={-12}
                      y={-12}
                      width={210}
                      height={170}
                      rx={36}
                      stroke={highlightStroke}
                      strokeWidth={4}
                      strokeDasharray="12 10"
                      opacity={tapImpact * 0.85}
                    />
                  ) : null}
                  <rect
                    width={186}
                    height={146}
                    rx={28}
                    fill={tapImpact > 0.2 ? highlightFill : "#FFFFFF"}
                    stroke={tapImpact > 0.2 ? highlightStroke : "#CBD5E1"}
                    strokeWidth={isK || isL ? 5 : 4}
                  />
                  <text
                    x={93}
                    y={92}
                    textAnchor="middle"
                    fill={FRIENDLY_COLORS.textNavy}
                    fontFamily={BLUEPRINT_FONTS.sans}
                    fontSize={58}
                    fontWeight={900}
                  >
                    {letter}
                  </text>
                </g>
              );
            })}

            {/* Líneas de distancia hacia los centros de K (575, 369) y L (783, 369) */}
            {linesGrow > 0.02 ? (
              <g>
                <line
                  x1={tapX}
                  y1={tapY}
                  x2={interpolate(linesGrow, [0, 1], [tapX, 575])}
                  y2={tapY}
                  stroke={FRIENDLY_COLORS.yellow}
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeDasharray="10 10"
                />
                <line
                  x1={tapX}
                  y1={tapY}
                  x2={interpolate(linesGrow, [0, 1], [tapX, 783])}
                  y2={tapY}
                  stroke={FRIENDLY_COLORS.skyBlue}
                  strokeWidth={8}
                  strokeLinecap="round"
                />
              </g>
            ) : null}

            {/* Círculo de impacto azul (#3B82F6) entre K y L */}
            {tapImpact > 0.02 ? (
              <g opacity={tapImpact}>
                <circle
                  cx={tapX}
                  cy={tapY}
                  r={interpolate(radarRing, [0, 1], [26, 92])}
                  stroke={FRIENDLY_COLORS.skyBlue}
                  strokeWidth={5}
                  opacity={interpolate(radarRing, [0, 0.2, 1], [0, 0.75, 0])}
                />
                <circle
                  cx={tapX}
                  cy={tapY}
                  r={34}
                  fill="rgba(59, 130, 246, 0.28)"
                />
                <circle
                  cx={tapX}
                  cy={tapY}
                  r={20}
                  fill={FRIENDLY_COLORS.skyBlue}
                  stroke="#FFFFFF"
                  strokeWidth={5}
                />
              </g>
            ) : null}

            {/* Etiqueta inferior dentro del teclado */}
            <text
              x={472}
              y={522}
              textAnchor="middle"
              fill={FRIENDLY_COLORS.textMuted}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={25}
              fontWeight={800}
            >
              Tocaste más cerca de la L que de la K
            </text>
          </svg>
        </div>

        {/* Pill flotante de probabilidad "65% L • 35% K" */}
        <div
          style={{
            position: "absolute",
            top: 1085,
            left: 140,
            right: 140,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${interpolate(probBadgePop, [0, 1], [0.5, 1])})`,
            opacity: probBadgePop,
            zIndex: 14,
          }}
        >
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 999,
              border: `5px solid ${FRIENDLY_COLORS.skyBlue}`,
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "20px 46px",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 42,
              fontWeight: 900,
              color: FRIENDLY_COLORS.textNavy,
            }}
          >
            <span style={{ color: FRIENDLY_COLORS.skyBlue }}>65% L</span>
            {" • "}
            <span style={{ color: "#D97706" }}>35% K</span>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 1355,
            left: 58,
            right: 58,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="Cada tecla tiene un área invisible de probabilidad"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Mide"
        highlight="dónde cayó"
        suffix="tu dedo"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
