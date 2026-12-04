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
import { TrackerDiscSvg } from "../svg/AirtagIllustrations";

export const Scene3BluetoothPulse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = AIRTAG_RASTREADOR_SCENES.scene3BluetoothPulse;

  const cardEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const labelPop = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const batteryPop = spring({
    frame: Math.max(0, frame - 205),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 310),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Pulso cada ~2 segundos (120 frames a 60fps), con primer pulso en frame 30
  const pulseCycle = Math.max(0, frame - 30) % 120;
  const wave1 = interpolate(pulseCycle, [0, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wave2 = interpolate(pulseCycle, [18, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wave3 = interpolate(pulseCycle, [36, 112], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const waves = [wave1, wave2, wave3];
  const discBeat =
    frame >= 30
      ? 1 + Math.sin(interpolate(pulseCycle, [0, 20], [0, Math.PI], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })) * 0.06
      : 1;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={-20}
      >
        {/* Tarjeta limpia en primer plano con ondas Bluetooth */}
        <div
          style={{
            position: "absolute",
            top: 460,
            left: 68,
            right: 68,
            height: 680,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
          }}
        >
          <svg width={944} height={680} viewBox="0 0 944 680" fill="none">
            <rect x={0} y={0} width={944} height={680} fill="#F8FAFC" />

            {/* Zona de alcance Bluetooth suave */}
            <circle
              cx={472}
              cy={320}
              r={255}
              fill="rgba(59, 130, 246, 0.05)"
              stroke="rgba(59, 130, 246, 0.16)"
              strokeWidth={3}
              strokeDasharray="10 10"
            />

            {/* Ondas circulares azules suaves de corto alcance */}
            {waves.map((w, idx) => {
              const r = interpolate(w, [0, 1], [95, 275]);
              const op = interpolate(w, [0, 0.2, 1], [0, 0.72, 0]);
              return (
                <circle
                  key={idx}
                  cx={472}
                  cy={320}
                  r={r}
                  stroke={FRIENDLY_COLORS.skyBlue}
                  strokeWidth={7}
                  opacity={op}
                  fill="none"
                />
              );
            })}

            {/* Primer plano limpio del disco rastreador */}
            <g
              transform={`translate(${472 - 115}, ${320 - 115}) scale(${discBeat})`}
              style={{ transformOrigin: "115px 115px" }}
            >
              <TrackerDiscSvg size={230} pulse={wave1 > 0.05 && wave1 < 0.6 ? 1 : 0.2} />
            </g>

            {/* Etiqueta "Señal Bluetooth ID #89A..." */}
            <g
              transform={`translate(222, 42) scale(${interpolate(labelPop, [0, 1], [0.7, 1])})`}
              opacity={labelPop}
              style={{ transformOrigin: "250px 34px" }}
            >
              <rect
                x={0}
                y={0}
                width={500}
                height={68}
                rx={34}
                fill={FRIENDLY_COLORS.skyBlue}
                stroke="#1E293B"
                strokeWidth={5}
              />
              <text
                x={250}
                y={44}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={28}
                fontWeight={900}
              >
                Señal Bluetooth ID #89A...
              </text>
            </g>

            {/* Badge "Consumo mínimo 🔋" */}
            <g
              transform={`translate(292, 576) scale(${interpolate(batteryPop, [0, 1], [0.7, 1])})`}
              opacity={batteryPop}
              style={{ transformOrigin: "180px 32px" }}
            >
              <rect
                x={0}
                y={0}
                width={360}
                height={64}
                rx={32}
                fill={FRIENDLY_COLORS.yellow}
                stroke="#1E293B"
                strokeWidth={5}
              />
              <text
                x={180}
                y={42}
                textAnchor="middle"
                fill={FRIENDLY_COLORS.textNavy}
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={28}
                fontWeight={900}
              >
                Consumo mínimo 🔋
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
            text="No necesita antenas gigantes ni gastar batería"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Emite un"
        highlight="pulso Bluetooth"
        suffix="cada 2 segundos"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
