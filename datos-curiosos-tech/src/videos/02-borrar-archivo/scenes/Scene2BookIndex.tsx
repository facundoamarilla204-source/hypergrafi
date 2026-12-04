import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintBackground,
  BlueprintCamera,
  EditorialHeadline,
} from "../../../components";
import {
  BLUEPRINT_FONTS,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { BORRAR_SCENES } from "../script";

export const Scene2BookIndex: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = BORRAR_SCENES.scene2Book;

  const bookPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const row1 = spring({ frame: Math.max(0, frame - 32), fps, config: FRIENDLY_SPRING.bouncy });
  const row2 = spring({ frame: Math.max(0, frame - 52), fps, config: FRIENDLY_SPRING.bouncy });
  const row3 = spring({ frame: Math.max(0, frame - 72), fps, config: FRIENDLY_SPRING.bouncy });

  // Línea punteada animada conectando Foto.jpg del índice con la página 12
  const lineProgress = interpolate(frame, [95, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const dashScroll = -(frame * 1.8) % 24;

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const indexRows = [
    { label: "Foto.jpg", page: "Pág. 12", color: FRIENDLY_COLORS.coral, pop: row1, y: 170 },
    { label: "Video.mp4", page: "Pág. 45", color: FRIENDLY_COLORS.skyBlue, pop: row2, y: 278 },
    { label: "Audio.mp3", page: "Pág. 80", color: FRIENDLY_COLORS.mint, pop: row3, y: 386 },
  ];

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={26}
      >
        {/* Libro ilustrado abierto y redondeado */}
        <div
          style={{
            position: "absolute",
            top: 500,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${interpolate(bookPop, [0, 1], [0.78, 1])})`,
            opacity: bookPop,
          }}
        >
          <svg width={940} height={630} viewBox="0 0 940 630" fill="none" style={{ overflow: "visible" }}>
            {/* Sombra del libro */}
            <rect x={28} y={44} width={884} height={560} rx={38} fill="rgba(30, 41, 59, 0.1)" />

            {/* Tapa azul redondeada del libro */}
            <rect
              x={20}
              y={26}
              width={900}
              height={560}
              rx={36}
              fill={FRIENDLY_COLORS.skyBlue}
              stroke="#1E293B"
              strokeWidth={7}
            />

            {/* Página izquierda (ÍNDICE) */}
            <path
              d="M 52 46 H 442 Q 466 46 470 72 V 556 Q 466 544 442 544 H 52 Q 40 544 40 532 V 58 Q 40 46 52 46 Z"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth={5.5}
            />

            {/* Página derecha (PÁGINAS) */}
            <path
              d="M 888 46 H 498 Q 474 46 470 72 V 556 Q 474 544 498 544 H 888 Q 900 544 900 532 V 58 Q 900 46 888 46 Z"
              fill="#FFFDF8"
              stroke="#1E293B"
              strokeWidth={5.5}
            />

            {/* Lomo central suave */}
            <line x1={470} y1={66} x2={470} y2={556} stroke="#CBD5E1" strokeWidth={4} />

            {/* Encabezado ÍNDICE */}
            <rect x={125} y={76} width={220} height={50} rx={25} fill="#EFF6FF" stroke={FRIENDLY_COLORS.skyBlue} strokeWidth={3.5} />
            <text
              x={235}
              y={110}
              textAnchor="middle"
              fill={FRIENDLY_COLORS.skyBlue}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={28}
              fontWeight={900}
            >
              ÍNDICE
            </text>

            {/* Encabezado PÁGINAS */}
            <rect x={595} y={76} width={220} height={50} rx={25} fill="#FFEDD5" stroke={FRIENDLY_COLORS.coral} strokeWidth={3.5} />
            <text
              x={705}
              y={110}
              textAnchor="middle"
              fill={FRIENDLY_COLORS.coral}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={28}
              fontWeight={900}
            >
              PÁGINAS
            </text>

            {/* 3 Renglones del Índice (izquierda) */}
            {indexRows.map((row) => (
              <g
                key={row.label}
                transform={`translate(76, ${row.y}) scale(${interpolate(row.pop, [0, 1], [0.8, 1])})`}
                opacity={row.pop}
              >
                <rect
                  x={0}
                  y={0}
                  width={346}
                  height={82}
                  rx={20}
                  fill="#F8FAFC"
                  stroke={row.color}
                  strokeWidth={4}
                />
                <circle cx={32} cy={41} r={12} fill={row.color} />
                <text
                  x={56}
                  y={49}
                  fill="#1E293B"
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={26}
                  fontWeight={800}
                >
                  {row.label}
                </text>
                <text
                  x={326}
                  y={49}
                  textAnchor="end"
                  fill={row.color}
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={24}
                  fontWeight={900}
                >
                  {`→ ${row.page}`}
                </text>
              </g>
            ))}

            {/* Bloques visuales reales en PÁGINAS (derecha) */}
            {/* Página 12: Foto.jpg (ilustración cálida) */}
            <g transform="translate(524, 158)" opacity={row1}>
              <rect
                x={0}
                y={0}
                width={338}
                height={118}
                rx={22}
                fill="#FFFFFF"
                stroke={FRIENDLY_COLORS.coral}
                strokeWidth={4.5}
              />
              {/* Mini foto */}
              <rect x={16} y={16} width={116} height={86} rx={14} fill="#DBEAFE" />
              <circle cx={96} cy={40} r={13} fill={FRIENDLY_COLORS.yellow} />
              <path d="M 16 90 L 52 56 L 84 82 L 106 62 L 132 90 V 92 Q 132 102 122 102 H 26 Q 16 102 16 92 Z" fill={FRIENDLY_COLORS.mint} />
              <text x={150} y={52} fill="#1E293B" fontFamily={BLUEPRINT_FONTS.sans} fontSize={26} fontWeight={900}>
                Foto.jpg
              </text>
              <text x={150} y={84} fill={FRIENDLY_COLORS.coral} fontFamily={BLUEPRINT_FONTS.sans} fontSize={22} fontWeight={800}>
                Página 12
              </text>
            </g>

            {/* Página 45: Video.mp4 */}
            <g transform="translate(524, 294)" opacity={row2}>
              <rect x={0} y={0} width={338} height={96} rx={20} fill="#EFF6FF" stroke={FRIENDLY_COLORS.skyBlue} strokeWidth={3.5} />
              <rect x={18} y={20} width={56} height={56} rx={14} fill={FRIENDLY_COLORS.skyBlue} />
              <path d="M 40 36 L 58 48 L 40 60 Z" fill="#FFFFFF" />
              <text x={92} y={46} fill="#1E293B" fontFamily={BLUEPRINT_FONTS.sans} fontSize={25} fontWeight={800}>
                Video.mp4
              </text>
              <text x={92} y={76} fill="#64748B" fontFamily={BLUEPRINT_FONTS.sans} fontSize={21} fontWeight={700}>
                Página 45
              </text>
            </g>

            {/* Página 80: Audio.mp3 */}
            <g transform="translate(524, 408)" opacity={row3}>
              <rect x={0} y={0} width={338} height={96} rx={20} fill="#ECFDF5" stroke={FRIENDLY_COLORS.mint} strokeWidth={3.5} />
              <rect x={18} y={20} width={56} height={56} rx={14} fill={FRIENDLY_COLORS.mint} />
              <circle cx={46} cy={54} r={9} fill="#FFFFFF" />
              <path d="M 53 54 V 32 L 62 35" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              <text x={92} y={46} fill="#1E293B" fontFamily={BLUEPRINT_FONTS.sans} fontSize={25} fontWeight={800}>
                Audio.mp3
              </text>
              <text x={92} y={76} fill="#64748B" fontFamily={BLUEPRINT_FONTS.sans} fontSize={21} fontWeight={700}>
                Página 80
              </text>
            </g>

            {/* Línea punteada animada conectando Foto.jpg del índice con la página 12 */}
            {lineProgress > 0.02 ? (
              <g>
                <path
                  d={`M 422 211 Q 472 175 ${interpolate(lineProgress, [0, 1], [422, 524])} 211`}
                  fill="none"
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth={6}
                  strokeDasharray="10 10"
                  strokeDashoffset={dashScroll}
                  strokeLinecap="round"
                />
                <circle cx={422} cy={211} r={9} fill={FRIENDLY_COLORS.coral} />
                {lineProgress > 0.88 ? (
                  <circle cx={524} cy={211} r={9} fill={FRIENDLY_COLORS.coral} />
                ) : null}
              </g>
            ) : null}
          </svg>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1320,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
          }}
        >
          <FriendlyBadgePill
            text="El índice le dice al sistema dónde está cada dato"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Tu memoria es como"
        highlight="un libro"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
