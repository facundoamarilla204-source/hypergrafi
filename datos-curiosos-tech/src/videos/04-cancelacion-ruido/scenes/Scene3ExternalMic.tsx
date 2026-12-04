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
import { ANC_SCENES } from "../script";
import {
  buildSineWavePath,
  FriendlyChipSvg,
} from "../svg/NoiseCancelIllustrations";

export const Scene3ExternalMic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ANC_SCENES.scene3ExternalMic;

  const cupEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const micLabelPop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const chipPop = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Onda de ruido coral entrando desde la izquierda hacia el micrófono externo
  const wavePhase = frame * 0.14;

  // Impulsos viajando desde el micrófono externo (x=420) hacia el chip interno (x=665)
  const pulseCycle = (frame % 36) / 36;
  const micPulseRing = (frame % 42) / 42;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.022}
        slideInX={26}
      >
        {/* Vista ampliada limpia y redondeada de la copa de un auricular */}
        <div
          style={{
            position: "absolute",
            top: 495,
            left: 72,
            right: 72,
            height: 740,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${interpolate(cupEnter, [0, 1], [0.84, 1])})`,
            opacity: cupEnter,
          }}
        >
          <svg
            width={936}
            height={700}
            viewBox="0 0 936 700"
            fill="none"
            style={{ overflow: "visible" }}
          >
            {/* Onda de ruido coral entrando desde la izquierda */}
            <path
              d={buildSineWavePath({
                startX: 20,
                endX: 356,
                centerY: 350,
                amplitude: 48,
                cycles: 2.5,
                phase: -wavePhase,
              })}
              stroke={FRIENDLY_COLORS.coral}
              strokeWidth={10}
              strokeLinecap="round"
            />
            {/* Etiqueta Ruido exterior */}
            <rect
              x={38}
              y={222}
              width={230}
              height={54}
              rx={27}
              fill="#FFF1F2"
              stroke={FRIENDLY_COLORS.coral}
              strokeWidth={4}
            />
            <text
              x={153}
              y={258}
              textAnchor="middle"
              fill={FRIENDLY_COLORS.coral}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={26}
              fontWeight={900}
            >
              Ruido exterior
            </text>

            {/* Sombra suave de la copa ampliada */}
            <rect
              x={392}
              y={94}
              width={484}
              height={534}
              rx={120}
              fill="rgba(30, 41, 59, 0.09)"
            />

            {/* Carcasa exterior redondeada de la copa del auricular */}
            <rect
              x={382}
              y={80}
              width={484}
              height={534}
              rx={120}
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth={8}
            />

            {/* Almohadilla derecha (lado del oído) */}
            <rect
              x={812}
              y={114}
              width={72}
              height={466}
              rx={36}
              fill="#334155"
              stroke="#1E293B"
              strokeWidth={7}
            />

            {/* Cámara interior limpia */}
            <rect
              x={430}
              y={128}
              width={364}
              height={438}
              rx={82}
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth={4.5}
            />

            {/* Cable/pista interna desde micrófono externo hacia el chip */}
            <path
              d="M 416 350 H 612"
              stroke="#CBD5E1"
              strokeWidth={10}
              strokeLinecap="round"
            />
            <path
              d="M 416 350 H 612"
              stroke={FRIENDLY_COLORS.yellow}
              strokeWidth={6}
              strokeDasharray="12 14"
              strokeDashoffset={-(frame * 2.4) % 26}
              strokeLinecap="round"
            />

            {/* Impulsos viajando del micrófono al chip */}
            {[0, 0.5].map((offset, idx) => {
              const p = (pulseCycle + offset) % 1;
              const px = interpolate(p, [0, 1], [428, 608]);
              const op = interpolate(p, [0, 0.15, 0.85, 1], [0, 1, 1, 0]) * chipPop;
              return (
                <g key={idx} opacity={op}>
                  <circle cx={px} cy={350} r={16} fill="rgba(251, 191, 36, 0.35)" />
                  <circle cx={px} cy={350} r={9} fill={FRIENDLY_COLORS.yellow} stroke="#1E293B" strokeWidth={3} />
                </g>
              );
            })}

            {/* Micrófono externo destacado en amarillo en el borde izquierdo de la copa */}
            <g>
              {/* Halo pulsante del micrófono */}
              <circle
                cx={392}
                cy={350}
                r={interpolate(micPulseRing, [0, 1], [32, 68])}
                stroke={FRIENDLY_COLORS.yellow}
                strokeWidth={5}
                opacity={interpolate(micPulseRing, [0, 1], [0.85, 0])}
              />
              <circle
                cx={392}
                cy={350}
                r={36}
                fill={FRIENDLY_COLORS.yellow}
                stroke="#1E293B"
                strokeWidth={6}
              />
              {/* Rejilla de micrófono */}
              <rect x={383} y={334} width={18} height={24} rx={9} fill="#1E293B" />
              <path d="M 378 352 Q 392 368 406 352" stroke="#1E293B" strokeWidth={4} strokeLinecap="round" />
            </g>

            {/* Flecha apuntando a la etiqueta "Micrófono externo" */}
            <g
              transform={`translate(392, 500) scale(${interpolate(micLabelPop, [0, 1], [0.5, 1])})`}
              opacity={micLabelPop}
            >
              <line
                x1={0}
                y1={-106}
                x2={0}
                y2={-38}
                stroke="#1E293B"
                strokeWidth={5}
                strokeDasharray="8 8"
                strokeLinecap="round"
              />
              <rect
                x={-166}
                y={-34}
                width={332}
                height={68}
                rx={34}
                fill={FRIENDLY_COLORS.yellow}
                stroke="#1E293B"
                strokeWidth={5.5}
              />
              <text
                x={0}
                y={10}
                textAnchor="middle"
                fill={FRIENDLY_COLORS.textNavy}
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={29}
                fontWeight={900}
              >
                Micrófono externo
              </text>
            </g>
          </svg>

          {/* Chip interno dentro de la copa */}
          <div
            style={{
              position: "absolute",
              left: 604,
              top: 278,
              transform: `scale(${interpolate(chipPop, [0, 1], [0.45, 1])})`,
              opacity: chipPop,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <FriendlyChipSvg
              size={148}
              label="ANC"
              glow={0.5 + Math.sin(frame * 0.2) * 0.4}
            />
            <div
              style={{
                padding: "6px 18px",
                borderRadius: 999,
                backgroundColor: "#EFF6FF",
                border: `3.5px solid ${FRIENDLY_COLORS.skyBlue}`,
                boxShadow: CARD_SHADOW_LIGHT,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 23,
                fontWeight: 900,
                color: FRIENDLY_COLORS.skyBlue,
                whiteSpace: "nowrap",
              }}
            >
              Chip interno
            </div>
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1350,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
          }}
        >
          <FriendlyBadgePill
            text="Analiza el sonido miles de veces por segundo"
            bg={FRIENDLY_COLORS.textNavy}
            textColor="#FFF9F0"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Un micrófono"
        highlight="escucha afuera"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
