import React from "react";
import {
  AbsoluteFill,
  Easing,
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
import {
  ConfettiBurstSvg,
  FriendlyBadgePill,
  FriendlyFaceSvg,
} from "../../01-face-id/svg/FriendlyIllustrations";
import { ANC_SCENES } from "../script";
import {
  BigHeadphonesOverlaySvg,
  buildSineWavePath,
} from "../svg/NoiseCancelIllustrations";

export const Scene5SilenceCancel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ANC_SCENES.scene5SilenceCancel;

  const cardEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Las ondas +1 (izq) y -1 (der) avanzan hacia el centro (frames 18-72)
  const collideProgress = interpolate(frame, [18, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Destello limpio en el choque (frames 70-96)
  const flashOpacity = interpolate(frame, [68, 76, 98], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flashScale = interpolate(frame, [68, 98], [0.3, 1.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Aplastamiento a línea recta plana verde menta (frames 72-104)
  const flattenProgress = interpolate(frame, [72, 102], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const zeroBadgePop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Personaje sonriendo relajado con auriculares abajo (frame 104)
  const characterPop = spring({
    frame: Math.max(0, frame - 104),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const confettiProgress = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.9 },
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Posiciones de las ondas convergiendo al centro (ancho caja = 936)
  const leftWaveOffsetX = interpolate(collideProgress, [0, 1], [-220, 0]);
  const rightWaveOffsetX = interpolate(collideProgress, [0, 1], [220, 0]);
  const waveAmp = interpolate(flattenProgress, [0, 1], [62, 0]);
  const wavesOpacity = interpolate(flattenProgress, [0, 0.85, 1], [1, 0.4, 0]);

  const coralWave = buildSineWavePath({
    startX: 168,
    endX: 768,
    centerY: 185,
    amplitude: waveAmp,
    cycles: 2,
    invert: false,
  });
  const blueWave = buildSineWavePath({
    startX: 168,
    endX: 768,
    centerY: 185,
    amplitude: waveAmp,
    cycles: 2,
    invert: true,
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
        {/* Escenario superior: Choque de +1 y -1 -> línea plana verde menta = 0 (Silencio) */}
        <div
          style={{
            position: "absolute",
            top: 455,
            left: 72,
            right: 72,
            height: 370,
            borderRadius: 42,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${flattenProgress > 0.5 ? FRIENDLY_COLORS.mint : "#1E293B"}`,
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.85, 1])})`,
            opacity: cardEnter,
          }}
        >
          <svg width={936} height={370} viewBox="0 0 936 370" fill="none">
            {/* Onda coral (+1) avanzando desde la izquierda */}
            {wavesOpacity > 0.02 ? (
              <g transform={`translate(${leftWaveOffsetX}, 0)`} opacity={wavesOpacity}>
                <path
                  d={coralWave}
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth={11}
                  strokeLinecap="round"
                />
                <rect x={180} y={40} width={92} height={46} rx={23} fill={FRIENDLY_COLORS.coral} />
                <text
                  x={226}
                  y={72}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={28}
                  fontWeight={900}
                >
                  +1
                </text>
              </g>
            ) : null}

            {/* Onda azul (-1) avanzando desde la derecha */}
            {wavesOpacity > 0.02 ? (
              <g transform={`translate(${rightWaveOffsetX}, 0)`} opacity={wavesOpacity}>
                <path
                  d={blueWave}
                  stroke={FRIENDLY_COLORS.skyBlue}
                  strokeWidth={11}
                  strokeLinecap="round"
                />
                <rect x={664} y={40} width={92} height={46} rx={23} fill={FRIENDLY_COLORS.skyBlue} />
                <text
                  x={710}
                  y={72}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={28}
                  fontWeight={900}
                >
                  -1
                </text>
              </g>
            ) : null}

            {/* Destello limpio en el punto de choque */}
            {flashOpacity > 0.02 ? (
              <g
                transform={`translate(468, 185) scale(${flashScale})`}
                opacity={flashOpacity}
              >
                <circle cx={0} cy={0} r={54} fill="rgba(16, 185, 129, 0.25)" />
                <circle cx={0} cy={0} r={26} fill={FRIENDLY_COLORS.yellow} />
              </g>
            ) : null}

            {/* Línea recta plana verde menta (= 0 Silencio) */}
            {flattenProgress > 0.15 ? (
              <line
                x1={84}
                y1={185}
                x2={852}
                y2={185}
                stroke={FRIENDLY_COLORS.mint}
                strokeWidth={12}
                strokeLinecap="round"
                opacity={flattenProgress}
              />
            ) : null}
          </svg>

          {/* Etiqueta "= 0 (Silencio)" */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: 30,
              transform: `translateX(-50%) scale(${interpolate(zeroBadgePop, [0, 1], [0.3, 1])})`,
              opacity: zeroBadgePop,
              padding: "12px 34px",
              borderRadius: 999,
              backgroundColor: FRIENDLY_COLORS.mint,
              border: "5px solid #1E293B",
              color: "#FFFFFF",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 36,
              fontWeight: 900,
              boxShadow: "0 12px 24px rgba(16, 185, 129, 0.32)",
              whiteSpace: "nowrap",
            }}
          >
            = 0 (Silencio)
          </div>
        </div>

        {/* Personaje sonriendo relajado con sus auriculares debajo */}
        <div
          style={{
            position: "absolute",
            left: 540 - 140,
            top: 905,
            transform: `scale(${interpolate(characterPop, [0, 1], [0.55, 1])})`,
            opacity: characterPop,
            zIndex: 8,
          }}
        >
          <div style={{ position: "relative", width: 280, height: 280 }}>
            <FriendlyFaceSvg mood="happy" size={280} />
            <div style={{ position: "absolute", left: -12, top: -4 }}>
              <BigHeadphonesOverlaySvg width={304} cupColor={FRIENDLY_COLORS.mint} />
            </div>
          </div>
        </div>

        {/* Confeti geométrico suave */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 12 }}
        >
          <ConfettiBurstSvg progress={confettiProgress} cx={540} cy={640} />
        </svg>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1335,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 14,
          }}
        >
          <FriendlyBadgePill
            text="Funciona mejor con ruidos constantes (avión, motor, aire)"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Chocan y se vuelven"
        highlight="silencio"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
