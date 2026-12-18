import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface BoatIllustrationProps {
  /** 0 = rough storm rocking, 1 = gentle peaceful floating */
  calmProgress: number;
  /** Show worried disciples inside the boat (Scenes 1 & 2) */
  showDisciples?: boolean;
  /** Show serene sleeping Jesus figure in the stern (Scene 2) */
  showSleepingJesusInStern?: boolean;
  /** Optional custom scale/offset for camera framing */
  scale?: number;
  offsetX?: number;
  offsetY?: number;
}

/**
 * Illustrated wooden Galilean boat with billowing linen sail, layered wood-tone volume,
 * rocking physics (rotate + translateY), worried disciples, and optional warm rim lighting.
 */
export const BoatIllustration: React.FC<BoatIllustrationProps> = ({
  calmProgress,
  showDisciples = true,
  showSleepingJesusInStern = false,
  scale = 1,
  offsetX = 0,
  offsetY = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const stormFactor = interpolate(calmProgress, [0, 1], [1, 0.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Smooth rocking motion driven by sine waves at 60fps
  const rotateDeg =
    Math.sin(t * 2.35) * 7.8 * stormFactor +
    Math.cos(t * 1.45) * 2.2 * stormFactor;
  const bobY =
    Math.sin(t * 2.35 - 0.5) * 24 * stormFactor +
    Math.cos(t * 1.1) * 5;

  // Sail billow swells strongly in storm wind, relaxes softly in calm
  const billow =
    interpolate(calmProgress, [0, 1], [72, 18], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    Math.sin(t * 5.2) * 12 * stormFactor;

  const warmRimOpacity = interpolate(calmProgress, [0.35, 1], [0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Worried disciple gesture oscillation
  const worryMotion = Math.sin(t * 4.2) * 5;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <linearGradient id="hullOuter" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8E5835" />
            <stop offset="52%" stopColor="#6A3E23" />
            <stop offset="100%" stopColor="#3E2212" />
          </linearGradient>

          <linearGradient id="hullInner" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#56321C" />
            <stop offset="100%" stopColor="#351D10" />
          </linearGradient>

          <linearGradient id="sailGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5EBDA" />
            <stop offset="65%" stopColor="#DECBAE" />
            <stop offset="100%" stopColor="#B89F80" />
          </linearGradient>

          <radialGradient id="sternWarmGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5D08A" stopOpacity="0.62" />
            <stop offset="60%" stopColor="#F5C26B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F5C26B" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g
          transform={`translate(${540 + offsetX}, ${1185 + offsetY + bobY}) scale(${scale}) rotate(${rotateDeg})`}
        >
          {/* Mast & Yardarm */}
          <rect x="-8" y="-360" width="16" height="360" rx="5" fill="#5D3720" />
          <rect
            x="-135"
            y="-318"
            width="285"
            height="12"
            rx="6"
            fill="#6E4226"
            transform="rotate(-7, 0, -312)"
          />

          {/* Rigging ropes */}
          <line
            x1="0"
            y1="-345"
            x2="-250"
            y2="-24"
            stroke="#A58A6E"
            strokeWidth="3"
            opacity={0.7}
          />
          <line
            x1="0"
            y1="-345"
            x2="260"
            y2="-36"
            stroke="#A58A6E"
            strokeWidth="3"
            opacity={0.7}
          />

          {/* Billowing Linen Sail */}
          <path
            d={`M -115 -300 Q ${12 + billow} -185 110 -80 Q ${-20 + billow * 0.6} -65 -140 -95 Q ${-105 + billow * 0.4} -195 -115 -300 Z`}
            fill="url(#sailGrad)"
          />
          {/* Sail seam shadow lines for volume */}
          <path
            d={`M -92 -232 Q ${8 + billow * 0.65} -162 85 -112`}
            fill="none"
            stroke="#AE9474"
            strokeWidth="2.5"
            opacity={0.5}
          />
          <path
            d={`M -108 -164 Q ${-10 + billow * 0.5} -125 65 -95`}
            fill="none"
            stroke="#AE9474"
            strokeWidth="2.5"
            opacity={0.45}
          />

          {/* Boat Interior (Gunwale recess) */}
          <path
            d="M -275 -38 Q 0 -10 285 -46 L 245 20 L -240 20 Z"
            fill="url(#hullInner)"
          />

          {/* Soft warm glow around stern when Jesus sleeps there */}
          {showSleepingJesusInStern ? (
            <g transform="translate(-150, -32)">
              <ellipse cx="0" cy="0" rx="115" ry="72" fill="url(#sternWarmGlow)" />
              {/* Folded warm blanket / cushion */}
              <ellipse cx="-2" cy="14" rx="58" ry="20" fill="#B56A3F" />
              {/* Sleeping Jesus silhouette (serene, warm tunic + gold mantle) */}
              <path
                d="M -46 12 Q -10 -14 48 6 Q 36 22 -42 22 Z"
                fill="#F7F1E5"
              />
              <path
                d="M -18 14 Q 14 -6 46 8 Q 34 20 -16 20 Z"
                fill="#F5C26B"
              />
              {/* Head resting serenely */}
              <circle cx="-38" cy="-4" r="17" fill="#E6B994" />
              <path
                d="M -54 -4 Q -52 -22 -34 -22 Q -22 -20 -21 -8 Q -34 -12 -54 -4 Z"
                fill="#4A2D1A"
              />
              {/* Peaceful closed eye */}
              <path
                d="M -36 -2 Q -32 1 -28 -2"
                fill="none"
                stroke="#4A2D1A"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          ) : null}

          {/* Worried Disciples near mid-bow */}
          {showDisciples ? (
            <g>
              {/* Disciple 1 leaning forward with raised arms */}
              <g transform={`translate(75, -52) rotate(${worryMotion * 0.5})`}>
                <path
                  d="M -22 46 Q -18 -4 0 -14 Q 18 -4 24 46 Z"
                  fill="#4A5A78"
                />
                <circle cx="0" cy="-26" r="15" fill="#DDA984" />
                <path
                  d="M -14 -28 Q 0 -43 15 -28 Q 10 -34 -14 -28 Z"
                  fill="#3B2518"
                />
                {/* Raised concerned arm */}
                <path
                  d="M -12 4 Q -36 -18 -44 -34"
                  fill="none"
                  stroke="#DDA984"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </g>

              {/* Disciple 2 clutching the mast / looking toward stern */}
              <g transform={`translate(148, -48) rotate(${-worryMotion * 0.4})`}>
                <path
                  d="M -20 44 Q -14 -2 2 -12 Q 20 -2 22 44 Z"
                  fill="#6E4E45"
                />
                <circle cx="0" cy="-24" r="14" fill="#D49E7A" />
                <path
                  d="M -14 -25 Q 0 -39 14 -25 Z"
                  fill="#2F1E14"
                />
              </g>
            </g>
          ) : null}

          {/* Boat Exterior Wooden Hull */}
          <path
            d="M -290 -40 Q -265 78 -145 102 L 155 102 Q 272 78 302 -50 Q 120 -8 0 -12 Q -135 -14 -290 -40 Z"
            fill="url(#hullOuter)"
          />

          {/* Wooden plank lines for illustrated texture */}
          <path
            d="M -262 8 Q 0 36 274 2"
            fill="none"
            stroke="#4B2A16"
            strokeWidth="3.5"
            opacity={0.65}
          />
          <path
            d="M -230 52 Q 0 74 242 46"
            fill="none"
            stroke="#3B2010"
            strokeWidth="3.5"
            opacity={0.7}
          />

          {/* Upper Wooden Rim */}
          <path
            d="M -294 -42 Q -130 -14 0 -12 Q 125 -8 306 -52"
            fill="none"
            stroke="#A86D44"
            strokeWidth="9"
            strokeLinecap="round"
          />

          {/* Warm golden rim light on hull & sail during calm scenes */}
          {warmRimOpacity > 0.02 ? (
            <path
              d="M -292 -44 Q -130 -16 0 -14 Q 125 -10 304 -54"
              fill="none"
              stroke="#F5D08A"
              strokeWidth="4"
              strokeLinecap="round"
              opacity={warmRimOpacity}
            />
          ) : null}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
