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

interface Scene5DanielPeaceProps {
  /** Frame relative to start of Scene 5 (47.7s -> 0) */
  localFrame: number;
  verseReference: string;
  verseQuote?: string;
}

interface MorningParticle {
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
 * Escena 5 (47.7s - 58.32s): Reflexión y cierre.
 * Plano cerrado emotivo de Daniel mirando hacia la luz de la mañana con expresión
 * de paz absoluta, partículas doradas flotando y la cita "Daniel 6:22" integrada.
 */
export const Scene5DanielPeace: React.FC<Scene5DanielPeaceProps> = ({
  localFrame,
  verseReference,
  verseQuote,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  // Slow warm emotional push-in
  const portraitScale = interpolate(t, [0, 10.6], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // Gentle serene breathing & slight upward gaze toward morning light
  const breathY = Math.sin(t * 1.45) * 4;
  const verseOpacity = interpolate(t, [0.9, 2.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const particles = useMemo<MorningParticle[]>(() => {
    return Array.from({ length: 34 }, (_, i) => ({
      id: i,
      xPercent: random(`v3-s5-px-${i}`) * 92 + 4,
      startYPercent: random(`v3-s5-py-${i}`) * 112,
      size: 4 + random(`v3-s5-ps-${i}`) * 7,
      speedY: 1.5 + random(`v3-s5-pv-${i}`) * 2.2,
      driftAmp: 10 + random(`v3-s5-pa-${i}`) * 16,
      phase: random(`v3-s5-pp-${i}`) * Math.PI * 2,
      opacity: 0.2 + random(`v3-s5-po-${i}`) * 0.34,
    }));
  }, []);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1D1B28", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          scale: portraitScale,
          transformOrigin: "50% 54%",
        }}
      >
        <defs>
          <linearGradient id="morningBackdrop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262E4A" />
            <stop offset="46%" stopColor="#6E545A" />
            <stop offset="82%" stopColor="#DF9F5B" />
            <stop offset="100%" stopColor="#F8D590" />
          </linearGradient>

          <radialGradient id="morningLightWash" cx="72%" cy="28%" r="55%">
            <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.72" />
            <stop offset="45%" stopColor={COLORS.gold} stopOpacity="0.28" />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0" />
          </radialGradient>

          <linearGradient id="danielCloseSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2C69E" />
            <stop offset="58%" stopColor="#D7A178" />
            <stop offset="100%" stopColor="#A67452" />
          </linearGradient>

          <linearGradient id="danielCloseRobe" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#465778" />
            <stop offset="100%" stopColor="#1E273B" />
          </linearGradient>
        </defs>

        {/* Warm Morning Sky Backdrop */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#morningBackdrop)" />
        <rect x="0" y="0" width="1080" height="1920" fill="url(#morningLightWash)" />

        {/* Soft Diagonal Morning Light Rays */}
        <polygon
          points="560,0 1080,0 1080,1180 220,1480"
          fill="#FFF2CE"
          opacity={0.14}
        />

        {/* EMOTIONAL CLOSE-UP PORTRAIT OF DANIEL LOOKING UP IN PEACE */}
        <g transform={`translate(540, ${1085 + breathY})`}>
          {/* Shoulders & Noble Robe */}
          <path
            d="M -320 520 Q -285 190 -135 125 L 135 125 Q 285 190 320 520 Z"
            fill="url(#danielCloseRobe)"
          />
          {/* Warm Prayer Shawl Draped Over Shoulders */}
          <path
            d="M -215 170 Q 0 260 215 170 L 255 460 Q 0 510 -255 460 Z"
            fill="#DFBD8A"
            opacity={0.92}
          />
          {/* Sunlit Rim Along Right Shoulder */}
          <path
            d="M 135 125 Q 245 175 295 360"
            fill="none"
            stroke={COLORS.goldSoft}
            strokeWidth="6"
            opacity={0.68}
          />

          {/* Neck */}
          <rect x="-56" y="15" width="112" height="135" rx="34" fill="#C99671" />

          {/* Face Tilted Gently Upward Toward the Morning Sun */}
          <g transform="rotate(-4, 0, -60)">
            <ellipse cx="0" cy="-95" rx="132" ry="158" fill="url(#danielCloseSkin)" />

            {/* Flowing Dark Hair with Warm Sunlit Rim */}
            <path
              d="M -138 -118 Q -142 -274 4 -278 Q 146 -272 138 -108 Q 102 -198 4 -192 Q -96 -198 -138 -118 Z"
              fill="#352116"
            />
            <path
              d="M 48 -268 Q 128 -244 138 -124"
              fill="none"
              stroke={COLORS.gold}
              strokeWidth="5"
              opacity={0.55}
            />

            {/* Full Neat Beard */}
            <path
              d="M -124 -64 Q -108 58 0 74 Q 108 58 124 -64 Q 62 -10 0 -10 Q -62 -10 -124 -64 Z"
              fill="#352116"
            />

            {/* Peaceful Expressive Brows & Eyes Looking Gently Upward */}
            <path
              d="M -78 -132 Q -46 -146 -18 -134 M 20 -134 Q 50 -146 82 -132"
              fill="none"
              stroke="#331F14"
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Serene Eyes */}
            <ellipse cx="-48" cy="-102" rx="18" ry="11" fill="#F8F3E8" />
            <circle cx="-44" cy="-105" r="8" fill="#2A180F" />
            <circle cx="-41" cy="-108" r="2.6" fill="#FFFFFF" />

            <ellipse cx="50" cy="-102" rx="18" ry="11" fill="#F8F3E8" />
            <circle cx="54" cy="-105" r="8" fill="#2A180F" />
            <circle cx="57" cy="-108" r="2.6" fill="#FFFFFF" />

            {/* Subtle Nose & Serene Peaceful Smile */}
            <path
              d="M 2 -102 Q 12 -64 4 -48 Q -6 -44 -14 -48"
              fill="none"
              stroke="#A87454"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M -28 -6 Q 2 14 32 -6"
              fill="none"
              stroke="#8F5A3E"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>

      {/* Upward-Floating Golden Light Particles */}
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

      {/* Clean Integrated Bible Reference: "Daniel 6:22" */}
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
