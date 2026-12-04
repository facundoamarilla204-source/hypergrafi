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
import { FRIENDLY_COLORS, FRIENDLY_SPRING } from "../../../theme/tokens";
import {
  FriendlyBadgePill,
  FriendlyFaceSvg,
} from "../../01-face-id/svg/FriendlyIllustrations";
import { ANC_SCENES } from "../script";
import {
  BigHeadphonesOverlaySvg,
  buildSineWavePath,
  BusNoiseIconSvg,
  HornNoiseIconSvg,
} from "../svg/NoiseCancelIllustrations";

export const Scene1BusMystery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ANC_SCENES.scene1BusMystery;

  const faceEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Auriculares bajan y se ponen sobre el personaje en frame 72
  const headphonesPutOn = spring({
    frame: Math.max(0, frame - 72),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Halo verde menta suave de calma cuando los auriculares se colocan (frame 96)
  const calmHaloPop = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Ondas caóticas exteriores en coral (siempre agitadas afuera, pero bloqueadas por el halo)
  const noiseShakeX = Math.sin(frame * 0.55) * 6;
  const noiseShakeY = Math.cos(frame * 0.45) * 5;
  const wavePhase = frame * 0.16;

  // El personaje pasa de curioso/incómodo a feliz al activarse el halo verde menta
  const faceMood = calmHaloPop > 0.45 ? "happy" : "curious";
  const isBlink = frame % 115 > 109;
  const haloBreath = 1 + Math.sin(frame * 0.08) * 0.03;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.022}
        slideInX={0}
      >
        {/* Escenario central: ondas caóticas de ruido exterior + halo verde menta interior */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          fill="none"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Ondas de ruido caóticas izquierda y derecha en coral */}
          <g opacity={interpolate(calmHaloPop, [0, 1], [0.95, 0.55])}>
            <path
              d={buildSineWavePath({
                startX: 70,
                endX: 300,
                centerY: 790,
                amplitude: 34,
                cycles: 2.5,
                phase: wavePhase,
              })}
              stroke={FRIENDLY_COLORS.coral}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <path
              d={buildSineWavePath({
                startX: 85,
                endX: 295,
                centerY: 910,
                amplitude: 24,
                cycles: 3,
                phase: -wavePhase * 1.2,
              })}
              stroke={FRIENDLY_COLORS.yellow}
              strokeWidth={6.5}
              strokeLinecap="round"
              opacity={0.85}
            />
            <path
              d={buildSineWavePath({
                startX: 780,
                endX: 1010,
                centerY: 790,
                amplitude: 34,
                cycles: 2.5,
                phase: -wavePhase,
              })}
              stroke={FRIENDLY_COLORS.coral}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <path
              d={buildSineWavePath({
                startX: 785,
                endX: 995,
                centerY: 910,
                amplitude: 24,
                cycles: 3,
                phase: wavePhase * 1.2,
              })}
              stroke={FRIENDLY_COLORS.yellow}
              strokeWidth={6.5}
              strokeLinecap="round"
              opacity={0.85}
            />
          </g>

          {/* Halo verde menta suave alrededor del personaje al ponerse los auriculares */}
          <g
            transform={`translate(540, 860) scale(${interpolate(calmHaloPop, [0, 1], [0.25, 1]) * haloBreath})`}
            opacity={calmHaloPop}
          >
            <circle cx={0} cy={0} r={275} fill="rgba(16, 185, 129, 0.14)" />
            <circle
              cx={0}
              cy={0}
              r={232}
              fill="rgba(16, 185, 129, 0.22)"
              stroke={FRIENDLY_COLORS.mint}
              strokeWidth={6}
              strokeDasharray="16 14"
            />
          </g>
        </svg>

        {/* Ícono de colectivo/motor ruidoso (izquierda) */}
        <div
          style={{
            position: "absolute",
            left: 88 + noiseShakeX,
            top: 560 + noiseShakeY,
            transform: `scale(${interpolate(faceEnter, [0, 1], [0.4, 1])}) rotate(-8deg)`,
            opacity: faceEnter,
            zIndex: 5,
          }}
        >
          <BusNoiseIconSvg size={134} />
        </div>

        {/* Ícono de bocina (derecha) */}
        <div
          style={{
            position: "absolute",
            right: 88 - noiseShakeX,
            top: 575 - noiseShakeY,
            transform: `scale(${interpolate(faceEnter, [0, 1], [0.4, 1])}) rotate(10deg)`,
            opacity: faceEnter,
            zIndex: 5,
          }}
        >
          <HornNoiseIconSvg size={126} />
        </div>

        {/* Personaje amigable al centro */}
        <div
          style={{
            position: "absolute",
            left: 540 - 175,
            top: 685,
            transform: `scale(${interpolate(faceEnter, [0, 1], [0.7, 1])})`,
            opacity: faceEnter,
            zIndex: 8,
          }}
        >
          <FriendlyFaceSvg mood={faceMood} blink={isBlink} size={350} />
        </div>

        {/* Auriculares grandes redondeados bajando sobre el personaje */}
        <div
          style={{
            position: "absolute",
            left: 540 - 185,
            top: interpolate(headphonesPutOn, [0, 1], [420, 682]),
            transform: `scale(${interpolate(headphonesPutOn, [0, 1], [1.15, 1])})`,
            opacity: interpolate(headphonesPutOn, [0, 0.15], [0, 1], {
              extrapolateRight: "clamp",
            }),
            zIndex: 10,
          }}
        >
          <BigHeadphonesOverlaySvg width={370} cupColor={FRIENDLY_COLORS.skyBlue} />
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
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="El motor desaparece como por arte de magia"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo borran"
        highlight="el ruido"
        suffix="tus auriculares?"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
