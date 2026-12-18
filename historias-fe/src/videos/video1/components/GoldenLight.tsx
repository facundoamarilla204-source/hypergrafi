import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTS } from "../../../shared/fonts";
import { COLORS } from "../../../shared/theme";

interface GoldenLightProps {
  /** 0 to 1 intensity of warm sunbeams piercing through parted clouds */
  beamsIntensity: number;
  /** 0 to 1 intensity of floating golden dust/light particles */
  particlesIntensity: number;
  /** Optional closing verse card opacity (0 to 1, shown in Scene 5) */
  verseOpacity?: number;
  verseReference?: string;
  verseQuote?: string;
}

interface ParticleSpec {
  id: number;
  xPercent: number;
  startYPercent: number;
  size: number;
  speedYPerSec: number;
  driftAmp: number;
  driftSpeed: number;
  phase: number;
  baseOpacity: number;
}

/**
 * Warm golden sunbeams piercing parted clouds, deterministic upward-floating
 * golden light particles (#F5D08A), and clean Cinzel closing verse card ("Marcos 4:39").
 */
export const GoldenLight: React.FC<GoldenLightProps> = ({
  beamsIntensity,
  particlesIntensity,
  verseOpacity = 0,
  verseReference = "Marcos 4:39",
  verseQuote,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const particles = useMemo<ParticleSpec[]>(() => {
    return Array.from({ length: 34 }, (_, i) => ({
      id: i,
      xPercent: random(`gl-x-${i}`) * 92 + 4,
      startYPercent: random(`gl-y-${i}`) * 115,
      size: 4 + random(`gl-sz-${i}`) * 7,
      speedYPerSec: 1.6 + random(`gl-sp-${i}`) * 2.4,
      driftAmp: 10 + random(`gl-amp-${i}`) * 18,
      driftSpeed: 0.4 + random(`gl-ds-${i}`) * 0.5,
      phase: random(`gl-ph-${i}`) * Math.PI * 2,
      baseOpacity: 0.18 + random(`gl-op-${i}`) * 0.34,
    }));
  }, []);

  const beamSway = Math.sin(t * 0.65) * 14;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Warm volumetric sunbeams through parted clouds */}
      {beamsIntensity > 0.01 ? (
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            opacity: beamsIntensity,
          }}
        >
          <defs>
            <linearGradient id="sunBeamGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#FFF0C8" stopOpacity="0.46" />
              <stop offset="55%" stopColor="#F5C26B" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#F5C26B" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g transform={`translate(${beamSway}, 0)`}>
            <polygon
              points="460,520 620,520 820,1480 260,1480"
              fill="url(#sunBeamGrad)"
            />
            <polygon
              points="390,560 470,560 310,1460 120,1460"
              fill="url(#sunBeamGrad)"
              opacity={0.55}
            />
            <polygon
              points="610,560 690,560 960,1460 770,1460"
              fill="url(#sunBeamGrad)"
              opacity={0.55}
            />
          </g>
        </svg>
      ) : null}

      {/* Floating warm golden light particles */}
      {particlesIntensity > 0.01 ? (
        <AbsoluteFill style={{ opacity: particlesIntensity }}>
          {particles.map((p) => {
            const rawY = p.startYPercent - t * p.speedYPerSec;
            const wrappedY = ((((rawY + 8) % 116) + 116) % 116) - 8;
            const driftX = Math.sin(t * p.driftSpeed + p.phase) * p.driftAmp;
            const twinkle = 0.65 + 0.35 * Math.sin(t * 1.2 + p.phase);

            const edgeFade = interpolate(
              wrappedY,
              [-8, 12, 82, 108],
              [0, 1, 1, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            );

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
                  opacity: p.baseOpacity * twinkle * edgeFade,
                  translate: `${driftX}px 0px`,
                }}
              />
            );
          })}
        </AbsoluteFill>
      ) : null}

      {/* Clean Cinzel Bible verse card in Scene 5 */}
      {verseOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: 315,
            left: 90,
            right: 90,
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
