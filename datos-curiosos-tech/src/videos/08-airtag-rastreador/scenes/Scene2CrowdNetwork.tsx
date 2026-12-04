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
import { AIRTAG_RASTREADOR_SCENES } from "../script";
import { PersonWithPhoneSvg, TrackerDiscSvg } from "../svg/AirtagIllustrations";

const NODES = [
  { x: 185, y: 175, delay: 45 },
  { x: 755, y: 165, delay: 90 },
  { x: 150, y: 505, delay: 135 },
  { x: 790, y: 495, delay: 180 },
  { x: 472, y: 115, delay: 225 },
  { x: 472, y: 565, delay: 265 },
] as const;

export const Scene2CrowdNetwork: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = AIRTAG_RASTREADOR_SCENES.scene2CrowdNetwork;

  const mapEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 300),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const centerX = 472;
  const centerY = 340;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Mapa limpio con red colaborativa */}
        <div
          style={{
            position: "absolute",
            top: 460,
            left: 68,
            right: 68,
            height: 680,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(mapEnter, [0, 1], [0.86, 1])})`,
            opacity: mapEnter,
            zIndex: 8,
          }}
        >
          <svg width={944} height={680} viewBox="0 0 944 680" fill="none">
            {/* Fondo suave de mapa urbano */}
            <rect x={0} y={0} width={944} height={680} fill="#F8FAFC" />
            <rect x={60} y={60} width={220} height={150} rx={28} fill="#EFF6FF" />
            <rect x={660} y={70} width={220} height={140} rx={28} fill="#ECFDF5" />
            <rect x={70} y={450} width={240} height={160} rx={28} fill="#FEF3C7" />
            <rect x={640} y={460} width={240} height={150} rx={28} fill="#EFF6FF" />

            {/* Calles suaves de fondo */}
            <path
              d="M 0 340 H 944 M 472 0 V 680 M 220 0 L 220 680 M 720 0 L 720 680"
              stroke="#E2E8F0"
              strokeWidth={18}
              strokeLinecap="round"
            />

            {/* Líneas de conexión entre el rastreador central y los celulares activos */}
            {NODES.map((node, idx) => {
              const lineGrow = interpolate(
                frame,
                [node.delay, node.delay + 28],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const x2 = interpolate(lineGrow, [0, 1], [centerX, node.x]);
              const y2 = interpolate(lineGrow, [0, 1], [centerY, node.y]);

              return (
                <g key={`line-${idx}`}>
                  {lineGrow > 0.02 ? (
                    <line
                      x1={centerX}
                      y1={centerY}
                      x2={x2}
                      y2={y2}
                      stroke={FRIENDLY_COLORS.skyBlue}
                      strokeWidth={6}
                      strokeDasharray="12 10"
                      strokeLinecap="round"
                      opacity={0.78}
                    />
                  ) : null}
                </g>
              );
            })}

            {/* Conexiones suaves entre nodos vecinos para dar idea de red */}
            {frame >= 210 ? (
              <path
                d="M 185 175 L 472 115 L 755 165 L 790 495 L 472 565 L 150 505 Z"
                stroke={FRIENDLY_COLORS.skyBlue}
                strokeWidth={3.5}
                strokeDasharray="8 10"
                opacity={interpolate(frame, [210, 255], [0, 0.32], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}
                fill="none"
              />
            ) : null}

            {/* Íconos de personas con celulares distribuidos alrededor */}
            {NODES.map((node, idx) => {
              const active = frame >= node.delay + 12;
              const nodePop = spring({
                frame: Math.max(0, frame - (12 + idx * 8)),
                fps,
                config: FRIENDLY_SPRING.bouncy,
              });
              const activePulse = active
                ? 1 + Math.sin(Math.max(0, frame - node.delay) * 0.14) * 0.05
                : 1;

              return (
                <g
                  key={`node-${idx}`}
                  transform={`translate(${node.x - 55}, ${node.y - 55}) scale(${interpolate(nodePop, [0, 1], [0.4, 1]) * activePulse})`}
                  opacity={nodePop}
                >
                  <PersonWithPhoneSvg active={active} size={110} />
                </g>
              );
            })}

            {/* Rastreador central */}
            <g transform={`translate(${centerX - 75}, ${centerY - 75})`}>
              <TrackerDiscSvg size={150} pulse={0.7} />
            </g>

            {/* Badge flotante en esquina superior */}
            <g transform="translate(36, 26)">
              <rect
                x={0}
                y={0}
                width={300}
                height={52}
                rx={26}
                fill="#1E293B"
              />
              <circle cx={30} cy={26} r={9} fill={FRIENDLY_COLORS.skyBlue} />
              <text
                x={52}
                y={34}
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={22}
                fontWeight={800}
              >
                Red colaborativa activa
              </text>
            </g>
          </svg>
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
            text="Funciona tanto en redes de Apple como de Android"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Usa"
        highlight="millones de celulares"
        suffix="cercanos"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
