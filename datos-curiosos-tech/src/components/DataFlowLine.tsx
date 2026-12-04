import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { hexToRgba, PALETTE } from "../theme/palette";

type DataFlowLineProps = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  controlX?: number;
  controlY?: number;
  color?: string;
  speed?: number; // px por segundo del pulso
  strokeWidth?: number;
  pulseLength?: number;
  gapLength?: number;
  reverse?: boolean;
  opacity?: number;
  blockedAt?: number; // 0..1: muestra un bloqueo rojo coral en ese punto del recorrido
  idPrefix?: string;
};

function pointOnQuadratic(
  t: number,
  x1: number,
  y1: number,
  cx: number,
  cy: number,
  x2: number,
  y2: number
) {
  const mt = 1 - t;
  return {
    x: mt * mt * x1 + 2 * mt * t * cx + t * t * x2,
    y: mt * mt * y1 + 2 * mt * t * cy + t * t * y2,
  };
}

export const DataFlowLine: React.FC<DataFlowLineProps> = ({
  x1,
  y1,
  x2,
  y2,
  controlX,
  controlY,
  color = PALETTE.cyan,
  speed = 240,
  strokeWidth = 4,
  pulseLength = 42,
  gapLength = 78,
  reverse = false,
  opacity = 1,
  blockedAt,
  idPrefix = "dataflow",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const midX = controlX ?? (x1 + x2) / 2;
  const midY = controlY ?? (y1 + y2) / 2;
  const d = `M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`;

  const period = pulseLength + gapLength;
  const travel = ((frame / fps) * speed) % period;
  const dashOffset = reverse ? travel : -travel;

  // Punto luminoso viajero sincronizado en la curva
  const orbT = (((frame / fps) * 0.65) % 1);
  const clampedOrbT = blockedAt !== undefined ? orbT * blockedAt : reverse ? 1 - orbT : orbT;
  const orbPos = pointOnQuadratic(clampedOrbT, x1, y1, midX, midY, x2, y2);

  const blockPoint =
    blockedAt !== undefined
      ? pointOnQuadratic(blockedAt, x1, y1, midX, midY, x2, y2)
      : null;

  const blockPulse = 0.72 + 0.28 * Math.sin((frame / fps) * 8);

  return (
    <g opacity={opacity}>
      <defs>
        <filter id={`${idPrefix}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Trazo base tenue */}
      <path
        d={d}
        fill="none"
        stroke={hexToRgba(color, 0.22)}
        strokeWidth={strokeWidth * 0.75}
        strokeDasharray="8 10"
        strokeLinecap="round"
      />

      {/* Pulsos luminosos animados con strokeDashoffset */}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={`${pulseLength} ${gapLength}`}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        filter={`url(#${idPrefix}-glow)`}
      />

      {/* Partícula cabeza luminosa */}
      <circle
        cx={orbPos.x}
        cy={orbPos.y}
        r={strokeWidth * 1.6}
        fill="#FFFFFF"
        filter={`url(#${idPrefix}-glow)`}
        opacity={
          blockedAt !== undefined
            ? interpolate(orbT, [0, 0.75, 1], [0.95, 0.95, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 0.95
        }
      />
      <circle
        cx={orbPos.x}
        cy={orbPos.y}
        r={strokeWidth * 3.1}
        fill={color}
        opacity={0.32}
      />

      {/* Barrera de bloqueo opcional (Rojo coral #F43F5E) */}
      {blockPoint ? (
        <g
          transform={`translate(${blockPoint.x}, ${blockPoint.y})`}
          filter={`url(#${idPrefix}-glow)`}
        >
          <circle
            r={28}
            fill="rgba(244, 63, 94, 0.16)"
            stroke={PALETTE.coral}
            strokeWidth={3}
            opacity={blockPulse}
          />
          <line
            x1={-11}
            y1={-11}
            x2={11}
            y2={11}
            stroke={PALETTE.coral}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <line
            x1={11}
            y1={-11}
            x2={-11}
            y2={11}
            stroke={PALETTE.coral}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
        </g>
      ) : null}
    </g>
  );
};
