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
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { GPS_SCENES } from "../script";
import {
  AtomicClockBubble,
  FriendlySatelliteSvg,
} from "../svg/GpsIllustrations";

export const Scene3Satellites: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = GPS_SCENES.scene3Satellites;

  const earthEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // 3 satélites entrando escalonados
  const sat1Pop = spring({ frame: Math.max(0, frame - 20), fps, config: FRIENDLY_SPRING.bouncy });
  const sat2Pop = spring({ frame: Math.max(0, frame - 44), fps, config: FRIENDLY_SPRING.bouncy });
  const sat3Pop = spring({ frame: Math.max(0, frame - 68), fps, config: FRIENDLY_SPRING.bouncy });

  // Burbujas de reloj atómico
  const bubble1Pop = spring({ frame: Math.max(0, frame - 84), fps, config: FRIENDLY_SPRING.bouncy });
  const bubble2Pop = spring({ frame: Math.max(0, frame - 102), fps, config: FRIENDLY_SPRING.bouncy });
  const bubble3Pop = spring({ frame: Math.max(0, frame - 120), fps, config: FRIENDLY_SPRING.bouncy });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 155),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Flotación suave orbital de cada satélite
  const float1 = Math.sin(frame * 0.07) * 10;
  const float2 = Math.sin(frame * 0.07 + 2.1) * 10;
  const float3 = Math.sin(frame * 0.07 + 4.2) * 10;

  // Ondas emitidas hacia la Tierra
  const waveCycle = (frame % 50) / 50;

  const satellites = [
    {
      x: 215,
      y: 620 + float1,
      tilt: -14,
      accent: FRIENDLY_COLORS.coral,
      pop: sat1Pop,
      bubblePop: bubble1Pop,
      time: "14:00:00.001",
      bubbleOffsetY: -102,
      bubbleOffsetX: -18,
    },
    {
      x: 540,
      y: 525 + float2,
      tilt: 0,
      accent: FRIENDLY_COLORS.yellow,
      pop: sat2Pop,
      bubblePop: bubble2Pop,
      time: "14:00:00.001",
      bubbleOffsetY: -98,
      bubbleOffsetX: 0,
    },
    {
      x: 865,
      y: 620 + float3,
      tilt: 14,
      accent: FRIENDLY_COLORS.mint,
      pop: sat3Pop,
      bubblePop: bubble3Pop,
      time: "14:00:00.001",
      bubbleOffsetY: -102,
      bubbleOffsetX: 18,
    },
  ];

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.022}
        slideInX={26}
      >
        {/* Arco orbital punteado + Ondas + Curva terrestre amigable */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          fill="none"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Órbita punteada suave detrás de los satélites */}
          <path
            d="M 80 735 Q 540 480 1000 735"
            stroke="#CBD5E1"
            strokeWidth={5}
            strokeDasharray="14 14"
            strokeLinecap="round"
            opacity={earthEnter}
          />

          {/* Ondas emitidas por cada satélite hacia la Tierra */}
          {satellites.map((sat, idx) => (
            <g key={idx} opacity={sat.pop}>
              {[0, 1, 2].map((w) => {
                const p = (waveCycle + w / 3 + idx * 0.2) % 1;
                const dy = interpolate(p, [0, 1], [68, 225]);
                const rx = interpolate(p, [0, 1], [22, 74]);
                const op = interpolate(p, [0, 0.2, 0.85, 1], [0, 0.85, 0.65, 0]);
                return (
                  <path
                    key={w}
                    d={`M ${sat.x - rx} ${sat.y + dy} Q ${sat.x} ${sat.y + dy + 28} ${sat.x + rx} ${sat.y + dy}`}
                    stroke={sat.accent}
                    strokeWidth={6}
                    strokeLinecap="round"
                    opacity={op}
                  />
                );
              })}
            </g>
          ))}

          {/* Curva terrestre suave abajo */}
          <g
            transform={`translate(0, ${interpolate(earthEnter, [0, 1], [140, 0])})`}
            opacity={earthEnter}
          >
            {/* Halo atmosférico */}
            <ellipse
              cx={540}
              cy={1390}
              rx={660}
              ry={395}
              fill="#DBEAFE"
              opacity={0.75}
            />
            {/* Océano azul amigable */}
            <ellipse
              cx={540}
              cy={1415}
              rx={620}
              ry={365}
              fill={FRIENDLY_COLORS.skyBlue}
              stroke="#1E293B"
              strokeWidth={7}
            />
            {/* Continentes suaves en verde menta */}
            <path
              d="M 190 1170 C 260 1120 390 1135 425 1190 C 455 1235 405 1295 315 1290 C 225 1285 140 1210 190 1170 Z"
              fill={FRIENDLY_COLORS.mint}
              stroke="#1E293B"
              strokeWidth={5}
            />
            <path
              d="M 625 1140 C 715 1110 845 1140 875 1205 C 895 1250 820 1300 735 1280 C 660 1262 565 1165 625 1140 Z"
              fill={FRIENDLY_COLORS.mint}
              stroke="#1E293B"
              strokeWidth={5}
            />
            <ellipse
              cx={535}
              cy={1130}
              rx={52}
              ry={22}
              fill="#34D399"
              stroke="#1E293B"
              strokeWidth={4}
            />
            {/* Nubecitas amigables */}
            <g opacity={0.92}>
              <rect x={425} y={1075} width={96} height={32} rx={16} fill="#FFFFFF" />
              <circle cx={455} cy={1075} r={20} fill="#FFFFFF" />
              <circle cx={486} cy={1078} r={16} fill="#FFFFFF" />
            </g>
            <g opacity={0.92}>
              <rect x={700} y={1088} width={84} height={28} rx={14} fill="#FFFFFF" />
              <circle cx={728} cy={1088} r={17} fill="#FFFFFF" />
              <circle cx={755} cy={1091} r={14} fill="#FFFFFF" />
            </g>
          </g>
        </svg>

        {/* Los 3 satélites ilustrados + sus burbujas de reloj atómico */}
        {satellites.map((sat, idx) => (
          <React.Fragment key={idx}>
            <div
              style={{
                position: "absolute",
                left: sat.x - 100,
                top: sat.y - 72,
                transform: `scale(${interpolate(sat.pop, [0, 1], [0.35, 1])})`,
                opacity: sat.pop,
                zIndex: 8,
              }}
            >
              <FriendlySatelliteSvg
                size={200}
                tiltDeg={sat.tilt}
                accentColor={sat.accent}
              />
            </div>

            {/* Burbuja de reloj limpia */}
            <div
              style={{
                position: "absolute",
                left: sat.x + sat.bubbleOffsetX,
                top: sat.y + sat.bubbleOffsetY,
                transform: `translate(-50%, 0) scale(${interpolate(sat.bubblePop, [0, 1], [0.35, 1])})`,
                opacity: sat.bubblePop,
                zIndex: 10,
              }}
            >
              <AtomicClockBubble timeText={sat.time} accentColor={sat.accent} />
            </div>
          </React.Fragment>
        ))}

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1355,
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
            text="Llevan relojes atómicos ultra precisos"
            bg={FRIENDLY_COLORS.textNavy}
            textColor="#FFF9F0"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        highlight="30 satélites"
        suffix="gritando la hora"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
