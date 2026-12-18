import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { MOTION_EASE, TUTORIAL_COLORS } from "./theme";

export interface CursorWaypoint {
  frame: number;
  x: number;
  y: number;
  click?: boolean;
}

export interface CursorAnimationProps {
  waypoints: CursorWaypoint[];
  size?: number;
}

export const CursorAnimation: React.FC<CursorAnimationProps> = ({
  waypoints,
  size = 40,
}) => {
  const frame = useCurrentFrame();

  if (waypoints.length === 0) return null;

  const firstFrame = waypoints[0].frame;
  const opacity = interpolate(frame, [firstFrame - 6, firstFrame + 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (opacity <= 0.01) return null;

  const frames = waypoints.map((w) => w.frame);
  const xs = waypoints.map((w) => w.x);
  const ys = waypoints.map((w) => w.y);

  const x =
    waypoints.length === 1
      ? xs[0]
      : interpolate(frame, frames, xs, {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: MOTION_EASE.inOut,
        });

  const y =
    waypoints.length === 1
      ? ys[0]
      : interpolate(frame, frames, ys, {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: MOTION_EASE.inOut,
        });

  // Compute click microinteraction for any waypoint with click: true
  let pressScale = 1;
  let rippleProgress = 0;

  for (const wp of waypoints) {
    if (!wp.click) continue;
    const dt = frame - wp.frame;
    if (dt >= -2 && dt <= 16) {
      pressScale = interpolate(dt, [-2, 2, 7], [1, 0.84, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      rippleProgress = interpolate(dt, [0, 16], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: MOTION_EASE.out,
      });
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        transform: `translate(${x}px, ${y}px)`,
        pointerEvents: "none",
        zIndex: 60,
        opacity,
      }}
    >
      {/* Click ripple */}
      {rippleProgress > 0 && rippleProgress < 1 ? (
        <div
          style={{
            position: "absolute",
            left: -24,
            top: -24,
            width: 48,
            height: 48,
            borderRadius: 999,
            border: `3px solid ${TUTORIAL_COLORS.primary}`,
            backgroundColor: "rgba(124, 58, 237, 0.16)",
            transform: `scale(${interpolate(rippleProgress, [0, 1], [0.35, 1.85])})`,
            opacity: interpolate(rippleProgress, [0, 0.25, 1], [0, 0.9, 0]),
          }}
        />
      ) : null}

      {/* Pointer SVG */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        style={{
          transform: `scale(${pressScale})`,
          transformOrigin: "4px 4px",
          filter: "drop-shadow(0 6px 12px rgba(17, 17, 17, 0.26))",
        }}
      >
        <path
          d="M5 3L25 15.5L16.5 18L12.5 27L5 3Z"
          fill={TUTORIAL_COLORS.text}
          stroke={TUTORIAL_COLORS.white}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
