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

export const PAPEL_PALETTE = {
  bgNight: "#0C1222",
  wallTop: "#131D36",
  wallBot: "#0C1326",
  deskWood: "#B45309",
  deskDark: "#78350F",
  deskTop: "#D97706",
  paperWhite: "#FFFDF7",
  paperShade: "#CBD5E1",
  paperEdge: "#94A3B8",
  cyan: "#38BDF8",
  cyanBright: "#7DD3FC",
  mint: "#34D399",
  yellow: "#FACC15",
  goldWord: "#FFD23F",
  coral: "#FB7185",
  alertRed: "#EF4444",
  white: "#FFFDF7",
  ink: "#0B0D14",
  mutedWord: "rgba(255, 253, 247, 0.56)",
} as const;

export const PapelSvgDefs: React.FC<{ prefix?: string }> = ({ prefix = "pap" }) => (
  <defs>
    <linearGradient id={`${prefix}-wall`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#0A0F1E" />
      <stop offset="60%" stopColor="#172442" />
      <stop offset="100%" stopColor="#0F172A" />
    </linearGradient>

    <linearGradient id={`${prefix}-lamp-beam`} x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.48" />
      <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.16" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </linearGradient>

    <linearGradient id={`${prefix}-desk-grad`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#D97706" />
      <stop offset="100%" stopColor="#92400E" />
    </linearGradient>

    <radialGradient id={`${prefix}-cyan-glow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.52" />
      <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.14" />
      <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
    </radialGradient>

    <radialGradient id={`${prefix}-red-glow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#EF4444" stopOpacity="0.5" />
      <stop offset="65%" stopColor="#EF4444" stopOpacity="0.12" />
      <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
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
 * Escritorio de estudio 2.5D en perspectiva con iluminación cálida/fría en contraste
 * y contornos negros cel-shaded.
 */
export const StudyDeskBackdrop: React.FC<{
  prefix?: string;
  showLamp?: boolean;
}> = ({ prefix = "pap", showLamp = true }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill={`url(#${prefix}-wall)`} />

    {/* Ventana nocturna fría a la izquierda para contraste cálido/frío */}
    <rect
      x={65}
      y={520}
      width={270}
      height={410}
      rx={18}
      fill="#0F2942"
      stroke={PAPEL_PALETTE.ink}
      strokeWidth={10}
    />
    <line x1={200} y1={520} x2={200} y2={930} stroke={PAPEL_PALETTE.ink} strokeWidth={8} />
    <line x1={65} y1={725} x2={335} y2={725} stroke={PAPEL_PALETTE.ink} strokeWidth={8} />
    <circle cx={140} cy={610} r={24} fill="#E0F2FE" opacity={0.85} />

    {/* Estante sutil a la derecha */}
    <rect x={715} y={665} width={300} height={24} rx={8} fill="#334155" stroke={PAPEL_PALETTE.ink} strokeWidth={8} />
    <rect x={745} y={565} width={44} height={100} rx={6} fill="#38BDF8" stroke={PAPEL_PALETTE.ink} strokeWidth={7} />
    <rect x={795} y={585} width={40} height={80} rx={6} fill="#FB7185" stroke={PAPEL_PALETTE.ink} strokeWidth={7} />
    <rect x={842} y={550} width={48} height={115} rx={6} fill="#FACC15" stroke={PAPEL_PALETTE.ink} strokeWidth={7} />

    {/* Lámpara de escritorio cálida proyectando haz dorado */}
    {showLamp ? (
      <g>
        <polygon points="870,840 1000,840 720,1620 210,1620" fill={`url(#${prefix}-lamp-beam)`} />
        <path d="M 960 1320 L 1015 1020 L 925 815" fill="none" stroke="#475569" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 960 1320 L 1015 1020 L 925 815" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 850 850 L 915 785 L 985 815 L 965 895 Z" fill="#FACC15" stroke={PAPEL_PALETTE.ink} strokeWidth={9} strokeLinejoin="round" />
      </g>
    ) : null}

    {/* Superficie del escritorio de madera en perspectiva */}
    <polygon
      points="0,1275 1080,1275 1080,1525 0,1525"
      fill={`url(#${prefix}-desk-grad)`}
      stroke={PAPEL_PALETTE.ink}
      strokeWidth={11}
    />
    <rect
      x={0}
      y={1525}
      width={1080}
      height={395}
      fill={PAPEL_PALETTE.deskDark}
      stroke={PAPEL_PALETTE.ink}
      strokeWidth={11}
    />
    {/* Vetas sutiles de madera */}
    <line x1={80} y1={1375} x2={340} y2={1375} stroke="#78350F" strokeWidth={5} opacity={0.45} strokeLinecap="round" />
    <line x1={680} y1={1435} x2={960} y2={1435} stroke="#78350F" strokeWidth={5} opacity={0.45} strokeLinecap="round" />
  </g>
);

export type PaperStickmanMood = "folding" | "strain" | "frustrated" | "curious";

/**
 * Stickman súper expresivo estilo anim-cartoon con esfuerzo máximo,
 * venas en la frente, sudor, frustración cómica o curiosidad.
 */
export const PaperStickman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: PaperStickmanMood;
  leaning?: number; // grados de inclinación al hacer fuerza
  frame?: number;
}> = ({
  x,
  y,
  scale = 1,
  mood = "folding",
  leaning = 0,
  frame = 0,
}) => {
  const shakeX = mood === "strain" ? Math.sin(frame * 1.45) * 6 : 0;
  const shakeY = mood === "strain" ? Math.cos(frame * 1.9) * 3 : Math.sin(frame * 0.1) * 3;
  const sweatFall = (frame * 3.5) % 46;

  return (
    <g transform={`translate(${x + shakeX}, ${y + shakeY}) rotate(${leaning}) scale(${scale})`}>
      {/* Torso con buzo cel-shaded */}
      <path
        d="M -48 36 C -52 122 -44 185 -34 206 L 40 206 C 50 185 56 122 48 36 Z"
        fill={mood === "strain" ? "#EF4444" : "#38BDF8"}
        stroke={PAPEL_PALETTE.ink}
        strokeWidth={12}
        strokeLinejoin="round"
      />
      <path
        d="M 12 42 C 26 98 26 160 18 198 L 38 198 C 46 168 48 110 42 42 Z"
        fill={mood === "strain" ? "#B91C1C" : "#0284C7"}
      />

      {/* Brazos haciendo fuerza hacia adelante/abajo o en gesto curioso */}
      {mood === "strain" ? (
        <g>
          <path d="M -42 66 L -112 132 L -46 198" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 44 66 L 114 132 L 48 198" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : mood === "curious" ? (
        <g>
          <path d="M -42 68 L -98 148 L -38 175" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 44 68 L 106 112 L 46 28" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : (
        <g>
          <path d="M -42 68 L -94 148 L -34 184" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 44 68 L 96 148 L 36 184" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {/* Cabeza stickman cel-shaded */}
      <g transform="translate(0, -52)">
        <circle
          cx={0}
          cy={0}
          r={88}
          fill={mood === "strain" ? "#FEE2E2" : PAPEL_PALETTE.white}
          stroke={PAPEL_PALETTE.ink}
          strokeWidth={13}
        />
        <path d="M 50 -68 A 86 86 0 0 1 50 68 A 72 86 0 0 0 50 -68 Z" fill={mood === "strain" ? "#FCA5A5" : "#E2E8F0"} />

        {/* Mood: FOLDING */}
        {mood === "folding" ? (
          <g>
            <circle cx={-26} cy={-8} r={12} fill={PAPEL_PALETTE.ink} />
            <circle cx={28} cy={-8} r={12} fill={PAPEL_PALETTE.ink} />
            <path d="M -22 30 Q 2 46 26 30" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={9} strokeLinecap="round" />
          </g>
        ) : null}

        {/* Mood: STRAIN (Esfuerzo extremo, ojos > <, vena roja en la frente, sudor) */}
        {mood === "strain" ? (
          <g>
            {/* Ojos apretados > < */}
            <path d="M -46 -22 L -14 -6 L -46 10" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 48 -22 L 16 -6 L 48 10" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            {/* Dientes apretados */}
            <rect x={-34} y={24} width={70} height={30} rx={12} fill="#FFFFFF" stroke={PAPEL_PALETTE.ink} strokeWidth={8} />
            <line x1={-32} y1={39} x2={34} y2={39} stroke={PAPEL_PALETTE.ink} strokeWidth={5} />
            <line x1={-10} y1={24} x2={-10} y2={54} stroke={PAPEL_PALETTE.ink} strokeWidth={4} />
            <line x1={12} y1={24} x2={12} y2={54} stroke={PAPEL_PALETTE.ink} strokeWidth={4} />
            {/* Vena de esfuerzo en la frente */}
            <g transform="translate(46, -48) scale(0.95)" stroke="#DC2626" strokeWidth={7} strokeLinecap="round" fill="none">
              <path d="M -14 -6 Q -4 -4 -6 -16" />
              <path d="M 14 -6 Q 4 -4 6 -16" />
              <path d="M -14 10 Q -4 6 -6 18" />
              <path d="M 14 10 Q 4 6 6 18" />
            </g>
            {/* Gotas de sudor volando */}
            <path
              d={`M -96 ${-38 + sweatFall} Q -110 ${-20 + sweatFall} -96 ${-6 + sweatFall} Q -82 ${-20 + sweatFall} -96 ${-38 + sweatFall} Z`}
              fill="#38BDF8"
              stroke={PAPEL_PALETTE.ink}
              strokeWidth={5}
            />
            <path
              d={`M 98 ${-18 + ((sweatFall + 20) % 46)} Q 112 ${0 + ((sweatFall + 20) % 46)} 98 ${14 + ((sweatFall + 20) % 46)} Q 84 ${0 + ((sweatFall + 20) % 46)} 98 ${-18 + ((sweatFall + 20) % 46)} Z`}
              fill="#38BDF8"
              stroke={PAPEL_PALETTE.ink}
              strokeWidth={5}
            />
          </g>
        ) : null}

        {/* Mood: FRUSTRATED */}
        {mood === "frustrated" ? (
          <g>
            <circle cx={-26} cy={-10} r={24} fill="#FFFFFF" stroke={PAPEL_PALETTE.ink} strokeWidth={8} />
            <circle cx={-26} cy={-10} r={7} fill={PAPEL_PALETTE.ink} />
            <circle cx={30} cy={-10} r={26} fill="#FFFFFF" stroke={PAPEL_PALETTE.ink} strokeWidth={8} />
            <circle cx={30} cy={-10} r={7} fill={PAPEL_PALETTE.ink} />
            <path d="M -46 -44 L -10 -30" stroke={PAPEL_PALETTE.ink} strokeWidth={9} strokeLinecap="round" />
            <path d="M 48 -44 L 12 -30" stroke={PAPEL_PALETTE.ink} strokeWidth={9} strokeLinecap="round" />
            <path d="M -28 42 Q -10 26 8 42 T 38 42" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={9} strokeLinecap="round" />
          </g>
        ) : null}

        {/* Mood: CURIOUS */}
        {mood === "curious" ? (
          <g>
            <circle cx={-26} cy={-8} r={14} fill={PAPEL_PALETTE.ink} />
            <circle cx={28} cy={-8} r={14} fill={PAPEL_PALETTE.ink} />
            <path d="M -46 -32 Q -26 -48 -8 -30" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={8} strokeLinecap="round" />
            <line x1={12} y1={-28} x2={48} y2={-28} stroke={PAPEL_PALETTE.ink} strokeWidth={8} strokeLinecap="round" />
            <path d="M -18 36 Q 8 28 28 38" fill="none" stroke={PAPEL_PALETTE.ink} strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : null}
      </g>
    </g>
  );
};

export type PapelComicBadgeProps = {
  text: string;
  accentColor?: string;
  textColor?: string;
  top?: number;
  appearAtFrame?: number;
};

export const PapelComicBadge: React.FC<PapelComicBadgeProps> = ({
  text,
  accentColor = PAPEL_PALETTE.cyan,
  textColor = PAPEL_PALETTE.ink,
  top = 1560,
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
          border: `6px solid ${PAPEL_PALETTE.ink}`,
          boxShadow: `0 10px 0 ${PAPEL_PALETTE.ink}, 0 18px 34px rgba(0,0,0,0.52)`,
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

type PapelStageProps = {
  durationInFrames: number;
  subtitles?: SubtitleChunk[];
  transitionIn?: "zoom" | "zoomOut" | "slideLeft" | "cut";
  badge?: PapelComicBadgeProps;
  alertPulse?: boolean;
  children: React.ReactNode;
};

export const PapelStage: React.FC<PapelStageProps> = ({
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
    [durationInFrames - 5, durationInFrames],
    [1, 0.94],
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

  const pulseAlpha = alertPulse ? 0.14 + 0.08 * Math.sin(frame * 0.28) : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAPEL_PALETTE.bgNight,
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
            boxShadow: `inset 0 0 185px rgba(239, 68, 68, ${pulseAlpha.toFixed(3)})`,
            pointerEvents: "none",
            zIndex: 18,
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(12, 18, 34, 0.88) 0%, rgba(12, 18, 34, 0.36) 22%, rgba(12, 18, 34, 0) 38%, rgba(12, 18, 34, 0) 80%, rgba(12, 18, 34, 0.54) 100%)",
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
              ? PAPEL_PALETTE.goldWord
              : word.highlight
                ? PAPEL_PALETTE.cyanBright
                : isPast
                  ? PAPEL_PALETTE.white
                  : PAPEL_PALETTE.mutedWord;

            return (
              <span
                key={`${word.w}-${idx}`}
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 56,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color,
                  WebkitTextStroke: `3px ${PAPEL_PALETTE.ink}`,
                  paintOrder: "stroke fill",
                  textShadow: `0 6px 0 ${PAPEL_PALETTE.ink}, 0 12px 24px rgba(0,0,0,0.68)`,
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

      {badge ? <PapelComicBadge {...badge} /> : null}
    </AbsoluteFill>
  );
};
