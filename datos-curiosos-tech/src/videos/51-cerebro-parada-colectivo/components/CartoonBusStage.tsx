import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { SubtitleChunk } from "../script";

export const BUS_PALETTE = {
  bgNight: "#0B1120",
  bgDuskTop: "#0F172A",
  bgDuskMid: "#1E1B4B",
  bgDuskHorizon: "#7C2D12",
  sunsetGlow: "#FB923C",
  busCeiling: "#1E293B",
  busWall: "#334155",
  busFloor: "#0F172A",
  seatBlue: "#1D4ED8",
  seatDark: "#1E3A8A",
  poleYellow: "#FACC15",
  poleShadow: "#CA8A04",
  cyan: "#38BDF8",
  cyanBright: "#7DD3FC",
  yellow: "#FACC15",
  goldWord: "#FFD23F",
  amber: "#F59E0B",
  coral: "#FB7185",
  alertRed: "#EF4444",
  mint: "#34D399",
  brainPink: "#F472B6",
  brainShade: "#DB2777",
  white: "#FFFDF7",
  ink: "#0B0D14",
  mutedWord: "rgba(255, 253, 247, 0.56)",
} as const;

export const BusSvgDefs: React.FC<{ prefix?: string }> = ({ prefix = "bus" }) => (
  <defs>
    <linearGradient id={`${prefix}-dusk-sky`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#090D1F" />
      <stop offset="52%" stopColor="#1E1B4B" />
      <stop offset="82%" stopColor="#4C1D95" />
      <stop offset="100%" stopColor="#EA580C" />
    </linearGradient>

    <linearGradient id={`${prefix}-bus-interior`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#1E293B" />
      <stop offset="45%" stopColor="#0F172A" />
      <stop offset="100%" stopColor="#070B14" />
    </linearGradient>

    <linearGradient id={`${prefix}-seat-grad`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#3B82F6" />
      <stop offset="55%" stopColor="#1D4ED8" />
      <stop offset="100%" stopColor="#1E3A8A" />
    </linearGradient>

    <linearGradient id={`${prefix}-pole-grad`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#FEF08A" />
      <stop offset="45%" stopColor="#FACC15" />
      <stop offset="100%" stopColor="#CA8A04" />
    </linearGradient>

    <linearGradient id={`${prefix}-brain-grad`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FBCFE8" />
      <stop offset="50%" stopColor="#F472B6" />
      <stop offset="100%" stopColor="#BE185D" />
    </linearGradient>

    <radialGradient id={`${prefix}-amber-light`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FDE047" stopOpacity="0.92" />
      <stop offset="45%" stopColor="#FB923C" stopOpacity="0.45" />
      <stop offset="100%" stopColor="#FB923C" stopOpacity="0" />
    </radialGradient>

    <radialGradient id={`${prefix}-cyan-glow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.8" />
      <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.25" />
      <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
    </radialGradient>

    <filter id={`${prefix}-soft-glow`} x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="10" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

/**
 * Interior 2.5D en perspectiva profunda de un colectivo de noche/atardecer
 * con contornos negros cel-shaded, ciudad desplazándose por la ventana y pasamanos.
 */
export const BusInteriorBackdrop: React.FC<{
  prefix?: string;
  scrollOffset?: number;
  bumpY?: number;
  windowTint?: string;
  showBellButton?: boolean;
  bellPressed?: boolean;
}> = ({
  prefix = "bus",
  scrollOffset = 0,
  bumpY = 0,
  windowTint = "transparent",
  showBellButton = true,
  bellPressed = false,
}) => {
  const cityShift = (scrollOffset * 9) % 1080;
  const lampShift = (scrollOffset * 16) % 1200;
  const handleSwing = Math.sin(scrollOffset * 0.14) * 7;

  return (
    <g transform={`translate(0, ${bumpY})`}>
      {/* Base interior */}
      <rect x={0} y={0} width={1080} height={1920} fill={`url(#${prefix}-bus-interior)`} />

      {/* Ventana panorámica derecha/fondo en perspectiva con cielo nocturno/atardecer */}
      <g>
        <clipPath id={`${prefix}-win-clip`}>
          <polygon points="80,470 1000,470 1000,1130 80,1130" />
        </clipPath>
        <rect
          x={80}
          y={470}
          width={920}
          height={660}
          rx={32}
          fill={`url(#${prefix}-dusk-sky)`}
        />

        {/* Ciudad nocturna y farolas pasando por la ventana */}
        <g clipPath={`url(#${prefix}-win-clip)`}>
          {/* Estrellas tenues */}
          {[140, 290, 460, 650, 820, 930].map((sx, i) => (
            <circle
              key={i}
              cx={sx}
              cy={515 + (i % 3) * 38}
              r={3.5}
              fill="#FEF9C3"
              opacity={0.75}
            />
          ))}

          {/* Siluetas de edificios en dos copias para loop continuo */}
          {[0, 1080].map((offsetX) => (
            <g key={offsetX} transform={`translate(${offsetX - cityShift}, 0)`}>
              <rect x={60} y={760} width={150} height={380} fill="#1E1B4B" stroke={BUS_PALETTE.ink} strokeWidth={6} />
              <rect x={230} y={680} width={175} height={460} fill="#172554" stroke={BUS_PALETTE.ink} strokeWidth={6} />
              <rect x={420} y={790} width={140} height={350} fill="#1E1B4B" stroke={BUS_PALETTE.ink} strokeWidth={6} />
              <rect x={580} y={640} width={190} height={500} fill="#0F172A" stroke={BUS_PALETTE.ink} strokeWidth={6} />
              <rect x={790} y={730} width={165} height={410} fill="#172554" stroke={BUS_PALETTE.ink} strokeWidth={6} />
              <rect x={975} y={780} width={120} height={360} fill="#1E1B4B" stroke={BUS_PALETTE.ink} strokeWidth={6} />
              {/* Ventanitas cálidas de edificios */}
              {[95, 145, 270, 330, 620, 690, 830, 895].map((wx, wi) => (
                <g key={wi}>
                  <rect x={wx} y={820 + (wi % 2) * 44} width={28} height={36} rx={4} fill="#FDE047" opacity={0.85} />
                  <rect x={wx} y={910 + (wi % 2) * 32} width={28} height={36} rx={4} fill="#FB923C" opacity={0.75} />
                </g>
              ))}
            </g>
          ))}

          {/* Halos rápidos de faroles de calle pasando */}
          {[0, 600, 1200].map((lx, idx) => {
            const x = lx - lampShift + 600;
            return (
              <g key={idx} transform={`translate(${x}, 0)`}>
                <rect x={0} y={620} width={14} height={520} fill="#0B0D14" />
                <circle cx={7} cy={630} r={145} fill={`url(#${prefix}-amber-light)`} opacity={0.62} />
                <circle cx={7} cy={630} r={18} fill="#FEF08A" />
              </g>
            );
          })}

          {windowTint !== "transparent" ? (
            <rect x={80} y={470} width={920} height={660} fill={windowTint} />
          ) : null}
        </g>

        {/* Marco metálico cel-shaded de las ventanas del colectivo */}
        <rect
          x={80}
          y={470}
          width={920}
          height={660}
          rx={32}
          fill="none"
          stroke={BUS_PALETTE.ink}
          strokeWidth={12}
        />
        {/* Parante divisorio de ventana */}
        <rect x={526} y={470} width={28} height={660} fill="#334155" stroke={BUS_PALETTE.ink} strokeWidth={8} />
        {/* Reflejo diagonal sutil de vidrio */}
        <polygon points="140,480 260,480 120,940 86,940" fill="#FFFFFF" opacity={0.07} />
        <polygon points="620,480 710,480 570,940 554,940" fill="#FFFFFF" opacity={0.06} />
      </g>

      {/* Techo del colectivo en perspectiva con luz interior cálida */}
      <polygon
        points="0,0 1080,0 1020,445 60,445"
        fill="#1E293B"
        stroke={BUS_PALETTE.ink}
        strokeWidth={10}
      />
      <rect
        x={260}
        y={375}
        width={560}
        height={32}
        rx={16}
        fill="#FEF3C7"
        stroke={BUS_PALETTE.ink}
        strokeWidth={6}
        opacity={0.92}
      />

      {/* Barra horizontal superior + 3 agarraderas colgantes que se balancean */}
      <rect
        x={40}
        y={442}
        width={1000}
        height={24}
        rx={12}
        fill={`url(#${prefix}-pole-grad)`}
        stroke={BUS_PALETTE.ink}
        strokeWidth={7}
      />
      {[210, 540, 860].map((hx, idx) => (
        <g
          key={idx}
          transform={`translate(${hx}, 460) rotate(${handleSwing * (idx % 2 === 0 ? 1 : -0.8)})`}
        >
          <rect x={-7} y={0} width={14} height={72} rx={6} fill="#0F172A" stroke={BUS_PALETTE.ink} strokeWidth={5} />
          <path
            d="M -28 72 L 28 72 L 20 124 L -20 124 Z"
            fill="#FACC15"
            stroke={BUS_PALETTE.ink}
            strokeWidth={7}
            strokeLinejoin="round"
          />
          <path d="M -14 86 L 14 86 L 10 110 L -10 110 Z" fill="#0F172A" />
        </g>
      ))}

      {/* Pared inferior y piso del colectivo en perspectiva */}
      <polygon
        points="0,1135 1080,1135 1080,1920 0,1920"
        fill="#1E293B"
        stroke={BUS_PALETTE.ink}
        strokeWidth={10}
      />
      <polygon
        points="0,1580 1080,1580 1080,1920 0,1920"
        fill="#0F172A"
        stroke={BUS_PALETTE.ink}
        strokeWidth={10}
      />

      {/* Asiento delantero (respaldo) para dar profundidad 2.5D */}
      <g transform="translate(80, 1140)">
        <rect
          x={0}
          y={40}
          width={360}
          height={450}
          rx={44}
          fill={`url(#${prefix}-seat-grad)`}
          stroke={BUS_PALETTE.ink}
          strokeWidth={10}
        />
        <rect
          x={24}
          y={68}
          width={312}
          height={290}
          rx={28}
          fill="#2563EB"
          stroke={BUS_PALETTE.ink}
          strokeWidth={6}
        />
        {/* Cojín inferior del asiento */}
        <rect
          x={-16}
          y={390}
          width={455}
          height={115}
          rx={34}
          fill="#1D4ED8"
          stroke={BUS_PALETTE.ink}
          strokeWidth={10}
        />
      </g>

      {/* Caño vertical amarillo con botón rojo clásico de TIMBRE / STOP */}
      {showBellButton ? (
        <g transform="translate(835, 452)">
          <rect
            x={-18}
            y={0}
            width={36}
            height={1380}
            fill={`url(#${prefix}-pole-grad)`}
            stroke={BUS_PALETTE.ink}
            strokeWidth={9}
          />
          {/* Caja del timbre */}
          <rect
            x={-48}
            y={610}
            width={96}
            height={170}
            rx={22}
            fill="#FACC15"
            stroke={BUS_PALETTE.ink}
            strokeWidth={9}
          />
          {/* Botón rojo */}
          <circle
            cx={0}
            cy={695}
            r={bellPressed ? 31 : 36}
            fill={bellPressed ? "#FF4D4D" : "#DC2626"}
            stroke={BUS_PALETTE.ink}
            strokeWidth={8}
            filter={bellPressed ? `url(#${prefix}-soft-glow)` : undefined}
          />
          <text
            x={0}
            y={704}
            textAnchor="middle"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={22}
            fontWeight={900}
            fill="#FFFDF7"
          >
            STOP
          </text>
          {bellPressed ? (
            <g>
              <circle cx={0} cy={695} r={54} fill="none" stroke="#FEF08A" strokeWidth={6} strokeDasharray="10 8" />
              <circle cx={0} cy={695} r={76} fill="none" stroke="#FB7185" strokeWidth={5} opacity={0.85} />
            </g>
          ) : null}
        </g>
      ) : null}
    </g>
  );
};

export type StickmanMood = "dozing" | "shocked" | "relief" | "panic";

/**
 * Personaje Stickman súper expresivo estilo anim-cartoon con contornos negros gruesos,
 * cabeza cel-shaded, ojos saltones, sueño, sobresalto, alivio o pánico.
 */
export const ExpressiveStickman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: StickmanMood;
  headTilt?: number;
  reachRightArm?: number; // 0..1 estira brazo derecho hacia el timbre
  holdPhone?: boolean;
  holdMap?: boolean;
  frame?: number;
}> = ({
  x,
  y,
  scale = 1,
  mood = "dozing",
  headTilt = 0,
  reachRightArm = 0,
  holdPhone = false,
  holdMap = false,
  frame = 0,
}) => {
  const breathe = Math.sin(frame * 0.1) * 4;
  const zzzPhase = (frame * 0.03) % 1;
  const panicShake = mood === "panic" ? Math.sin(frame * 0.9) * 5 : 0;

  return (
    <g transform={`translate(${x + panicShake}, ${y + breathe}) scale(${scale})`}>
      {/* Piernas sentadas */}
      <path
        d="M -18 165 L 75 190 L 95 315"
        fill="none"
        stroke={BUS_PALETTE.ink}
        strokeWidth={24}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 18 165 L 112 195 L 130 315"
        fill="none"
        stroke={BUS_PALETTE.ink}
        strokeWidth={24}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Torso con buzo cel-shaded estilizado para silueta stickman premium */}
      <path
        d="M -46 35 C -50 115 -42 175 -32 192 L 42 192 C 52 175 56 115 48 35 Z"
        fill="#38BDF8"
        stroke={BUS_PALETTE.ink}
        strokeWidth={12}
        strokeLinejoin="round"
      />
      {/* Sombra cel-shaded del buzo */}
      <path d="M 12 42 C 26 95 26 155 18 186 L 40 186 C 48 160 50 105 43 42 Z" fill="#0284C7" />

      {/* Brazo izquierdo */}
      {holdMap ? (
        <path
          d="M -40 65 L -115 110 L -82 140"
          fill="none"
          stroke={BUS_PALETTE.ink}
          strokeWidth={20}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M -40 68 L -88 145 L -32 162"
          fill="none"
          stroke={BUS_PALETTE.ink}
          strokeWidth={20}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Brazo derecho (descansando, con celu o estirado tocando el timbre) */}
      {reachRightArm > 0.05 ? (
        <path
          d={`M 42 62 L ${95 + reachRightArm * 115} ${85 - reachRightArm * 65} L ${130 + reachRightArm * 210} ${78 - reachRightArm * 95}`}
          fill="none"
          stroke={BUS_PALETTE.ink}
          strokeWidth={20}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : holdPhone ? (
        <g>
          <path
            d="M 42 68 L 104 128 L 138 92"
            fill="none"
            stroke={BUS_PALETTE.ink}
            strokeWidth={20}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Celular brillando en cian */}
          <g transform="translate(132, 46) rotate(14)">
            <rect x={0} y={0} width={44} height={74} rx={10} fill="#0F172A" stroke={BUS_PALETTE.ink} strokeWidth={7} />
            <rect x={6} y={9} width={32} height={52} rx={5} fill="#7DD3FC" />
          </g>
        </g>
      ) : holdMap ? (
        <path
          d="M 42 65 L 122 108 L 95 142"
          fill="none"
          stroke={BUS_PALETTE.ink}
          strokeWidth={20}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M 42 70 L 82 146 L 40 168"
          fill="none"
          stroke={BUS_PALETTE.ink}
          strokeWidth={20}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Mapa abierto al revés en modo pánico */}
      {holdMap ? (
        <g transform="translate(-108, 108) rotate(-4)">
          <polygon points="0,12 72,0 144,14 216,2 216,134 144,146 72,132 0,144" fill="#FEF3C7" stroke={BUS_PALETTE.ink} strokeWidth={9} strokeLinejoin="round" />
          <line x1={72} y1={0} x2={72} y2={132} stroke="#D97706" strokeWidth={4} />
          <line x1={144} y1={14} x2={144} y2={146} stroke="#D97706" strokeWidth={4} />
          <path d="M 22 92 Q 66 36 108 82 T 192 54" fill="none" stroke="#EF4444" strokeWidth={7} strokeDasharray="10 8" strokeLinecap="round" />
          <text x={108} y={98} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={44} fontWeight={900} fill="#DC2626">
            ???
          </text>
        </g>
      ) : null}

      {/* Cabeza stickman cel-shaded con inclinación animada */}
      <g transform={`translate(2, -46) rotate(${headTilt})`}>
        <circle cx={0} cy={0} r={86} fill={BUS_PALETTE.white} stroke={BUS_PALETTE.ink} strokeWidth={13} />
        {/* Sombra cel-shaded en mejilla derecha */}
        <path d="M 48 -66 A 84 84 0 0 1 48 66 A 70 84 0 0 0 48 -66 Z" fill="#E2E8F0" />

        {/* Expresiones faciales */}
        {mood === "dozing" ? (
          <g>
            {/* Ojos cerrados con sueño */}
            <path d="M -42 -4 Q -24 12 -6 -4" fill="none" stroke={BUS_PALETTE.ink} strokeWidth={9} strokeLinecap="round" />
            <path d="M 14 -4 Q 32 12 50 -4" fill="none" stroke={BUS_PALETTE.ink} strokeWidth={9} strokeLinecap="round" />
            {/* Boca semiabierta durmiendo */}
            <ellipse cx={6} cy={38} rx={14} ry={10} fill={BUS_PALETTE.ink} />
            {/* Zzz flotantes */}
            <text
              x={78 + zzzPhase * 28}
              y={-65 - zzzPhase * 52}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={44}
              fontWeight={900}
              fill="#7DD3FC"
              stroke={BUS_PALETTE.ink}
              strokeWidth={3}
              opacity={1 - zzzPhase * 0.7}
            >
              Zzz...
            </text>
          </g>
        ) : null}

        {mood === "shocked" ? (
          <g>
            {/* Ojos saltones gigantes */}
            <circle cx={-26} cy={-10} r={26} fill="#FFFFFF" stroke={BUS_PALETTE.ink} strokeWidth={8} />
            <circle cx={-22} cy={-10} r={8} fill={BUS_PALETTE.ink} />
            <circle cx={30} cy={-10} r={28} fill="#FFFFFF" stroke={BUS_PALETTE.ink} strokeWidth={8} />
            <circle cx={34} cy={-10} r={8} fill={BUS_PALETTE.ink} />
            {/* Cejas levantadas */}
            <path d="M -48 -46 Q -26 -58 -6 -44" fill="none" stroke={BUS_PALETTE.ink} strokeWidth={8} strokeLinecap="round" />
            <path d="M 10 -44 Q 32 -58 54 -46" fill="none" stroke={BUS_PALETTE.ink} strokeWidth={8} strokeLinecap="round" />
            {/* Boca de sobresalto */}
            <ellipse cx={6} cy={42} rx={20} ry={24} fill="#EF4444" stroke={BUS_PALETTE.ink} strokeWidth={7} />
            {/* Líneas cómic de impacto alrededor de la cabeza */}
            <line x1={-110} y1={-70} x2={-86} y2={-52} stroke="#FACC15" strokeWidth={9} strokeLinecap="round" />
            <line x1={115} y1={-68} x2={88} y2={-50} stroke="#FACC15" strokeWidth={9} strokeLinecap="round" />
            <line x1={0} y1={-124} x2={0} y2={-98} stroke="#FB7185" strokeWidth={9} strokeLinecap="round" />
          </g>
        ) : null}

        {mood === "relief" ? (
          <g>
            {/* Ojos felices */}
            <path d="M -42 -6 Q -24 -24 -6 -6" fill="none" stroke={BUS_PALETTE.ink} strokeWidth={9} strokeLinecap="round" />
            <path d="M 14 -6 Q 32 -24 50 -6" fill="none" stroke={BUS_PALETTE.ink} strokeWidth={9} strokeLinecap="round" />
            {/* Sonrisa amplia de alivio */}
            <path d="M -26 26 Q 4 58 34 26" fill="none" stroke={BUS_PALETTE.ink} strokeWidth={9} strokeLinecap="round" />
            {/* Rubor amigable */}
            <ellipse cx={-48} cy={18} rx={12} ry={7} fill="#FB7185" opacity={0.55} />
            <ellipse cx={54} cy={18} rx={12} ry={7} fill="#FB7185" opacity={0.55} />
          </g>
        ) : null}

        {mood === "panic" ? (
          <g>
            {/* Ojos asimétricos de pánico */}
            <circle cx={-26} cy={-10} r={24} fill="#FFFFFF" stroke={BUS_PALETTE.ink} strokeWidth={8} />
            <circle cx={-26} cy={-10} r={6} fill={BUS_PALETTE.ink} />
            <circle cx={30} cy={-10} r={30} fill="#FFFFFF" stroke={BUS_PALETTE.ink} strokeWidth={8} />
            <circle cx={30} cy={-10} r={6} fill={BUS_PALETTE.ink} />
            {/* Boca temblorosa */}
            <path d="M -26 42 Q -10 26 6 42 T 38 42" fill="none" stroke={BUS_PALETTE.ink} strokeWidth={9} strokeLinecap="round" />
            {/* Gotas de sudor volando */}
            <path d="M -98 -28 Q -114 -12 -98 2 Q -84 -12 -98 -28 Z" fill="#38BDF8" stroke={BUS_PALETTE.ink} strokeWidth={5} />
            <path d="M 102 -46 Q 118 -30 102 -16 Q 88 -30 102 -46 Z" fill="#38BDF8" stroke={BUS_PALETTE.ink} strokeWidth={5} />
          </g>
        ) : null}
      </g>
    </g>
  );
};

/**
 * Pequeño Cerebro-Guardia cel-shaded con auriculares cian y ojos alerta.
 */
export const GuardBrainCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  alertMode?: boolean;
  frame?: number;
}> = ({ x, y, scale = 1, alertMode = false, frame = 0 }) => {
  const bob = Math.sin(frame * 0.14) * 6;
  const sirenFlash = alertMode && Math.floor(frame / 6) % 2 === 0;

  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${scale})`}>
      {/* Sirena arriba si está en modo alerta */}
      {alertMode ? (
        <g transform="translate(0, -112)">
          <circle
            cx={0}
            cy={0}
            r={sirenFlash ? 85 : 58}
            fill={sirenFlash ? "rgba(239, 68, 68, 0.36)" : "rgba(250, 204, 21, 0.25)"}
          />
          <rect x={-30} y={14} width={60} height={18} rx={6} fill="#334155" stroke={BUS_PALETTE.ink} strokeWidth={6} />
          <path
            d="M -24 14 C -24 -22 24 -22 24 14 Z"
            fill={sirenFlash ? "#EF4444" : "#FACC15"}
            stroke={BUS_PALETTE.ink}
            strokeWidth={7}
          />
        </g>
      ) : null}

      {/* Vincha de auriculares cian */}
      <path
        d="M -98 -10 C -98 -122 98 -122 98 -10"
        fill="none"
        stroke="#0284C7"
        strokeWidth={18}
        strokeLinecap="round"
      />
      <path
        d="M -98 -10 C -98 -122 98 -122 98 -10"
        fill="none"
        stroke={BUS_PALETTE.ink}
        strokeWidth={6}
        strokeLinecap="round"
      />

      {/* Cuerpo del cerebro cel-shaded */}
      <path
        d="M -86 10 C -102 -36 -74 -84 -24 -86 C -4 -98 22 -96 40 -84 C 84 -78 104 -32 88 12 C 94 52 60 82 14 78 C -4 88 -34 86 -52 74 C -86 72 -96 42 -86 10 Z"
        fill="url(#bus-brain-grad)"
        stroke={BUS_PALETTE.ink}
        strokeWidth={11}
        strokeLinejoin="round"
      />
      {/* Pliegues del cerebro */}
      <path d="M -52 -42 Q -22 -60 -4 -36" fill="none" stroke="#9D174D" strokeWidth={7} strokeLinecap="round" />
      <path d="M 18 -46 Q 48 -60 62 -32" fill="none" stroke="#9D174D" strokeWidth={7} strokeLinecap="round" />
      <path d="M -64 28 Q -42 46 -22 30" fill="none" stroke="#9D174D" strokeWidth={7} strokeLinecap="round" />

      {/* Copas de auriculares a los costados */}
      <rect x={-116} y={-24} width={34} height={64} rx={15} fill="#38BDF8" stroke={BUS_PALETTE.ink} strokeWidth={8} />
      <rect x={82} y={-24} width={34} height={64} rx={15} fill="#38BDF8" stroke={BUS_PALETTE.ink} strokeWidth={8} />
      {/* Micrófono de guardia */}
      <path d="M -98 28 Q -78 66 -28 54" fill="none" stroke={BUS_PALETTE.ink} strokeWidth={8} strokeLinecap="round" />
      <circle cx={-24} cy={54} r={10} fill="#FACC15" stroke={BUS_PALETTE.ink} strokeWidth={5} />

      {/* Ojos súper atentos del cerebro */}
      <circle cx={-26} cy={-4} r={20} fill="#FFFFFF" stroke={BUS_PALETTE.ink} strokeWidth={7} />
      <circle cx={-22} cy={-4} r={8} fill={BUS_PALETTE.ink} />
      <circle cx={-25} cy={-7} r={3} fill="#FFFFFF" />

      <circle cx={28} cy={-4} r={20} fill="#FFFFFF" stroke={BUS_PALETTE.ink} strokeWidth={7} />
      <circle cx={32} cy={-4} r={8} fill={BUS_PALETTE.ink} />
      <circle cx={29} cy={-7} r={3} fill="#FFFFFF" />

      {/* Boca determinada / sonriente */}
      {alertMode ? (
        <ellipse cx={2} cy={36} rx={16} ry={14} fill="#EF4444" stroke={BUS_PALETTE.ink} strokeWidth={6} />
      ) : (
        <path d="M -16 32 Q 2 48 20 32" fill="none" stroke={BUS_PALETTE.ink} strokeWidth={7} strokeLinecap="round" />
      )}
    </g>
  );
};

export type BusComicBadgeProps = {
  text: string;
  accentColor?: string;
  textColor?: string;
  top?: number;
  appearAtFrame?: number;
};

export const BusComicBadge: React.FC<BusComicBadgeProps> = ({
  text,
  accentColor = BUS_PALETTE.cyan,
  textColor = BUS_PALETTE.ink,
  top = 1545,
  appearAtFrame = 14,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < appearAtFrame) return null;

  const pop = spring({
    frame: frame - appearAtFrame,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.65 },
  });
  const wobble = Math.sin((frame - appearAtFrame) * 0.1) * 1.1;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 28,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: accentColor,
          color: textColor,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 42,
          fontWeight: 900,
          padding: "16px 40px",
          borderRadius: 999,
          border: `6px solid ${BUS_PALETTE.ink}`,
          boxShadow: `0 10px 0 ${BUS_PALETTE.ink}, 0 18px 34px rgba(0,0,0,0.52)`,
          transform: `scale(${interpolate(pop, [0, 1], [0.45, 1])}) rotate(${wobble}deg)`,
          opacity: pop,
          letterSpacing: "0.015em",
        }}
      >
        {text}
      </div>
    </div>
  );
};

type CartoonBusStageProps = {
  durationInFrames: number;
  subtitles?: SubtitleChunk[];
  transitionIn?: "zoom" | "zoomOut" | "slideLeft" | "cut";
  badge?: BusComicBadgeProps;
  alertPulse?: boolean;
  children: React.ReactNode;
};

/**
 * Escenario Full-Bleed 1080×1920 estilo anim-cartoon con subtítulos flotantes
 * en el tercio superior (embedded-captions) y transiciones dinámicas.
 */
export const CartoonBusStage: React.FC<CartoonBusStageProps> = ({
  durationInFrames,
  subtitles = [],
  transitionIn = "cut",
  badge,
  alertPulse = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 245, mass: 0.7 },
  });

  let enterTransform = "";
  if (transitionIn === "zoom") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [1.08, 1])})`;
  } else if (transitionIn === "zoomOut") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [0.93, 1])})`;
  } else if (transitionIn === "slideLeft") {
    enterTransform = `translateX(${interpolate(enter, [0, 1], [90, 0])}px)`;
  }

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0.92],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeChunk =
    subtitles.length > 0
      ? subtitles.find((c) => frame >= c.from && frame < c.to) ??
        subtitles[subtitles.length - 1]
      : null;

  const chunkPop = activeChunk
    ? spring({
        frame: Math.max(0, frame - activeChunk.from),
        fps,
        config: { damping: 16, stiffness: 255, mass: 0.58 },
      })
    : 1;

  const pulseAlpha = alertPulse ? 0.12 + 0.08 * Math.sin(frame * 0.28) : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BUS_PALETTE.bgNight,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      <AbsoluteFill style={{ transform: enterTransform }}>{children}</AbsoluteFill>

      {alertPulse ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: `inset 0 0 180px rgba(251, 113, 133, ${pulseAlpha.toFixed(3)})`,
            pointerEvents: "none",
            zIndex: 18,
          }}
        />
      ) : null}

      {/* Degradado superior e inferior para legibilidad de subtítulos */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 17, 32, 0.88) 0%, rgba(11, 17, 32, 0.36) 22%, rgba(11, 17, 32, 0) 38%, rgba(11, 17, 32, 0) 80%, rgba(11, 17, 32, 0.52) 100%)",
          pointerEvents: "none",
          zIndex: 20,
        }}
      />

      {/* Subtítulos flotantes en el tercio superior (embedded-captions) */}
      {activeChunk ? (
        <div
          style={{
            position: "absolute",
            top: 158,
            left: 54,
            right: 54,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px 16px",
            zIndex: 25,
            transform: `scale(${interpolate(chunkPop, [0, 1], [0.92, 1])}) translateY(${interpolate(chunkPop, [0, 1], [12, 0])}px)`,
            opacity: chunkPop,
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const isActive = frame >= word.s && frame <= word.e;
            const isPast = frame > word.e;
            const color = isActive
              ? BUS_PALETTE.goldWord
              : word.highlight
                ? BUS_PALETTE.cyanBright
                : isPast
                  ? BUS_PALETTE.white
                  : BUS_PALETTE.mutedWord;

            return (
              <span
                key={`${word.w}-${idx}`}
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 56,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color,
                  WebkitTextStroke: `3px ${BUS_PALETTE.ink}`,
                  paintOrder: "stroke fill",
                  textShadow: `0 6px 0 ${BUS_PALETTE.ink}, 0 12px 24px rgba(0,0,0,0.68)`,
                  transform: isActive ? "scale(1.09)" : "scale(1)",
                  display: "inline-block",
                }}
              >
                {word.w}
              </span>
            );
          })}
        </div>
      ) : null}

      {badge ? <BusComicBadge {...badge} /> : null}
    </AbsoluteFill>
  );
};
