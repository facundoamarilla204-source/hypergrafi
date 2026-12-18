import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../../shared/theme";

interface Scene3SlingShotProps {
  /** Frame relative to start of Scene 3 (23s -> 0) */
  localFrame: number;
}

interface WindStreak {
  id: number;
  startX: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
}

/**
 * Escena 3 (23s - 34s): El lanzamiento.
 * - Sub-plano A (0s - 6.4s): Paneo lateral rápido mientras David avanza corriendo,
 *   revoleando la honda en círculos acelerados con estela suave y soltando el disparo.
 * - Sub-plano B (6.4s - 11s): Corte a primer plano dinámico de trayectoria con zoom,
 *   siguiendo la piedra cruzando el aire a gran velocidad con líneas de viento.
 */
export const Scene3SlingShot: React.FC<Scene3lingShotPropsFixed> = ({
  localFrame,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  const CUT_TO_STONE_SEC = 5.6;
  const RELEASE_SEC = 5.0;
  const isStoneCloseUp = t >= CUT_TO_STONE_SEC;

  const windStreaks = useMemo<WindStreak[]>(() => {
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      startX: random(`v2-s3-wx-${i}`) * 1400,
      y: 260 + random(`v2-s3-wy-${i}`) * 1160,
      length: 120 + random(`v2-s3-wl-${i}`) * 240,
      speed: 1450 + random(`v2-s3-ws-${i}`) * 900,
      opacity: 0.16 + random(`v2-s3-wo-${i}`) * 0.3,
    }));
  }, []);

  if (!isStoneCloseUp) {
    // Sub-shot A: Fast lateral pan + David running + accelerating sling spin
    const panProgress = interpolate(t, [0, CUT_TO_STONE_SEC], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const farHillShift = -panProgress * 420;
    const midHillShift = -panProgress * 820;
    const groundShift = -((t * 420) % 540);

    // Running stride kinematics
    const stridePhase = t * 9.5;
    const legSwingA = Math.sin(stridePhase) * 34;
    const legSwingB = -Math.sin(stridePhase) * 34;
    const runBobY = Math.abs(Math.cos(stridePhase)) * -18;
    const davidAdvanceX = interpolate(t, [0, CUT_TO_STONE_SEC], [360, 565], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });

    // Accelerating continuous sling rotation (quadratic angular buildup!)
    const spinTime = Math.min(t, RELEASE_SEC);
    const slingAngleDeg = spinTime * 320 + spinTime * spinTime * 165;
    const isReleased = t >= RELEASE_SEC;

    // Released stone streaking off to the right
    const shotElapsed = Math.max(0, t - RELEASE_SEC);
    const shotX = 635 + shotElapsed * 1150;
    const shotY = 670 - shotElapsed * 140;

    return (
      <AbsoluteFill style={{ backgroundColor: "#292334", overflow: "hidden" }}>
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ width: "100%", height: "100%", display: "block" }}
        >
          <defs>
            <linearGradient id="actionSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#262842" />
              <stop offset="48%" stopColor="#6D4B50" />
              <stop offset="86%" stopColor="#D89259" />
              <stop offset="100%" stopColor="#E6B274" />
            </linearGradient>

            <linearGradient id="tunicAction" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F7EFE0" />
              <stop offset="70%" stopColor="#DFCFAF" />
              <stop offset="100%" stopColor="#B89F7B" />
            </linearGradient>
          </defs>

          {/* Warm Dramatic Sky */}
          <rect x="0" y="0" width="1080" height="1920" fill="url(#actionSky)" />

          {/* Fast Lateral Panning Mountain Layers */}
          <g transform={`translate(${farHillShift}, 0)`}>
            <path
              d="M -100 1040 L 180 860 L 450 970 L 760 820 L 1100 950 L 1420 840 L 1750 960 L 1750 1400 L -100 1400 Z"
              fill="#5A3F42"
              opacity={0.72}
            />
          </g>

          <g transform={`translate(${midHillShift}, 0)`}>
            <path
              d="M -100 1180 Q 240 1090 560 1160 Q 900 1080 1280 1150 Q 1620 1080 2000 1160 L 2000 1920 L -100 1920 Z"
              fill="#4B3328"
            />
          </g>

          {/* Rushing Valley Floor Stones */}
          <g transform={`translate(${groundShift}, 0)`}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ellipse
                key={i}
                cx={i * 270 + 80}
                cy={1380 + (i % 2) * 48}
                rx={75}
                ry={22}
                fill="#362219"
                opacity={0.65}
              />
            ))}
          </g>

          {/* Subtle horizontal speed lines */}
          <g opacity={0.35}>
            {windStreaks.slice(0, 10).map((w) => {
              const x = ((w.startX - t * w.speed * 0.55) % 1400 + 1400) % 1400 - 200;
              return (
                <line
                  key={w.id}
                  x1={x}
                  y1={w.y}
                  x2={x + w.length * 0.65}
                  y2={w.y}
                  stroke="#F7D9A8"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity={w.opacity}
                />
              );
            })}
          </g>

          {/* DAVID RUNNING FORWARD & WHIRLING SLING */}
          <g transform={`translate(${davidAdvanceX}, ${1055 + runBobY})`}>
            {/* Ground shadow under stride */}
            <ellipse
              cx="0"
              cy="325"
              rx="105"
              ry="20"
              fill="#1E120D"
              opacity={0.42}
            />

            {/* Back Leg */}
            <g transform={`translate(-14, 120) rotate(${legSwingB})`}>
              <path
                d="M 0 0 L -14 105 L -42 190"
                fill="none"
                stroke="#B58562"
                strokeWidth="34"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Front Leg */}
            <g transform={`translate(18, 120) rotate(${legSwingA})`}>
              <path
                d="M 0 0 L 22 102 L 4 192"
                fill="none"
                stroke="#D4A27D"
                strokeWidth="34"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Forward-Leaning Torso */}
            <g transform="rotate(14, 0, 120)">
              {/* Fluttering Tunic Hem */}
              <path
                d="M -64 -92 Q 0 -110 66 -92 L 96 155 Q 0 175 -104 150 Z"
                fill="url(#tunicAction)"
              />
              {/* Belt & Leather Pouch */}
              <rect x="-74" y="32" width="150" height="22" rx="6" fill="#7A4C2A" />
              <path
                d="M -56 -90 L 66 56"
                stroke="#6A3F22"
                strokeWidth="12"
                strokeLinecap="round"
              />

              {/* Left Balancing Arm Forward */}
              <path
                d="M -52 -66 Q -118 -20 -132 45"
                fill="none"
                stroke="#C69470"
                strokeWidth="26"
                strokeLinecap="round"
              />

              {/* Head — Focused Forward Gaze */}
              <g transform="translate(8, -108)">
                <rect x="-16" y="-26" width="32" height="36" rx="10" fill="#CCA07C" />
                <ellipse cx="4" cy="-68" rx="40" ry="48" fill="#DFB08A" />
                <path
                  d="M -38 -76 Q -42 -126 4 -128 Q 48 -124 44 -74 Q 26 -102 4 -100 Q -22 -102 -38 -76 Z"
                  fill="#3B2316"
                />
                {/* Intense Determined Brow */}
                <path
                  d="M 6 -76 L 34 -72"
                  stroke="#362014"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="24" cy="-65" r="3.6" fill="#26160E" />
              </g>

              {/* Right Arm Overhead Whirling the Sling */}
              <g transform="translate(54, -72)">
                <path
                  d={
                    isReleased
                      ? "M 0 0 Q 65 -60 125 -32"
                      : "M 0 0 Q 24 -86 12 -156"
                  }
                  fill="none"
                  stroke="#DDA984"
                  strokeWidth="26"
                  strokeLinecap="round"
                />

                {/* Spinning Sling & Motion Arc Trail */}
                {!isReleased ? (
                  <g transform="translate(12, -162)">
                    {/* Soft spinning motion blur ring */}
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="145"
                      ry="52"
                      fill="none"
                      stroke={COLORS.goldSoft}
                      strokeWidth="12"
                      strokeDasharray="190 120"
                      opacity={0.35}
                      transform={`rotate(${slingAngleDeg * 0.7})`}
                    />
                    <g transform={`rotate(${slingAngleDeg})`}>
                      {/* Braided Sling Cords */}
                      <line
                        x1="0"
                        y1="0"
                        x2="138"
                        y2="-18"
                        stroke="#B88A56"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                      <line
                        x1="0"
                        y1="0"
                        x2="138"
                        y2="14"
                        stroke="#946A3E"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                      {/* Leather Pocket + Smooth Stone */}
                      <ellipse cx="144" cy="-2" rx="22" ry="15" fill="#6E4122" />
                      <circle cx="148" cy="-2" r="11" fill="#C4CCD0" />
                    </g>
                  </g>
                ) : null}
              </g>
            </g>
          </g>

          {/* Stone streaking away right after release */}
          {isReleased ? (
            <g>
              <line
                x1={shotX - 180}
                y1={shotY + 24}
                x2={shotX}
                y2={shotY}
                stroke={COLORS.goldSoft}
                strokeWidth="8"
                strokeLinecap="round"
                opacity={0.75}
              />
              <circle cx={shotX} cy={shotY} r="14" fill="#D2D9DC" />
            </g>
          ) : null}
        </svg>
      </AbsoluteFill>
    );
  }

  // Sub-shot B (6.4s - 11s): Dynamic Close-Up Trajectory of the Flying Stone
  const closeUpT = t - CUT_TO_STONE_SEC;
  const closeUpZoom = interpolate(closeUpT, [0, 4.6], [1.0, 1.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const stoneX = interpolate(closeUpT, [0, 4.6], [260, 740], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const stoneY = 890 + Math.sin(closeUpT * 14) * 7 - closeUpT * 18;
  const stoneSpin = closeUpT * 920;

  return (
    <AbsoluteFill style={{ backgroundColor: "#2B2638", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          scale: closeUpZoom,
          transformOrigin: "55% 48%",
        }}
      >
        <defs>
          <linearGradient id="flightSky" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262842" />
            <stop offset="52%" stopColor="#7C524E" />
            <stop offset="100%" stopColor="#E4A362" />
          </linearGradient>

          <radialGradient id="stoneGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#E6ECEE" />
            <stop offset="55%" stopColor="#9DA6AA" />
            <stop offset="100%" stopColor="#565E63" />
          </radialGradient>

          <linearGradient id="stoneTrail" x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="#FFF0C8" stopOpacity="0.82" />
            <stop offset="45%" stopColor={COLORS.gold} stopOpacity="0.34" />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#flightSky)" />

        {/* Rushing Blurred-Style Valley Horizon Far Below */}
        <path
          d={`M -120 1320 Q 240 1245 580 1310 Q 900 1235 1240 1300 L 1240 1920 L -120 1920 Z`}
          fill="#4A3229"
          opacity={0.78}
        />

        {/* High-Velocity Wind Lines */}
        <g>
          {windStreaks.map((w) => {
            const x = ((w.startX - closeUpT * w.speed) % 1500 + 1500) % 1500 - 260;
            return (
              <line
                key={w.id}
                x1={x}
                y1={w.y}
                x2={x + w.length}
                y2={w.y + 12}
                stroke="#FBE3B5"
                strokeWidth="4"
                strokeLinecap="round"
                opacity={w.opacity}
              />
            );
          })}
        </g>

        {/* Stone Aerodynamic Wake & Swirling Wind Ribbons */}
        <polygon
          points={`${stoneX},${stoneY - 38} ${stoneX},${stoneY + 38} ${stoneX - 540},${stoneY + 12} ${stoneX - 540},${stoneY - 12}`}
          fill="url(#stoneTrail)"
        />
        <path
          d={`M ${stoneX - 420} ${stoneY - 26} Q ${stoneX - 200} ${stoneY - 62} ${stoneX + 12} ${stoneY - 22}`}
          fill="none"
          stroke="#FFF2D1"
          strokeWidth="4"
          opacity={0.62}
        />
        <path
          d={`M ${stoneX - 380} ${stoneY + 30} Q ${stoneX - 180} ${stoneY + 66} ${stoneX + 10} ${stoneY + 24}`}
          fill="none"
          stroke={COLORS.gold}
          strokeWidth="3.5"
          opacity={0.55}
        />

        {/* Smooth River Stone Spinning Rapidly in Close-Up */}
        <g transform={`translate(${stoneX}, ${stoneY}) rotate(${stoneSpin})`}>
          <ellipse cx="0" cy="0" rx="46" ry="34" fill="url(#stoneGrad)" />
          <ellipse
            cx="-12"
            cy="-9"
            rx="16"
            ry="9"
            fill="#FFFFFF"
            opacity={0.42}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// Alias kept internal for clean props typing
type Scene3lingShotPropsFixed = Scene3SlingShotProps;
