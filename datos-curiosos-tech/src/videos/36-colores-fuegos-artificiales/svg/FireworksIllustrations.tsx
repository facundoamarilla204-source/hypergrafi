import React from "react";
import { interpolate } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FUEGOS_PALETTE } from "../components/FullBleedStage";

// ============================================================================
// 1. FONDO NOCTURNO NAVIDEÑO + SILUETAS URBANAS DE TERRAZAS ILUMINADAS
// ============================================================================
type NightCitySkyBackdropProps = {
  animFrame: number;
  skyTintColor?: string;
  skyTintOpacity?: number;
  blurAmount?: number;
  showRooftops?: boolean;
  rooftopOffsetY?: number;
};

const STARS = Array.from({ length: 42 }, (_, i) => ({
  x: ((i * 197 + 43) % 1040) + 20,
  y: ((i * 131 + 29) % 1280) + 40,
  r: (i % 3) * 0.9 + 1.2,
  phase: i * 0.7,
}));

const BUILDINGS = [
  { x: -10, w: 145, h: 350, windows: 4, lights: true },
  { x: 125, w: 120, h: 430, windows: 3, lights: false },
  { x: 235, w: 165, h: 310, windows: 5, lights: true },
  { x: 390, w: 135, h: 460, windows: 4, lights: true },
  { x: 515, w: 170, h: 335, windows: 5, lights: true },
  { x: 675, w: 130, h: 415, windows: 3, lights: false },
  { x: 795, w: 155, h: 355, windows: 4, lights: true },
  { x: 940, w: 155, h: 440, windows: 4, lights: true },
];

export const NightCitySkyBackdrop: React.FC<NightCitySkyBackdropProps> = ({
  animFrame,
  skyTintColor = FUEGOS_PALETTE.copperBlue,
  skyTintOpacity = 0,
  blurAmount = 0,
  showRooftops = true,
  rooftopOffsetY = 0,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        filter: blurAmount > 0 ? `blur(${blurAmount}px)` : undefined,
        transform: blurAmount > 0 ? "scale(1.04)" : undefined,
      }}
    >
      {/* Gradiente profundo de cielo nocturno */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, ${FUEGOS_PALETTE.bgNightDeep} 0%, ${FUEGOS_PALETTE.bgNightMid} 52%, #121D33 82%, #18233B 100%)`,
        }}
      />

      {/* Resplandor dinámico del cielo cuando estallan fuegos artificiales */}
      {skyTintOpacity > 0.005 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 50% 44%, ${skyTintColor} 0%, transparent 72%)`,
            opacity: skyTintOpacity,
            mixBlendMode: "screen",
          }}
        />
      ) : null}

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="horizonGlow36" cx="50%" cy="100%" r="70%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.18" />
            <stop offset="48%" stopColor="#38BDF8" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Estrellas titilantes */}
        {STARS.map((star, idx) => {
          const twinkle =
            0.35 + 0.55 * (0.5 + 0.5 * Math.sin(animFrame * 0.08 + star.phase));
          return (
            <circle
              key={idx}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill="#E2E8F0"
              opacity={twinkle}
            />
          );
        })}

        {/* Brillo cálido urbano en el horizonte */}
        <rect x={0} y={1320} width={1080} height={600} fill="url(#horizonGlow36)" />

        {/* Siluetas urbanas de terrazas iluminadas en Navidad */}
        {showRooftops ? (
          <g transform={`translate(0, ${rooftopOffsetY})`}>
            {/* Capa trasera de edificios lejanos */}
            <path
              d="M 0 1920 L 0 1560 L 90 1560 L 90 1480 L 210 1480 L 210 1545 L 330 1545 L 330 1455 L 470 1455 L 470 1525 L 610 1525 L 610 1468 L 760 1468 L 760 1535 L 900 1535 L 900 1470 L 1080 1470 L 1080 1920 Z"
              fill="#09101D"
              opacity={0.85}
            />

            {/* Capa frontal de edificios y terrazas navideñas */}
            {BUILDINGS.map((b, bi) => {
              const topY = 1920 - b.h;
              const rows = Math.floor((b.h - 90) / 48);
              return (
                <g key={bi}>
                  {/* Cuerpo del edificio */}
                  <rect
                    x={b.x}
                    y={topY}
                    width={b.w}
                    height={b.h}
                    fill="#060A13"
                    stroke={skyTintOpacity > 0.05 ? skyTintColor : "#1E293B"}
                    strokeOpacity={skyTintOpacity > 0.05 ? 0.55 : 0.45}
                    strokeWidth={2}
                  />

                  {/* Baranda / terraza superior */}
                  <line
                    x1={b.x + 8}
                    y1={topY - 12}
                    x2={b.x + b.w - 8}
                    y2={topY - 12}
                    stroke="#1E293B"
                    strokeWidth={3}
                  />

                  {/* Guirnalda de luces navideñas en la terraza */}
                  {b.lights
                    ? Array.from({ length: 6 }, (_, li) => {
                        const lx = b.x + 14 + (li / 5) * (b.w - 28);
                        const sag = Math.sin((li / 5) * Math.PI) * 10;
                        const bulbColors = [
                          FUEGOS_PALETTE.sodiumGold,
                          FUEGOS_PALETTE.strontiumRed,
                          FUEGOS_PALETTE.bariumGreen,
                          FUEGOS_PALETTE.copperBlue,
                        ];
                        const color = bulbColors[(bi + li) % bulbColors.length];
                        const pulse =
                          0.65 +
                          0.35 * Math.sin(animFrame * 0.14 + bi * 1.3 + li * 0.9);
                        return (
                          <circle
                            key={li}
                            cx={lx}
                            cy={topY - 10 + sag}
                            r={4.2}
                            fill={color}
                            opacity={pulse}
                          />
                        );
                      })
                    : null}

                  {/* Ventanas encendidas cálidas */}
                  {Array.from({ length: rows }, (_, ri) =>
                    Array.from({ length: b.windows }, (_, ci) => {
                      const hash = (bi * 17 + ri * 31 + ci * 13) % 10;
                      const lit = hash > 3;
                      const wx =
                        b.x + 18 + ci * ((b.w - 36) / Math.max(1, b.windows));
                      const wy = topY + 28 + ri * 46;
                      return (
                        <rect
                          key={`${ri}-${ci}`}
                          x={wx}
                          y={wy}
                          width={16}
                          height={22}
                          rx={2}
                          fill={
                            lit
                              ? hash % 2 === 0
                                ? "#FDE68A"
                                : "#FBBF24"
                              : "#111A2E"
                          }
                          opacity={lit ? 0.72 : 0.45}
                        />
                      );
                    })
                  )}
                </g>
              );
            })}
          </g>
        ) : null}
      </svg>
    </div>
  );
};

// ============================================================================
// 2. EXPLOSIÓN DE FUEGO ARTIFICIAL DETERMINISTA CON ESTELA, CHISPAS Y GLOW
// ============================================================================
export type FireworkBurstProps = {
  cx: number;
  cy: number;
  color: string;
  secondaryColor?: string;
  startFrame: number; // Frame en que despega el cohete
  burstFrame: number; // Frame en que estalla
  animFrame: number;
  radius?: number;
  rayCount?: number;
  launchFromY?: number;
  seed?: number;
};

export const FireworkBurstSvg: React.FC<FireworkBurstProps> = ({
  cx,
  cy,
  color,
  secondaryColor = "#FFFFFF",
  startFrame,
  burstFrame,
  animFrame,
  radius = 270,
  rayCount = 26,
  launchFromY = 1740,
  seed = 1,
}) => {
  if (animFrame < startFrame) {
    return null;
  }

  // FASE 1: Cohete subiendo con estela luminosa
  if (animFrame < burstFrame) {
    const t = interpolate(animFrame, [startFrame, burstFrame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const easeOut = 1 - Math.pow(1 - t, 2.2);
    const rocketY = interpolate(easeOut, [0, 1], [launchFromY, cy]);
    const tailY = Math.min(launchFromY, rocketY + 135 * (1 - t * 0.35));
    const wobbleX = Math.sin(t * 14 + seed * 2) * 8 * (1 - t);

    return (
      <g
        style={{
          filter: `drop-shadow(0 0 14px ${color}) drop-shadow(0 0 28px ${color})`,
        }}
      >
        <line
          x1={cx + wobbleX * 0.3}
          y1={tailY}
          x2={cx + wobbleX}
          y2={rocketY}
          stroke={color}
          strokeWidth={6}
          strokeLinecap="round"
          opacity={0.75}
        />
        <circle cx={cx + wobbleX} cy={rocketY} r={8} fill="#FFFFFF" />
        <circle cx={cx + wobbleX} cy={rocketY} r={15} fill={color} opacity={0.5} />
      </g>
    );
  }

  // FASE 2: Explosión radial + caída por gravedad + chisporroteo
  const age = animFrame - burstFrame;
  const maxAge = 155;
  if (age > maxAge) {
    return null;
  }

  const progress = Math.min(1, age / 72);
  const easeBurst = 1 - Math.pow(1 - progress, 3.1);
  const fade = interpolate(age, [48, maxAge], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flashOpacity = interpolate(age, [0, 6, 24], [0.95, 0.72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shockwaveR = interpolate(age, [0, 26], [16, radius * 0.65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shockwaveOpacity = interpolate(age, [0, 26], [0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gravityY = Math.pow(age / 60, 1.85) * 68;

  return (
    <g
      style={{
        filter: `drop-shadow(0 0 16px ${color}) drop-shadow(0 0 34px ${color})`,
      }}
    >
      {/* Flash central incandescente */}
      {flashOpacity > 0.01 ? (
        <g opacity={flashOpacity}>
          <circle cx={cx} cy={cy} r={radius * 0.42} fill={color} opacity={0.45} />
          <circle cx={cx} cy={cy} r={radius * 0.22} fill="#FFFFFF" opacity={0.9} />
        </g>
      ) : null}

      {/* Onda expansiva */}
      {shockwaveOpacity > 0.01 ? (
        <circle
          cx={cx}
          cy={cy}
          r={shockwaveR}
          fill="none"
          stroke={secondaryColor}
          strokeWidth={4}
          opacity={shockwaveOpacity}
        />
      ) : null}

      {/* Rayos principales y estelas */}
      {Array.from({ length: rayCount }, (_, i) => {
        const angle = (i / rayCount) * Math.PI * 2 + seed * 0.37;
        const speedVar = 0.76 + ((i * 19 + seed * 7) % 10) * 0.038;
        const dist = radius * easeBurst * speedVar;
        const tailDist = Math.max(0, dist - radius * 0.32 * (1 - progress * 0.45));

        const x1 = cx + Math.cos(angle) * tailDist;
        const y1 = cy + Math.sin(angle) * tailDist + gravityY * 0.55;
        const x2 = cx + Math.cos(angle) * dist;
        const y2 = cy + Math.sin(angle) * dist + gravityY;

        const sparkle =
          age > 34
            ? 0.45 + 0.55 * Math.sin(age * 0.65 + i * 2.1 + seed)
            : 1;

        return (
          <g key={`outer-${i}`} opacity={fade * sparkle}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={color}
              strokeWidth={i % 2 === 0 ? 5.5 : 4}
              strokeLinecap="round"
            />
            <circle cx={x2} cy={y2} r={i % 2 === 0 ? 5.2 : 3.6} fill="#FFFFFF" />
          </g>
        );
      })}

      {/* Anillo interno de chispas secundarias */}
      {Array.from({ length: Math.floor(rayCount * 0.65) }, (_, i) => {
        const angle =
          (i / Math.floor(rayCount * 0.65)) * Math.PI * 2 + 0.22 + seed;
        const dist = radius * 0.56 * easeBurst;
        const tailDist = Math.max(0, dist - radius * 0.2);

        const x1 = cx + Math.cos(angle) * tailDist;
        const y1 = cy + Math.sin(angle) * tailDist + gravityY * 0.45;
        const x2 = cx + Math.cos(angle) * dist;
        const y2 = cy + Math.sin(angle) * dist + gravityY * 0.8;

        return (
          <g key={`inner-${i}`} opacity={fade * 0.9}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={secondaryColor}
              strokeWidth={3.5}
              strokeLinecap="round"
            />
            <circle cx={x2} cy={y2} r={3.5} fill={color} />
          </g>
        );
      })}
    </g>
  );
};

// ============================================================================
// 3. CHISPAS DORADAS CAYENDO LENTAMENTE (ESCENAS 6 Y 7)
// ============================================================================
const GOLDEN_SPARKS = Array.from({ length: 34 }, (_, i) => ({
  x: ((i * 173 + 61) % 1020) + 30,
  startY: ((i * 227) % 1920) - 200,
  speed: 1.4 + (i % 5) * 0.45,
  size: 3 + (i % 4) * 1.4,
  phase: i * 0.9,
}));

export const GoldenFallingSparksSvg: React.FC<{
  animFrame: number;
  opacity?: number;
}> = ({ animFrame, opacity = 1 }) => {
  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
      }}
    >
      <g
        style={{
          filter: `drop-shadow(0 0 10px ${FUEGOS_PALETTE.sodiumGold})`,
        }}
      >
        {GOLDEN_SPARKS.map((sp, idx) => {
          const y = ((sp.startY + animFrame * sp.speed) % 2100) - 90;
          const x = sp.x + Math.sin(animFrame * 0.04 + sp.phase) * 26;
          const twinkle =
            0.4 + 0.6 * (0.5 + 0.5 * Math.sin(animFrame * 0.16 + sp.phase));
          return (
            <g key={idx} opacity={twinkle}>
              <line
                x1={x}
                y1={y - sp.size * 3.5}
                x2={x}
                y2={y}
                stroke={FUEGOS_PALETTE.sodiumGold}
                strokeWidth={2.2}
                strokeLinecap="round"
                opacity={0.55}
              />
              <circle cx={x} cy={y} r={sp.size} fill="#FEF3C7" />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

// ============================================================================
// 4. CORTE TRANSVERSAL DE LA CARCASA DEL FUEGO ARTIFICIAL (ESCENA 2)
// ============================================================================
const PELLET_COLORS = [
  FUEGOS_PALETTE.strontiumRed,
  FUEGOS_PALETTE.sodiumGold,
  FUEGOS_PALETTE.bariumGreen,
  FUEGOS_PALETTE.copperBlue,
];

const SHELL_PELLETS = Array.from({ length: 24 }, (_, i) => {
  const ring = i < 10 ? 0 : 1;
  const count = ring === 0 ? 10 : 14;
  const idxInRing = ring === 0 ? i : i - 10;
  const angle = (idxInRing / count) * Math.PI * 2 + ring * 0.25;
  const dist = ring === 0 ? 128 : 196;
  return {
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    r: ring === 0 ? 19 : 17,
    color: PELLET_COLORS[i % PELLET_COLORS.length],
    phase: i * 0.6,
  };
});

export const FireworkShellCutawaySvg: React.FC<{
  animFrame: number;
  openProgress: number; // 0 = cerrada, 1 = abierta mostrando interior
  pelletsGlow: number; // 0 -> 1
}> = ({ animFrame, openProgress, pelletsGlow }) => {
  const splitOffset = interpolate(openProgress, [0, 1], [0, 195]);
  const shellTilt = interpolate(openProgress, [0, 1], [0, 14]);
  const fuseSparkAngle = animFrame * 0.35;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <radialGradient id="shellDark36" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="55%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#090D16" />
        </radialGradient>
        <radialGradient id="gunpowderCore36" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#475569" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#1E293B" stopOpacity="1" />
        </radialGradient>
      </defs>

      <g transform="translate(540, 1020)">
        {/* Halo interior al abrirse */}
        <circle
          cx={0}
          cy={0}
          r={290}
          fill={FUEGOS_PALETTE.sodiumGold}
          opacity={0.14 * openProgress}
        />

        {/* Interior: núcleo de pólvora + bolitas de sales metálicas */}
        <g opacity={interpolate(openProgress, [0.15, 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          {/* Fondo interno de la cavidad */}
          <circle
            cx={0}
            cy={0}
            r={242}
            fill="#0F172A"
            stroke="#334155"
            strokeWidth={6}
          />

          {/* Núcleo central de pólvora */}
          <circle
            cx={0}
            cy={0}
            r={78}
            fill="url(#gunpowderCore36)"
            stroke="#FBBF24"
            strokeWidth={3.5}
            strokeDasharray="10 8"
          />
          {/* Granos de pólvora */}
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const d = 24 + (i % 3) * 16;
            return (
              <circle
                key={i}
                cx={Math.cos(a) * d}
                cy={Math.sin(a) * d}
                r={5.5}
                fill={i % 3 === 0 ? "#FBBF24" : "#0F172A"}
                opacity={0.85}
              />
            );
          })}
          <text
            x={0}
            y={7}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={22}
            fontWeight={900}
            style={{ textShadow: "0 2px 6px rgba(0,0,0,0.9)" }}
          >
            PÓLVORA
          </text>

          {/* Bolitas brillantes de sales metálicas */}
          {SHELL_PELLETS.map((p, idx) => {
            const pulse =
              1 + 0.1 * Math.sin(animFrame * 0.14 + p.phase) * pelletsGlow;
            return (
              <g
                key={idx}
                transform={`translate(${p.x}, ${p.y}) scale(${pulse})`}
                style={{
                  filter:
                    pelletsGlow > 0.2
                      ? `drop-shadow(0 0 ${14 * pelletsGlow}px ${p.color})`
                      : undefined,
                }}
              >
                <circle
                  cx={0}
                  cy={0}
                  r={p.r}
                  fill={p.color}
                  stroke="#FFFFFF"
                  strokeWidth={2.5}
                  strokeOpacity={0.65}
                />
                <circle
                  cx={-p.r * 0.3}
                  cy={-p.r * 0.3}
                  r={p.r * 0.32}
                  fill="#FFFFFF"
                  opacity={0.75}
                />
              </g>
            );
          })}
        </g>

        {/* Mitad izquierda de la carcasa negra */}
        <g transform={`translate(${-splitOffset}, 0) rotate(${-shellTilt})`}>
          <path
            d="M 0 -265 A 265 265 0 0 0 0 265 Z"
            fill="url(#shellDark36)"
            stroke="#64748B"
            strokeWidth={6}
          />
          <path
            d="M -18 -245 A 245 245 0 0 0 -18 245"
            fill="none"
            stroke="#475569"
            strokeWidth={4}
            strokeDasharray="16 14"
            opacity={0.55}
          />
        </g>

        {/* Mitad derecha de la carcasa negra */}
        <g transform={`translate(${splitOffset}, 0) rotate(${shellTilt})`}>
          <path
            d="M 0 -265 A 265 265 0 0 1 0 265 Z"
            fill="url(#shellDark36)"
            stroke="#64748B"
            strokeWidth={6}
          />
          <path
            d="M 18 -245 A 245 245 0 0 1 18 245"
            fill="none"
            stroke="#475569"
            strokeWidth={4}
            strokeDasharray="16 14"
            opacity={0.55}
          />
        </g>

        {/* Mecha inferior chispeante */}
        <g transform={`translate(0, ${260 + splitOffset * 0.25})`}>
          <path
            d="M 0 0 C 0 42 36 62 54 96"
            fill="none"
            stroke="#D97706"
            strokeWidth={10}
            strokeLinecap="round"
          />
          <g
            transform="translate(54, 96)"
            style={{
              filter: `drop-shadow(0 0 16px ${FUEGOS_PALETTE.sodiumGold})`,
            }}
          >
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2 + fuseSparkAngle;
              const len = 18 + (i % 2) * 14;
              return (
                <line
                  key={i}
                  x1={0}
                  y1={0}
                  x2={Math.cos(a) * len}
                  y2={Math.sin(a) * len}
                  stroke={i % 2 === 0 ? "#FEF08A" : FUEGOS_PALETTE.heatCoral}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx={0} cy={0} r={9} fill="#FFFFFF" />
          </g>
        </g>
      </g>
    </svg>
  );
};

// ============================================================================
// 5. ÁTOMO MACRO EXCITADO A >1.000 °C EMITIENDO LUZ (ESCENA 3)
// ============================================================================
export const AtomExcitationSvg: React.FC<{
  animFrame: number;
  heatProgress: number; // 0 -> 1
  photonFlash: number; // 0 -> 1
}> = ({ animFrame, heatProgress, photonFlash }) => {
  const vibX = Math.sin(animFrame * 1.9) * 10 * heatProgress;
  const vibY = Math.cos(animFrame * 2.3) * 8 * heatProgress;

  const orbitAngles = [0, 60, 120];
  const electronColors = [
    FUEGOS_PALETTE.copperBlue,
    FUEGOS_PALETTE.bariumGreen,
    FUEGOS_PALETTE.sodiumGold,
  ];

  // Salto cuántico de electrones hacia afuera y regreso liberando fotón
  const jumpExpand =
    heatProgress > 0.2
      ? 1 + 0.24 * Math.sin(Math.min(1, heatProgress) * Math.PI)
      : 1;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <radialGradient id="heatWave36" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={FUEGOS_PALETTE.heatCoral} stopOpacity="0.45" />
          <stop offset="55%" stopColor={FUEGOS_PALETTE.strontiumRed} stopOpacity="0.16" />
          <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="photonCore36" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="35%" stopColor={FUEGOS_PALETTE.bariumGreen} stopOpacity="0.85" />
          <stop offset="70%" stopColor={FUEGOS_PALETTE.copperBlue} stopOpacity="0.35" />
          <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform="translate(540, 1020)">
        {/* Onda de calor coral expansiva (>1.000 °C) */}
        <circle
          cx={0}
          cy={0}
          r={240 + heatProgress * 320}
          fill="url(#heatWave36)"
          opacity={0.85}
        />
        {[0, 1, 2].map((waveIdx) => {
          const r = ((animFrame * 6 + waveIdx * 150) % 450) + 90;
          const op = interpolate(r, [90, 540], [0.65, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <circle
              key={waveIdx}
              cx={0}
              cy={0}
              r={r}
              fill="none"
              stroke={FUEGOS_PALETTE.heatCoral}
              strokeWidth={5}
              opacity={op * heatProgress}
            />
          );
        })}

        {/* Destello de emisión de luz pura */}
        {photonFlash > 0.01 ? (
          <g opacity={photonFlash}>
            <circle
              cx={0}
              cy={0}
              r={180 + photonFlash * 360}
              fill="url(#photonCore36)"
            />
            {Array.from({ length: 16 }, (_, i) => {
              const a = (i / 16) * Math.PI * 2 + animFrame * 0.015;
              const len = 220 + photonFlash * 270;
              const rayColor = PELLET_COLORS[i % PELLET_COLORS.length];
              return (
                <line
                  key={i}
                  x1={Math.cos(a) * 85}
                  y1={Math.sin(a) * 85}
                  x2={Math.cos(a) * len}
                  y2={Math.sin(a) * len}
                  stroke={rayColor}
                  strokeWidth={6}
                  strokeLinecap="round"
                  style={{
                    filter: `drop-shadow(0 0 14px ${rayColor})`,
                  }}
                />
              );
            })}
          </g>
        ) : null}

        {/* Órbitas + electrones saltando */}
        <g transform={`translate(${vibX * 0.4}, ${vibY * 0.4})`}>
          {orbitAngles.map((deg, idx) => {
            const rx = 275 * jumpExpand;
            const ry = 112 * jumpExpand;
            const theta = animFrame * (0.09 + idx * 0.015) + idx * 2.1;
            const ex = Math.cos(theta) * rx;
            const ey = Math.sin(theta) * ry;
            const eColor = electronColors[idx];

            return (
              <g key={deg} transform={`rotate(${deg})`}>
                <ellipse
                  cx={0}
                  cy={0}
                  rx={rx}
                  ry={ry}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth={3.5}
                  strokeOpacity={0.48}
                />
                {/* Electrón brillante */}
                <g
                  transform={`translate(${ex}, ${ey})`}
                  style={{
                    filter: `drop-shadow(0 0 16px ${eColor}) drop-shadow(0 0 30px ${eColor})`,
                  }}
                >
                  <circle cx={0} cy={0} r={16} fill={eColor} />
                  <circle cx={0} cy={0} r={7} fill="#FFFFFF" />
                </g>
              </g>
            );
          })}
        </g>

        {/* Núcleo atómico vibrante */}
        <g
          transform={`translate(${vibX}, ${vibY})`}
          style={{
            filter: `drop-shadow(0 0 26px ${FUEGOS_PALETTE.heatCoral})`,
          }}
        >
          {[
            { x: -18, y: -12, c: FUEGOS_PALETTE.strontiumRed },
            { x: 18, y: -14, c: FUEGOS_PALETTE.sodiumGold },
            { x: -16, y: 18, c: FUEGOS_PALETTE.sodiumGold },
            { x: 20, y: 16, c: FUEGOS_PALETTE.strontiumRed },
            { x: 0, y: 0, c: "#FFFFFF" },
          ].map((n, ni) => (
            <circle
              key={ni}
              cx={n.x}
              cy={n.y}
              r={ni === 4 ? 22 : 24}
              fill={n.c}
              stroke="#070B14"
              strokeWidth={3}
            />
          ))}
        </g>
      </g>
    </svg>
  );
};

// ============================================================================
// 6. BADGE QUÍMICO DE ELEMENTO (Sr, Na, Ba, Cu)
// ============================================================================
export const ElementColorBadge: React.FC<{
  symbol: string;
  atomicNumber: string;
  label: string;
  color: string;
  pop: number;
}> = ({ symbol, atomicNumber, label, color, pop }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 240,
        left: "50%",
        transform: `translate(-50%, 0) scale(${interpolate(pop, [0, 1], [0.76, 1])})`,
        opacity: pop,
        display: "flex",
        alignItems: "center",
        gap: 22,
        padding: "20px 38px 20px 24px",
        borderRadius: 30,
        backgroundColor: "rgba(7, 11, 20, 0.9)",
        border: `3.5px solid ${color}`,
        boxShadow: `0 0 42px ${color}66, 0 18px 36px rgba(0, 0, 0, 0.72)`,
        zIndex: 22,
        maxWidth: 960,
      }}
    >
      {/* Cuadro periódico del elemento */}
      <div
        style={{
          width: 82,
          height: 82,
          borderRadius: 18,
          backgroundColor: `${color}26`,
          border: `2.5px solid ${color}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 18,
            fontWeight: 800,
            color: "#CBD5E1",
            lineHeight: 1,
          }}
        >
          {atomicNumber}
        </span>
        <span
          style={{
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 38,
            fontWeight: 900,
            color,
            lineHeight: 1.08,
          }}
        >
          {symbol}
        </span>
      </div>

      {/* Etiqueta exacta */}
      <span
        style={{
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 38,
          fontWeight: 900,
          color: "#FFFFFF",
          letterSpacing: "-0.01em",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </div>
  );
};
