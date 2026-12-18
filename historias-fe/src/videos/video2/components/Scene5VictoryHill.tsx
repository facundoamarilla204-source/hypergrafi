import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useVideoConfig,
} from "remotion";
import { FONTS } from "../../../shared/fonts";
import { COLORS } from "../../../shared/theme";

interface Scene5VictoryHillProps {
  /** Frame relative to start of Scene 5 (42s -> 0) */
  localFrame: number;
  verseReference: string;
  verseQuote?: string;
}

interface GoldenParticle {
  id: number;
  xPercent: number;
  startYPercent: number;
  size: number;
  speedY: number;
  driftAmp: number;
  phase: number;
  opacity: number;
}

/**
 * Escena 5 (42s - 50s): Victoria y cierre.
 * Plano abierto luminoso al atardecer dorado: David de pie en lo alto de la colina
 * mirando hacia el horizonte con serenidad mientras rayos cálidos atraviesan las nubes,
 * flotan partículas doradas y aparece limpia la referencia "1 Samuel 17:45".
 */
export const Scene5VictoryHill: React.FC<Scene5VictoryHillProps> = ({
  localFrame,
  verseReference,
  verseQuote,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  // Gentle serene pull-back on the wide sunset panorama
  const cameraScale = interpolate(t, [0, 8], [1.06, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Gentle sunset breeze on David's tunic & sling
  const breeze = Math.sin(t * 2.4) * 7;

  // Clean fade-in for "1 Samuel 17:45"
  const verseOpacity = interpolate(t, [0.8, 2.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const particles = useMemo<GoldenParticle[]>(() => {
    return Array.from({ length: 32 }, (_, i) => ({
      id: i,
      xPercent: random(`v2-s5-px-${i}`) * 92 + 4,
      startYPercent: random(`v2-s5-py-${i}`) * 110,
      size: 4 + random(`v2-s5-ps-${i}`) * 6.5,
      speedY: 1.5 + random(`v2-s5-pv-${i}`) * 2.3,
      driftAmp: 10 + random(`v2-s5-pa-${i}`) * 16,
      phase: random(`v2-s5-pp-${i}`) * Math.PI * 2,
      opacity: 0.2 + random(`v2-s5-po-${i}`) * 0.34,
    }));
  }, []);

  return (
    <AbsoluteFill style={{ backgroundColor: "#262840", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          scale: cameraScale,
          transformOrigin: "50% 58%",
        }}
      >
        <defs>
          <linearGradient id="victorySky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2A3557" />
            <stop offset="34%" stopColor="#6E5566" />
            <stop offset="62%" stopColor="#D68E55" />
            <stop offset="82%" stopColor="#F5C97B" />
            <stop offset="100%" stopColor="#4F3526" />
          </linearGradient>

          <radialGradient id="sunsetSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF6D8" stopOpacity="0.96" />
            <stop offset="34%" stopColor={COLORS.gold} stopOpacity="0.58" />
            <stop offset="72%" stopColor="#DF8F49" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#DF8F49" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="victoryRays" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFF2CE" stopOpacity="0.48" />
            <stop offset="65%" stopColor={COLORS.gold} stopOpacity="0.16" />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0" />
          </linearGradient>

          <linearGradient id="hillFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5E402B" />
            <stop offset="100%" stopColor="#261812" />
          </linearGradient>
        </defs>

        {/* Golden Sunset Sky */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#victorySky)" />

        {/* Radiant Setting Sun */}
        <circle cx="540" cy="835" r="460" fill="url(#sunsetSun)" />
        <circle cx="540" cy="835" r="96" fill="#FFF4D4" opacity={0.92} />

        {/* Warm Sunbeams Piercing Clouds */}
        <g transform={`translate(${Math.sin(t * 0.6) * 14}, 0)`}>
          <polygon points="465,680 615,680 860,1520 220,1520" fill="url(#victoryRays)" />
          <polygon points="385,700 465,700 280,1480 80,1480" fill="url(#victoryRays)" opacity={0.55} />
          <polygon points="615,700 695,700 1000,1480 800,1480" fill="url(#victoryRays)" opacity={0.55} />
        </g>

        {/* Parted Warm Sunset Clouds */}
        <path
          d="M -80 690 Q 70 595 235 635 Q 355 605 430 680 Q 340 735 190 740 L -80 740 Z"
          fill="#6C5260"
          opacity={0.72}
        />
        <path
          d="M 650 675 Q 755 595 900 630 Q 1030 590 1160 685 L 1160 745 L 665 735 Z"
          fill="#6C5260"
          opacity={0.72}
        />

        {/* Distant Layered Valley Hills */}
        <path
          d="M -40 1110 Q 260 980 560 1065 Q 840 990 1120 1080 L 1120 1480 L -40 1480 Z"
          fill="#6E4B3E"
          opacity={0.82}
        />

        {/* Foreground Sunlit Hilltop */}
        <path
          d="M -40 1320 Q 290 1190 540 1175 Q 800 1190 1120 1330 L 1120 1920 L -40 1920 Z"
          fill="url(#hillFront)"
        />
        {/* Golden sunset rim highlight along the ridge */}
        <path
          d="M -40 1320 Q 290 1190 540 1175 Q 800 1190 1120 1330"
          fill="none"
          stroke={COLORS.goldLight}
          strokeWidth="5"
          opacity={0.65}
        />

        {/* DAVID STANDING SERENELY ON THE HILLTOP OVERLOOKING THE HORIZON */}
        <g transform="translate(540, 1085)">
          {/* Soft ground shadow */}
          <ellipse cx="0" cy="102" rx="58" ry="12" fill="#1C100B" opacity={0.45} />

          {/* Legs */}
          <rect x="-24" y="18" width="18" height="84" rx="8" fill="#8C5F42" />
          <rect x="8" y="18" width="18" height="84" rx="8" fill="#7D543A" />

          {/* Shepherd Tunic Gently Stirred by Sunset Breeze */}
          <path
            d={`M -30 -92 Q 0 -104 32 -92 L ${44 + breeze * 0.6} 34 Q 0 42 ${-42 + breeze * 0.4} 32 Z`}
            fill="#F3E7D2"
          />
          {/* Subtle golden sunset rim along tunic */}
          <path
            d="M -30 -92 L -42 32 M 32 -92 L 44 34"
            stroke={COLORS.goldLight}
            strokeWidth="3"
            opacity={0.75}
          />
          {/* Leather Belt & Pouch */}
          <rect x="-32" y="-26" width="66" height="12" rx="4" fill="#6F4324" />
          {/* Sling Resting Peacefully at his Right Hand */}
          <path
            d={`M 32 -76 Q 48 -28 42 18 Q ${54 + breeze} 54 ${44 + breeze * 1.2} 84`}
            fill="none"
            stroke="#A5774B"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Left Arm */}
          <path
            d="M -30 -76 Q -48 -24 -42 18"
            fill="none"
            stroke="#C79672"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* Head Looking Out Toward the Golden Horizon */}
          <circle cx="2" cy="-126" r="24" fill="#D4A37E" />
          <path
            d="M -22 -130 Q -24 -158 2 -158 Q 28 -156 26 -128 Q 14 -144 2 -144 Q -12 -144 -22 -130 Z"
            fill="#3B2316"
          />
        </g>
      </svg>

      {/* Upward-Floating Golden Light Particles */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {particles.map((p) => {
          const rawY = p.startYPercent - t * p.speedY;
          const wrappedY = ((((rawY + 8) % 116) + 116) % 116) - 8;
          const driftX = Math.sin(t * 0.8 + p.phase) * p.driftAmp;
          const edgeFade = interpolate(wrappedY, [-8, 14, 80, 108], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={p.id}
              style={{
                position: "absolute",
                left: `${p.xPercent}%`,
                top: `${wrappedY}%`,
                width: p.size,
                height: p.size,
                borderRadius: "50%",
                backgroundColor: COLORS.goldLight,
                opacity: p.opacity * edgeFade,
                translate: `${driftX}px 0px`,
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Clean Integrated Bible Reference: "1 Samuel 17:45" */}
      {verseOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: 300,
            left: 88,
            right: 88,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 18,
            opacity: verseOpacity,
            translate: `0px ${interpolate(verseOpacity, [0, 1], [16, 0], {
              easing: Easing.out(Easing.cubic),
            })}px`,
          }}
        >
          <div
            style={{
              width: interpolate(verseOpacity, [0, 1], [0, 180]),
              height: 2,
              background: `linear-gradient(90deg, transparent 0%, ${COLORS.gold} 50%, transparent 100%)`,
            }}
          />
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 62,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: COLORS.gold,
              textShadow: "0 4px 20px rgba(11, 13, 18, 0.72)",
            }}
          >
            {verseReference}
          </div>
          {verseQuote ? (
            <div
              style={{
                maxWidth: 780,
                fontFamily: FONTS.display,
                fontSize: 30,
                fontWeight: 500,
                lineHeight: 1.45,
                color: COLORS.cream,
                textShadow: "0 3px 14px rgba(11, 13, 18, 0.78)",
              }}
            >
              {verseQuote}
            </div>
          ) : null}
          <div
            style={{
              width: interpolate(verseOpacity, [0, 1], [0, 120]),
              height: 1.5,
              background: `linear-gradient(90deg, transparent 0%, rgba(245, 194, 107, 0.7) 50%, transparent 100%)`,
            }}
          />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
