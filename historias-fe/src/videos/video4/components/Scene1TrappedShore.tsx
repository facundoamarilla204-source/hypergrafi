import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../../shared/theme";

interface Scene1TrappedShoreProps {
  /** Frame relative to start of Scene 1 (0s -> 0) */
  localFrame: number;
}

interface StarSpec {
  id: number;
  x: number;
  y: number;
  r: number;
  phase: number;
  baseOpacity: number;
}

/**
 * Escena 1 (0s - 12s): Acorralados.
 * Plano abierto en perspectiva de la orilla nocturna:
 * - El Mar Rojo agitado bloqueando el frente en tonos azul profundo (#162238).
 * - A lo lejos, en el horizonte arenoso, siluetas de carros de guerra egipcios
 *   y nubes de polvo avanzando con translateX.
 */
export const Scene1TrappedShore: React.FC<Scene1TrappedShoreProps> = ({
  localFrame,
}) => {
  const { fps } = useVideoConfig();
  const t = localFrame / fps;

  // Slow tense push-in across the shore (0s - 17.4s)
  const cameraScale = interpolate(t, [0, 17.4], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // Pharaoh's war chariots advancing from the far left toward the center-right along the sandy ridge
  const chariotAdvanceX = interpolate(t, [0, 17.4], [-220, 310], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

  // Dust clouds rolling behind and around the advancing chariots
  const dustAdvanceX = interpolate(t, [0, 17.4], [-260, 270], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

  // Agitated sea wave horizontal swells
  const waveBackX = Math.sin(t * 1.45) * 38;
  const waveMidX = Math.cos(t * 1.95 + 0.8) * 52;
  const waveFrontX = Math.sin(t * 2.4 + 1.6) * 64;
  const waveBackY = Math.sin(t * 1.8) * 10;
  const waveMidY = Math.cos(t * 2.2) * 14;
  const waveFrontY = Math.sin(t * 2.7 + 0.5) * 18;

  // Subtle moonlight flicker behind drifting clouds
  const cloudDriftX = interpolate(t, [0, 12], [0, 90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stars = useMemo<StarSpec[]>(() => {
    return Array.from({ length: 42 }, (_, i) => ({
      id: i,
      x: random(`v4-s1-sx-${i}`) * 1040 + 20,
      y: random(`v4-s1-sy-${i}`) * 580 + 40,
      r: 1.4 + random(`v4-s1-sr-${i}`) * 2.4,
      phase: random(`v4-s1-sp-${i}`) * Math.PI * 2,
      baseOpacity: 0.28 + random(`v4-s1-so-${i}`) * 0.55,
    }));
  }, []);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0C1220", overflow: "hidden" }}>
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
          <linearGradient id="v4S1NightSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0B1120" />
            <stop offset="45%" stopColor="#162238" />
            <stop offset="82%" stopColor="#2A3650" />
            <stop offset="100%" stopColor="#4A4552" />
          </linearGradient>

          <radialGradient id="v4S1MoonGlow" cx="76%" cy="22%" r="36%">
            <stop offset="0%" stopColor="#F8E7C2" stopOpacity="0.48" />
            <stop offset="42%" stopColor="#9FB3D1" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#162238" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="v4S1FarDunes" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4C4348" />
            <stop offset="100%" stopColor="#2B2630" />
          </linearGradient>

          <linearGradient id="v4S1ShoreSand" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B3338" />
            <stop offset="50%" stopColor="#28232A" />
            <stop offset="100%" stopColor="#181924" />
          </linearGradient>

          <linearGradient id="v4S1SeaDeep" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#162238" />
            <stop offset="55%" stopColor="#111C30" />
            <stop offset="100%" stopColor="#09101E" />
          </linearGradient>

          <linearGradient id="v4S1SeaMid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1F3352" />
            <stop offset="100%" stopColor="#101C31" />
          </linearGradient>

          <linearGradient id="v4S1DustGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8E7A6A" stopOpacity="0" />
            <stop offset="45%" stopColor="#9C8470" stopOpacity="0.34" />
            <stop offset="85%" stopColor="#B89A7E" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#8E7A6A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Night Sky */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#v4S1NightSky)" />
        <rect x="0" y="0" width="1080" height="1080" fill="url(#v4S1MoonGlow)" />

        {/* Stars */}
        {stars.map((s) => {
          const twinkle = 0.65 + 0.35 * Math.sin(t * 2.1 + s.phase);
          return (
            <circle
              key={s.id}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill={COLORS.cream}
              opacity={s.baseOpacity * twinkle}
            />
          );
        })}

        {/* Pale Crescent Moon */}
        <g transform="translate(820, 390)">
          <circle cx="0" cy="0" r="44" fill="#F6E6C2" opacity="0.88" />
          <circle cx="16" cy="-8" r="40" fill="#18243B" />
        </g>

        {/* Drifting Night Clouds */}
        <g transform={`translate(${cloudDriftX}, 0)`} opacity="0.32">
          <path
            d="M -120 470 Q 40 430 190 465 Q 310 440 420 485 Q 240 520 -120 505 Z"
            fill="#2E3C59"
          />
          <path
            d="M 540 520 Q 700 480 860 515 Q 990 490 1160 535 Q 920 570 540 555 Z"
            fill="#283550"
          />
        </g>

        {/* Distant Desert Ridge / Horizon */}
        <path
          d="M 0 820 Q 190 770 390 805 Q 640 845 870 790 Q 980 768 1080 795 L 1080 990 L 0 990 Z"
          fill="url(#v4S1FarDunes)"
        />

        {/* Advancing Dust Clouds on the Sandy Horizon */}
        <g transform={`translate(${dustAdvanceX}, 0)`}>
          <ellipse
            cx="260"
            cy="830"
            rx="210"
            ry="44"
            fill="url(#v4S1DustGrad)"
          />
          <ellipse
            cx="420"
            cy="842"
            rx="165"
            ry="34"
            fill="url(#v4S1DustGrad)"
          />
          <ellipse
            cx="140"
            cy="836"
            rx="145"
            ry="30"
            fill="url(#v4S1DustGrad)"
          />
        </g>

        {/* Distant Egyptian War Chariots Advancing Across the Horizon (translateX) */}
        <g transform={`translate(${chariotAdvanceX}, 0)`}>
          {[
            { x: 185, y: 816, scale: 0.72 },
            { x: 300, y: 826, scale: 0.86 },
            { x: 430, y: 834, scale: 0.98 },
          ].map((chariot, idx) => {
            const gallopY = Math.sin(t * 11 + idx * 1.9) * 3.5;
            const wheelSpin = (t * 280 + idx * 45) % 360;
            return (
              <g
                key={idx}
                transform={`translate(${chariot.x}, ${chariot.y + gallopY}) scale(${chariot.scale})`}
              >
                {/* Chariot Body */}
                <path
                  d="M -38 8 L -34 -18 L -8 -16 L -4 8 Z"
                  fill="#17161E"
                />
                {/* Charioteer Silhouette + Raised Spear */}
                <path
                  d="M -26 -16 L -22 -44 L -12 -44 L -10 -16 Z"
                  fill="#17161E"
                />
                <circle cx="-17" cy="-50" r="6" fill="#17161E" />
                <line
                  x1="-14"
                  y1="-40"
                  x2="16"
                  y2="-72"
                  stroke="#17161E"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Wheel */}
                <g transform={`translate(-22, 10) rotate(${wheelSpin})`}>
                  <circle
                    cx="0"
                    cy="0"
                    r="13"
                    fill="none"
                    stroke="#17161E"
                    strokeWidth="3.5"
                  />
                  <line x1="-12" y1="0" x2="12" y2="0" stroke="#17161E" strokeWidth="2" />
                  <line x1="0" y1="-12" x2="0" y2="12" stroke="#17161E" strokeWidth="2" />
                </g>
                {/* Harness Pole */}
                <line
                  x1="-6"
                  y1="2"
                  x2="34"
                  y2="-6"
                  stroke="#17161E"
                  strokeWidth="3"
                />
                {/* Galloping Horse Silhouette */}
                <path
                  d="M 12 -4 Q 26 -18 46 -12 L 58 -26 Q 66 -28 70 -20 L 62 -6 Q 58 6 48 6 L 54 22 L 46 22 L 40 6 L 22 6 L 14 22 L 8 20 L 14 4 Z"
                  fill="#17161E"
                />
              </g>
            );
          })}
        </g>

        {/* Midground Sandy Shore where Israel is Trapped */}
        <path
          d="M 0 885 Q 280 865 560 915 Q 840 960 1080 925 L 1080 1180 L 0 1180 Z"
          fill="url(#v4S1ShoreSand)"
        />

        {/* Silhouettes of Trapped Israelites Looking Toward the Blocked Sea */}
        <g opacity="0.92">
          {[
            { x: 165, y: 970, h: 72 },
            { x: 215, y: 980, h: 64 },
            { x: 268, y: 975, h: 76 },
            { x: 325, y: 992, h: 58 },
            { x: 382, y: 982, h: 74 },
            { x: 455, y: 996, h: 68 },
            { x: 525, y: 1004, h: 62 },
            { x: 605, y: 995, h: 75 },
            { x: 675, y: 1008, h: 66 },
            { x: 745, y: 998, h: 70 },
            { x: 820, y: 988, h: 64 },
          ].map((person, idx) => {
            const sway = Math.sin(t * 1.4 + idx * 0.9) * 2.2;
            return (
              <g
                key={idx}
                transform={`translate(${person.x + sway}, ${person.y})`}
              >
                <path
                  d={`M -14 0 L -9 ${-person.h + 18} Q 0 ${-person.h + 10} 9 ${-person.h + 18} L 14 0 Z`}
                  fill="#12141E"
                />
                <circle cx="0" cy={-person.h + 6} r="9" fill="#12141E" />
              </g>
            );
          })}
        </g>

        {/* RED SEA BLOCKING THE FRONT — Deep Blue #162238 Agitated Layered Waves */}
        {/* Base Sea Body */}
        <rect x="0" y="1080" width="1080" height="840" fill="url(#v4S1SeaDeep)" />

        {/* Back Wave Layer */}
        <g transform={`translate(${waveBackX}, ${waveBackY})`}>
          <path
            d="M -160 1120 Q -40 1055 95 1105 Q 230 1155 365 1085 Q 500 1020 645 1095 Q 790 1165 935 1085 Q 1070 1025 1240 1100 L 1240 1920 L -160 1920 Z"
            fill="#162238"
          />
          <path
            d="M -160 1120 Q -40 1055 95 1105 Q 230 1155 365 1085 Q 500 1020 645 1095 Q 790 1165 935 1085 Q 1070 1025 1240 1100"
            fill="none"
            stroke="#5D7BA6"
            strokeWidth="4"
            opacity="0.38"
          />
        </g>

        {/* Mid Wave Layer */}
        <g transform={`translate(${waveMidX}, ${waveMidY})`}>
          <path
            d="M -180 1235 Q -20 1150 140 1220 Q 300 1290 465 1200 Q 625 1120 790 1215 Q 940 1290 1240 1190 L 1240 1920 L -180 1920 Z"
            fill="url(#v4S1SeaMid)"
          />
          <path
            d="M -180 1235 Q -20 1150 140 1220 Q 300 1290 465 1200 Q 625 1120 790 1215 Q 940 1290 1240 1190"
            fill="none"
            stroke="#8FB0D8"
            strokeWidth="5"
            opacity="0.42"
          />
        </g>

        {/* Front Heavy Swell Layer */}
        <g transform={`translate(${waveFrontX}, ${waveFrontY})`}>
          <path
            d="M -200 1385 Q -10 1295 175 1375 Q 355 1455 545 1350 Q 730 1265 920 1375 Q 1080 1445 1280 1350 L 1280 1920 L -200 1920 Z"
            fill="#101B2E"
          />
          <path
            d="M -200 1385 Q -10 1295 175 1375 Q 355 1455 545 1350 Q 730 1265 920 1375 Q 1080 1445 1280 1350"
            fill="none"
            stroke="#A8C4E6"
            strokeWidth="4.5"
            opacity="0.34"
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
