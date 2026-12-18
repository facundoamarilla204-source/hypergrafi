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

interface Scene5DawnClosingProps {
  /** Frame relative to start of Scene 5 (43s -> 0) */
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
 * Escena 5 (43s - 50s): Reflexión y cierre.
 * Plano abierto luminoso con la otra orilla iluminada por el sol saliendo,
 * partículas doradas flotando y la cita "Éxodo 14:13" integrada de forma limpia.
 */
export const Scene5DawnClosing: React.FC<Scene5DawnClosingProps> = ({
  localFrame,
  verseReference,
  verseQuote,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  // Serene luminous camera drift (41.35s - 55.28s)
  const cameraScale = interpolate(t, [0, 14], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // Rising sun emerging smoothly above the distant shore hills
  const sunRiseY = interpolate(t, [0, 14], [1035, 910], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Gentle water shimmer across the calm dawn sea
  const calmWaveX = Math.sin(t * 1.1) * 18;

  // Clean fade-in for "Éxodo 14:13"
  const verseOpacity = interpolate(t, [0.7, 2.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const particles = useMemo<GoldenParticle[]>(() => {
    return Array.from({ length: 36 }, (_, i) => ({
      id: i,
      xPercent: random(`v4-s5-px-${i}`) * 92 + 4,
      startYPercent: random(`v4-s5-py-${i}`) * 112,
      size: 4 + random(`v4-s5-ps-${i}`) * 7,
      speedY: 1.6 + random(`v4-s5-pv-${i}`) * 2.4,
      driftAmp: 10 + random(`v4-s5-pa-${i}`) * 16,
      phase: random(`v4-s5-pp-${i}`) * Math.PI * 2,
      opacity: 0.22 + random(`v4-s5-po-${i}`) * 0.36,
    }));
  }, []);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1E2235", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          scale: cameraScale,
          transformOrigin: "50% 54%",
        }}
      >
        <defs>
          <linearGradient id="v4S5DawnSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#253152" />
            <stop offset="36%" stopColor="#6A5A6B" />
            <stop offset="68%" stopColor="#DF9B5B" />
            <stop offset="100%" stopColor="#FBE0A3" />
          </linearGradient>

          <radialGradient id="v4S5SunHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7DE" stopOpacity="0.95" />
            <stop offset="36%" stopColor="#F5C26B" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F5C26B" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="v4S5CalmWater" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D69A64" />
            <stop offset="42%" stopColor="#5C6B82" />
            <stop offset="100%" stopColor="#263652" />
          </linearGradient>

          <linearGradient id="v4S5FarShore" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8F6B4E" />
            <stop offset="55%" stopColor="#5B4436" />
            <stop offset="100%" stopColor="#31241E" />
          </linearGradient>
        </defs>

        {/* Luminous Dawn Sky */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#v4S5DawnSky)" />

        {/* Soft Sun Halo & Rising Sun */}
        <circle cx="540" cy={sunRiseY} r="360" fill="url(#v4S5SunHalo)" />
        <circle cx="540" cy={sunRiseY} r="108" fill="#FFF4D4" opacity="0.94" />

        {/* Distant Sunlit Mountains on the Opposite Shore */}
        <path
          d="M 0 1015 Q 190 935 390 985 Q 540 1020 710 960 Q 910 905 1080 980 L 1080 1120 L 0 1120 Z"
          fill="#69504A"
          opacity="0.72"
        />

        {/* Calm Receding Water Reflecting the Morning Sun */}
        <rect x="0" y="1060" width="1080" height="320" fill="url(#v4S5CalmWater)" />

        {/* Shimmering Golden Sunlight Reflections on the Water */}
        <g transform={`translate(${calmWaveX}, 0)`} opacity="0.62">
          <ellipse cx="540" cy="1105" rx="185" ry="12" fill="#FCE2A6" />
          <ellipse cx="540" cy="1152" rx="145" ry="10" fill={COLORS.gold} />
          <ellipse cx="540" cy="1198" rx="108" ry="8" fill="#FCE2A6" opacity="0.75" />
          <ellipse cx="540" cy="1240" rx="76" ry="6" fill={COLORS.gold} opacity="0.55" />
        </g>

        {/* Opposite Shore Illuminated in Warm Morning Light */}
        <path
          d="M 0 1245 Q 280 1190 560 1235 Q 840 1275 1080 1215 L 1080 1920 L 0 1920 Z"
          fill="url(#v4S5FarShore)"
        />
        {/* Golden Morning Rim Along the Shore Crest */}
        <path
          d="M 0 1245 Q 280 1190 560 1235 Q 840 1275 1080 1215"
          fill="none"
          stroke={COLORS.goldSoft}
          strokeWidth="5"
          opacity="0.55"
        />

        {/* Calm Silhouettes of Moses & the People Standing Safely on the Far Shore */}
        <g opacity="0.9">
          {/* Moses on the right-center with staff resting peacefully */}
          <g transform="translate(650, 1282)">
            <path d="M -22 10 L -15 -92 Q 0 -104 15 -92 L 24 10 Z" fill="#2A1D19" />
            <circle cx="0" cy="-110" r="14" fill="#2A1D19" />
            <line
              x1="22"
              y1="-132"
              x2="26"
              y2="12"
              stroke="#3B271F"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </g>

          {/* People Looking Out Over the Sunlit Shore */}
          {[
            { x: 255, y: 1276, s: 0.78 },
            { x: 318, y: 1282, s: 0.84 },
            { x: 378, y: 1288, s: 0.72 },
            { x: 448, y: 1292, s: 0.86 },
            { x: 520, y: 1296, s: 0.8 },
            { x: 745, y: 1286, s: 0.82 },
            { x: 810, y: 1278, s: 0.74 },
          ].map((p, idx) => (
            <g key={idx} transform={`translate(${p.x}, ${p.y}) scale(${p.s})`}>
              <path
                d="M -18 10 L -12 -74 Q 0 -84 12 -74 L 18 10 Z"
                fill="#2E201C"
              />
              <circle cx="0" cy="-90" r="12" fill="#2E201C" />
            </g>
          ))}
        </g>
      </svg>

      {/* Upward-Floating Golden Particles */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {particles.map((p) => {
          const rawY = p.startYPercent - t * p.speedY;
          const wrappedY = ((((rawY + 8) % 116) + 116) % 116) - 8;
          const driftX = Math.sin(t * 0.85 + p.phase) * p.driftAmp;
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

      {/* Clean Integrated Bible Reference: "Éxodo 14:13" */}
      {verseOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: 295,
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
              fontSize: 64,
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
