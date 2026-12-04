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
import { PULSE_WATCH_SCENES } from "../script";
import { buildPulseWavePath } from "../svg/PulseWatchIllustrations";

export const Scene4OpticalSensor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PULSE_WATCH_SCENES.scene4OpticalSensor;

  const moduleEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const waveCardEnter = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Progreso de dibujo de la onda de pulso (frames 34 -> 255)
  const waveProgress = interpolate(frame, [34, 255], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const { d: wavePath, peakCoords } = buildPulseWavePath({
    startX: 54,
    endX: 882,
    baseY: 204,
    peakHeight: 112,
    peaks: 4,
    progress: waveProgress,
  });

  // Contador rápido de parpadeos medidos (sube hasta 240/s acompañando la onda)
  const blinkCount = Math.round(
    interpolate(waveProgress, [0, 1], [0, 240], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Parpadeo rápido del LED verde y respuesta del sensor óptico azul
  const ledFlash = 0.45 + Math.abs(Math.sin(frame * 0.35)) * 0.55;
  const photonCycle = (frame % 36) / 36;
  const downPhotonY = interpolate(photonCycle, [0, 0.5], [140, 252], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const upPhotonY = interpolate(photonCycle, [0.5, 1], [252, 140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
        {/* Bloque superior: LED verde + Sensor óptico azul captando rebotes */}
        <div
          style={{
            position: "absolute",
            top: 440,
            left: 68,
            right: 68,
            height: 335,
            borderRadius: 42,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(moduleEnter, [0, 1], [0.86, 1])})`,
            opacity: moduleEnter,
          }}
        >
          <svg width={944} height={335} viewBox="0 0 944 335" fill="none">
            {/* Carcasa superior del módulo del reloj */}
            <rect
              x={168}
              y={24}
              width={608}
              height={118}
              rx={34}
              fill="#1E293B"
            />

            {/* Emisor LED verde (izquierda) */}
            <g>
              <circle
                cx={326}
                cy={83}
                r={36}
                fill={FRIENDLY_COLORS.mint}
                opacity={ledFlash * 0.35}
              />
              <circle
                cx={326}
                cy={83}
                r={24}
                fill={FRIENDLY_COLORS.mint}
                stroke="#FFF9F0"
                strokeWidth={4}
              />
              <text
                x={326}
                y={50}
                textAnchor="middle"
                fill="#D1FAE5"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={19}
                fontWeight={900}
              >
                LED
              </text>
            </g>

            {/* Sensor óptico redondeado (derecha) */}
            <g>
              <rect
                x={574}
                y={52}
                width={88}
                height={62}
                rx={20}
                fill={FRIENDLY_COLORS.skyBlue}
                stroke="#FFF9F0"
                strokeWidth={4}
              />
              <circle cx={618} cy={83} r={16} fill="#0F172A" />
              <circle
                cx={618}
                cy={83}
                r={7}
                fill={FRIENDLY_COLORS.yellow}
                opacity={photonCycle > 0.5 ? 1 : 0.35}
              />
              <text
                x={618}
                y={46}
                textAnchor="middle"
                fill="#DBEAFE"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={19}
                fontWeight={900}
              >
                SENSOR
              </text>
            </g>

            {/* Línea guía de ida (LED -> piel) y vuelta (piel -> Sensor) */}
            <path
              d="M 326 112 L 472 256 L 618 116"
              stroke={FRIENDLY_COLORS.mint}
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="12 12"
              opacity={0.75}
            />

            {/* Fotón verde viajando hacia abajo */}
            {photonCycle <= 0.5 ? (
              <circle
                cx={interpolate(photonCycle, [0, 0.5], [326, 472])}
                cy={downPhotonY}
                r={14}
                fill={FRIENDLY_COLORS.mint}
                stroke="#1E293B"
                strokeWidth={4}
              />
            ) : (
              /* Fotón rebotando hacia el sensor óptico */
              <circle
                cx={interpolate(photonCycle, [0.5, 1], [472, 618])}
                cy={upPhotonY}
                r={14}
                fill={FRIENDLY_COLORS.skyBlue}
                stroke="#1E293B"
                strokeWidth={4}
              />
            )}

            {/* Superficie suave de piel + vaso abajo */}
            <rect
              x={84}
              y={254}
              width={776}
              height={54}
              rx={27}
              fill={FRIENDLY_COLORS.skinBase}
              stroke="#1E293B"
              strokeWidth={5}
            />
            <rect
              x={210}
              y={267}
              width={524}
              height={28}
              rx={14}
              fill={FRIENDLY_COLORS.coral}
            />
          </svg>
        </div>

        {/* Tarjeta inferior: Onda de pulso limpia + destellos en picos + contador rápido */}
        <div
          style={{
            position: "absolute",
            top: 815,
            left: 68,
            right: 68,
            height: 455,
            borderRadius: 42,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(waveCardEnter, [0, 1], [0.86, 1])})`,
            opacity: waveCardEnter,
          }}
        >
          {/* Barra superior con contador rápido */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "24px 36px 0 36px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  backgroundColor: FRIENDLY_COLORS.skyBlue,
                  display: "inline-block",
                }}
              />
              Señal de pulso
            </div>

            <div
              style={{
                padding: "10px 26px",
                borderRadius: 999,
                backgroundColor: FRIENDLY_COLORS.skyBlue,
                color: "#FFFFFF",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                boxShadow: "0 8px 18px rgba(59, 130, 246, 0.28)",
              }}
            >
              {blinkCount} parpadeos/s
            </div>
          </div>

          <svg width={944} height={350} viewBox="0 0 944 350" fill="none">
            {/* Línea base suave */}
            <line
              x1={54}
              y1={204}
              x2={882}
              y2={204}
              stroke="#E2E8F0"
              strokeWidth={4}
              strokeDasharray="10 10"
            />

            {/* Onda de latido dibujándose */}
            {waveProgress > 0.01 ? (
              <path
                d={wavePath}
                stroke={FRIENDLY_COLORS.skyBlue}
                strokeWidth={10}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null}

            {/* Destellos en cada pico alcanzado */}
            {peakCoords.map((peak, idx) => {
              const reached = waveProgress >= peak.t;
              if (!reached) return null;
              const age = Math.min(1, (waveProgress - peak.t) / 0.12);
              const burstScale = interpolate(age, [0, 0.5, 1], [0.4, 1.35, 1]);
              const ringOpacity = interpolate(age, [0, 0.3, 1], [0, 0.9, 0]);
              return (
                <g key={idx} transform={`translate(${peak.x}, ${peak.y})`}>
                  <circle
                    cx={0}
                    cy={0}
                    r={interpolate(age, [0, 1], [12, 46])}
                    stroke={FRIENDLY_COLORS.yellow}
                    strokeWidth={5}
                    opacity={ringOpacity}
                  />
                  <g transform={`scale(${burstScale})`}>
                    <circle
                      cx={0}
                      cy={0}
                      r={14}
                      fill={FRIENDLY_COLORS.coral}
                      stroke="#FFF9F0"
                      strokeWidth={4}
                    />
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1350,
            left: 64,
            right: 64,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="Mide cada cambio de luz en milisegundos"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Cuenta"
        highlight="cientos de parpadeos"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
