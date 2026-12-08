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

export const Scene4MagneticInkThread: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CAJERO_BILLETE_SCENES.scene4MagneticInkThread;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Cabezal lector magnético se desliza sobre el billete hasta detenerse sobre el hilo de seguridad
  const headX = interpolate(frame, [28, 175], [140, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Intensidad de lectura cuando pasa sobre tinta magnética (zona izquierda) e hilo metálico (derecha)
  const magneticInkGlow = interpolate(frame, [40, 82, 130], [0, 1, 0.75], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const threadGlow = interpolate(frame, [130, 172], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Progreso de dibujo de la onda magnética en pantalla
  const waveProgress = interpolate(frame, [45, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const signalBadgePop = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 220),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Generación determinista de puntos de la onda magnética (con picos fuertes en tinta e hilo)
  const totalPoints = 48;
  const visiblePoints = Math.max(2, Math.round(totalPoints * waveProgress));
  const wavePath = Array.from({ length: visiblePoints }, (_, i) => {
    const t = i / (totalPoints - 1);
    const x = 32 + t * 776;
    // Dos picos característicos: tinta magnética (t ~ 0.25) e hilo metalizado (t ~ 0.74)
    const peak1 = Math.exp(-Math.pow((t - 0.25) / 0.08, 2)) * 46;
    const peak2 = Math.exp(-Math.pow((t - 0.74) / 0.07, 2)) * 58;
    const ripple = Math.sin(t * 28 + frame * 0.14) * 5;
    const y = 84 - peak1 * Math.cos((t - 0.25) * 32) - peak2 * Math.cos((t - 0.74) * 36) + ripple;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Tarjeta principal: Cabezal magnético + billete + monitor de onda */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 68,
            right: 68,
            height: 710,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "28px 30px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
            overflow: "hidden",
          }}
        >
          {/* Zona superior: Billete + Cabezal lector magnético pasando por encima */}
          <div
            style={{
              position: "relative",
              height: 365,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width={860}
              height={365}
              viewBox="0 0 860 365"
              fill="none"
              style={{ overflow: "visible" }}
            >
              {/* Riel horizontal del cabezal lector */}
              <rect
                x={90}
                y={22}
                width={680}
                height={14}
                rx={7}
                fill={FRIENDLY_COLORS.borderSoft}
              />

              {/* Billete con tinta magnética e hilo de seguridad resaltados */}
              <g transform="translate(135, 118)">
                <BanknoteSvg
                  width={590}
                  height={250}
                  highlightMagneticInk={magneticInkGlow}
                  highlightSecurityThread={threadGlow}
                />
              </g>

              {/* Etiqueta señalando el hilo de seguridad metalizado */}
              <g opacity={interpolate(threadGlow, [0, 1], [0.35, 1])}>
                <rect
                  x={565}
                  y={334}
                  width={220}
                  height={38}
                  rx={19}
                  fill="#FFF1F2"
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth={3}
                />
                <text
                  x={675}
                  y={360}
                  textAnchor="middle"
                  fill={FRIENDLY_COLORS.coral}
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={20}
                  fontWeight={900}
                >
                  Hilo metalizado ⚡
                </text>
              </g>

              {/* Cabezal lector magnético redondeado */}
              <g transform={`translate(${headX}, 10)`}>
                {/* Ondas magnéticas hacia el billete */}
                <path
                  d="M -22 100 Q 0 120 22 100"
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth={4.5}
                  strokeLinecap="round"
                  opacity={0.75}
                />
                <path
                  d="M -34 116 Q 0 140 34 116"
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth={4}
                  strokeLinecap="round"
                  opacity={0.45}
                />

                {/* Cuerpo del cabezal */}
                <rect
                  x={-44}
                  y={0}
                  width={88}
                  height={88}
                  rx={24}
                  fill={FRIENDLY_COLORS.coral}
                  stroke={FRIENDLY_COLORS.textNavy}
                  strokeWidth={5}
                />
                {/* Ícono de imán U limpio */}
                <path
                  d="M -16 26 V 48 C -16 58 16 58 16 48 V 26"
                  stroke="#FFF9F0"
                  strokeWidth={8}
                  strokeLinecap="round"
                  fill="none"
                />
                <rect x={-20} y={20} width={10} height={10} rx={3} fill={FRIENDLY_COLORS.yellow} />
                <rect x={10} y={20} width={10} height={10} rx={3} fill={FRIENDLY_COLORS.yellow} />
              </g>
            </svg>
          </div>

          {/* Pantalla limpia con la onda magnética detectada */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.bgNight,
              borderRadius: 30,
              border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
              padding: "18px 22px 22px 22px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 22,
                  fontWeight: 800,
                  color: FRIENDLY_COLORS.textNightMuted,
                }}
              >
                Lector magnético
              </span>

              <div
                style={{
                  backgroundColor: FRIENDLY_COLORS.coral,
                  color: "#FFFFFF",
                  padding: "8px 22px",
                  borderRadius: 999,
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 23,
                  fontWeight: 900,
                  transform: `scale(${interpolate(signalBadgePop, [0, 1], [0.5, 1])})`,
                  opacity: signalBadgePop,
                }}
              >
                Señal magnética detectada 🧲
              </div>
            </div>

            <svg
              width={840}
              height={152}
              viewBox="0 0 840 152"
              fill="none"
              style={{ width: "100%", height: 145 }}
            >
              {/* Línea base punteada */}
              <line
                x1={24}
                y1={84}
                x2={816}
                y2={84}
                stroke={FRIENDLY_COLORS.borderNight}
                strokeWidth={3}
                strokeDasharray="10 10"
              />
              {/* Onda magnética coral brillante */}
              <path
                d={wavePath}
                stroke={FRIENDLY_COLORS.coral}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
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
            text="Los billetes reales usan tintas con partículas metálicas"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Lee la"
        highlight="tinta magnética"
        suffix="real"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
