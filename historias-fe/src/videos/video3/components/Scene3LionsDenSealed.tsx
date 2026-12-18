import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useVideoConfig,
} from "remotion";

interface Scene3LionsDenSealedProps {
  /** Frame relative to start of Scene 3 (25.8s -> 0) */
  localFrame: number;
}

/**
 * Escena 3 (25.8s - 34.8s): El foso sellado.
 * Plano desde el interior oscuro del foso mirando hacia arriba:
 * - Una piedra circular gigante se desliza cubriendo la abertura superior (translateX
 *   con desaceleración pesada) dejando pasar solo una rendija de luz azul nocturna.
 * - En las sombras se distinguen siluetas de leones acercándose lentamente.
 */
export const Scene3LionsDenSealed: React.FC<Scene3LionsDenSealedProps> = ({
  localFrame,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  // Heavy circular stone rolls across the top opening around 3.0s - 6.8s local (~28.8s - 32.6s global)
  const stoneSlideX = interpolate(t, [2.6, 6.6], [-470, -42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const stoneRotateDeg = interpolate(t, [2.6, 6.6], [-48, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Moonlight beam narrows into a thin nocturnal blue sliver as stone seals the den
  const moonlightOpacity = interpolate(t, [2.6, 6.6], [0.72, 0.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Two lion silhouettes prowling slowly closer from the left & right pit shadows
  const lionLeftX = interpolate(t, [1.5, 9.0], [110, 265], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
  const lionRightX = interpolate(t, [2.0, 9.0], [970, 815], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
  const prowlBob = Math.sin(t * 2.6) * 6;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0D16", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <radialGradient id="denWalls" cx="50%" cy="22%" r="72%">
            <stop offset="0%" stopColor="#212B45" />
            <stop offset="48%" stopColor="#121726" />
            <stop offset="100%" stopColor="#080A12" />
          </radialGradient>

          <linearGradient id="nightSkyOpening" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#18274A" />
            <stop offset="100%" stopColor="#3B5B8C" />
          </linearGradient>

          <linearGradient id="moonSliverBeam" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#8DB4E8" stopOpacity="0.46" />
            <stop offset="70%" stopColor="#466794" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#466794" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="giantStoneGrad" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#696568" />
            <stop offset="65%" stopColor="#3D3B40" />
            <stop offset="100%" stopColor="#1E1D24" />
          </radialGradient>

          <clipPath id="pitOpeningClip">
            <circle cx="540" cy="430" r="215" />
          </clipPath>
        </defs>

        {/* Dark Stone Pit Interior */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#denWalls)" />

        {/* Vertical Stone Pit Walls (upward perspective lines) */}
        <g stroke="#1C2233" strokeWidth="6" opacity={0.55}>
          <line x1="330" y1="470" x2="40" y2="1550" />
          <line x1="750" y1="470" x2="1040" y2="1550" />
          <line x1="430" y1="620" x2="260" y2="1650" />
          <line x1="650" y1="620" x2="820" y2="1650" />
        </g>

        {/* Circular Opening at Top of the Den */}
        <g clipPath="url(#pitOpeningClip)">
          <rect x="310" y="200" width="460" height="460" fill="url(#nightSkyOpening)" />
          {/* Night stars visible before stone closes */}
          <circle cx="480" cy="340" r="3" fill="#DCEAFF" opacity={0.8} />
          <circle cx="615" cy="315" r="3.5" fill="#DCEAFF" opacity={0.85} />
          <circle cx="575" cy="410" r="2.5" fill="#DCEAFF" opacity={0.7} />

          {/* Giant Circular Stone Sliding Across Opening (leaving a nocturnal blue crescent sliver) */}
          <g
            transform={`translate(${540 + stoneSlideX}, 430) rotate(${stoneRotateDeg})`}
          >
            <circle cx="0" cy="0" r="222" fill="url(#giantStoneGrad)" />
            <path
              d="M -110 -80 Q -20 -45 65 -95 M -135 35 Q -10 75 110 20"
              fill="none"
              stroke="#242329"
              strokeWidth="8"
              strokeLinecap="round"
              opacity={0.6}
            />
          </g>
        </g>

        {/* Jagged Stone Rim Around Opening */}
        <circle
          cx="540"
          cy="430"
          r="218"
          fill="none"
          stroke="#191E2D"
          strokeWidth="22"
        />

        {/* Nocturnal Blue Moonlight Shaft Descending into the Pit */}
        <polygon
          points="660,310 755,430 890,1520 380,1520"
          fill="url(#moonSliverBeam)"
          opacity={moonlightOpacity}
        />

        {/* Pit Floor */}
        <path
          d="M 0 1325 Q 540 1275 1080 1325 L 1080 1920 L 0 1920 Z"
          fill="#0B0E17"
        />

        {/* Lion Silhouette 1 — Approaching Slowly from Left Shadow */}
        <g transform={`translate(${lionLeftX}, ${1260 + prowlBob})`}>
          {/* Muscular Body & Tail */}
          <path
            d="M -135 55 Q -60 -35 55 -28 Q 108 -22 135 12 L 122 115 L 78 115 L 72 48 L -52 48 L -75 115 L -118 115 Z"
            fill="#141926"
          />
          <path
            d="M -130 30 Q -178 10 -165 -34"
            fill="none"
            stroke="#141926"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Full Mane & Head */}
          <circle cx="110" cy="-22" r="56" fill="#101420" />
          <ellipse cx="148" cy="-16" rx="28" ry="22" fill="#161C2B" />
          {/* Subtle Warm Amber Eye Glint */}
          <ellipse cx="145" cy="-24" rx="5.5" ry="3.2" fill="#E6B262" opacity={0.85} />
        </g>

        {/* Lion Silhouette 2 — Approaching Slowly from Right Shadow */}
        <g transform={`translate(${lionRightX}, ${1285 - prowlBob}) scale(-1, 1)`}>
          <path
            d="M -125 50 Q -55 -32 50 -24 Q 102 -18 128 12 L 116 110 L 74 110 L 68 46 L -48 46 L -68 110 L -110 110 Z"
            fill="#111622"
          />
          <circle cx="104" cy="-20" r="52" fill="#0D111C" />
          <ellipse cx="140" cy="-14" rx="26" ry="20" fill="#141A28" />
          <ellipse cx="138" cy="-22" rx="5.2" ry="3" fill="#E6B262" opacity={0.82} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
