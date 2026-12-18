import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../../shared/theme";

interface Scene4AngelDawnProps {
  /** Frame relative to start of Scene 4 (34.8s -> 0) */
  localFrame: number;
}

/**
 * Escena 4 (34.8s - 47.7s): El ángel y la respuesta al amanecer.
 * - La piedra circular se corre revelando el amanecer dorado.
 * - Dentro del foso, Daniel está de pie ileso junto a un ángel luminoso de trazos cálidos.
 * - Los leones pasan fluidamente de postura tensa a echarse mansamente a sus pies.
 */
export const Scene4AngelDawn: React.FC<Scene4AngelDawnProps> = ({
  localFrame,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  // Stone rolls back open at dawn (0.4s -> 3.6s local)
  const stoneOpenX = interpolate(t, [0.4, 3.6], [-42, -480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Warm dawn light floods the pit as the stone opens
  const dawnFlood = interpolate(t, [0.8, 4.2], [0.18, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Angelic presence radiates strongly as Daniel responds ("Mi Dios envió a su ángel")
  const angelGlow = interpolate(t, [5.5, 9.2], [0.42, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const wingBreath = Math.sin(t * 1.8) * 5;

  // Lions smoothly transition from tense/standing (0) to lying down tamely (1)
  const lionCalm = spring({
    frame: Math.max(0, localFrame - Math.round(5.8 * fps)),
    fps,
    config: { damping: 24, stiffness: 42, mass: 1.3 },
  });

  const lionDropY = interpolate(lionCalm, [0, 1], [0, 56]);
  const lionHeadTilt = interpolate(lionCalm, [0, 1], [-8, 18]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#141622", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <radialGradient id="dawnPitWalls" cx="50%" cy="22%" r="75%">
            <stop offset="0%" stopColor="#5C493F" />
            <stop offset="48%" stopColor="#2A242B" />
            <stop offset="100%" stopColor="#12131C" />
          </radialGradient>

          <linearGradient id="dawnOpeningSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5C26B" />
            <stop offset="55%" stopColor="#FCE0A6" />
            <stop offset="100%" stopColor="#FFF5D9" />
          </linearGradient>

          <linearGradient id="dawnShaft" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFF2CE" stopOpacity="0.58" />
            <stop offset="65%" stopColor={COLORS.gold} stopOpacity="0.22" />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0" />
          </linearGradient>

          <radialGradient id="angelAura" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor="#FFF4D4" stopOpacity="0.72" />
            <stop offset="48%" stopColor={COLORS.gold} stopOpacity="0.28" />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0" />
          </radialGradient>

          <linearGradient id="angelRobe" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFBF0" />
            <stop offset="62%" stopColor="#F5DFB3" />
            <stop offset="100%" stopColor="#D7AD68" />
          </linearGradient>

          <linearGradient id="angelWing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF8E6" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#E6B96E" stopOpacity="0.58" />
          </linearGradient>

          <clipPath id="dawnOpeningClip">
            <circle cx="540" cy="365" r="190" />
          </clipPath>
        </defs>

        {/* Illuminated Stone Den Walls */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#dawnPitWalls)" />

        {/* Circular Top Opening Revealing Golden Dawn */}
        <g clipPath="url(#dawnOpeningClip)">
          <rect x="330" y="160" width="420" height="420" fill="url(#dawnOpeningSky)" />
          {/* Stone Rolling Back Away from Opening */}
          <circle cx={540 + stoneOpenX} cy="365" r="196" fill="#3B3940" />
        </g>
        <circle
          cx="540"
          cy="365"
          r="194"
          fill="none"
          stroke="#28232A"
          strokeWidth="20"
        />

        {/* Golden Dawn Light Shaft Pouring into the Den */}
        <polygon
          points="360,365 720,365 960,1520 120,1520"
          fill="url(#dawnShaft)"
          opacity={dawnFlood}
        />

        {/* Pit Floor */}
        <path
          d="M 0 1320 Q 540 1278 1080 1320 L 1080 1920 L 0 1920 Z"
          fill="#262022"
        />

        {/* Warm Angelic Radiance Behind the Angel */}
        <circle
          cx="650"
          cy="940"
          r="330"
          fill="url(#angelAura)"
          opacity={angelGlow}
        />

        {/* LUMINOUS SERENE ANGEL — Standing Beside Daniel */}
        <g transform="translate(665, 975)" opacity={0.45 + angelGlow * 0.55}>
          {/* Left & Right Graceful Wings (Warm gradients, subtle breathing) */}
          <path
            d={`M -28 -110 Q -195 ${-240 + wingBreath} -230 -45 Q -175 65 -42 90 Z`}
            fill="url(#angelWing)"
          />
          <path
            d={`M 28 -110 Q 205 ${-240 + wingBreath} 240 -45 Q 185 65 42 90 Z`}
            fill="url(#angelWing)"
          />

          {/* Flowing Luminous Robe */}
          <path
            d="M -68 -95 Q 0 -118 68 -95 L 118 355 L -118 355 Z"
            fill="url(#angelRobe)"
          />
          {/* Subtle Golden Sash */}
          <path
            d="M -52 -15 Q 0 12 52 -15 L 62 12 Q 0 38 -62 12 Z"
            fill={COLORS.gold}
            opacity={0.75}
          />

          {/* Gentle Outstretched Calming Arms */}
          <path
            d="M -62 -68 Q -130 10 -158 75"
            fill="none"
            stroke="#F5DFB3"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M 62 -68 Q 130 10 158 75"
            fill="none"
            stroke="#F5DFB3"
            strokeWidth="26"
            strokeLinecap="round"
          />

          {/* Serene Head & Soft Golden Halo Ring */}
          <ellipse
            cx="0"
            cy="-205"
            rx="54"
            ry="14"
            fill="none"
            stroke={COLORS.goldLight}
            strokeWidth="4"
            opacity={0.85}
          />
          <ellipse cx="0" cy="-152" rx="38" ry="46" fill="#FBE6C2" />
          <path
            d="M -38 -158 Q 0 -208 40 -156 Q 22 -176 0 -174 Q -22 -176 -38 -158 Z"
            fill="#D8AA65"
          />
        </g>

        {/* DANIEL — Standing Unharmed & Peaceful Beside the Angel */}
        <g transform="translate(420, 1020)">
          <path
            d="M -62 -60 Q 0 -78 62 -60 L 78 305 L -78 305 Z"
            fill="#344361"
          />
          <path
            d="M -56 -56 Q 0 -24 56 -56 L 44 108 Q 0 126 -54 96 Z"
            fill="#DFBD8A"
          />
          {/* Head Looking Upward Toward the Dawn Opening */}
          <rect x="-16" y="-96" width="32" height="38" rx="10" fill="#CCA07C" />
          <ellipse cx="0" cy="-136" rx="40" ry="48" fill="#E3B590" />
          <path
            d="M -40 -144 Q -42 -192 2 -194 Q 44 -190 42 -140 Q 22 -166 0 -164 Q -22 -166 -40 -144 Z"
            fill="#352116"
          />
          <path
            d="M -36 -126 Q -32 -88 0 -84 Q 32 -88 36 -126 Q 16 -108 0 -108 Q -16 -108 -36 -126 Z"
            fill="#352116"
          />
          {/* Calm Peaceful Smile */}
          <path
            d="M -10 -106 Q 0 -100 10 -106"
            fill="none"
            stroke="#8A573B"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>

        {/* TWO LIONS — Transitioning Smoothly from Tense to Lying Down Tamely */}
        {/* Left Lion */}
        <g transform={`translate(225, ${1265 + lionDropY})`}>
          {/* Resting Body */}
          <path
            d="M -120 45 Q -55 -28 52 -24 Q 108 -18 134 22 L 128 86 L -112 86 Z"
            fill="#8D6136"
          />
          {/* Tucked Front Paws */}
          <ellipse cx="118" cy="80" rx="42" ry="16" fill="#A67442" />
          {/* Full Warm Mane & Resting Head */}
          <g transform={`translate(104, -8) rotate(${lionHeadTilt})`}>
            <circle cx="0" cy="0" r="52" fill="#5A371E" />
            <ellipse cx="32" cy="8" rx="28" ry="22" fill="#B6844E" />
            {/* Calm Closed Eye */}
            <path
              d="M 24 0 Q 32 5 40 0"
              fill="none"
              stroke="#331E10"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Right Lion */}
        <g transform={`translate(855, ${1275 + lionDropY}) scale(-1, 1)`}>
          <path
            d="M -115 45 Q -52 -26 50 -22 Q 104 -16 128 22 L 122 84 L -108 84 Z"
            fill="#835830"
          />
          <ellipse cx="114" cy="78" rx="40" ry="15" fill="#9E6D3D" />
          <g transform={`translate(100, -8) rotate(${lionHeadTilt})`}>
            <circle cx="0" cy="0" r="50" fill="#52311A" />
            <ellipse cx="30" cy="8" rx="27" ry="21" fill="#AE7C48" />
            <path
              d="M 22 0 Q 30 5 38 0"
              fill="none"
              stroke="#331E10"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
