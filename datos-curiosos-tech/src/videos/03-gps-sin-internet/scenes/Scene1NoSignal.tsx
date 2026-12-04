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
  CARD_SHADOW_DARK,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import {
  FriendlyBadgePill,
  FriendlyPhoneSvg,
} from "../../01-face-id/svg/FriendlyIllustrations";
import { GPS_SCENES } from "../script";
import { CrossedStatusPill, LocationPinSvg } from "../svg/GpsIllustrations";

export const Scene1NoSignal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = GPS_SCENES.scene1NoSignal;

  // Entrada del mapa redondeado estilizado
  const mapEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Entrada del celular amigable al centro
  const phonePop = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Aparición del pin azul latiendo
  const pinPop = spring({
    frame: Math.max(0, frame - 44),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Pulso continuo del pin azul
  const pulseCycle = ((Math.max(0, frame - 44)) % 54) / 54;
  const pulseScale = interpolate(pulseCycle, [0, 1], [0.7, 1.95]);
  const pulseOpacity = interpolate(pulseCycle, [0, 0.25, 1], [0.1, 0.9, 0]);
  const pinBobY = Math.sin(frame * 0.1) * 5;

  // Píldoras tachadas "Sin Datos ❌" y "Sin Wi-Fi ❌"
  const pillDataPop = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const pillWifiPop = spring({
    frame: Math.max(0, frame - 102),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Píldora inferior
  const bottomPillPop = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const isBlink = frame % 120 > 113;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.022}
        slideInX={0}
      >
        {/* Mapa redondeado estilizado (montañas y ruta simple) */}
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 84,
            right: 84,
            height: 670,
            borderRadius: 46,
            backgroundColor: "#FFF9F0",
            border: "7px solid #0F172A",
            boxShadow: CARD_SHADOW_DARK,
            overflow: "hidden",
            transform: `scale(${interpolate(mapEnter, [0, 1], [0.82, 1])})`,
            opacity: mapEnter,
          }}
        >
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 912 670"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Base suave de mapa */}
            <rect width={912} height={670} fill="#FEF7EC" />

            {/* Zonas verdes suaves (parques / colinas) */}
            <path
              d="M -20 430 Q 170 310 340 420 T 680 410 T 940 350 V 690 H -20 Z"
              fill="#D1FAE5"
            />
            <circle cx={785} cy={140} r={140} fill="#DBEAFE" opacity={0.85} />
            <circle cx={145} cy={120} r={96} fill="#FFEDD5" opacity={0.9} />

            {/* Montañas estilizadas amigables */}
            <g>
              <path
                d="M 54 345 L 152 205 L 250 345 Z"
                fill={FRIENDLY_COLORS.mint}
                stroke="#1E293B"
                strokeWidth={5.5}
                strokeLinejoin="round"
              />
              <path
                d="M 119 252 L 152 205 L 185 252 L 164 242 L 152 256 L 140 242 Z"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth={4}
                strokeLinejoin="round"
              />
              <path
                d="M 188 345 L 256 248 L 324 345 Z"
                fill="#34D399"
                stroke="#1E293B"
                strokeWidth={5}
                strokeLinejoin="round"
              />
            </g>

            {/* Montaña derecha */}
            <g>
              <path
                d="M 656 320 L 750 186 L 844 320 Z"
                fill={FRIENDLY_COLORS.mint}
                stroke="#1E293B"
                strokeWidth={5.5}
                strokeLinejoin="round"
              />
              <path
                d="M 718 232 L 750 186 L 782 232 L 762 222 L 750 236 L 738 222 Z"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth={4}
                strokeLinejoin="round"
              />
            </g>

            {/* Ruta serpenteante amigable */}
            <path
              d="M -20 565 C 165 550 190 420 355 435 C 520 450 565 560 725 530 C 815 514 865 460 932 455"
              stroke="#1E293B"
              strokeWidth={44}
              strokeLinecap="round"
            />
            <path
              d="M -20 565 C 165 550 190 420 355 435 C 520 450 565 560 725 530 C 815 514 865 460 932 455"
              stroke="#CBD5E1"
              strokeWidth={32}
              strokeLinecap="round"
            />
            <path
              d="M -20 565 C 165 550 190 420 355 435 C 520 450 565 560 725 530 C 815 514 865 460 932 455"
              stroke={FRIENDLY_COLORS.yellow}
              strokeWidth={6}
              strokeDasharray="18 18"
              strokeLinecap="round"
            />

            {/* Puntitos de cuadrícula sutil del mapa */}
            {[160, 320, 480, 640, 800].map((x) => (
              <line
                key={x}
                x1={x}
                y1={0}
                x2={x}
                y2={670}
                stroke="rgba(30, 41, 59, 0.05)"
                strokeWidth={2}
              />
            ))}
          </svg>
        </div>

        {/* Celular amigable en el centro del mapa */}
        <div
          style={{
            position: "absolute",
            left: 540 - 115,
            top: 600,
            transform: `scale(${interpolate(phonePop, [0, 1], [0.6, 1])})`,
            opacity: phonePop,
            zIndex: 6,
          }}
        >
          <FriendlyPhoneSvg
            mood="happy"
            blink={isBlink}
            width={230}
            height={406}
          />
        </div>

        {/* Pin azul latiendo arriba del celular */}
        <div
          style={{
            position: "absolute",
            left: 540 - 58,
            top: 486 + pinBobY,
            transform: `scale(${interpolate(pinPop, [0, 1], [0.1, 1])})`,
            transformOrigin: "center bottom",
            opacity: pinPop,
            zIndex: 10,
          }}
        >
          <LocationPinSvg
            color={FRIENDLY_COLORS.skyBlue}
            size={116}
            pulseScale={pulseScale}
            pulseOpacity={pulseOpacity}
          />
        </div>

        {/* Dos píldoras tachadas en rojo/coral: "Sin Datos ❌" y "Sin Wi-Fi ❌" */}
        <div
          style={{
            position: "absolute",
            top: 1185,
            left: 68,
            right: 68,
            display: "flex",
            justifyContent: "center",
            gap: 28,
            zIndex: 12,
          }}
        >
          <div
            style={{
              transform: `scale(${interpolate(pillDataPop, [0, 1], [0.4, 1])}) rotate(-2deg)`,
              opacity: pillDataPop,
            }}
          >
            <CrossedStatusPill text="Sin Datos ❌" iconType="signal" />
          </div>
          <div
            style={{
              transform: `scale(${interpolate(pillWifiPop, [0, 1], [0.4, 1])}) rotate(2deg)`,
              opacity: pillWifiPop,
            }}
          >
            <CrossedStatusPill text="Sin Wi-Fi ❌" iconType="wifi" />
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
            text="El mapa igual sabe tu ubicación exacta"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo sabe dónde estás"
        highlight="sin internet"
        suffix="?"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
