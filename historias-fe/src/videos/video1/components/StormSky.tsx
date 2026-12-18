import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface StormSkyProps {
  /** 0 = dark storm night (#161B33), 1 = warm golden dawn/calm */
  calmProgress: number;
  /** 0 = heavy closed storm clouds, 1 = clouds parted to reveal sky */
  cloudOpenProgress: number;
  /** 0 = no rain, 1 = heavy diagonal storm rain */
  rainIntensity: number;
  /** Whether lightning bolts can flash (active in scenes 1-2, stops at command in scene 3) */
  lightningEnabled: boolean;
}

interface RainDrop {
  id: number;
  x: number;
  yOffset: number;
  length: number;
  speed: number;
  opacity: number;
}

const LIGHTNING_EVENTS = [
  { startSec: 2.3, durationSec: 0.34, x: 260, scale: 1.0 },
  { startSec: 6.1, durationSec: 0.4, x: 760, scale: 1.15 },
  { startSec: 10.4, durationSec: 0.32, x: 430, scale: 0.9 },
  { startSec: 15.8, durationSec: 0.3, x: 790, scale: 0.85 },
  { startSec: 22.4, durationSec: 0.28, x: 290, scale: 0.95 },
];

/**
 * Layered vector storm-to-calm sky:
 * - Deep storm night (#161B33) smoothly warming into golden twilight
 * - Multi-layer parallax vector clouds with soft volume gradients that part smoothly
 * - Animated diagonal rain streaks
 * - Periodic SVG lightning flashes illuminating the sky
 */
export const StormSky: React.FC<StormSkyProps> = ({
  calmProgress,
  cloudOpenProgress,
  rainIntensity,
  lightningEnabled,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Compute current lightning flash intensity (0 to 1)
  let flashIntensity = 0;
  let activeBolt: (typeof LIGHTNING_EVENTS)[number] | null = null;

  if (lightningEnabled) {
    for (const ev of LIGHTNING_EVENTS) {
      if (t >= ev.startSec && t <= ev.startSec + ev.durationSec) {
        const local = (t - ev.startSec) / ev.durationSec;
        // Double-flicker natural lightning envelope
        const flicker =
          local < 0.25
            ? local / 0.25
            : local < 0.45
              ? 0.35
              : local < 0.65
                ? 0.9
                : Math.max(0, 1 - (local - 0.65) / 0.35);
        flashIntensity = flicker;
        activeBolt = ev;
        break;
      }
    }
  }

  const skyTop = interpolateColors(
    calmProgress,
    [0, 0.55, 1],
    ["#161B33", "#1F2B4D", "#243559"],
  );
  const skyMid = interpolateColors(
    calmProgress,
    [0, 0.55, 1],
    ["#1E2644", "#364063", "#7F646B"],
  );
  const skyHorizon = interpolateColors(
    calmProgress,
    [0, 0.55, 1],
    ["#273352", "#6A5A64", "#E2A663"],
  );

  const cloudDark = interpolateColors(
    calmProgress,
    [0, 1],
    ["#141930", "#4A4863"],
  );
  const cloudMid = interpolateColors(
    calmProgress,
    [0, 1],
    ["#232C4A", "#6F5E72"],
  );
  const cloudRim = interpolateColors(
    calmProgress,
    [0, 1],
    ["#3B476B", "#F2C482"],
  );

  // Parallax cloud drift + parting offset
  const backDrift = (t * 14) % 240;
  const midDrift = (t * 24) % 280;
  const partOffset = interpolate(cloudOpenProgress, [0, 1], [0, 390], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rainDrops = useMemo<RainDrop[]>(() => {
    return Array.from({ length: 68 }, (_, i) => ({
      id: i,
      x: random(`rain-x-${i}`) * 1300 - 110,
      yOffset: random(`rain-y-${i}`) * 1920,
      length: 34 + random(`rain-len-${i}`) * 44,
      speed: 980 + random(`rain-spd-${i}`) * 460,
      opacity: 0.16 + random(`rain-op-${i}`) * 0.28,
    }));
  }, []);

  const sunOpacity = interpolate(calmProgress, [0.25, 0.9], [0, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="46%" stopColor={skyMid} />
            <stop offset="76%" stopColor={skyHorizon} />
            <stop offset="100%" stopColor="#12182B" />
          </linearGradient>

          <radialGradient id="warmSunDisc" cx="50%" cy="40%" r="36%">
            <stop offset="0%" stopColor="#FFF2D1" stopOpacity="0.95" />
            <stop offset="28%" stopColor="#F5C26B" stopOpacity="0.55" />
            <stop offset="68%" stopColor="#E0944B" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#E0944B" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="cloudGradBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={cloudDark} />
            <stop offset="100%" stopColor={cloudMid} />
          </linearGradient>

          <linearGradient id="cloudGradFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={cloudMid} />
            <stop offset="82%" stopColor={cloudDark} />
            <stop offset="100%" stopColor={cloudRim} />
          </linearGradient>
        </defs>

        {/* Base Sky Gradient */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#skyGradient)" />

        {/* Subtle warm sun halo appearing behind parted clouds */}
        {sunOpacity > 0.01 ? (
          <g opacity={sunOpacity}>
            <circle cx="540" cy="640" r="460" fill="url(#warmSunDisc)" />
            <circle cx="540" cy="640" r="88" fill="#FFF3D4" opacity={0.85} />
          </g>
        ) : null}

        {/* Ambient lightning sky flash */}
        {flashIntensity > 0.01 ? (
          <rect
            x="0"
            y="0"
            width="1080"
            height="1400"
            fill="#C7D7FF"
            opacity={flashIntensity * 0.24}
          />
        ) : null}

        {/* Back Cloud Layer (Left & Right parting groups) */}
        <g
          transform={`translate(${-partOffset * 0.65 - backDrift * 0.25}, 0)`}
          opacity={0.9}
        >
          <path
            d="M -180 430 Q -40 310 140 355 Q 250 265 415 320 Q 535 280 620 385 Q 520 465 360 475 L -180 480 Z"
            fill="url(#cloudGradBack)"
          />
        </g>
        <g
          transform={`translate(${partOffset * 0.65 + backDrift * 0.2}, 0)`}
          opacity={0.9}
        >
          <path
            d="M 460 395 Q 570 285 730 325 Q 860 250 1015 330 Q 1150 300 1260 420 L 1260 495 L 470 480 Z"
            fill="url(#cloudGradBack)"
          />
        </g>

        {/* Lightning Bolt SVG (behind front clouds) */}
        {activeBolt && flashIntensity > 0.05 ? (
          <g
            transform={`translate(${activeBolt.x}, 360) scale(${activeBolt.scale})`}
            opacity={flashIntensity}
          >
            {/* Soft outer atmospheric halo */}
            <polyline
              points="0,0 -34,125 14,132 -48,290 6,296 -58,480"
              fill="none"
              stroke="#B7CEFF"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.35}
            />
            {/* Crisp core bolt */}
            <polyline
              points="0,0 -34,125 14,132 -48,290 6,296 -58,480"
              fill="none"
              stroke="#F3F7FF"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Secondary fork */}
            <polyline
              points="-34,125 -82,210 -64,252"
              fill="none"
              stroke="#DCE7FF"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.85}
            />
          </g>
        ) : null}

        {/* Mid/Front Cloud Layer — Left bank */}
        <g transform={`translate(${-partOffset - midDrift * 0.18}, 0)`}>
          <path
            d="M -220 555 Q -70 410 115 450 Q 225 360 390 425 Q 495 405 555 490 Q 490 585 330 595 L -220 595 Z"
            fill="url(#cloudGradFront)"
          />
          <path
            d="M -120 330 Q 25 220 195 260 Q 335 190 490 275 Q 540 345 430 385 L -120 385 Z"
            fill={cloudDark}
            opacity={0.78}
          />
        </g>

        {/* Mid/Front Cloud Layer — Right bank */}
        <g transform={`translate(${partOffset + midDrift * 0.18}, 0)`}>
          <path
            d="M 525 510 Q 625 395 785 430 Q 920 355 1075 435 Q 1200 410 1300 535 L 1300 605 L 540 595 Z"
            fill="url(#cloudGradFront)"
          />
          <path
            d="M 595 290 Q 730 195 895 255 Q 1030 205 1190 305 L 1190 395 L 595 385 Z"
            fill={cloudDark}
            opacity={0.78}
          />
        </g>

        {/* Diagonal Animated Rain Streaks */}
        {rainIntensity > 0.01 ? (
          <g opacity={rainIntensity}>
            {rainDrops.map((drop) => {
              const y = ((drop.yOffset + t * drop.speed) % 2100) - 120;
              const x = drop.x - y * 0.16;
              return (
                <line
                  key={drop.id}
                  x1={x}
                  y1={y}
                  x2={x - drop.length * 0.24}
                  y2={y + drop.length}
                  stroke="#B8CBEB"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity={drop.opacity}
                />
              );
            })}
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
