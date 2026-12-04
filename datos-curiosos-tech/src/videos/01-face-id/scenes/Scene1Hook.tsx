import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintBackground,
  BlueprintCamera,
  EditorialHeadline,
} from "../../../components";
import {
  BLUEPRINT_FONTS,
  CARD_SHADOW_DARK,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FACE_ID_SCENES } from "../script";
import {
  FriendlyBadgePill,
  FriendlyPhoneSvg,
  LightbulbSvg,
} from "../svg/FriendlyIllustrations";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = FACE_ID_SCENES.scene1Hook;

  // La lamparita empieza encendida y se apaga con un "click" en el frame 42
  const bulbIsOn = frame < 42;
  const clickFlash = interpolate(frame, [42, 48, 56], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bulbPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const roomDimOpacity = interpolate(frame, [40, 56], [0, 0.22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Entrada con pop elástico del celular confundido
  const phonePop = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const phoneTilt = Math.sin((frame / fps) * 2.1) * 3.2;
  const eyeShiftX = Math.sin((frame / fps) * 2.6) * 5;
  const isBlinking = frame % 160 > 152;

  const qPop = spring({
    frame: Math.max(0, frame - 70),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Tarjeta explicativa: foto en negro + motivo
  const photoCardPop = spring({
    frame: Math.max(0, frame - 86),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const cardShake =
    frame >= 94 && frame <= 116
      ? Math.sin((frame - 94) * 1.4) * interpolate(frame, [94, 116], [8, 0])
      : 0;

  // Píldora inferior explicativa
  const bottomPillPop = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <AbsoluteFill
        style={{
          backgroundColor: "#0F172A",
          opacity: roomDimOpacity,
          pointerEvents: "none",
        }}
      />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={0}
      >
        {/* Lamparita arriba al centro que se apaga con un click */}
        <div
          style={{
            position: "absolute",
            top: 410,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${interpolate(bulbPop, [0, 1], [0.7, 1])})`,
            opacity: bulbPop,
          }}
        >
          <LightbulbSvg isOn={bulbIsOn} clickFlash={clickFlash} size={190} />
        </div>

        {/* Celular confundido + Tarjeta explicativa de foto en negro */}
        <div
          style={{
            position: "absolute",
            top: 660,
            left: 90,
            right: 90,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
          }}
        >
          {/* Smartphone redondeado con ojitos confundidos */}
          <div
            style={{
              position: "relative",
              transform: `scale(${interpolate(phonePop, [0, 1], [0.65, 1])}) rotate(${phoneTilt}deg)`,
              opacity: phonePop,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -30,
                right: -24,
                width: 76,
                height: 76,
                borderRadius: "50%",
                backgroundColor: FRIENDLY_COLORS.yellow,
                border: "5px solid #1E293B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 44,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
                transform: `scale(${interpolate(qPop, [0, 1], [0.2, 1])}) rotate(10deg)`,
                opacity: qPop,
                zIndex: 5,
              }}
            >
              ?
            </div>

            <FriendlyPhoneSvg
              mood="confused"
              blink={isBlinking}
              eyeShiftX={eyeShiftX}
              width={255}
              height={450}
            />
          </div>

          {/* Tarjeta explicativa: pequeña foto en negro + motivo */}
          <div
            style={{
              width: 440,
              backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
              borderRadius: 30,
              padding: "28px 28px 30px",
              border: `3.5px solid ${FRIENDLY_COLORS.coral}`,
              boxShadow: CARD_SHADOW_DARK,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              transform: `scale(${interpolate(photoCardPop, [0, 1], [0.7, 1])}) translateX(${cardShake}px)`,
              opacity: photoCardPop,
            }}
          >
            {/* Pequeña foto completamente en negro con cruz coral */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: 190,
                borderRadius: 20,
                backgroundColor: "#0F172A",
                border: "3px solid #334155",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
              }}
            >
              {/* Ícono de cámara tachada */}
              <svg width={76} height={76} viewBox="0 0 80 80" fill="none">
                <rect x={12} y={24} width={56} height={38} rx={10} stroke="#64748B" strokeWidth={5} />
                <path d="M 28 24 L 33 16 H 47 L 52 24" stroke="#64748B" strokeWidth={5} strokeLinejoin="round" />
                <circle cx={40} cy={43} r={11} stroke="#64748B" strokeWidth={5} />
                <line x1={16} y1={66} x2={64} y2={18} stroke={FRIENDLY_COLORS.coral} strokeWidth={6} strokeLinecap="round" />
              </svg>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#94A3B8",
                }}
              >
                Foto en negro
              </span>
            </div>

            <div
              style={{
                textAlign: "center",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 800,
                lineHeight: 1.25,
                color: FRIENDLY_COLORS.textCream,
              }}
            >
              Cámara normal:{" "}
              <span style={{ color: FRIENDLY_COLORS.coral }}>
                sin luz no ve nada
              </span>
            </div>
          </div>
        </div>

        {/* Subtítulo / píldora inferior explicativa */}
        <div
          style={{
            position: "absolute",
            top: 1320,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px) scale(${interpolate(bottomPillPop, [0, 1], [0.9, 1])})`,
            opacity: bottomPillPop,
          }}
        >
          <FriendlyBadgePill
            text="El truco: no usa la cámara de fotos"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo te reconoce"
        highlight="a oscuras"
        suffix="?"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
