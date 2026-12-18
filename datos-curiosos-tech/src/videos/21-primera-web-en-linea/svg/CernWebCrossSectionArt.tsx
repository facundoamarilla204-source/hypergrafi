import React from "react";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { WEB_STAGE_PALETTE } from "../script";

export const WebGlowDefs: React.FC<{ prefix?: string }> = ({ prefix = "w21" }) => (
  <defs>
    <filter
      id={`${prefix}-mint-glow`}
      x="-45%"
      y="-45%"
      width="190%"
      height="190%"
    >
      <feGaussianBlur stdDeviation="6" result="b1" />
      <feGaussianBlur stdDeviation="16" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter
      id={`${prefix}-cyan-glow`}
      x="-45%"
      y="-45%"
      width="190%"
      height="190%"
    >
      <feGaussianBlur stdDeviation="6" result="b1" />
      <feGaussianBlur stdDeviation="15" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter
      id={`${prefix}-blue-glow`}
      x="-45%"
      y="-45%"
      width="190%"
      height="190%"
    >
      <feGaussianBlur stdDeviation="5" result="b1" />
      <feGaussianBlur stdDeviation="14" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter
      id={`${prefix}-amber-glow`}
      x="-50%"
      y="-50%"
      width="200%"
      height="200%"
    >
      <feGaussianBlur stdDeviation="7" result="b1" />
      <feGaussianBlur stdDeviation="16" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <radialGradient id={`${prefix}-lamp-cone`} cx="50%" cy="10%" r="85%">
      <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.48" />
      <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.16" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>

    <linearGradient id={`${prefix}-night-sky`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#091124" />
      <stop offset="65%" stopColor="#162447" />
      <stop offset="100%" stopColor="#1F325A" />
    </linearGradient>

    <linearGradient id={`${prefix}-next-cube`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#2A3447" />
      <stop offset="35%" stopColor="#111827" />
      <stop offset="100%" stopColor="#070B14" />
    </linearGradient>

    <linearGradient id={`${prefix}-crt-bezel`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#E2E8F0" />
      <stop offset="100%" stopColor="#94A3B8" />
    </linearGradient>

    <linearGradient id={`${prefix}-desk-wood`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#8B5E42" />
      <stop offset="100%" stopColor="#5C3A28" />
    </linearGradient>

    <radialGradient id={`${prefix}-globe-grad`} cx="35%" cy="30%" r="72%">
      <stop offset="0%" stopColor="#1E3A5F" />
      <stop offset="60%" stopColor="#0F223D" />
      <stop offset="100%" stopColor="#091326" />
    </radialGradient>
  </defs>
);

export const CernOffice1991BackdropSvg: React.FC<{
  prefix?: string;
  frame?: number;
  floorY?: number;
  showBookshelf?: boolean;
  showDeskLamp?: boolean;
}> = ({
  prefix = "w21",
  frame = 0,
  floorY = 860,
  showBookshelf = true,
  showDeskLamp = false,
}) => {
  const tw1 = 0.55 + Math.sin(frame * 0.08) * 0.45;
  const tw2 = 0.55 + Math.cos(frame * 0.065 + 1.2) * 0.45;
  const tw3 = 0.55 + Math.sin(frame * 0.095 + 2.4) * 0.45;

  return (
    <g>
      <rect width={1080} height={1100} fill="#0F172A" />

      {/* Marco exterior de corte transversal */}
      <rect
        x={42}
        y={84}
        width={996}
        height={932}
        rx={28}
        fill="#1E293B"
        stroke="#475569"
        strokeWidth={10}
      />
      {/* Pared interior oficina científica europea 1991 */}
      <rect
        x={54}
        y={96}
        width={972}
        height={908}
        rx={20}
        fill={WEB_STAGE_PALETTE.officeWall}
      />

      {/* Panelado cálido sutil inferior de pared */}
      <rect
        x={54}
        y={floorY - 220}
        width={972}
        height={220}
        fill="#1E233A"
      />
      <line
        x1={54}
        y1={floorY - 220}
        x2={1026}
        y2={floorY - 220}
        stroke="#334155"
        strokeWidth={4}
      />

      {/* Ventana nocturna con cielo estrellado y silueta de los Alpes suizos */}
      <g transform="translate(716, 152)">
        <rect x={-8} y={-8} width={264} height={212} rx={16} fill="#3B4963" />
        <rect
          x={0}
          y={0}
          width={248}
          height={196}
          rx={10}
          fill={`url(#${prefix}-night-sky)`}
        />
        {/* Luna creciente */}
        <g transform="translate(192, 46)">
          <circle cx={0} cy={0} r={16} fill="#FEF3C7" />
          <circle cx={7} cy={-4} r={14} fill="#0E1933" />
        </g>
        {/* Estrellas parpadeantes */}
        <circle cx={44} cy={38} r={2.8} fill="#FEF9C3" opacity={tw1} />
        <circle cx={96} cy={62} r={2.2} fill="#E0F2FE" opacity={tw2} />
        <circle cx={142} cy={34} r={2.4} fill="#FEF9C3" opacity={tw3} />
        <circle cx={68} cy={104} r={2.0} fill="#BAE6FD" opacity={tw2} />
        <circle cx={176} cy={96} r={2.1} fill="#FEF9C3" opacity={tw1} />

        {/* Silueta sutil de montañas suizas (Ginebra / CERN) */}
        <path
          d="M 0 196 L 0 156 L 56 126 L 106 154 L 164 118 L 216 148 L 248 134 L 248 196 Z"
          fill="#0B1328"
        />
        <path
          d="M 56 126 L 44 136 L 68 136 Z M 164 118 L 150 132 L 178 132 Z"
          fill="#334155"
          opacity={0.55}
        />

        {/* Travesaños de ventana */}
        <line x1={124} y1={0} x2={124} y2={196} stroke="#475569" strokeWidth={6} />
        <line x1={0} y1={98} x2={248} y2={98} stroke="#475569" strokeWidth={6} />
      </g>

      {/* Estantería científica izquierda (archivadores CERN) */}
      {showBookshelf ? (
        <g transform="translate(96, 224)">
          <rect x={0} y={76} width={220} height={14} rx={6} fill="#6B442E" />
          {/* Archivadores / libros */}
          <rect x={14} y={14} width={24} height={62} rx={4} fill="#3B82F6" />
          <rect x={42} y={20} width={22} height={56} rx={4} fill="#F59E0B" />
          <rect x={68} y={10} width={26} height={66} rx={4} fill="#10B981" />
          <rect x={98} y={24} width={20} height={52} rx={4} fill="#64748B" />
          <rect x={122} y={16} width={24} height={60} rx={4} fill="#EF4444" />
          <rect x={152} y={28} width={22} height={48} rx={4} fill="#38BDF8" />
          <rect x={180} y={20} width={24} height={56} rx={4} fill="#CBD5E1" />
        </g>
      ) : null}

      {/* Lámpara cálida de techo */}
      <g transform="translate(460, 96)">
        <ellipse
          cx={0}
          cy={310}
          rx={320}
          ry={340}
          fill={`url(#${prefix}-lamp-cone)`}
        />
        <line x1={0} y1={0} x2={0} y2={48} stroke="#64748B" strokeWidth={5} />
        <path
          d="M -52 90 Q 0 34 52 90 Z"
          fill="#D97706"
          stroke="#FDE68A"
          strokeWidth={3}
        />
        <ellipse cx={0} cy={90} rx={44} ry={9} fill="#FEF3C7" />
      </g>

      {/* Lámpara de escritorio cálida opcional */}
      {showDeskLamp ? (
        <g transform="translate(216, 480)">
          <ellipse
            cx={56}
            cy={110}
            rx={170}
            ry={160}
            fill={`url(#${prefix}-lamp-cone)`}
          />
          <rect x={-26} y={178} width={68} height={14} rx={7} fill="#475569" />
          <path
            d="M 8 178 L -12 96 L 44 46"
            stroke="#94A3B8"
            strokeWidth={9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 24 30 L 76 58 L 54 78 L 12 52 Z"
            fill="#F59E0B"
            stroke="#FEF3C7"
            strokeWidth={3}
          />
        </g>
      ) : null}

      {/* Piso de madera de la oficina */}
      <rect
        x={54}
        y={floorY}
        width={972}
        height={1004 - floorY}
        fill={WEB_STAGE_PALETTE.officeWood}
      />
      <line
        x1={54}
        y1={floorY}
        x2={1026}
        y2={floorY}
        stroke="#2B1B13"
        strokeWidth={6}
      />
    </g>
  );
};

export const NextCubeServerSvg: React.FC<{
  x: number;
  y: number;
  size?: number;
  prefix?: string;
  frame?: number;
  showWarningNote?: boolean;
  ledColor?: string;
}> = ({
  x,
  y,
  size = 190,
  prefix = "w21",
  frame = 0,
  showWarningNote = true,
  ledColor = WEB_STAGE_PALETTE.mint,
}) => {
  const pulse = 0.6 + Math.sin(frame * 0.16) * 0.4;
  const s = size;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Sombra base */}
      <ellipse
        cx={s * 0.5}
        cy={s + 8}
        rx={s * 0.52}
        ry={14}
        fill="rgba(0, 0, 0, 0.45)"
      />

      {/* Cara lateral 3D sutil */}
      <polygon
        points={`${s},14 ${s + 22},0 ${s + 22},${s - 14} ${s},${s}`}
        fill="#0A0F1C"
        stroke="#334155"
        strokeWidth={3}
      />
      {/* Cara superior 3D sutil */}
      <polygon
        points={`0,14 22,0 ${s + 22},0 ${s},14`}
        fill="#1E293B"
        stroke="#475569"
        strokeWidth={3}
      />

      {/* Cara frontal principal del NeXT Cube */}
      <rect
        x={0}
        y={14}
        width={s}
        height={s - 14}
        rx={10}
        fill={`url(#${prefix}-next-cube)`}
        stroke="#475569"
        strokeWidth={4}
      />

      {/* Reflejo diagonal brillante en el magnesio negro */}
      <polygon
        points={`14,22 ${s * 0.48},22 14,${s * 0.55}`}
        fill="rgba(255,255,255,0.06)"
      />

      {/* Ranura de disco magneto-óptico */}
      <rect
        x={s * 0.12}
        y={s * 0.24}
        width={s * 0.58}
        height={10}
        rx={4}
        fill="#05080F"
        stroke="#334155"
        strokeWidth={2}
      />

      {/* Logo NeXT minimalista (cuadro inclinado de 4 colores) */}
      <g transform={`translate(${s * 0.8}, ${s * 0.27}) rotate(-14)`}>
        <rect x={-11} y={-11} width={22} height={22} rx={3} fill="#0F172A" stroke="#64748B" strokeWidth={1.5} />
        <rect x={-8} y={-8} width={7} height={7} fill="#34D399" />
        <rect x={1} y={-8} width={7} height={7} fill="#FBBF24" />
        <rect x={-8} y={1} width={7} height={7} fill="#EF4444" />
        <rect x={1} y={1} width={7} height={7} fill="#38BDF8" />
      </g>

      {/* Rejillas de ventilación inferiores */}
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1={s * 0.12}
          y1={s * 0.78 + i * 8}
          x2={s * 0.56}
          y2={s * 0.78 + i * 8}
          stroke="#1E293B"
          strokeWidth={3}
          strokeLinecap="round"
        />
      ))}

      {/* LED de encendido activo */}
      <circle
        cx={s * 0.82}
        cy={s * 0.84}
        r={5.5}
        fill={ledColor}
        opacity={pulse}
        filter={`url(#${prefix}-mint-glow)`}
      />

      {/* Etiqueta de papel pegada con cinta roja/amarilla */}
      {showWarningNote ? (
        <g transform={`translate(${s * 0.14}, ${s * 0.39}) rotate(-2.5)`}>
          <rect
            x={0}
            y={0}
            width={s * 0.72}
            height={s * 0.3}
            rx={4}
            fill="#FEF9C3"
            stroke="#FBBF24"
            strokeWidth={2}
          />
          {/* Cinta roja superior */}
          <rect
            x={s * 0.2}
            y={-6}
            width={s * 0.32}
            height={11}
            rx={2}
            fill={WEB_STAGE_PALETTE.tapeRed}
            opacity={0.92}
          />
          <text
            x={s * 0.36}
            y={s * 0.12}
            textAnchor="middle"
            fill="#1E293B"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={Math.max(8, s * 0.058)}
            fontWeight={800}
          >
            SERVER
          </text>
          <text
            x={s * 0.36}
            y={s * 0.23}
            textAnchor="middle"
            fill="#DC2626"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={Math.max(8, s * 0.056)}
            fontWeight={900}
          >
            DO NOT POWER DOWN!
          </text>
        </g>
      ) : null}
    </g>
  );
};

export const VintageCrtMonitorSvg: React.FC<{
  x: number;
  y: number;
  width?: number;
  height?: number;
  prefix?: string;
  screenOn?: boolean;
  screenGlowOpacity?: number;
  children?: React.ReactNode;
}> = ({
  x,
  y,
  width = 340,
  height = 280,
  prefix = "w21",
  screenOn = true,
  screenGlowOpacity = 1,
  children,
}) => {
  const padX = width * 0.085;
  const padY = height * 0.095;
  const screenW = width - padX * 2;
  const screenH = height * 0.68;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Base y cuello del monitor */}
      <rect
        x={width * 0.36}
        y={height - 16}
        width={width * 0.28}
        height={32}
        rx={8}
        fill="#475569"
      />
      <rect
        x={width * 0.2}
        y={height + 10}
        width={width * 0.6}
        height={22}
        rx={10}
        fill="#64748B"
        stroke="#94A3B8"
        strokeWidth={3}
      />

      {/* Carcasa principal del monitor CRT */}
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={24}
        fill={`url(#${prefix}-crt-bezel)`}
        stroke="#475569"
        strokeWidth={5}
      />

      {/* Bisel interno oscuro */}
      <rect
        x={padX - 8}
        y={padY - 8}
        width={screenW + 16}
        height={screenH + 16}
        rx={14}
        fill="#1E293B"
      />

      {/* Pantalla CRT */}
      <rect
        x={padX}
        y={padY}
        width={screenW}
        height={screenH}
        rx={10}
        fill={screenOn ? "#F1F5F9" : "#0B1120"}
        opacity={screenOn ? screenGlowOpacity : 1}
        filter={screenOn ? `url(#${prefix}-cyan-glow)` : undefined}
      />

      {/* Contenido dentro de la pantalla */}
      {screenOn ? (
        <g transform={`translate(${padX}, ${padY})`} opacity={screenGlowOpacity}>
          {children}
        </g>
      ) : null}

      {/* Brillo de vidrio sutil */}
      <path
        d={`M ${padX + 10} ${padY + 10} L ${padX + screenW * 0.45} ${padY + 10} L ${padX + 10} ${padY + screenH * 0.4} Z`}
        fill="rgba(255,255,255,0.12)"
      />

      {/* Botón LED de encendido en la parte inferior derecha */}
      <circle
        cx={width - padX - 10}
        cy={height - 24}
        r={6}
        fill={screenOn ? WEB_STAGE_PALETTE.mint : "#475569"}
        filter={screenOn ? `url(#${prefix}-mint-glow)` : undefined}
      />
      <rect
        x={padX}
        y={height - 29}
        width={56}
        height={10}
        rx={5}
        fill="#64748B"
      />
    </g>
  );
};

export const MinimalTimBernersLeeSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame?: number;
}> = ({ x, y, scale = 1, frame = 0 }) => {
  const breathe = Math.sin(frame * 0.08) * 2.5;
  const handTap = Math.sin(frame * 0.35) * 3;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Silla de oficina */}
      <rect x={-46} y={70} width={92} height={16} rx={8} fill="#334155" />
      <rect x={-52} y={-20} width={18} height={96} rx={9} fill="#475569" />
      <rect x={-8} y={86} width={16} height={58} rx={4} fill="#64748B" />
      <rect x={-44} y={138} width={88} height={12} rx={6} fill="#475569" />

      {/* Cuerpo (suéter azul científico + cuello blanco) */}
      <g transform={`translate(0, ${breathe})`}>
        <path
          d="M -36 74 L -32 8 Q -32 -16 0 -16 Q 32 -16 36 8 L 40 74 Z"
          fill="#3B82F6"
          stroke="#1D4ED8"
          strokeWidth={3}
        />
        {/* Cuello de camisa */}
        <polygon points="-14,-16 0,2 14,-16" fill="#F8FAFC" />

        {/* Brazo tecleando hacia el escritorio */}
        <path
          d={`M 18 14 Q 54 28 84 ${38 + handTap}`}
          stroke="#2563EB"
          strokeWidth={22}
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={90} cy={40 + handTap} r={11} fill="#FDE6D2" />

        {/* Cabeza minimalista redondeada */}
        <circle cx={2} cy={-48} r={32} fill="#FDE6D2" />
        {/* Cabello castaño claro despeinado */}
        <path
          d="M -30 -54 Q -24 -86 6 -82 Q 34 -78 34 -50 Q 20 -66 -6 -64 Q -20 -62 -30 -54 Z"
          fill="#92400E"
        />
        {/* Anteojos redondos sutiles */}
        <circle
          cx={16}
          cy={-48}
          r={8}
          fill="rgba(255,255,255,0.2)"
          stroke="#334155"
          strokeWidth={2.5}
        />
        <circle cx={18} cy={-48} r={2.2} fill="#0F172A" />
        <path
          d="M 10 -35 Q 17 -31 23 -35"
          stroke="#9A3412"
          strokeWidth={2.5}
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </g>
  );
};
