import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../../shared/theme";

interface Scene4GoliathFallProps {
  /** Frame relative to start of Scene 4 (34s -> 0) */
  localFrame: number;
}

/**
 * Escena 4 (34s - 42s): La caída de Goliat.
 * - Impacto exacto sincronizado con el guion (~0.9s locales): destello cálido en la frente.
 * - Su expresión cambia de burla a asombro.
 * - Pierde el equilibrio y cae hacia adelante con aceleración gravitatoria.
 * - Al tocar el suelo (~4.4s locales), se levanta una nube de polvo vectorial animada (scale + opacity)
 *   junto con un leve temblor de cámara.
 */
export const Scene4GoliathFall: React.FC<Scene4GoliathFallProps> = ({
  localFrame,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  const IMPACT_SEC = 0.9;
  const FALL_START_SEC = 2.0;
  const GROUND_HIT_SEC = 4.25;

  const isHit = t >= IMPACT_SEC;

  // Incoming stone approaching Goliath's forehead right before impact
  const incomingStoneX = interpolate(t, [0, IMPACT_SEC], [-60, 520], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const incomingStoneY = interpolate(t, [0, IMPACT_SEC], [760, 595], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Warm golden impact flash on Goliath's forehead
  const flashProgress = interpolate(
    t,
    [IMPACT_SEC, IMPACT_SEC + 0.14, IMPACT_SEC + 0.55],
    [0, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const flashScale = interpolate(
    t,
    [IMPACT_SEC, IMPACT_SEC + 0.5],
    [0.3, 2.2],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  // Stagger back on hit, then heavy forward topple to the ground
  const staggerBackDeg = interpolate(
    t,
    [IMPACT_SEC, IMPACT_SEC + 0.35, FALL_START_SEC],
    [0, 11, 7],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    },
  );

  const forwardFallDeg = interpolate(
    t,
    [FALL_START_SEC, GROUND_HIT_SEC],
    [0, -96],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    },
  );

  const goliathRotation = staggerBackDeg + forwardFallDeg;

  const goliathDropY = interpolate(
    t,
    [FALL_START_SEC, GROUND_HIT_SEC],
    [0, 210],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.quad),
    },
  );

  // Brief camera impact tremor when Goliath hits the valley floor
  const shakeDecay = interpolate(
    t,
    [GROUND_HIT_SEC, GROUND_HIT_SEC + 0.55],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const shakeActive = t >= GROUND_HIT_SEC && t <= GROUND_HIT_SEC + 0.55;
  const shakeX = shakeActive ? Math.sin(t * 95) * 16 * shakeDecay : 0;
  const shakeY = shakeActive ? Math.cos(t * 110) * 18 * shakeDecay : 0;

  // Vector dust cloud rising & expanding on ground hit (scale + opacity)
  const dustScale = interpolate(
    t,
    [GROUND_HIT_SEC, GROUND_HIT_SEC + 2.8],
    [0.25, 1.55],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );
  const dustOpacity = interpolate(
    t,
    [GROUND_HIT_SEC, GROUND_HIT_SEC + 0.35, GROUND_HIT_SEC + 3.4],
    [0, 0.88, 0.38],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const dustRiseY = interpolate(
    t,
    [GROUND_HIT_SEC, GROUND_HIT_SEC + 3.0],
    [40, -95],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#241E2B",
        overflow: "hidden",
      }}
    >
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          translate: `${shakeX}px ${shakeY}px`,
        }}
      >
        <defs>
          <linearGradient id="fallSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#211F33" />
            <stop offset="50%" stopColor="#654346" />
            <stop offset="84%" stopColor="#CA8655" />
            <stop offset="100%" stopColor="#4A3227" />
          </linearGradient>

          <linearGradient id="bronzeFall" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E4AE6A" />
            <stop offset="50%" stopColor="#A66D36" />
            <stop offset="100%" stopColor="#58341A" />
          </linearGradient>

          <radialGradient id="impactFlash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7DC" stopOpacity="1" />
            <stop offset="45%" stopColor={COLORS.gold} stopOpacity="0.68" />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0" />
          </radialGradient>

          <radialGradient id="dustCloudGrad" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#E5BD91" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#B8875D" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#7C553A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sky & Valley Floor */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#fallSky)" />
        <path
          d="M -40 1245 Q 320 1190 640 1235 Q 900 1185 1120 1225 L 1120 1920 L -40 1920 Z"
          fill="#4A3226"
        />

        {/* GOLIATH — Pivoting from his feet (560, 1290) to topple forward */}
        <g
          transform={`translate(560, ${1290 + goliathDropY}) rotate(${goliathRotation})`}
        >
          {/* Crimson Cape */}
          <path
            d="M -78 -615 Q 92 -520 155 -165 L -52 -190 Z"
            fill="#651D1E"
          />

          {/* Armored Legs */}
          <rect x="-86" y="-235" width="64" height="240" rx="14" fill="url(#bronzeFall)" />
          <rect x="22" y="-235" width="64" height="240" rx="14" fill="url(#bronzeFall)" />

          {/* Torso & Scale Cuirass */}
          <path
            d="M -132 -605 Q 0 -638 132 -605 L 112 -225 L -112 -225 Z"
            fill="url(#bronzeFall)"
          />
          <rect x="-116" y="-255" width="232" height="36" rx="8" fill="#3B2014" />

          {/* Pauldrons */}
          <ellipse cx="-136" cy="-575" rx="54" ry="42" fill="url(#bronzeFall)" />
          <ellipse cx="136" cy="-575" rx="54" ry="42" fill="url(#bronzeFall)" />

          {/* Falling Spear slipping from hand */}
          <g
            transform={`translate(152, -490) rotate(${isHit ? 26 : -6})`}
          >
            <rect x="-8" y="-320" width="16" height="720" rx="6" fill="#4D2E1A" />
            <path d="M 0 -420 L 26 -310 L 0 -290 L -26 -310 Z" fill="url(#bronzeFall)" />
          </g>

          {/* Shield */}
          <path
            d="M -218 -535 Q -146 -565 -72 -535 L -78 -285 Q -146 -225 -212 -285 Z"
            fill="#6D4322"
            stroke="#D69C58"
            strokeWidth="12"
          />

          {/* Head & Expressive Face (Mocking -> Stunned Shock on impact!) */}
          <rect x="-36" y="-665" width="72" height="68" rx="16" fill="#A87452" />
          <ellipse cx="0" cy="-710" rx="56" ry="64" fill="#B27C58" />
          {/* Dark Beard */}
          <path
            d="M -52 -695 Q -46 -632 0 -624 Q 46 -632 52 -695 Q 24 -668 0 -668 Q -24 -668 -52 -695 Z"
            fill="#2B1A12"
          />

          {/* Bronze Helmet */}
          <path
            d="M -60 -722 Q -58 -805 0 -810 Q 58 -805 60 -722 Q 26 -742 0 -742 Q -26 -742 -60 -722 Z"
            fill="url(#bronzeFall)"
          />
          <path
            d="M -12 -838 Q 48 -865 96 -788 Q 52 -774 12 -788 Z"
            fill="#8A2525"
          />

          {/* Facial Expression Switch: Mocking Smirk vs. Stunned Shock */}
          {!isHit ? (
            <g>
              {/* Arrogant angled brows */}
              <path
                d="M -36 -724 L -10 -714 M 36 -724 L 10 -714"
                stroke="#24140D"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* Narrow mocking eyes */}
              <ellipse cx="-22" cy="-706" rx="8" ry="4" fill="#24140D" />
              <ellipse cx="22" cy="-706" rx="8" ry="4" fill="#24140D" />
              {/* Mocking smirk */}
              <path
                d="M -16 -670 Q 4 -662 24 -678"
                fill="none"
                stroke="#2A160E"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
          ) : (
            <g>
              {/* Raised shocked brows */}
              <path
                d="M -36 -726 Q -22 -738 -8 -724 M 8 -724 Q 22 -738 36 -726"
                fill="none"
                stroke="#24140D"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              {/* Wide-eyed shock */}
              <circle cx="-22" cy="-705" r="10" fill="#F8F3E8" />
              <circle cx="-22" cy="-705" r="4.5" fill="#1F120C" />
              <circle cx="22" cy="-705" r="10" fill="#F8F3E8" />
              <circle cx="22" cy="-705" r="4.5" fill="#1F120C" />
              {/* Open stunned mouth */}
              <ellipse cx="0" cy="-670" rx="14" ry="11" fill="#2A140E" />
            </g>
          )}
        </g>

        {/* Incoming Stone Right Before Impact */}
        {!isHit ? (
          <g>
            <line
              x1={incomingStoneX - 180}
              y1={incomingStoneY + 46}
              x2={incomingStoneX}
              y2={incomingStoneY}
              stroke={COLORS.goldSoft}
              strokeWidth="8"
              strokeLinecap="round"
              opacity={0.75}
            />
            <circle cx={incomingStoneX} cy={incomingStoneY} r="15" fill="#D5DCDE" />
          </g>
        ) : null}

        {/* Warm Golden Impact Flash on Goliath's Forehead */}
        {flashProgress > 0.01 ? (
          <g
            transform={`translate(548, 565) scale(${flashScale})`}
            opacity={flashProgress}
          >
            <circle cx="0" cy="0" r="95" fill="url(#impactFlash)" />
            {/* Crisp starburst rays */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="-18"
                x2="0"
                y2="-72"
                stroke="#FFF5D6"
                strokeWidth="5"
                strokeLinecap="round"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
        ) : null}

        {/* Expanding Vector Dust Cloud on Ground Hit */}
        {t >= GROUND_HIT_SEC ? (
          <g
            transform={`translate(370, ${1310 + dustRiseY}) scale(${dustScale})`}
            opacity={dustOpacity}
          >
            <circle cx="-135" cy="24" r="115" fill="url(#dustCloudGrad)" />
            <circle cx="0" cy="-22" r="145" fill="url(#dustCloudGrad)" />
            <circle cx="145" cy="18" r="120" fill="url(#dustCloudGrad)" />
            <circle cx="-65" cy="-60" r="96" fill="url(#dustCloudGrad)" />
            <circle cx="78" cy="-54" r="102" fill="url(#dustCloudGrad)" />
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
