import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../../shared/theme";

interface Scene3SeaPartingProps {
  /** Frame relative to start of Scene 3 (22s -> 0) */
  localFrame: number;
}

/**
 * Escena 3 (22s - 34s): El mar se abre.
 * - Moisés levanta la vara hacia el cielo con un spring fluido.
 * - Desde el centro del agua se desplazan dos paredes monumentales de agua
 *   hacia izquierda y derecha con crestas espumosas animadas, dejando al
 *   descubierto un camino de tierra seca y cálida en el centro.
 */
export const Scene3SeaParting: React.FC<Scene3SeaPartingProps> = ({
  localFrame,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  // Fluid spring for Moses raising his staff toward the sky (starts right at 0.3s local)
  const staffRaise = spring({
    frame: Math.max(0, localFrame - Math.round(0.3 * fps)),
    fps,
    config: { damping: 18, stiffness: 58, mass: 1.1 },
  });

  const armAngleDeg = interpolate(staffRaise, [0, 1], [18, -54]);

  // Sea parting progression: begins as the strong wind blows (~2.4s local) and completes (~8.6s local)
  const partProgress = interpolate(t, [2.4, 8.6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Left and right monumental water walls shift outward from the center
  const wallShiftX = interpolate(partProgress, [0, 1], [0, 395]);
  // Water wall height rises dramatically as the sea parts
  const wallLiftY = interpolate(partProgress, [0, 1], [140, 0]);

  // Animated foamy crests along both water walls
  const foamPulseA = Math.sin(t * 4.2) * 14;
  const foamPulseB = Math.cos(t * 3.7 + 0.8) * 16;

  // Dry earth path visibility & golden sky opening
  const dryPathOpacity = interpolate(partProgress, [0.1, 0.7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const skyGlowOpacity = interpolate(t, [1.5, 10.5], [0.18, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Strong wind sweeping Moses' cloak
  const cloakWave = Math.sin(t * 5.2) * 18;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E1628", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <linearGradient id="v4S3Sky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0C1426" />
            <stop offset="48%" stopColor="#1B2B4B" />
            <stop offset="82%" stopColor="#3D4C6B" />
            <stop offset="100%" stopColor="#856F65" />
          </linearGradient>

          <radialGradient id="v4S3HorizonBreak" cx="50%" cy="44%" r="48%">
            <stop offset="0%" stopColor="#FBE3B5" stopOpacity="0.65" />
            <stop offset="45%" stopColor={COLORS.gold} stopOpacity="0.22" />
            <stop offset="100%" stopColor="#162238" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="v4S3DryPath" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D6AE7C" />
            <stop offset="45%" stopColor="#A98157" />
            <stop offset="100%" stopColor="#6E5138" />
          </linearGradient>

          <linearGradient id="v4S3WaterWallLeft" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0E1A30" />
            <stop offset="68%" stopColor="#1D375C" />
            <stop offset="100%" stopColor="#3B6B99" />
          </linearGradient>

          <linearGradient id="v4S3WaterWallRight" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0E1A30" />
            <stop offset="68%" stopColor="#1D375C" />
            <stop offset="100%" stopColor="#3B6B99" />
          </linearGradient>
        </defs>

        {/* Night Sky Breaking Open Above the Horizon */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#v4S3Sky)" />
        <rect
          x="0"
          y="0"
          width="1080"
          height="1180"
          fill="url(#v4S3HorizonBreak)"
          opacity={skyGlowOpacity}
        />

        {/* Sweeping Strong Wind Ribbons */}
        {[0, 1, 2, 3, 4].map((i) => {
          const drift = ((t * (260 + i * 45) + i * 240) % 1480) - 240;
          const y = 380 + i * 95 + Math.sin(t * 2 + i) * 14;
          return (
            <path
              key={i}
              d={`M ${drift} ${y} Q ${drift + 120} ${y - 24} ${drift + 240} ${y}`}
              fill="none"
              stroke="#DCE7F7"
              strokeWidth="3"
              strokeLinecap="round"
              opacity={0.18 + partProgress * 0.16}
            />
          );
        })}

        {/* REVEALED WARM DRY EARTH PATH IN THE CENTER */}
        <g opacity={dryPathOpacity}>
          <polygon
            points="515,760 565,760 890,1920 190,1920"
            fill="url(#v4S3DryPath)"
          />
          {/* Subtle Dry Earth Ridges & Texture Lines */}
          <path
            d="M 540 770 L 420 1920 M 540 770 L 660 1920 M 540 770 L 540 1920"
            stroke="#5C412B"
            strokeWidth="2.5"
            opacity="0.22"
          />
          <ellipse
            cx="540"
            cy="1280"
            rx={80 + partProgress * 120}
            ry="32"
            fill="#E7C699"
            opacity="0.22"
          />
        </g>

        {/* LEFT MONUMENTAL WATER WALL — Shifts Left From Center */}
        <g transform={`translate(${-wallShiftX}, ${wallLiftY})`}>
          {/* Deep Water Mass */}
          <path
            d={`M -480 760 L 545 760 Q ${585 + foamPulseA * 0.5} 620 ${515 + foamPulseB * 0.4} 525 Q 430 480 340 535 Q 200 500 40 555 L -480 575 Z`}
            fill="#162A47"
          />
          <path
            d={`M -480 575 L 545 760 L 545 1920 L -480 1920 Z`}
            fill="url(#v4S3WaterWallLeft)"
          />
          {/* Sculpted Rising Wall Curve */}
          <path
            d={`M -480 570 Q 140 510 ${490 + foamPulseA * 0.4} 540 Q ${570 + foamPulseB * 0.6} 565 ${555 + foamPulseA * 0.3} 670 Q 535 1120 550 1920 L -480 1920 Z`}
            fill="url(#v4S3WaterWallLeft)"
          />
          {/* Animated Foamy Crest & Spray Along Top & Inner Face */}
          <path
            d={`M 360 545 Q ${455 + foamPulseA * 0.6} 495 ${538 + foamPulseB * 0.5} 555 Q ${580 + foamPulseA * 0.5} 615 ${548 + foamPulseB * 0.3} 730`}
            fill="none"
            stroke="#E7F2FC"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d={`M 230 552 Q ${350 - foamPulseB * 0.4} 520 ${470 + foamPulseA * 0.5} 562`}
            fill="none"
            stroke="#B6D5F0"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.6"
          />
          {/* Inner Wall Flowing Water Streaks */}
          <path
            d={`M 480 710 Q ${465 + foamPulseA * 0.4} 1050 488 1520`}
            fill="none"
            stroke="#8DBBE2"
            strokeWidth="5"
            opacity="0.35"
          />
        </g>

        {/* RIGHT MONUMENTAL WATER WALL — Shifts Right From Center */}
        <g transform={`translate(${wallShiftX}, ${wallLiftY})`}>
          <path
            d={`M 1560 760 L 535 760 Q ${495 - foamPulseA * 0.5} 620 ${565 - foamPulseB * 0.4} 525 Q 650 480 740 535 Q 880 500 1040 555 L 1560 575 Z`}
            fill="#162A47"
          />
          <path
            d={`M 1560 570 Q 940 510 ${590 - foamPulseA * 0.4} 540 Q ${510 - foamPulseB * 0.6} 565 ${525 - foamPulseA * 0.3} 670 Q 545 1120 530 1920 L 1560 1920 Z`}
            fill="url(#v4S3WaterWallRight)"
          />
          {/* Animated Foamy Crest & Spray */}
          <path
            d={`M 720 545 Q ${625 - foamPulseA * 0.6} 495 ${542 - foamPulseB * 0.5} 555 Q ${500 - foamPulseA * 0.5} 615 ${532 - foamPulseB * 0.3} 730`}
            fill="none"
            stroke="#E7F2FC"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d={`M 850 552 Q ${730 + foamPulseB * 0.4} 520 ${610 - foamPulseA * 0.5} 562`}
            fill="none"
            stroke="#B6D5F0"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d={`M 600 710 Q ${615 - foamPulseA * 0.4} 1050 592 1520`}
            fill="none"
            stroke="#8DBBE2"
            strokeWidth="5"
            opacity="0.35"
          />
        </g>

        {/* Foreground Shore Bank Where Moses Stands */}
        <path
          d="M 0 1320 Q 240 1280 540 1320 Q 840 1355 1080 1310 L 1080 1920 L 0 1920 Z"
          fill="#261F22"
          opacity={interpolate(partProgress, [0, 0.4], [0.95, 0.72], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />

        {/* MOSES IN FOREGROUND-CENTER RAISING HIS STAFF TOWARD THE SKY */}
        <g transform="translate(540, 1295)">
          {/* Wind-Swept Mantle */}
          <path
            d={`M -48 -175 Q ${-135 + cloakWave} -30 ${-165 + cloakWave * 1.2} 145 L -35 160 L -15 -165 Z`}
            fill="#7D3D24"
          />
          {/* Tunic Body (Back/Three-Quarter View Facing the Sea) */}
          <path
            d="M -56 -175 Q 0 -195 56 -175 L 78 190 L -78 190 Z"
            fill="#A87D53"
          />
          {/* Mantle Shoulder Wrap */}
          <path
            d="M -58 -175 Q 0 -138 58 -175 L 48 -35 Q 0 -65 -54 -20 Z"
            fill="#8F492D"
          />
          {/* Head & Flowing Gray Hair */}
          <circle cx="0" cy="-222" r="38" fill="#C9C5BC" />
          <path
            d={`M -36 -215 Q ${-48 + cloakWave * 0.35} -168 -24 -150 L 24 -150 Q ${48 + cloakWave * 0.35} -168 36 -215 Z`}
            fill="#BEB9B0"
          />

          {/* Right Arm + Wooden Staff Raising Fluidly via Spring */}
          <g transform={`translate(46, -155) rotate(${armAngleDeg})`}>
            {/* Raised Arm */}
            <path
              d="M -10 -12 L 96 -28 L 100 4 L -6 16 Z"
              fill="#B98D61"
            />
            {/* Hand */}
            <circle cx="102" cy="-12" r="14" fill="#CE9A72" />
            {/* Wooden Staff Extending High Into the Sky */}
            <path
              d="M 94 -340 Q 102 -362 118 -348 L 112 180 L 96 180 Z"
              fill="#5A3820"
            />
            <line
              x1="101"
              y1="-330"
              x2="101"
              y2="170"
              stroke="#A97B52"
              strokeWidth="2.5"
              opacity="0.55"
            />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
