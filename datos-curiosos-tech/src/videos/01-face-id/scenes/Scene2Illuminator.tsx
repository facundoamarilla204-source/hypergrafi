import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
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
  FriendlyFaceSvg,
  FriendlyPhoneSvg,
  TvRemoteSvg,
} from "../svg/FriendlyIllustrations";

export const Scene2Illuminator: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = FACE_ID_SCENES.scene2Illuminator;

  const phonePop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Expansión suave del cono de "linterna invisible" coral/amarillo
  const beamProgress = interpolate(frame, [42, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Iluminación progresiva de la cara amigable dentro del haz
  const faceLight = interpolate(frame, [66, 148], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Tarjeta cotidiana: control remoto de TV
  const remoteCardPop = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Píldora inferior
  const bottomPillPop = spring({
    frame: Math.max(0, frame - 160),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const phoneBob = Math.sin((frame / fps) * 2.2) * 7;
  const faceBob = Math.cos((frame / fps) * 1.8) * 5;
  const isFaceBlinking = frame % 150 > 142;

  const originX = 330;
  const originY = 675;
  const endTopX = interpolate(beamProgress, [0, 1], [originX, 895]);
  const endTopY = interpolate(beamProgress, [0, 1], [originY, 540]);
  const endBotX = interpolate(beamProgress, [0, 1], [originX, 895]);
  const endBotY = interpolate(beamProgress, [0, 1], [originY, 1185]);

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={26}
      >
        {/* Capa SVG de la linterna invisible (cono suave coral/amarillo) */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="friendly-ir-cone" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor={FRIENDLY_COLORS.yellow} stopOpacity="0.48" />
              <stop offset="55%" stopColor={FRIENDLY_COLORS.coral} stopOpacity="0.28" />
              <stop offset="100%" stopColor={FRIENDLY_COLORS.coral} stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {beamProgress > 0.01 ? (
            <g>
              <polygon
                points={`${originX},${originY} ${endTopX},${endTopY} ${endBotX},${endBotY}`}
                fill="url(#friendly-ir-cone)"
              />
              <circle
                cx={725}
                cy={865}
                r={215 * beamProgress}
                fill="rgba(251, 191, 36, 0.14)"
              />
              <line
                x1={originX}
                y1={originY}
                x2={endTopX}
                y2={endTopY}
                stroke={FRIENDLY_COLORS.yellow}
                strokeWidth={4}
                strokeDasharray="14 14"
                strokeLinecap="round"
                opacity={0.7}
              />
              <line
                x1={originX}
                y1={originY}
                x2={endBotX}
                y2={endBotY}
                stroke={FRIENDLY_COLORS.coral}
                strokeWidth={4}
                strokeDasharray="14 14"
                strokeLinecap="round"
                opacity={0.7}
              />
            </g>
          ) : null}
        </svg>

        {/* Smartphone inclinado encendiendo su linterna invisible */}
        <div
          style={{
            position: "absolute",
            left: 108,
            top: 635 + phoneBob,
            transform: `scale(${interpolate(phonePop, [0, 1], [0.7, 1])}) rotate(-8deg)`,
            opacity: phonePop,
          }}
        >
          <FriendlyPhoneSvg
            mood="flashlight"
            eyeShiftX={4}
            width={245}
            height={430}
          />
        </div>

        {/* Ilustración amigable de rostro humano iluminándose suavemente */}
        <div
          style={{
            position: "absolute",
            left: 545,
            top: 685 + faceBob,
            opacity: faceLight,
            transform: `scale(${interpolate(faceLight, [0.15, 1], [0.92, 1])})`,
          }}
        >
          <FriendlyFaceSvg
            mood="curious"
            blink={isFaceBlinking}
            size={360}
          />
        </div>

        {/* Tarjeta explicativa cotidiana: Control remoto de TV */}
        <div
          style={{
            position: "absolute",
            top: 1170,
            left: 105,
            right: 105,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${interpolate(remoteCardPop, [0, 1], [0.8, 1])})`,
            opacity: remoteCardPop,
          }}
        >
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
              borderRadius: 28,
              padding: "20px 34px",
              border: `3px solid ${FRIENDLY_COLORS.yellow}`,
              boxShadow: CARD_SHADOW_DARK,
              display: "flex",
              alignItems: "center",
              gap: 24,
            }}
          >
            <TvRemoteSvg size={92} />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 32,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.yellow,
                }}
              >
                Luz infrarroja
              </span>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 28,
                  fontWeight: 700,
                  color: FRIENDLY_COLORS.textCream,
                }}
              >
                (como el control de la tele)
              </span>
            </div>
          </div>
        </div>

        {/* Píldora inferior explicativa */}
        <div
          style={{
            position: "absolute",
            top: 1380,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [22, 0])}px)`,
            opacity: bottomPillPop,
          }}
        >
          <FriendlyBadgePill
            text="Tus ojos no la ven, pero el sensor sí"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Enciende una"
        highlight="linterna invisible"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
