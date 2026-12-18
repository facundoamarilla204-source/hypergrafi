import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../../shared/theme";

interface Scene4DryCrossingProps {
  /** Frame relative to start of Scene 4 (34s -> 0) */
  localFrame: number;
}

/**
 * Escena 4 (34s - 43s): El cruce.
 * Cambio de plano desde adentro del corredor seco:
 * - Muros translúcidos de agua a ambos lados con reflejos sutiles y movimiento continuo.
 * - Siluetas del pueblo caminando juntas por tierra seca avanzando hacia la luz cálida del amanecer al fondo.
 */
export const Scene4DryCrossing: React.FC<Scene4DryCrossingProps> = ({
  localFrame,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  // Slow forward glide inside the dry seabed corridor
  const cameraScale = interpolate(t, [0, 9], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // Translucent water wall ripples & shimmering light reflections
  const rippleA = Math.sin(t * 2.6) * 14;
  const rippleB = Math.cos(t * 2.1 + 0.7) * 18;
  const shimmerShift = Math.sin(t * 1.9) * 26;

  // Dawn light at the end of the corridor intensifies as the people walk closer
  const dawnWarmth = interpolate(t, [0, 9], [0.68, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Forward progression of the walking Israelites toward the distant light
  const walkProgress = interpolate(t, [0, 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const walkers = [
    { baseX: 430, baseY: 1365, scale: 1.08, hasStaff: true, phase: 0.2 },
    { baseX: 505, baseY: 1390, scale: 0.96, hasStaff: false, phase: 1.4 },
    { baseX: 575, baseY: 1355, scale: 1.04, hasStaff: false, phase: 2.3 },
    { baseX: 642, baseY: 1380, scale: 0.92, hasStaff: true, phase: 0.9 },
    { baseX: 472, baseY: 1245, scale: 0.78, hasStaff: false, phase: 1.9 },
    { baseX: 538, baseY: 1230, scale: 0.74, hasStaff: true, phase: 3.1 },
    { baseX: 598, baseY: 1250, scale: 0.76, hasStaff: false, phase: 0.5 },
    { baseX: 508, baseY: 1130, scale: 0.54, hasStaff: false, phase: 2.7 },
    { baseX: 558, baseY: 1122, scale: 0.52, hasStaff: false, phase: 1.1 },
    { baseX: 534, baseY: 1055, scale: 0.38, hasStaff: false, phase: 0.4 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#142136", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          scale: cameraScale,
          transformOrigin: "50% 52%",
        }}
      >
        <defs>
          <linearGradient id="v4S4CorridorSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1B2B49" />
            <stop offset="46%" stopColor="#585468" />
            <stop offset="78%" stopColor="#D6945A" />
            <stop offset="100%" stopColor="#FCE0A6" />
          </linearGradient>

          <radialGradient id="v4S4EndGlow" cx="50%" cy="49%" r="36%">
            <stop offset="0%" stopColor="#FFF4D6" stopOpacity="0.92" />
            <stop offset="45%" stopColor={COLORS.gold} stopOpacity="0.44" />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0" />
          </radialGradient>

          <linearGradient id="v4S4DryFloor" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E6BA80" />
            <stop offset="35%" stopColor="#B4885B" />
            <stop offset="75%" stopColor="#77573C" />
            <stop offset="100%" stopColor="#463326" />
          </linearGradient>

          <linearGradient id="v4S4LeftWall" x1="0%" y1="0%" x2="100%" y2="15%">
            <stop offset="0%" stopColor="#0E1C33" />
            <stop offset="58%" stopColor="#1E3F69" />
            <stop offset="86%" stopColor="#386E9C" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#7BB4D9" stopOpacity="0.68" />
          </linearGradient>

          <linearGradient id="v4S4RightWall" x1="100%" y1="0%" x2="0%" y2="15%">
            <stop offset="0%" stopColor="#0E1C33" />
            <stop offset="58%" stopColor="#1E3F69" />
            <stop offset="86%" stopColor="#386E9C" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#7BB4D9" stopOpacity="0.68" />
          </linearGradient>

          <linearGradient id="v4S4WaterWarmReflect" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF0C8" stopOpacity="0.34" />
            <stop offset="55%" stopColor={COLORS.gold} stopOpacity="0.14" />
            <stop offset="100%" stopColor="#3A6E9E" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Warm Dawn Sky Visible Between the Two Towering Water Walls */}
        <rect x="0" y="0" width="1080" height="1180" fill="url(#v4S4CorridorSky)" />
        <rect
          x="0"
          y="360"
          width="1080"
          height="920"
          fill="url(#v4S4EndGlow)"
          opacity={dawnWarmth}
        />

        {/* Dry Seabed Corridor Floor in Strong 1-Point Perspective */}
        <polygon
          points="440,940 640,940 1080,1920 0,1920"
          fill="url(#v4S4DryFloor)"
        />
        {/* Subtle Warm Sunlight Path Along the Center of the Dry Seabed */}
        <polygon
          points="488,940 592,940 760,1920 320,1920"
          fill="#F8D89B"
          opacity={0.22 * dawnWarmth}
        />
        {/* Perspective Ground Texture Lines */}
        <path
          d="M 480 960 L 210 1920 M 600 960 L 870 1920 M 540 960 L 540 1920"
          stroke="#593F2B"
          strokeWidth="2.5"
          opacity="0.2"
        />

        {/* LEFT TRANSLUCENT MONUMENTAL WATER WALL (Inside Corridor Perspective) */}
        <g>
          {/* Outer Deep Water Wall */}
          <path
            d={`M 0 0 L 250 0 Q ${315 + rippleA} 320 ${385 + rippleB * 0.5} 620 L 455 950 L 145 1920 L 0 1920 Z`}
            fill="url(#v4S4LeftWall)"
          />
          {/* Translucent Inner Layer With Shimmering Reflections */}
          <path
            d={`M 160 0 Q ${255 + rippleB * 0.6} 340 ${370 + rippleA * 0.4} 680 L 452 950 L 200 1920 L 80 1920 Q 175 1100 160 0 Z`}
            fill="url(#v4S4WaterWarmReflect)"
            opacity={0.78}
          />
          {/* Undulating Vertical Water Contours */}
          <path
            d={`M ${215 + rippleA * 0.4} 40 Q ${300 + rippleB * 0.5} 450 ${412 + rippleA * 0.3} 940 L ${215 + shimmerShift * 0.35} 1650`}
            fill="none"
            stroke="#CFE6F7"
            strokeWidth="5"
            opacity="0.45"
          />
          <path
            d={`M ${130 - rippleB * 0.4} 180 Q ${235 + rippleA * 0.5} 580 ${345 + rippleB * 0.3} 1020 L ${120 - shimmerShift * 0.3} 1780`}
            fill="none"
            stroke="#8EC0E4"
            strokeWidth="4"
            opacity="0.32"
          />
          {/* Warm Dawn Edge Reflection Along the Crest */}
          <path
            d={`M 250 0 Q ${315 + rippleA} 320 ${385 + rippleB * 0.5} 620 L 455 950`}
            fill="none"
            stroke={COLORS.goldSoft}
            strokeWidth="4.5"
            opacity={0.55 * dawnWarmth}
          />
        </g>

        {/* RIGHT TRANSLUCENT MONUMENTAL WATER WALL (Inside Corridor Perspective) */}
        <g>
          <path
            d={`M 1080 0 L 830 0 Q ${765 - rippleA} 320 ${695 - rippleB * 0.5} 620 L 625 950 L 935 1920 L 1080 1920 Z`}
            fill="url(#v4S4RightWall)"
          />
          <path
            d={`M 920 0 Q ${825 - rippleB * 0.6} 340 ${710 - rippleA * 0.4} 680 L 628 950 L 880 1920 L 1000 1920 Q 905 1100 920 0 Z`}
            fill="url(#v4S4WaterWarmReflect)"
            opacity={0.78}
          />
          <path
            d={`M ${865 - rippleA * 0.4} 40 Q ${780 - rippleB * 0.5} 450 ${668 - rippleA * 0.3} 940 L ${865 - shimmerShift * 0.35} 1650`}
            fill="none"
            stroke="#CFE6F7"
            strokeWidth="5"
            opacity="0.45"
          />
          <path
            d={`M ${950 + rippleB * 0.4} 180 Q ${845 - rippleA * 0.5} 580 ${735 - rippleB * 0.3} 1020 L ${960 + shimmerShift * 0.3} 1780`}
            fill="none"
            stroke="#8EC0E4"
            strokeWidth="4"
            opacity="0.32"
          />
          <path
            d={`M 830 0 Q ${765 - rippleA} 320 ${695 - rippleB * 0.5} 620 L 625 950`}
            fill="none"
            stroke={COLORS.goldSoft}
            strokeWidth="4.5"
            opacity={0.55 * dawnWarmth}
          />
        </g>

        {/* SILHOUETTES OF THE PEOPLE OF ISRAEL WALKING TOGETHER TOWARD THE DAWN */}
        <g>
          {walkers.map((w, idx) => {
            // Subtle perspective motion forward toward the vanishing point (540, 940)
            const stepMove = walkProgress * 0.18;
            const x = w.baseX + (540 - w.baseX) * stepMove;
            const y = w.baseY + (950 - w.baseY) * stepMove;
            const s = w.scale * (1 - stepMove * 0.42);
            const walkBob = Math.abs(Math.sin(t * 4.2 + w.phase)) * 6 * s;
            const stride = Math.sin(t * 4.2 + w.phase) * 7 * s;

            return (
              <g
                key={idx}
                transform={`translate(${x}, ${y - walkBob}) scale(${s})`}
              >
                {/* Ground Shadow */}
                <ellipse
                  cx="0"
                  cy="6"
                  rx="24"
                  ry="6"
                  fill="#2C1D14"
                  opacity="0.45"
                />
                {/* Walking Legs */}
                <line
                  x1="-6"
                  y1="-16"
                  x2={-8 + stride}
                  y2="4"
                  stroke="#1D161A"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <line
                  x1="6"
                  y1="-16"
                  x2={8 - stride}
                  y2="4"
                  stroke="#1D161A"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                {/* Flowing Robe Silhouette */}
                <path
                  d="M -22 -10 L -15 -84 Q 0 -94 15 -84 L 24 -10 Z"
                  fill="#241B20"
                />
                {/* Head */}
                <circle cx="0" cy="-102" r="14" fill="#241B20" />
                {/* Optional Walking Staff */}
                {w.hasStaff ? (
                  <line
                    x1="20"
                    y1="-112"
                    x2="24"
                    y2="6"
                    stroke="#3C2A22"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                ) : null}
                {/* Warm Dawn Rim Light on Shoulders */}
                <path
                  d="M -14 -84 Q 0 -92 14 -84"
                  fill="none"
                  stroke={COLORS.goldSoft}
                  strokeWidth="2.5"
                  opacity={0.65 * dawnWarmth}
                />
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
