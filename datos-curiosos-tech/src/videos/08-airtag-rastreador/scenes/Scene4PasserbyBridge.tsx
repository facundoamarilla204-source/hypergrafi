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
import { AIRTAG_RASTREADOR_SCENES } from "../script";
import {
  FriendlyCloudSvg,
  GreenLockSvg,
  TrackerDiscSvg,
} from "../svg/AirtagIllustrations";

export const Scene4PasserbyBridge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = AIRTAG_RASTREADOR_SCENES.scene4PasserbyBridge;

  // Paso 1 (Izquierda): Rastreador -> Celular transeúnte
  const step1Pop = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Flecha 1 -> 2
  const arrow1Grow = interpolate(frame, [95, 135], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Paso 2 (Centro): GPS + Candado verde "Cifrado 🔒"
  const step2Pop = spring({
    frame: Math.max(0, frame - 130),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Flecha 2 -> 3
  const arrow2Grow = interpolate(frame, [225, 265], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Paso 3 (Derecha): Sube a la nube ("100% anónimo")
  const step3Pop = spring({
    frame: Math.max(0, frame - 260),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 350),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const waveLoop = (frame % 48) / 48;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={20}
      >
        {/* Diagrama secuencial claro en 3 pasos conectados por flechas redondeadas */}
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 52,
            right: 52,
            height: 680,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            zIndex: 8,
          }}
        >
          <svg width={976} height={680} viewBox="0 0 976 680" fill="none">
            <rect x={0} y={0} width={976} height={680} fill="#F8FAFC" />

            {/* PASO 1 (Izquierda): Rastreador enviando onda Bluetooth al celular de un transeúnte */}
            <g
              transform={`translate(46, 130) scale(${interpolate(step1Pop, [0, 1], [0.78, 1])})`}
              opacity={step1Pop}
              style={{ transformOrigin: "130px 210px" }}
            >
              <rect
                x={0}
                y={0}
                width={260}
                height={420}
                rx={34}
                fill="#EFF6FF"
                stroke="#1E293B"
                strokeWidth={5}
              />
              {/* Número de paso */}
              <circle cx={42} cy={42} r={22} fill={FRIENDLY_COLORS.skyBlue} />
              <text
                x={42}
                y={50}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={24}
                fontWeight={900}
              >
                1
              </text>

              {/* Rastreador arriba + onda Bluetooth hacia el celular abajo */}
              <g transform="translate(80, 62)">
                <TrackerDiscSvg size={100} pulse={0.7} />
              </g>
              {/* Onda */}
              <path
                d="M 102 184 C 118 198 142 198 158 184"
                stroke={FRIENDLY_COLORS.skyBlue}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={interpolate(waveLoop, [0, 0.5, 1], [0.25, 1, 0.25])}
              />
              <path
                d="M 90 202 C 114 222 146 222 170 202"
                stroke={FRIENDLY_COLORS.skyBlue}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={interpolate(waveLoop, [0, 0.5, 1], [1, 0.3, 1])}
              />

              {/* Celular del transeúnte */}
              <rect
                x={92}
                y={232}
                width={76}
                height={122}
                rx={16}
                fill="#1E293B"
              />
              <rect x={100} y={244} width={60} height={96} rx={10} fill="#CBD5E1" />
              <text
                x={130}
                y={394}
                textAnchor="middle"
                fill="#1E293B"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={22}
                fontWeight={800}
              >
                Detecta señal
              </text>
            </g>

            {/* Flecha redondeada 1 -> 2 */}
            <g opacity={arrow1Grow}>
              <path
                d="M 314 340 L 348 340"
                stroke={FRIENDLY_COLORS.coral}
                strokeWidth={8}
                strokeLinecap="round"
              />
              <path
                d="M 338 328 L 352 340 L 338 352"
                stroke={FRIENDLY_COLORS.coral}
                strokeWidth={8}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>

            {/* PASO 2 (Centro): Suma GPS y pone candado verde ("Cifrado 🔒") */}
            <g
              transform={`translate(358, 130) scale(${interpolate(step2Pop, [0, 1], [0.78, 1])})`}
              opacity={step2Pop}
              style={{ transformOrigin: "130px 210px" }}
            >
              <rect
                x={0}
                y={0}
                width={260}
                height={420}
                rx={34}
                fill="#ECFDF5"
                stroke="#1E293B"
                strokeWidth={5}
              />
              <circle cx={42} cy={42} r={22} fill={FRIENDLY_COLORS.mint} />
              <text
                x={42}
                y={50}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={24}
                fontWeight={900}
              >
                2
              </text>

              {/* Pill "+ GPS" */}
              <rect
                x={58}
                y={96}
                width={144}
                height={52}
                rx={26}
                fill="#FFFFFF"
                stroke={FRIENDLY_COLORS.mint}
                strokeWidth={4}
              />
              <text
                x={130}
                y={130}
                textAnchor="middle"
                fill="#1E293B"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={24}
                fontWeight={900}
              >
                + GPS 📍
              </text>

              {/* Candado verde */}
              <g transform="translate(82, 178)">
                <GreenLockSvg size={96} />
              </g>

              {/* Etiqueta "Cifrado 🔒" */}
              <rect
                x={40}
                y={316}
                width={180}
                height={52}
                rx={26}
                fill={FRIENDLY_COLORS.mint}
              />
              <text
                x={130}
                y={350}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={24}
                fontWeight={900}
              >
                Cifrado 🔒
              </text>
            </g>

            {/* Flecha redondeada 2 -> 3 */}
            <g opacity={arrow2Grow}>
              <path
                d="M 626 340 L 660 340"
                stroke={FRIENDLY_COLORS.coral}
                strokeWidth={8}
                strokeLinecap="round"
              />
              <path
                d="M 650 328 L 664 340 L 650 352"
                stroke={FRIENDLY_COLORS.coral}
                strokeWidth={8}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>

            {/* PASO 3 (Derecha): Sube a la nube sin mostrar nada ("100% anónimo") */}
            <g
              transform={`translate(670, 130) scale(${interpolate(step3Pop, [0, 1], [0.78, 1])})`}
              opacity={step3Pop}
              style={{ transformOrigin: "130px 210px" }}
            >
              <rect
                x={0}
                y={0}
                width={260}
                height={420}
                rx={34}
                fill="#FFF7ED"
                stroke="#1E293B"
                strokeWidth={5}
              />
              <circle cx={42} cy={42} r={22} fill={FRIENDLY_COLORS.coral} />
              <text
                x={42}
                y={50}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={24}
                fontWeight={900}
              >
                3
              </text>

              {/* Nube amigable */}
              <g transform="translate(36, 94)">
                <FriendlyCloudSvg
                  width={188}
                  accentColor={FRIENDLY_COLORS.coral}
                  label="Nube"
                />
              </g>

              {/* Celular sin notificaciones (pantalla limpia) */}
              <rect
                x={92}
                y={236}
                width={76}
                height={102}
                rx={14}
                fill="#1E293B"
              />
              <rect x={100} y={246} width={60} height={80} rx={8} fill="#F1F5F9" />
              <text
                x={130}
                y={292}
                textAnchor="middle"
                fill="#64748B"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={16}
                fontWeight={800}
              >
                Sin aviso
              </text>

              {/* Etiqueta "100% anónimo" */}
              <rect
                x={30}
                y={352}
                width={200}
                height={48}
                rx={24}
                fill="#1E293B"
              />
              <text
                x={130}
                y={384}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={22}
                fontWeight={900}
              >
                100% anónimo
              </text>
            </g>
          </svg>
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
            text="El dueño del otro teléfono ni se entera ni ve tu objeto"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Un teléfono vecino"
        highlight="lo sube a la nube"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
