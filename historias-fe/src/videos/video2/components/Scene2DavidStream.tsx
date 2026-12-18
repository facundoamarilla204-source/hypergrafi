import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";

interface Scene2DavidStreamProps {
  /** Frame relative to start of Scene 2 (13s -> 0) */
  localFrame: number;
}

/**
 * Escena 2 (13s - 23s): La fe de David.
 * Cambio de plano a un arroyo cristalino con agua animada corriendo entre piedras.
 * Plano medio de David agachándose fluidamente (spring) para recoger 5 piedras lisas
 * y levantándose mientras una luz cálida del cielo ilumina su rostro decidido.
 */
export const Scene2DavidStream: React.FC<Scene2DavidStreamProps> = ({
  localFrame,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  // Fluid physical crouch (0.8s -> 4.6s) and confident rise (5.0s -> 8.0s)
  const crouchDown = spring({
    frame: Math.max(0, localFrame - Math.round(0.7 * fps)),
    fps,
    config: { damping: 22, stiffness: 58, mass: 1.1 },
  });

  const standUp = spring({
    frame: Math.max(0, localFrame - Math.round(4.9 * fps)),
    fps,
    config: { damping: 20, stiffness: 52, mass: 1.2 },
  });

  // Net crouch factor: 0 = standing, 1 = crouched picking stones
  const crouchFactor = Math.max(0, crouchDown - standUp);

  const torsoDropY = crouchFactor * 165;
  const torsoLeanDeg = crouchFactor * 24;
  const armReachDeg = crouchFactor * 52;
  const headTiltDeg = interpolate(standUp, [0, 1], [crouchFactor * 16, -8]);

  // 5 smooth stones progressively picked up between 2.2s and 4.6s
  const stonesPickedCount = Math.floor(
    interpolate(t, [2.1, 4.7], [0, 5.1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Warm heavenly light beam illuminating David's determined face as he rises
  const heavenLightOpacity = interpolate(t, [5.0, 7.6], [0, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Gentle camera framing shift following David's rise
  const cameraY = interpolate(standUp, [0, 1], [28, -18]);

  const riverStones = [
    { x: 470, y: 1295, rx: 22, ry: 13 },
    { x: 525, y: 1318, rx: 20, ry: 12 },
    { x: 580, y: 1288, rx: 24, ry: 13 },
    { x: 632, y: 1314, rx: 19, ry: 11 },
    { x: 552, y: 1344, rx: 21, ry: 12 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#213244",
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
          translate: `0px ${cameraY}px`,
        }}
      >
        <defs>
          <linearGradient id="streamSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#263B59" />
            <stop offset="48%" stopColor="#4F6B82" />
            <stop offset="82%" stopColor="#A9B3A4" />
            <stop offset="100%" stopColor="#D7C49B" />
          </linearGradient>

          <linearGradient id="brookWater" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A8EA6" />
            <stop offset="50%" stopColor="#2F6A85" />
            <stop offset="100%" stopColor="#1C4259" />
          </linearGradient>

          <linearGradient id="bankGrass" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5D6F4B" />
            <stop offset="100%" stopColor="#2F3B27" />
          </linearGradient>

          <linearGradient id="davidTunic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5ECDC" />
            <stop offset="68%" stopColor="#DFCFAF" />
            <stop offset="100%" stopColor="#BBA582" />
          </linearGradient>

          <linearGradient id="heavenShaft" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFF0C4" stopOpacity="0.62" />
            <stop offset="65%" stopColor="#F5C26B" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#F5C26B" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft Morning Valley Sky */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#streamSky)" />

        {/* Distant Soft Hills */}
        <path
          d="M -40 840 Q 260 725 560 795 Q 840 735 1120 825 L 1120 1200 L -40 1200 Z"
          fill="#4A5D57"
          opacity={0.75}
        />

        {/* Riverbank Slopes */}
        <path
          d="M -40 1015 Q 290 960 540 1020 Q 820 965 1120 1035 L 1120 1920 L -40 1920 Z"
          fill="url(#bankGrass)"
        />

        {/* Crystalline Brook Winding Across Lower Half */}
        <path
          d="M -60 1165 Q 260 1125 540 1175 Q 830 1225 1140 1150 L 1140 1620 Q 760 1560 440 1620 Q 170 1665 -60 1580 Z"
          fill="url(#brookWater)"
        />

        {/* Animated Flowing Water Ripples */}
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const flowX = ((t * 150 + i * 175) % 1320) - 140;
            const y = 1215 + (i % 4) * 72 + Math.sin(t * 2.5 + i) * 6;
            const len = 95 + (i % 3) * 45;
            return (
              <path
                key={i}
                d={`M ${flowX} ${y} Q ${flowX + len * 0.5} ${y - 8} ${flowX + len} ${y}`}
                fill="none"
                stroke="#B8E4F0"
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity={0.55}
              />
            );
          })}
        </g>

        {/* Riverbank Boulders & Reeds */}
        <ellipse cx="180" cy="1220" rx="110" ry="52" fill="#5D625E" />
        <ellipse cx="920" cy="1265" rx="125" ry="58" fill="#505553" />
        <g stroke="#4E6B42" strokeWidth="7" strokeLinecap="round">
          <path d="M 110 1210 Q 95 1090 124 1015" fill="none" />
          <path d="M 140 1220 Q 158 1110 132 1040" fill="none" />
          <path d="M 940 1240 Q 962 1120 936 1045" fill="none" />
        </g>

        {/* 5 Smooth River Stones (gradually picked up by David) */}
        {riverStones.map((stone, idx) => {
          const isPicked = idx < stonesPickedCount;
          if (isPicked) {
            return null;
          }
          return (
            <g key={idx}>
              <ellipse
                cx={stone.x}
                cy={stone.y + 4}
                rx={stone.rx + 2}
                ry={stone.ry}
                fill="#183A4E"
                opacity={0.55}
              />
              <ellipse
                cx={stone.x}
                cy={stone.y}
                rx={stone.rx}
                ry={stone.ry}
                fill="#9FA5A8"
              />
              <ellipse
                cx={stone.x - 5}
                cy={stone.y - 3}
                rx={stone.rx * 0.45}
                ry={stone.ry * 0.35}
                fill="#D4DBDE"
                opacity={0.75}
              />
            </g>
          );
        })}

        {/* YOUNG DAVID — Fluid Crouch & Rise Animation */}
        <g transform={`translate(455, ${890 + torsoDropY})`}>
          {/* Legs (bending naturally with crouch) */}
          <path
            d={`M -48 205 Q ${-95 - crouchFactor * 35} ${285 - crouchFactor * 55} -55 ${385 - crouchFactor * 145}`}
            fill="none"
            stroke="#C79672"
            strokeWidth="36"
            strokeLinecap="round"
          />
          <path
            d={`M 38 205 Q ${72 + crouchFactor * 22} ${285 - crouchFactor * 55} 48 ${385 - crouchFactor * 145}`}
            fill="none"
            stroke="#B68663"
            strokeWidth="36"
            strokeLinecap="round"
          />

          {/* Upper Body Group Leaning Forward During Crouch */}
          <g transform={`rotate(${torsoLeanDeg}, 0, 175)`}>
            {/* Simple Shepherd Linen Tunic */}
            <path
              d="M -72 -45 Q 0 -64 72 -45 L 92 225 L -88 225 Z"
              fill="url(#davidTunic)"
            />

            {/* Woven Belt & Leather Shepherd's Pouch */}
            <rect x="-78" y="92" width="158" height="22" rx="6" fill="#7D4F2D" />
            <path
              d="M -62 -46 L 68 112"
              stroke="#6C4124"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Leather Stone Pouch */}
            <path
              d="M 42 104 Q 76 96 96 118 L 90 176 Q 64 192 38 172 Z"
              fill="#8B5630"
              stroke="#5A341B"
              strokeWidth="4"
            />
            {/* Braided Sling hanging neatly at belt */}
            <path
              d="M -64 108 Q -98 164 -76 226"
              fill="none"
              stroke="#A3774B"
              strokeWidth="7"
              strokeLinecap="round"
            />

            {/* Back Arm steadying balance */}
            <path
              d="M -66 -24 Q -108 62 -86 142"
              fill="none"
              stroke="#C99874"
              strokeWidth="28"
              strokeLinecap="round"
            />

            {/* Reaching Right Arm Picking Stones from the Brook */}
            <g transform={`translate(62, -24) rotate(${armReachDeg})`}>
              <path
                d="M 0 0 Q 48 82 28 176"
                fill="none"
                stroke="#D8A782"
                strokeWidth="28"
                strokeLinecap="round"
              />
              <circle cx="28" cy="182" r="18" fill="#D8A782" />
              {/* Stone held in hand while picking */}
              {crouchFactor > 0.45 ? (
                <ellipse cx="38" cy="190" rx="14" ry="9" fill="#B5BDC0" />
              ) : null}
            </g>

            {/* Neck & Determined Young Face */}
            <g transform={`translate(0, -56) rotate(${headTiltDeg})`}>
              <rect x="-18" y="-32" width="36" height="40" rx="12" fill="#CFA07C" />
              <ellipse cx="4" cy="-76" rx="44" ry="52" fill="#DFB08A" />
              {/* Curly Dark Shepherd Hair */}
              <path
                d="M -42 -84 Q -46 -138 4 -140 Q 52 -136 48 -84 Q 36 -112 6 -110 Q -26 -112 -42 -84 Z"
                fill="#3E2517"
              />
              <circle cx="-38" cy="-78" r="14" fill="#3E2517" />
              <circle cx="-34" cy="-58" r="12" fill="#3E2517" />

              {/* Determined Eyes & Calm Confident Brow */}
              <path
                d="M -6 -84 L 10 -86 M 20 -86 L 34 -82"
                stroke="#3A2215"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="4" cy="-74" r="3.6" fill="#2A180F" />
              <circle cx="26" cy="-74" r="3.6" fill="#2A180F" />
              <path
                d="M 6 -46 Q 16 -43 24 -47"
                fill="none"
                stroke="#8F5C40"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </g>
          </g>
        </g>

        {/* Warm Heavenly Light Shaft Illuminating David's Determined Face as he Rises */}
        {heavenLightOpacity > 0.01 ? (
          <g opacity={heavenLightOpacity}>
            <polygon
              points="310,0 640,0 760,1260 220,1260"
              fill="url(#heavenShaft)"
            />
            <circle
              cx="465"
              cy="760"
              r="185"
              fill="#F5C26B"
              opacity={0.14}
            />
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
