import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../../shared/theme";

interface Scene1DecreePalaceProps {
  /** Frame relative to start of Scene 1 (0s -> 0) */
  localFrame: number;
  /** Exact second when the royal seal stamps the parchment */
  stampSec?: number;
}

/**
 * Escena 1 (0s - 16.5s): El decreto injusto.
 * Plano medio en el palacio babilónico:
 * - El rey estampa un sello real dorado sobre un pergamino desplegado (spring + vibración dramática).
 * - Dos consejeros en sombras observan detrás entre columnas babilónicas iluminadas con antorchas.
 */
export const Scene1DecreePalace: React.FC<Scene1DecreePalaceProps> = ({
  localFrame,
  stampSec = 8.5,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  // Slow dramatic push-in toward the royal decree table
  const cameraScale = interpolate(t, [0, 16.5], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // Parchment unrolls smoothly during the first 3 seconds
  const scrollUnroll = interpolate(t, [0.8, 3.8], [0.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // King's hand stamping the golden royal seal onto the parchment with spring()
  const stampStartFrame = Math.round((stampSec - 0.35) * fps);
  const stampDown = spring({
    frame: Math.max(0, localFrame - stampStartFrame),
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.9 },
  });

  const stampLift = spring({
    frame: Math.max(0, localFrame - Math.round((stampSec + 1.1) * fps)),
    fps,
    config: { damping: 22, stiffness: 65, mass: 1.0 },
  });

  const handOffsetY = interpolate(
    stampDown - stampLift * 0.65,
    [0, 1],
    [-190, 0],
  );

  // Brief dramatic vibration right when the seal strikes the parchment
  const impactElapsed = t - stampSec;
  const shakeDecay = interpolate(impactElapsed, [0, 0.42], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isShaking = impactElapsed >= 0 && impactElapsed <= 0.42;
  const shakeX = isShaking ? Math.sin(t * 95) * 9 * shakeDecay : 0;
  const shakeY = isShaking ? Math.cos(t * 110) * 11 * shakeDecay : 0;

  const isStamped = t >= stampSec;

  // Subtle warm torchlight flicker & scheming counselors' slight nod
  const torchFlicker = 0.88 + 0.12 * Math.sin(t * 8.5) * Math.cos(t * 5.1);
  const counselorLean = Math.sin(t * 1.4) * 4;

  return (
    <AbsoluteFill style={{ backgroundColor: "#14111A", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          scale: cameraScale,
          translate: `${shakeX}px ${shakeY}px`,
          transformOrigin: "50% 56%",
        }}
      >
        <defs>
          <linearGradient id="palaceWall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1A1524" />
            <stop offset="52%" stopColor="#2C2131" />
            <stop offset="100%" stopColor="#1B131C" />
          </linearGradient>

          <radialGradient id="torchGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F8C872" stopOpacity="0.58" />
            <stop offset="50%" stopColor="#C97334" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#C97334" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="parchmentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E7C8" />
            <stop offset="65%" stopColor="#DFC798" />
            <stop offset="100%" stopColor="#B89B6B" />
          </linearGradient>

          <linearGradient id="goldSeal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCE1A6" />
            <stop offset="50%" stopColor={COLORS.gold} />
            <stop offset="100%" stopColor="#9A6623" />
          </linearGradient>

          <linearGradient id="royalRobe" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6E1E2B" />
            <stop offset="60%" stopColor="#4A1320" />
            <stop offset="100%" stopColor="#2B0B14" />
          </linearGradient>
        </defs>

        {/* Babylonian Palace Interior */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#palaceWall)" />

        {/* Arched Stone Columns in Background */}
        <path
          d="M 110 260 L 110 1180 L 210 1180 L 210 260 Z M 870 260 L 870 1180 L 970 1180 L 970 260 Z"
          fill="#241C2B"
        />
        <path
          d="M 210 460 Q 540 240 870 460"
          fill="none"
          stroke="#3E2F42"
          strokeWidth="26"
        />

        {/* Flickering Wall Torches */}
        <g opacity={torchFlicker}>
          <circle cx="160" cy="640" r="210" fill="url(#torchGlow)" />
          <circle cx="920" cy="640" r="210" fill="url(#torchGlow)" />
          <ellipse cx="160" cy="632" rx="14" ry="26" fill="#FBE0A2" />
          <ellipse cx="920" cy="632" rx="14" ry="26" fill="#FBE0A2" />
        </g>

        {/* Two Scheming Counselors Watching in the Shadows Behind */}
        <g opacity={0.82}>
          {/* Left Counselor */}
          <g transform={`translate(275, 800) translate(${counselorLean}, 0)`}>
            <path d="M -78 330 L -56 40 Q 0 10 56 40 L 76 330 Z" fill="#1B1624" />
            <ellipse cx="0" cy="-18" rx="40" ry="46" fill="#2A2030" />
            <path d="M -42 -28 Q 0 -78 44 -28 Z" fill="#17121E" />
            {/* Whispering tilted posture */}
            <circle cx="16" cy="-18" r="3" fill={COLORS.gold} opacity={0.55} />
          </g>

          {/* Right Counselor */}
          <g transform={`translate(805, 810) translate(${-counselorLean}, 0)`}>
            <path d="M -76 320 L -54 40 Q 0 10 56 40 L 78 320 Z" fill="#1B1624" />
            <ellipse cx="0" cy="-18" rx="40" ry="46" fill="#2A2030" />
            <path d="M -42 -28 Q 0 -78 44 -28 Z" fill="#17121E" />
            <circle cx="-16" cy="-18" r="3" fill={COLORS.gold} opacity={0.55} />
          </g>
        </g>

        {/* KING DARIUS — Medium Shot Seated Behind the Royal Table */}
        <g transform="translate(540, 770)">
          {/* Royal Robe & Golden Trim */}
          <path
            d="M -150 380 L -118 40 Q 0 -10 118 40 L 152 380 Z"
            fill="url(#royalRobe)"
          />
          <path
            d="M -74 28 Q 0 92 74 28"
            fill="none"
            stroke="url(#goldSeal)"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* Neck, Head & Babylonian Beard */}
          <rect x="-26" y="-42" width="52" height="54" rx="14" fill="#B98562" />
          <ellipse cx="0" cy="-94" rx="52" ry="60" fill="#C9946F" />
          <path
            d="M -48 -78 Q -42 -14 0 -8 Q 42 -14 48 -78 Q 22 -52 0 -52 Q -22 -52 -48 -78 Z"
            fill="#2B1B15"
          />
          {/* Troubled / Solemn Eyes Looking Down at the Decree */}
          <path
            d="M -26 -102 L -8 -98 M 8 -98 L 26 -102"
            stroke="#281812"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="-17" cy="-90" r="3.8" fill="#1E120D" />
          <circle cx="17" cy="-90" r="3.8" fill="#1E120D" />

          {/* Golden Babylonian Crown */}
          <path
            d="M -56 -124 L -48 -196 L -18 -172 L 0 -206 L 18 -172 L 48 -196 L 56 -124 Z"
            fill="url(#goldSeal)"
          />
          <rect x="-56" y="-134" width="112" height="16" rx="4" fill="#8C591E" />
        </g>

        {/* Heavy Carved Wooden Royal Table in Foreground */}
        <path
          d="M 40 1070 L 1040 1070 L 1080 1920 L 0 1920 Z"
          fill="#3A2319"
        />
        <rect x="40" y="1062" width="1000" height="26" rx="6" fill="#5A3726" />

        {/* Unrolled Decree Parchment Scroll */}
        <g transform="translate(540, 1235)">
          <g transform={`scale(${scrollUnroll}, 1)`}>
            {/* Parchment Sheet */}
            <rect
              x="-320"
              y="-125"
              width="640"
              height="255"
              rx="8"
              fill="url(#parchmentGrad)"
            />
            {/* Decorative Ancient Decree Script Lines */}
            <g stroke="#7A5A3A" strokeWidth="5" strokeLinecap="round" opacity={0.62}>
              <line x1="-245" y1="-68" x2="225" y2="-68" />
              <line x1="-245" y1="-34" x2="185" y2="-34" />
              <line x1="-245" y1="0" x2="210" y2="0" />
              <line x1="-245" y1="34" x2="115" y2="34" />
            </g>

            {/* Wooden Scroll Rollers */}
            <rect x="-340" y="-142" width="32" height="290" rx="14" fill="#6D4123" />
            <rect x="308" y="-142" width="32" height="290" rx="14" fill="#6D4123" />

            {/* Crimson Wax & Golden Royal Seal Imprint (appears on stamp!) */}
            {isStamped ? (
              <g transform="translate(155, 58)">
                <circle cx="0" cy="0" r="44" fill="#8C1E22" />
                <circle
                  cx="0"
                  cy="0"
                  r="34"
                  fill="none"
                  stroke={COLORS.gold}
                  strokeWidth="5"
                />
                <polygon
                  points="0,-18 6,-5 20,-5 9,4 13,18 0,10 -13,18 -9,4 -20,-5 -6,-5"
                  fill={COLORS.gold}
                />
              </g>
            ) : null}
          </g>
        </g>

        {/* King's Hand Holding Golden Royal Seal Stamping Down */}
        <g transform={`translate(695, ${1265 + handOffsetY})`}>
          {/* Forearm Sleeve */}
          <path
            d="M 40 -260 Q 85 -165 70 -65 L -15 -70 Q -10 -160 -35 -260 Z"
            fill="url(#royalRobe)"
          />
          <rect x="-20" y="-82" width="96" height="20" rx="6" fill="url(#goldSeal)" />
          {/* Hand */}
          <ellipse cx="22" cy="-42" rx="44" ry="34" fill="#C9946F" />
          {/* Golden Signet Stamp Handle & Base */}
          <rect x="-12" y="-36" width="26" height="58" rx="8" fill="url(#goldSeal)" />
          <ellipse cx="1" cy="24" rx="42" ry="15" fill="url(#goldSeal)" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
