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
  CARD_SHADOW_LIGHT,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { TRAFICO_MAPS_SCENES } from "../script";
import {
  AnonymousCloudSvg,
  TopDownCarWithPhoneSvg,
} from "../svg/TraficoIllustrations";

const CARS_CONFIG = [
  { laneX: 112, baseY: 270, speed: 1.9, color: FRIENDLY_COLORS.skyBlue, phase: 0 },
  { laneX: 306, baseY: 165, speed: 2.3, color: FRIENDLY_COLORS.yellow, phase: 16 },
  { laneX: 500, baseY: 280, speed: 1.75, color: FRIENDLY_COLORS.mint, phase: 32 },
  { laneX: 694, baseY: 185, speed: 2.15, color: FRIENDLY_COLORS.coral, phase: 48 },
] as const;

export const Scene2PhonesOnStreet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TRAFICO_MAPS_SCENES.scene2PhonesOnStreet;

  const cloudEnter = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const roadEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const cloudPulse = 1 + Math.sin(frame * 0.09) * 0.025;
  const laneDashOffset = (frame * 3.5) % 90;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={20}
      >
        {/* Nube central superior con candado ("Datos 100% anónimos 🔒") */}
        <div
          style={{
            position: "absolute",
            top: 438,
            left: 540 - 270,
            transform: `scale(${interpolate(cloudEnter, [0, 1], [0.68, 1])})`,
            opacity: cloudEnter,
            zIndex: 14,
          }}
        >
          <AnonymousCloudSvg pulse={cloudPulse} width={540} />
        </div>

        {/* Vista aérea estilizada de avenida con 4 autitos geométricos */}
        <div
          style={{
            position: "absolute",
            top: 720,
            left: 82,
            right: 82,
            height: 530,
            borderRadius: 44,
            backgroundColor: "#334155",
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(roadEnter, [0, 1], [0.88, 1])})`,
            opacity: roadEnter,
            zIndex: 8,
          }}
        >
          {/* Carriles y líneas punteadas */}
          <svg
            width={916}
            height={530}
            viewBox="0 0 916 530"
            fill="none"
            style={{ position: "absolute", inset: 0 }}
          >
            {/* Veredas suaves arriba y abajo / costados */}
            <rect x={0} y={0} width={52} height={530} fill="#CBD5E1" />
            <rect x={864} y={0} width={52} height={530} fill="#CBD5E1" />

            {/* Líneas divisorias de los 4 carriles */}
            {[262, 458, 654].map((x, idx) => (
              <line
                key={idx}
                x1={x}
                y1={-90}
                x2={x}
                y2={620}
                stroke="#F8FAFC"
                strokeWidth={7}
                strokeDasharray="34 26"
                strokeDashoffset={laneDashOffset}
                strokeLinecap="round"
                opacity={0.78}
              />
            ))}
          </svg>

          {/* 4 autitos geométricos redondeados avanzando hacia arriba con su mini celular */}
          {CARS_CONFIG.map((car, idx) => {
            const carEnter = spring({
              frame: Math.max(0, frame - (16 + idx * 10)),
              fps,
              config: FRIENDLY_SPRING.bouncy,
            });
            const travel = (frame * car.speed) % 210;
            const yPos = car.baseY - travel * 0.45 + 30;
            const waveProgress = ((frame + car.phase) % 54) / 54;

            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: car.laneX,
                  top: yPos,
                  transform: `scale(${interpolate(carEnter, [0, 1], [0.5, 1])})`,
                  opacity: carEnter,
                }}
              >
                <TopDownCarWithPhoneSvg
                  color={car.color}
                  waveProgress={waveProgress}
                  width={106}
                />
              </div>
            );
          })}
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1355,
            left: 58,
            right: 58,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="Miles de teléfonos funcionan como sensores en movimiento"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Usa los"
        highlight="celulares"
        suffix="de la calle"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
