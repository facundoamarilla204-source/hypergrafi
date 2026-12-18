import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../../shared/theme";

interface Scene2DanielWindowProps {
  /** Frame relative to start of Scene 2 (16.5s -> 0) */
  localFrame: number;
}

/**
 * Escena 2 (16.5s - 25.8s): La fidelidad de Daniel.
 * Interior de la habitación de Daniel al atardecer:
 * - Postigos de madera se abren en perspectiva revelando el cielo cálido hacia Jerusalén.
 * - Daniel se arrodilla con fluidez (spring) con las manos unidas en oración,
 *   bañado por un haz de luz natural diagonal.
 */
export const Scene2DanielWindow: React.FC<Scene2DanielWindowProps> = ({
  localFrame,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  // Shutters swing open smoothly around 2.6s local (~19.1s global: "abrió las ventanas")
  const shutterOpen = spring({
    frame: Math.max(0, localFrame - Math.round(2.4 * fps)),
    fps,
    config: { damping: 24, stiffness: 52, mass: 1.1 },
  });

  // Perspective horizontal scale of wooden shutters (1 = closed -> 0.16 = swung wide open)
  const shutterScaleX = interpolate(shutterOpen, [0, 1], [1, 0.16]);

  // Daniel kneels gracefully around 5.6s local (~22.1s global: "y se arrodilló a orar")
  const kneelProgress = spring({
    frame: Math.max(0, localFrame - Math.round(5.4 * fps)),
    fps,
    config: { damping: 22, stiffness: 48, mass: 1.2 },
  });

  const danielDropY = interpolate(kneelProgress, [0, 1], [0, 138]);
  const headBowDeg = interpolate(kneelProgress, [0, 1], [-4, 16]);
  const handsLiftY = interpolate(kneelProgress, [0, 1], [28, -8]);

  // Diagonal warm sunset light streaming into the chamber as shutters open
  const sunBeamOpacity = interpolate(shutterOpen, [0.15, 1], [0.06, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1D1924", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <linearGradient id="chamberWall" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#26202E" />
            <stop offset="55%" stopColor="#382C36" />
            <stop offset="100%" stopColor="#1E1821" />
          </linearGradient>

          <linearGradient id="jerusalemSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B4268" />
            <stop offset="46%" stopColor="#B86B52" />
            <stop offset="82%" stopColor="#F0AE63" />
            <stop offset="100%" stopColor="#FCE0A2" />
          </linearGradient>

          <linearGradient id="diagonalLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0C4" stopOpacity="0.54" />
            <stop offset="60%" stopColor={COLORS.gold} stopOpacity="0.22" />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0" />
          </linearGradient>

          <linearGradient id="woodShutter" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C4E2E" />
            <stop offset="100%" stopColor="#4A2B18" />
          </linearGradient>

          <linearGradient id="danielRobe" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#465778" />
            <stop offset="65%" stopColor="#2E3B56" />
            <stop offset="100%" stopColor="#1D263A" />
          </linearGradient>

          <clipPath id="windowArchClip">
            <path d="M 190 470 Q 375 310 560 470 L 560 940 L 190 940 Z" />
          </clipPath>
        </defs>

        {/* Stone Chamber Wall */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#chamberWall)" />

        {/* Stone Chamber Floor */}
        <path
          d="M 0 1245 L 1080 1245 L 1080 1920 L 0 1920 Z"
          fill="#2B2125"
        />

        {/* Arched Window Looking Toward Jerusalem */}
        <g clipPath="url(#windowArchClip)">
          <rect x="180" y="320" width="390" height="630" fill="url(#jerusalemSky)" />
          {/* Warm Setting Sun */}
          <circle cx="375" cy="740" r="68" fill="#FFF3CF" opacity={0.92} />
          {/* Distant Jerusalem Cityscape & Domes Silhouette */}
          <path
            d="M 180 865 L 220 865 L 220 825 L 265 825 L 265 855 L 305 855 Q 335 800 365 855 L 405 855 L 405 812 L 458 812 L 458 850 Q 492 805 526 850 L 570 850 L 570 950 L 180 950 Z"
            fill="#4B3038"
          />
        </g>

        {/* Stone Window Arch Frame */}
        <path
          d="M 190 470 Q 375 310 560 470 L 560 940 L 190 940 Z"
          fill="none"
          stroke="#59474A"
          strokeWidth="20"
        />
        <rect x="165" y="936" width="420" height="26" rx="6" fill="#634F50" />

        {/* Left Wooden Shutter (hinged at x=190) */}
        <g transform={`translate(190, 470) scale(${shutterScaleX}, 1)`}>
          <rect
            x="0"
            y="0"
            width="185"
            height="466"
            fill="url(#woodShutter)"
            stroke="#361E10"
            strokeWidth="5"
          />
          <line x1="0" y1="155" x2="185" y2="155" stroke="#361E10" strokeWidth="5" />
          <line x1="0" y1="310" x2="185" y2="310" stroke="#361E10" strokeWidth="5" />
        </g>

        {/* Right Wooden Shutter (hinged at x=560) */}
        <g transform={`translate(560, 470) scale(${shutterScaleX}, 1)`}>
          <rect
            x="-185"
            y="0"
            width="185"
            height="466"
            fill="url(#woodShutter)"
            stroke="#361E10"
            strokeWidth="5"
          />
          <line x1="-185" y1="155" x2="0" y2="155" stroke="#361E10" strokeWidth="5" />
          <line x1="-185" y1="310" x2="0" y2="310" stroke="#361E10" strokeWidth="5" />
        </g>

        {/* Natural Diagonal Shaft of Golden Sunset Light */}
        <polygon
          points="205,465 555,465 1040,1490 360,1490"
          fill="url(#diagonalLight)"
          opacity={sunBeamOpacity}
        />

        {/* DANIEL — Kneeling in Prayer Facing the Window */}
        <g transform={`translate(690, ${955 + danielDropY})`}>
          {/* Soft floor shadow */}
          <ellipse
            cx="0"
            cy={345 - danielDropY * 0.65}
            rx="115"
            ry="22"
            fill="#130E14"
            opacity={0.5}
          />

          {/* Kneeling Robe Base */}
          <path
            d={`M -72 165 Q -120 ${295 - danielDropY * 0.65} -55 ${340 - danielDropY * 0.65} L 118 ${340 - danielDropY * 0.65} Q 92 ${255 - danielDropY * 0.45} 68 165 Z`}
            fill="#232E45"
          />

          {/* Noble Tunic & Warm Shawl */}
          <path
            d="M -68 -48 Q 0 -66 72 -48 L 86 215 L -82 215 Z"
            fill="url(#danielRobe)"
          />
          {/* Warm Gold-Trimmed Prayer Shawl */}
          <path
            d="M -66 -44 Q -10 -12 58 -44 L 46 112 Q -12 135 -76 92 Z"
            fill="#D8B684"
            opacity={0.9}
          />

          {/* Clasped Praying Hands Facing Toward Jerusalem */}
          <g transform={`translate(-76, ${18 + handsLiftY})`}>
            <path
              d="M 48 -42 Q 4 8 -28 24"
              fill="none"
              stroke="#3B4B6B"
              strokeWidth="32"
              strokeLinecap="round"
            />
            <ellipse cx="-38" cy="24" rx="22" ry="16" fill="#D8A784" />
            <ellipse cx="-48" cy="12" rx="14" ry="22" fill="#E3B592" transform="rotate(-18, -48, 12)" />
          </g>

          {/* Head Gently Bowed in Devoted Prayer */}
          <g transform={`translate(-6, -58) rotate(${-headBowDeg})`}>
            <rect x="-18" y="-30" width="36" height="40" rx="12" fill="#CCA07C" />
            <ellipse cx="-4" cy="-76" rx="44" ry="52" fill="#DFB08A" />
            {/* Dark Hair & Neat Beard */}
            <path
              d="M -46 -84 Q -46 -138 2 -140 Q 48 -136 46 -78 Q 28 -110 0 -108 Q -28 -110 -46 -84 Z"
              fill="#352116"
            />
            <path
              d="M -42 -66 Q -36 -26 -6 -22 Q 20 -26 28 -58 Q 8 -46 -10 -46 Q -28 -46 -42 -66 Z"
              fill="#352116"
            />
            {/* Closed Peaceful Eye */}
            <path
              d="M -30 -74 Q -22 -70 -14 -74"
              fill="none"
              stroke="#2C1A11"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Subtle dust motes drifting inside the golden sunbeam */}
        <g opacity={sunBeamOpacity * 0.75}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const x = 350 + i * 74 + Math.sin(t * 0.9 + i) * 14;
            const y = 660 + i * 76 - ((t * 18 + i * 25) % 140);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={3.5 + (i % 3)}
                fill={COLORS.goldLight}
                opacity={0.45}
              />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
