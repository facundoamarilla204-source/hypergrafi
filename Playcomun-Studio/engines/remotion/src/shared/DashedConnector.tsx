import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MOTION_EASE, MOTION_SPRING, TUTORIAL_COLORS } from "./theme";

export interface DashedConnectorProps {
  /** SVG path `d` string in the coordinate space of viewBox */
  d: string;
  width: number;
  height: number;
  viewBox?: string;
  color?: string;
  strokeWidth?: number;
  dashArray?: string;
  delayFrames?: number;
  durationFrames?: number;
  /** Optional circle dot at the start point (x, y in viewBox coords) */
  startDot?: { x: number; y: number };
  /** Optional circle dot or arrowhead at the end point (x, y in viewBox coords) */
  endDot?: { x: number; y: number };
  /** Unique id suffix for SVG mask to prevent collisions when multiple connectors exist */
  idSuffix: string;
  style?: React.CSSProperties;
}

/**
 * Animated SVG curved dashed connector with deterministic draw-on reveal.
 * Uses an SVG mask with `pathLength={1}` so the dash pattern stays crisp while drawing on.
 */
export const DashedConnector: React.FC<DashedConnectorProps> = ({
  d,
  width,
  height,
  viewBox,
  color = TUTORIAL_COLORS.primaryLight,
  strokeWidth = 3.5,
  dashArray = "10 10",
  delayFrames = 0,
  durationFrames = 20,
  startDot,
  endDot,
  idSuffix,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);

  const progress = interpolate(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  const startDotScale = startDot
    ? spring({
        frame: localFrame,
        fps,
        config: MOTION_SPRING.snappy,
      })
    : 0;

  const endDotScale = endDot
    ? spring({
        frame: Math.max(0, localFrame - Math.max(4, durationFrames - 6)),
        fps,
        config: MOTION_SPRING.snappy,
      })
    : 0;

  const maskId = `dashed-connector-mask-${idSuffix}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={viewBox ?? `0 0 ${width} ${height}`}
      fill="none"
      style={{
        overflow: "visible",
        pointerEvents: "none",
        ...style,
      }}
    >
      <defs>
        <mask id={maskId}>
          <path
            d={d}
            stroke="#FFFFFF"
            strokeWidth={strokeWidth + 8}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - progress}
          />
        </mask>
      </defs>

      <path
        d={d}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashArray}
        mask={`url(#${maskId})`}
      />

      {startDot && progress > 0.01 ? (
        <circle
          cx={startDot.x}
          cy={startDot.y}
          r={6 * startDotScale}
          fill={TUTORIAL_COLORS.white}
          stroke={TUTORIAL_COLORS.primary}
          strokeWidth={3}
        />
      ) : null}

      {endDot && progress > 0.65 ? (
        <circle
          cx={endDot.x}
          cy={endDot.y}
          r={6.5 * endDotScale}
          fill={TUTORIAL_COLORS.primary}
          stroke={TUTORIAL_COLORS.white}
          strokeWidth={2.5}
        />
      ) : null}
    </svg>
  );
};
