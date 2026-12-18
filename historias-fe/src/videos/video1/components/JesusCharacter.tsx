import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../../shared/theme";

interface JesusCharacterProps {
  /** Frame relative to the start of Scene 3 (commanding pose) */
  localFrame: number;
  /** Local frame when "¡Calla, enmudece!" command begins */
  commandStartFrame: number;
}

/**
 * Medium-shot vector illustration of Jesus standing serenely at the bow of the boat
 * in a clean white tunic and golden mantle (#F5C26B), raising his right hand and
 * releasing concentric golden waves that calm the storm.
 */
export const JesusCharacter: React.FC<JesusCharacterProps> = ({
  localFrame,
  commandStartFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Smooth spring for raising the right arm
  const armRaiseProgress = spring({
    frame: Math.max(0, localFrame - (commandStartFrame - 35)),
    fps,
    config: {
      damping: 26,
      stiffness: 65,
      mass: 1.2,
    },
  });

  // Arm rotates smoothly from resting (-18deg) to raised commanding gesture (-96deg)
  const armAngle = interpolate(armRaiseProgress, [0, 1], [-14, -92]);

  // Subtle fabric flutter in the wind that calms down after the command
  const postCommandCalm = interpolate(
    localFrame,
    [commandStartFrame, commandStartFrame + 180],
    [1, 0.2],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const cloakWave = Math.sin(t * 4.4) * 14 * postCommandCalm;

  // Concentric golden command rings expanding from his raised hand
  const commandElapsed = localFrame - commandStartFrame;
  const handOriginX = 682;
  const handOriginY = 720;

  const rings = [0, 1, 2, 3];

  const haloOpacity = interpolate(
    localFrame,
    [commandStartFrame - 20, commandStartFrame + 40],
    [0.25, 0.72],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    },
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <radialGradient id="jesusWarmHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FBE3B5" stopOpacity="0.65" />
            <stop offset="45%" stopColor="#F5C26B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F5C26B" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="tunicGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#F3ECE0" />
            <stop offset="100%" stopColor="#DCD1BE" />
          </linearGradient>

          <linearGradient id="mantleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8D286" />
            <stop offset="52%" stopColor={COLORS.gold} />
            <stop offset="100%" stopColor="#C88D38" />
          </linearGradient>

          <linearGradient id="bowWood" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8E5835" />
            <stop offset="100%" stopColor="#4A2915" />
          </linearGradient>
        </defs>

        {/* Soft warm radiance behind Jesus (editorial gradient, not neon) */}
        <circle
          cx="530"
          cy="790"
          r="320"
          fill="url(#jesusWarmHalo)"
          opacity={haloOpacity}
        />

        {/* Expanding Concentric Golden Waves from his hand ("¡Calla, enmudece!") */}
        {commandElapsed >= 0 ? (
          <g>
            {rings.map((ringIndex) => {
              const delay = ringIndex * 28;
              const ringFrame = commandElapsed - delay;
              if (ringFrame <= 0) {
                return null;
              }
              const progress = interpolate(ringFrame, [0, 150], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              });
              const radius = interpolate(progress, [0, 1], [24, 980]);
              const opacity = interpolate(
                progress,
                [0, 0.15, 0.7, 1],
                [0, 0.68, 0.28, 0],
              );
              const strokeWidth = interpolate(progress, [0, 1], [6, 1.8]);

              return (
                <circle
                  key={ringIndex}
                  cx={handOriginX}
                  cy={handOriginY}
                  r={radius}
                  fill="none"
                  stroke={COLORS.gold}
                  strokeWidth={strokeWidth}
                  opacity={opacity}
                />
              );
            })}
          </g>
        ) : null}

        {/* Foreground Wooden Boat Bow Deck */}
        <path
          d="M 120 1320 Q 540 1245 960 1320 L 1080 1560 L 0 1560 Z"
          fill="url(#bowWood)"
        />
        <path
          d="M 120 1320 Q 540 1245 960 1320"
          fill="none"
          stroke="#B3754A"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Illustrated Figure of Jesus Standing Serene */}
        <g transform="translate(520, 770)">
          {/* Flowing back hair */}
          <path
            d={`M -48 -115 Q -72 -35 ${-66 - cloakWave * 0.35} 30 Q -20 45 48 25 Q 68 -45 48 -115 Z`}
            fill="#4A2E1B"
          />

          {/* White Tunic Body */}
          <path
            d={`M -92 520 L -74 35 Q -66 -8 0 -14 Q 68 -8 76 35 L ${108 + cloakWave * 0.45} 520 Z`}
            fill="url(#tunicGrad)"
          />
          {/* Subtle tunic folds */}
          <path
            d="M -26 45 Q -32 240 -38 490"
            fill="none"
            stroke="#DDD3C2"
            strokeWidth="5"
            opacity={0.75}
          />
          <path
            d="M 28 55 Q 38 255 44 495"
            fill="none"
            stroke="#D6CBB8"
            strokeWidth="5"
            opacity={0.65}
          />

          {/* Left Arm resting serenely at side */}
          <path
            d="M -68 40 Q -114 150 -96 255 L -58 248 Q -66 155 -48 65 Z"
            fill="url(#tunicGrad)"
          />
          <circle cx="-78" cy="260" r="18" fill="#E4B590" />

          {/* Golden Mantle (#F5C26B) draped diagonally over left shoulder */}
          <path
            d={`M -72 18 Q -22 -14 14 20 Q 52 165 ${118 + cloakWave} 485 L -22 495 Q -56 260 -86 115 Z`}
            fill="url(#mantleGrad)"
          />
          {/* Mantle inner fold */}
          <path
            d={`M -46 36 Q 4 175 ${46 + cloakWave * 0.5} 470`}
            fill="none"
            stroke="#C78A33"
            strokeWidth="5"
            opacity={0.55}
          />

          {/* Right Arm — Animated Raising Gesture */}
          <g transform={`translate(62, 42) rotate(${armAngle})`}>
            {/* Sleeve */}
            <path
              d="M -18 -12 Q 72 -24 146 -12 L 146 28 Q 72 34 -18 24 Z"
              fill="url(#tunicGrad)"
            />
            {/* Forearm & open peaceful hand */}
            <rect x="132" y="-8" width="42" height="24" rx="10" fill="#E4B590" />
            <ellipse cx="182" cy="4" rx="18" ry="13" fill="#E4B590" />
          </g>

          {/* Neck */}
          <rect x="-20" y="-44" width="40" height="44" rx="14" fill="#DCAA84" />

          {/* Head */}
          <ellipse cx="0" cy="-90" rx="46" ry="56" fill="#E8BA96" />

          {/* Hair framing face */}
          <path
            d="M -48 -98 Q -46 -156 0 -158 Q 48 -156 50 -96 Q 36 -126 0 -126 Q -34 -126 -48 -98 Z"
            fill="#4A2E1B"
          />

          {/* Soft Beard */}
          <path
            d="M -38 -74 Q -36 -30 0 -24 Q 36 -30 38 -74 Q 24 -52 0 -52 Q -24 -52 -38 -74 Z"
            fill="#4A2E1B"
            opacity={0.92}
          />

          {/* Serene Facial Features */}
          <path
            d="M -22 -96 Q -14 -101 -6 -96"
            fill="none"
            stroke="#4A2E1B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 8 -96 Q 16 -101 24 -96"
            fill="none"
            stroke="#4A2E1B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="-14" cy="-86" r="3.4" fill="#3B2314" />
          <circle cx="16" cy="-86" r="3.4" fill="#3B2314" />
          {/* Gentle calm expression */}
          <path
            d="M -9 -56 Q 1 -50 11 -56"
            fill="none"
            stroke="#8A573B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
