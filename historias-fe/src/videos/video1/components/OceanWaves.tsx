import React from "react";
import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface OceanWavesProps {
  /** 0 = violent storm swells, 1 = calm mirror sea with golden reflections */
  calmProgress: number;
  /** "back" sits behind the boat; "front" overlaps the lower hull */
  layer: "back" | "front";
  /** Optional splash droplets intensity near the boat edge (Scene 2) */
  splashIntensity?: number;
}

/**
 * Generates a smooth sinusoidal SVG wave path spanning x = -60 to 1140.
 */
const buildWavePath = (
  baseY: number,
  amplitude: number,
  wavelength: number,
  phase: number,
  secondaryAmp: number,
): string => {
  const step = 45;
  const points: string[] = [];

  for (let x = -60; x <= 1140; x += step) {
    const y =
      baseY +
      Math.sin((x / wavelength) * Math.PI * 2 + phase) * amplitude +
      Math.cos((x / (wavelength * 0.52)) * Math.PI * 2 - phase * 1.35) *
        secondaryAmp;
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return `M -60,1920 L -60,${baseY} L ${points.join(" L ")} L 1140,1920 Z`;
};

/**
 * Two-plane sinusoidal SVG ocean waves that smoothly transition from stormy swells
 * to a serene golden mirror of water with subtle light reflections.
 */
export const OceanWaves: React.FC<OceanWavesProps> = ({
  calmProgress,
  layer,
  splashIntensity = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Wave energy dampens smoothly as calmProgress approaches 1
  const energy = interpolate(calmProgress, [0, 1], [1, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const backTopColor = interpolateColors(
    calmProgress,
    [0, 0.6, 1],
    ["#1A274A", "#2C3D63", "#4B5673"],
  );
  const backBottomColor = interpolateColors(
    calmProgress,
    [0, 1],
    ["#0E152B", "#1C2944"],
  );

  const frontTopColor = interpolateColors(
    calmProgress,
    [0, 0.6, 1],
    ["#131E3A", "#223254", "#32425E"],
  );
  const frontBottomColor = interpolateColors(
    calmProgress,
    [0, 1],
    ["#090D1A", "#131C30"],
  );

  const crestColor = interpolateColors(
    calmProgress,
    [0, 1],
    ["#6B85B8", "#F5D08A"],
  );

  const reflectionOpacity = interpolate(calmProgress, [0.3, 0.95], [0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (layer === "back") {
    const farWave = buildWavePath(
      1130,
      26 * energy,
      540,
      t * 2.1,
      8 * energy,
    );
    const midWave = buildWavePath(
      1185,
      34 * energy,
      460,
      -t * 2.7 + 1.4,
      11 * energy,
    );

    return (
      <AbsoluteFill>
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ width: "100%", height: "100%", display: "block" }}
        >
          <defs>
            <linearGradient id="oceanBackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={backTopColor} />
              <stop offset="100%" stopColor={backBottomColor} />
            </linearGradient>
          </defs>

          <path d={farWave} fill={backTopColor} opacity={0.82} />
          <path d={midWave} fill="url(#oceanBackGrad)" />

          {/* Mirror golden water shimmer in calm scenes */}
          {reflectionOpacity > 0.02 ? (
            <g opacity={reflectionOpacity}>
              {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
                const y = 1170 + idx * 34;
                const width = 340 - idx * 24 + Math.sin(t * 2.2 + idx) * 26;
                const shiftX = Math.sin(t * 1.4 + idx * 1.3) * 18;
                return (
                  <rect
                    key={idx}
                    x={540 - width / 2 + shiftX}
                    y={y}
                    width={width}
                    height={5}
                    rx={3}
                    fill="#F5D08A"
                    opacity={0.48 - idx * 0.045}
                  />
                );
              })}
            </g>
          ) : null}
        </svg>
      </AbsoluteFill>
    );
  }

  // Front overlapping wave plane
  const frontWaveA = buildWavePath(
    1265,
    40 * energy,
    430,
    t * 3.1 + 0.6,
    12 * energy,
  );
  const frontWaveB = buildWavePath(
    1345,
    30 * energy,
    510,
    -t * 2.4 + 2.5,
    9 * energy,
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
          <linearGradient id="oceanFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={frontTopColor} />
            <stop offset="100%" stopColor={frontBottomColor} />
          </linearGradient>
        </defs>

        {/* Subtle foamy crest highlight */}
        <path
          d={frontWaveA}
          fill="none"
          stroke={crestColor}
          strokeWidth={4}
          opacity={0.32}
        />
        <path d={frontWaveA} fill="url(#oceanFrontGrad)" opacity={0.94} />
        <path d={frontWaveB} fill={frontBottomColor} opacity={0.96} />

        {/* Foreground golden reflection ribbons */}
        {reflectionOpacity > 0.02 ? (
          <g opacity={reflectionOpacity * 0.85}>
            {[0, 1, 2, 3, 4].map((idx) => {
              const y = 1320 + idx * 46;
              const width = 420 - idx * 42 + Math.cos(t * 1.9 + idx) * 28;
              const shiftX = Math.cos(t * 1.1 + idx * 1.5) * 22;
              return (
                <rect
                  key={idx}
                  x={540 - width / 2 + shiftX}
                  y={y}
                  width={width}
                  height={6}
                  rx={3}
                  fill="#F5C26B"
                  opacity={0.34 - idx * 0.05}
                />
              );
            })}
          </g>
        ) : null}

        {/* Water splash droplets hitting the boat edge (Scene 2) */}
        {splashIntensity > 0.02 ? (
          <g opacity={splashIntensity}>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const cycle = (t * 1.7 + i * 0.27) % 1;
              const arcX = 335 + i * 54 + Math.cos(i * 1.8) * 18;
              const arcY = 1225 - Math.sin(cycle * Math.PI) * (55 + (i % 3) * 24);
              const r = 4.5 + (i % 3) * 2.2;
              const dropOpacity = Math.sin(cycle * Math.PI) * 0.72;
              return (
                <circle
                  key={i}
                  cx={arcX}
                  cy={arcY}
                  r={r}
                  fill="#C4D7F5"
                  opacity={dropOpacity}
                />
              );
            })}
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
