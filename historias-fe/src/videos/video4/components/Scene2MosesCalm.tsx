import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../../shared/theme";

interface Scene2MosesCalmProps {
  /** Frame relative to start of Scene 2 (12s -> 0) */
  localFrame: number;
}

interface WindStreak {
  id: number;
  y: number;
  width: number;
  speed: number;
  offset: number;
  opacity: number;
}

/**
 * Escena 2 (12s - 22s): La calma de Moisés.
 * Plano medio de Moisés con túnica cálida, barba y vara de madera,
 * de pie con firmeza mientras el viento mueve su manto (rotate/ondulación SVG)
 * y detrás suyo se ve la silueta del pueblo esperando.
 */
export const Scene2MosesCalm: React.FC<Scene2MosesCalmProps> = ({
  localFrame,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  // Calm, dignified push-in on Moses
  const cameraScale = interpolate(t, [0, 10], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // Gentle breathing & firm stance
  const breathY = Math.sin(t * 1.6) * 3.5;

  // Wind rippling Moses' mantle (both rotation and SVG wave control points)
  const cloakRotDeg = Math.sin(t * 3.2) * 4.5 + Math.cos(t * 5.1) * 1.8;
  const cloakWave1 = Math.sin(t * 4.2) * 28;
  const cloakWave2 = Math.cos(t * 3.6 + 0.9) * 34;
  const beardSway = Math.sin(t * 3.8 + 0.4) * 7;

  // Subtle staff steadiness with tiny wind tremor
  const staffTilt = Math.sin(t * 1.9) * 0.6;

  // Distant sea swell behind the waiting crowd
  const seaSwellY = Math.sin(t * 1.7) * 8;

  const windStreaks = useMemo<WindStreak[]>(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      y: 260 + random(`v4-s2-wy-${i}`) * 1120,
      width: 140 + random(`v4-s2-ww-${i}`) * 240,
      speed: 240 + random(`v4-s2-ws-${i}`) * 220,
      offset: random(`v4-s2-wo-${i}`) * 1400,
      opacity: 0.08 + random(`v4-s2-wp-${i}`) * 0.14,
    }));
  }, []);

  return (
    <AbsoluteFill style={{ backgroundColor: "#111829", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          scale: cameraScale,
          transformOrigin: "50% 48%",
        }}
      >
        <defs>
          <linearGradient id="v4S2Sky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0E1526" />
            <stop offset="48%" stopColor="#1A2944" />
            <stop offset="85%" stopColor="#32415C" />
            <stop offset="100%" stopColor="#564C54" />
          </linearGradient>

          <radialGradient id="v4S2WarmHalo" cx="50%" cy="38%" r="44%">
            <stop offset="0%" stopColor={COLORS.goldSoft} stopOpacity="0.24" />
            <stop offset="55%" stopColor={COLORS.gold} stopOpacity="0.08" />
            <stop offset="100%" stopColor="#162238" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="v4S2Tunic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D6B185" />
            <stop offset="55%" stopColor="#B5895C" />
            <stop offset="100%" stopColor="#7C5638" />
          </linearGradient>

          <linearGradient id="v4S2Mantle" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A85C3A" />
            <stop offset="58%" stopColor="#7F3E26" />
            <stop offset="100%" stopColor="#4F2417" />
          </linearGradient>

          <linearGradient id="v4S2Skin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6B892" />
            <stop offset="60%" stopColor="#C8926A" />
            <stop offset="100%" stopColor="#946243" />
          </linearGradient>

          <linearGradient id="v4S2Staff" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8A5E3B" />
            <stop offset="50%" stopColor="#5C3A21" />
            <stop offset="100%" stopColor="#3B2313" />
          </linearGradient>
        </defs>

        {/* Atmospheric Night Sky */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#v4S2Sky)" />
        <rect x="0" y="0" width="1080" height="1400" fill="url(#v4S2WarmHalo)" />

        {/* Distant Sea Horizon */}
        <path
          d={`M 0 ${1140 + seaSwellY} Q 270 ${1115 - seaSwellY} 540 ${1140 + seaSwellY} Q 810 ${1165 - seaSwellY} 1080 ${1135 + seaSwellY} L 1080 1920 L 0 1920 Z`}
          fill="#162238"
        />

        {/* Sandy Shore Rise */}
        <path
          d="M 0 1230 Q 340 1190 680 1225 Q 920 1250 1080 1220 L 1080 1920 L 0 1920 Z"
          fill="#242029"
        />

        {/* Silhouettes of the People of Israel Waiting Behind Moses */}
        <g opacity="0.82">
          {[
            { x: 95, y: 1295, h: 128 },
            { x: 165, y: 1310, h: 112 },
            { x: 235, y: 1300, h: 136 },
            { x: 308, y: 1320, h: 102 },
            { x: 775, y: 1315, h: 118 },
            { x: 845, y: 1300, h: 132 },
            { x: 918, y: 1312, h: 108 },
            { x: 988, y: 1298, h: 126 },
          ].map((p, idx) => {
            const gentleShift = Math.sin(t * 1.2 + idx) * 2.5;
            return (
              <g key={idx} transform={`translate(${p.x + gentleShift}, ${p.y})`}>
                <path
                  d={`M -26 20 L -18 ${-p.h + 26} Q 0 ${-p.h + 14} 18 ${-p.h + 26} L 26 20 Z`}
                  fill="#131622"
                />
                <circle cx="0" cy={-p.h + 8} r="15" fill="#131622" />
              </g>
            );
          })}
        </g>

        {/* MOSES — Medium Shot, Standing Firmly in the Night Wind */}
        <g transform={`translate(540, ${985 + breathY})`}>
          {/* Flowing Outer Mantle Behind Shoulders — Animated with rotate + SVG wave */}
          <g transform={`rotate(${cloakRotDeg}, -70, -140)`}>
            <path
              d={`M -115 -140 Q ${-220 + cloakWave1} 40 ${-275 + cloakWave2} 310 Q ${-140 + cloakWave1 * 0.5} 390 -40 350 L -20 -110 Z`}
              fill="url(#v4S2Mantle)"
            />
            <path
              d={`M 95 -135 Q ${220 + cloakWave1 * 0.85} 30 ${285 + cloakWave2 * 1.15} 290 Q ${170 + cloakWave1 * 0.6} 360 60 330 L 40 -110 Z`}
              fill="#6B331F"
              opacity="0.92"
            />
          </g>

          {/* Warm Tunic Torso */}
          <path
            d="M -135 -125 Q 0 -165 135 -125 L 185 520 L -185 520 Z"
            fill="url(#v4S2Tunic)"
          />

          {/* Woven Belt / Sash */}
          <path
            d="M -146 135 Q 0 162 146 135 L 154 185 Q 0 212 -154 185 Z"
            fill="#5C3120"
          />

          {/* Draped Front Mantle Over Left Shoulder */}
          <path
            d={`M -140 -128 Q -35 -75 95 -126 L 118 220 Q ${-10 + cloakWave1 * 0.25} 180 -145 250 Z`}
            fill="url(#v4S2Mantle)"
          />
          {/* Subtle Warm Rim Highlight Along Shoulders */}
          <path
            d="M -135 -125 Q 0 -160 135 -125"
            fill="none"
            stroke={COLORS.goldSoft}
            strokeWidth="4.5"
            opacity="0.45"
          />

          {/* Neck */}
          <rect x="-42" y="-215" width="84" height="96" rx="28" fill="#BA8560" />

          {/* Head */}
          <ellipse cx="0" cy="-290" rx="88" ry="108" fill="url(#v4S2Skin)" />

          {/* Flowing Silver-Gray Hair */}
          <path
            d={`M -94 -295 Q -102 -412 0 -416 Q 102 -412 94 -295 Q 112 -225 ${108 + beardSway * 0.6} -170 L 72 -185 Q 68 -260 66 -310 Q 0 -350 -66 -310 Q -68 -260 -74 -185 L ${-108 + beardSway * 0.4} -175 Q -110 -225 -94 -295 Z`}
            fill="#C8C4BC"
          />

          {/* Full Flowing Beard (Subtly Moved by Wind) */}
          <path
            d={`M -78 -265 Q -72 -155 ${beardSway} -125 Q 74 -155 78 -265 Q 38 -220 0 -220 Q -38 -220 -78 -265 Z`}
            fill="#D8D4CC"
          />
          <path
            d={`M -52 -232 Q ${beardSway * 0.5} -162 52 -232`}
            fill="none"
            stroke="#ABA69E"
            strokeWidth="3.5"
            opacity="0.65"
          />

          {/* Calm Resolute Brows & Eyes */}
          <path
            d="M -52 -322 Q -28 -330 -10 -322 M 10 -322 Q 28 -330 52 -322"
            fill="none"
            stroke="#8B867E"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <ellipse cx="-31" cy="-298" rx="12" ry="7" fill="#F8F3E8" />
          <circle cx="-31" cy="-298" r="5" fill="#2A1C14" />
          <ellipse cx="31" cy="-298" rx="12" ry="7" fill="#F8F3E8" />
          <circle cx="31" cy="-298" r="5" fill="#2A1C14" />

          {/* Nose & Calm Mouth */}
          <path
            d="M 0 -298 Q 6 -272 0 -260 Q -6 -258 -10 -260"
            fill="none"
            stroke="#9B6A49"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M -18 -232 Q 0 -225 18 -232"
            fill="none"
            stroke="#8A573B"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Right Arm & Hand Holding Wooden Staff Firmly */}
          <path
            d="M 110 -80 Q 175 10 172 115 L 128 118 Q 124 30 82 -40 Z"
            fill="url(#v4S2Tunic)"
          />

          {/* Tall Carved Wooden Staff */}
          <g transform={`translate(168, 70) rotate(${staffTilt})`}>
            <path
              d="M -10 -470 Q 0 -498 18 -484 Q 32 -472 22 -448 L 14 -448 L 10 470 L -12 470 Z"
              fill="url(#v4S2Staff)"
            />
            <path
              d="M -4 -460 L -4 450"
              fill="none"
              stroke="#A57750"
              strokeWidth="2.5"
              opacity="0.45"
            />
          </g>

          {/* Hand Gripping Staff */}
          <ellipse cx="164" cy="112" rx="26" ry="22" fill="#CE9972" />
        </g>

        {/* Subtle Wind Streaks Sweeping Left to Right */}
        {windStreaks.map((w) => {
          const x = ((w.offset + t * w.speed) % 1560) - 360;
          return (
            <path
              key={w.id}
              d={`M ${x} ${w.y} Q ${x + w.width * 0.5} ${w.y - 14} ${x + w.width} ${w.y}`}
              fill="none"
              stroke={COLORS.cream}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity={w.opacity}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
