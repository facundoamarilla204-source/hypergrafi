import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface DustMote {
  id: number;
  startX: number;
  y: number;
  width: number;
  speed: number;
  opacity: number;
}

/**
 * Escena 1 (0s - 13s): El miedo ante el gigante.
 * Plano contrapicado dramático en el valle de Ela:
 * - Goliat imponente a la derecha con armadura de bronce, casco, escudo, lanza,
 *   respiración pesada y capa flameando al viento.
 * - Soldados israelitas en primer plano izquierdo retrocediendo con escudos temblando.
 * - Polvo del valle desplazándose continuamente con el viento.
 */
export const Scene1ValleyGoliath: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  // Slow dramatic low-angle push-in
  const cameraScale = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [1.0, 1.07],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.sin),
    },
  );

  // Goliath heavy breathing cycle & cape billow
  const breath = Math.sin(t * 2.1);
  const chestLift = breath * 5.5;
  const shoulderLift = breath * 3.8;
  const capeWaveA = Math.sin(t * 4.8) * 26;
  const capeWaveB = Math.cos(t * 3.7 + 0.8) * 18;
  const spearSway = Math.sin(t * 2.1 - 0.3) * 1.4;

  // Israelite soldiers stepping back gradually + subtle fearful shield tremor
  const retreatX = interpolate(t, [1.5, 11.5], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const shieldTrembleX = Math.sin(t * 34) * 2.2;
  const shieldTrembleY = Math.cos(t * 29) * 1.6;
  const soldierStepBob = Math.abs(Math.sin(t * 2.4)) * 3.5;

  // Wind-blown valley dust motes & streaks
  const dust = useMemo<DustMote[]>(() => {
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      startX: random(`v2-s1-dx-${i}`) * 1300,
      y: 620 + random(`v2-s1-dy-${i}`) * 1020,
      width: 28 + random(`v2-s1-dw-${i}`) * 84,
      speed: 170 + random(`v2-s1-ds-${i}`) * 210,
      opacity: 0.14 + random(`v2-s1-do-${i}`) * 0.24,
    }));
  }, []);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1E1926",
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
          scale: cameraScale,
          transformOrigin: "62% 52%",
        }}
      >
        <defs>
          <linearGradient id="elahSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1D1B2D" />
            <stop offset="38%" stopColor="#463345" />
            <stop offset="68%" stopColor="#9C5D49" />
            <stop offset="100%" stopColor="#D79663" />
          </linearGradient>

          <linearGradient id="farHill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5D4241" />
            <stop offset="100%" stopColor="#38272B" />
          </linearGradient>

          <linearGradient id="nearRidge" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4F352B" />
            <stop offset="100%" stopColor="#261816" />
          </linearGradient>

          <linearGradient id="bronzeArmor" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E1AB66" />
            <stop offset="48%" stopColor="#A66D36" />
            <stop offset="100%" stopColor="#58341A" />
          </linearGradient>

          <linearGradient id="bronzeDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7C4E27" />
            <stop offset="100%" stopColor="#3B2212" />
          </linearGradient>

          <linearGradient id="goliathCape" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C2524" />
            <stop offset="60%" stopColor="#54171A" />
            <stop offset="100%" stopColor="#2E0C10" />
          </linearGradient>

          <linearGradient id="dustHaze" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#C78A5B" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#C78A5B" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Dramatic Valley of Elah Sky */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#elahSky)" />

        {/* Distant Judean Mountain Ridges */}
        <path
          d="M -40 1120 L 180 965 L 410 1055 L 670 910 L 920 1015 L 1120 940 L 1120 1500 L -40 1500 Z"
          fill="url(#farHill)"
          opacity={0.78}
        />

        {/* Mid-ground Valley Slope */}
        <path
          d="M -40 1245 Q 280 1185 560 1220 Q 820 1150 1120 1110 L 1120 1920 L -40 1920 Z"
          fill="#3E2A25"
        />

        {/* Dust atmospheric haze rising from the valley floor */}
        <rect x="0" y="960" width="1080" height="580" fill="url(#dustHaze)" />

        {/* Elevated Rocky Outcrop on the Right for Goliath (Low-angle perspective) */}
        <path
          d="M 430 1325 Q 640 1235 880 1190 L 1140 1170 L 1140 1920 L 380 1920 Z"
          fill="url(#nearRidge)"
        />

        {/* GOLIATH — Towering Detailed Figure on the Right */}
        <g transform="translate(715, 865)">
          {/* Billowing Crimson Battle Cape behind him */}
          <path
            d={`M -62 -295 Q ${85 + capeWaveA * 0.5} -160 ${175 + capeWaveA} 85 Q ${215 + capeWaveB} 245 ${145 + capeWaveA * 0.8} 365 L -35 320 Q -70 80 -62 -295 Z`}
            fill="url(#goliathCape)"
          />

          {/* Armored Legs & Bronze Greaves */}
          <path
            d="M -78 135 L -115 395 L -48 395 L -14 155 Z"
            fill="#472B1C"
          />
          <path
            d="M -105 235 L -118 395 L -52 395 L -42 235 Z"
            fill="url(#bronzeArmor)"
          />
          <path
            d="M 24 135 L 55 395 L 122 395 L 88 135 Z"
            fill="#3B2317"
          />
          <path
            d="M 48 235 L 58 395 L 120 395 L 106 235 Z"
            fill="url(#bronzeArmor)"
          />

          {/* Armored Skirt / Pteruges */}
          <path
            d="M -98 60 L 102 60 L 124 185 L -118 185 Z"
            fill="#56281F"
          />
          <path
            d="M -90 65 L -70 185 M -42 65 L -32 185 M 6 65 L 8 185 M 52 65 L 62 185 M 90 65 L 104 185"
            stroke="#9B6532"
            strokeWidth="7"
            opacity={0.75}
          />

          {/* Upper Torso + Breathing Animation */}
          <g transform={`translate(0, ${-chestLift})`}>
            {/* Broad Bronze Scale Cuirass */}
            <path
              d="M -112 -250 Q 0 -278 118 -248 L 102 68 L -98 68 Z"
              fill="url(#bronzeArmor)"
            />
            {/* Flat anatomical pectoral & scale armor lines */}
            <path
              d="M -86 -160 Q -40 -132 -4 -158 M 6 -158 Q 45 -132 90 -160"
              fill="none"
              stroke="#5A3519"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M -84 -92 Q 0 -74 86 -92 M -88 -34 Q 0 -18 90 -34 M -92 22 Q 0 36 94 22"
              fill="none"
              stroke="#683E1E"
              strokeWidth="5"
              opacity={0.72}
            />
            {/* Heavy Leather & Bronze Belt */}
            <rect x="-102" y="42" width="206" height="30" rx="6" fill="#3B2014" />
            <rect x="-26" y="38" width="54" height="38" rx="6" fill="#D59B56" />

            {/* Heavy Bronze Pauldrons (Shoulders) */}
            <g transform={`translate(0, ${-shoulderLift * 0.4})`}>
              <ellipse cx="-116" cy="-222" rx="48" ry="38" fill="url(#bronzeArmor)" />
              <ellipse cx="122" cy="-222" rx="48" ry="38" fill="url(#bronzeArmor)" />
            </g>

            {/* Right Arm Holding Massive Spear */}
            <g transform={`translate(128, -200) rotate(${spearSway})`}>
              <path
                d="M -22 10 Q 34 88 26 196 L -18 192 Q -20 105 -48 34 Z"
                fill="#A87452"
              />
              {/* Bronze Bracer */}
              <rect x="-18" y="135" width="44" height="62" rx="10" fill="url(#bronzeArmor)" />
              {/* Long Wooden Spear Shaft */}
              <rect x="6" y="-440" width="16" height="860" rx="6" fill="#4E2F1B" />
              {/* Broad Leaf Bronze Spearhead */}
              <path
                d="M 14 -555 L 40 -435 L 14 -415 L -12 -435 Z"
                fill="url(#bronzeArmor)"
              />
              <line x1="14" y1="-545" x2="14" y2="-425" stroke="#F4CE90" strokeWidth="3" />
              {/* Gripping Hand */}
              <circle cx="14" cy="195" r="24" fill="#A87452" />
            </g>

            {/* Left Arm Holding Large Tower Shield */}
            <g transform="translate(-128, -190)">
              <path
                d="M 18 12 Q -40 92 -34 190 L 14 190 Q 16 112 42 40 Z"
                fill="#9A6848"
              />
              {/* Massive Bronze War Shield */}
              <path
                d="M -112 -45 Q -32 -78 48 -45 L 42 225 Q -32 292 -106 225 Z"
                fill="url(#bronzeDark)"
                stroke="#D8A05B"
                strokeWidth="12"
              />
              {/* Shield Boss & Studs */}
              <circle cx="-32" cy="88" r="36" fill="url(#bronzeArmor)" />
              <circle cx="-32" cy="88" r="14" fill="#F2C886" opacity={0.75} />
            </g>

            {/* Neck & Head with Bronze Crested Helmet */}
            <rect x="-32" y="-305" width="64" height="58" rx="14" fill="#9E6A4A" />
            {/* Helmet Crimson Crest / Plume */}
            <path
              d={`M -10 -445 Q ${38 + capeWaveB * 0.3} -475 ${92 + capeWaveA * 0.4} -395 Q 48 -378 8 -390 Z`}
              fill="#8C2626"
            />
            {/* Face & Dark Beard */}
            <ellipse cx="0" cy="-342" rx="44" ry="50" fill="#A87452" />
            <path
              d="M -40 -332 Q -36 -282 0 -276 Q 36 -282 40 -332 Q 18 -308 0 -308 Q -18 -308 -40 -332 Z"
              fill="#2B1A12"
            />
            {/* Fierce Brow & Smirk */}
            <path
              d="M -26 -352 L -6 -344 M 26 -352 L 6 -344"
              stroke="#24140D"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Bronze Helmet Dome & Cheek Guards */}
            <path
              d="M -48 -350 Q -48 -418 0 -422 Q 48 -418 48 -350 Q 24 -368 0 -368 Q -24 -368 -48 -350 Z"
              fill="url(#bronzeArmor)"
            />
            <path
              d="M -48 -350 L -36 -312 L -20 -318 L -26 -352 Z M 48 -350 L 36 -312 L 20 -318 L 26 -352 Z"
              fill="#8D5A2B"
            />
          </g>
        </g>

        {/* FOREGROUND LEFT — Retreating Israelite Soldiers with Trembling Shields */}
        <g transform={`translate(${retreatX}, ${soldierStepBob})`}>
          {/* Soldier 2 (Slightly further back) */}
          <g transform="translate(265, 1345) scale(0.86)">
            <path d="M -46 35 L -62 290 L 64 290 L 52 35 Z" fill="#3B3A4E" />
            <circle cx="2" cy="-16" r="34" fill="#B88766" />
            {/* Bronze Skullcap Helmet */}
            <path d="M -34 -20 Q 0 -64 38 -20 Z" fill="#7D6247" />
            {/* Trembling Shield */}
            <g transform={`translate(${shieldTrembleX * 0.8}, ${shieldTrembleY * 0.8})`}>
              <ellipse
                cx="48"
                cy="108"
                rx="52"
                ry="76"
                fill="#5E4632"
                stroke="#B88E56"
                strokeWidth="8"
              />
              <circle cx="48" cy="108" r="14" fill="#C49A5E" />
            </g>
          </g>

          {/* Soldier 1 (Closest foreground left) */}
          <g transform="translate(125, 1385)">
            {/* Back spear tilted defensively */}
            <line
              x1="-35"
              y1="-195"
              x2="45"
              y2="290"
              stroke="#4A301F"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path d="M -39 -230 L -22 -185 L -48 -182 Z" fill="#A68B6B" />

            {/* Tunic & Cloak */}
            <path d="M -68 25 L -88 330 L 82 330 L 66 25 Z" fill="#2E374C" />
            <path d="M -66 25 Q 0 60 66 25 L 54 150 L -58 150 Z" fill="#46526B" />

            {/* Head looking up in fear toward Goliath */}
            <circle cx="4" cy="-24" r="38" fill="#C08E6B" />
            <path d="M -34 -28 Q 2 -74 42 -26 Z" fill="#8C6B4B" />

            {/* Trembling Round Shield */}
            <g transform={`translate(${shieldTrembleX}, ${shieldTrembleY})`}>
              <ellipse
                cx="64"
                cy="115"
                rx="62"
                ry="92"
                fill="#6A4D36"
                stroke="#C99C5E"
                strokeWidth="10"
              />
              <circle cx="64" cy="115" r="18" fill="#D4A664" />
            </g>
          </g>
        </g>

        {/* Animated Wind-Blown Valley Dust Streaks */}
        <g>
          {dust.map((d) => {
            const x = ((d.startX - t * d.speed) % 1360 + 1360) % 1360 - 160;
            const yDrift = Math.sin(t * 2.2 + d.id) * 8;
            return (
              <rect
                key={d.id}
                x={x}
                y={d.y + yDrift}
                width={d.width}
                height={4}
                rx={2}
                fill="#E8BD8C"
                opacity={d.opacity}
              />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
