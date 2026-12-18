import React from "react";
import { interpolateColors } from "remotion";
import { MICROWAVE_STAGE_PALETTE } from "../script";

export const MicrowaveGlowDefs: React.FC<{ prefix?: string }> = ({
  prefix = "mw",
}) => (
  <defs>
    <filter
      id={`${prefix}-mint-glow`}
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
      id={`${prefix}-cyan-glow`}
      x="-45%"
      y="-45%"
      width="190%"
      height="190%"
    >
      <feGaussianBlur stdDeviation="6" result="b1" />
      <feGaussianBlur stdDeviation="14" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter
      id={`${prefix}-coral-glow`}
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

    <filter
      id={`${prefix}-amber-glow`}
      x="-50%"
      y="-50%"
      width="200%"
      height="200%"
    >
      <feGaussianBlur stdDeviation="6" result="b1" />
      <feGaussianBlur stdDeviation="14" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <radialGradient id={`${prefix}-lamp-cone`} cx="50%" cy="10%" r="85%">
      <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.42" />
      <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.14" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>

    <linearGradient id={`${prefix}-night-sky`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#0B1224" />
      <stop offset="100%" stopColor="#1E2B4B" />
    </linearGradient>

    <linearGradient id={`${prefix}-metal-grad`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#3B4963" />
      <stop offset="100%" stopColor="#1E293B" />
    </linearGradient>

    <linearGradient id={`${prefix}-soup-grad`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FB923C" />
      <stop offset="100%" stopColor="#EA580C" />
    </linearGradient>
  </defs>
);

export const NightKitchenWindowSvg: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  prefix?: string;
  frame?: number;
}> = ({ x, y, width, height, prefix = "mw", frame = 0 }) => {
  const tw1 = 0.65 + Math.sin(frame * 0.08) * 0.35;
  const tw2 = 0.65 + Math.cos(frame * 0.065 + 1.1) * 0.35;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={-6}
        y={-6}
        width={width + 12}
        height={height + 12}
        rx={16}
        fill="#3B4963"
      />
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={11}
        fill={`url(#${prefix}-night-sky)`}
      />
      <g transform={`translate(${width * 0.74}, ${height * 0.28})`}>
        <circle cx={0} cy={0} r={16} fill="#FEF3C7" />
        <circle cx={6} cy={-4} r={14} fill="#101B34" />
      </g>
      <circle cx={width * 0.22} cy={height * 0.24} r={2.6} fill="#FEF9C3" opacity={tw1} />
      <circle cx={width * 0.44} cy={height * 0.36} r={2.2} fill="#E0F2FE" opacity={tw2} />
      <circle cx={width * 0.28} cy={height * 0.66} r={2} fill="#FEF9C3" opacity={tw2} />
      <circle cx={width * 0.76} cy={height * 0.68} r={2.3} fill="#E0F2FE" opacity={tw1} />
      <line x1={width / 2} y1={0} x2={width / 2} y2={height} stroke="#475569" strokeWidth={5} />
      <line x1={0} y1={height * 0.54} x2={width} y2={height * 0.54} stroke="#475569" strokeWidth={5} />
      <rect x={-10} y={height + 4} width={width + 20} height={10} rx={5} fill="#475569" />
    </g>
  );
};

export const KitchenNightBackdropSvg: React.FC<{
  prefix?: string;
  frame?: number;
  showWindow?: boolean;
  showPendantLamp?: boolean;
  counterY?: number;
}> = ({
  prefix = "mw",
  frame = 0,
  showWindow = true,
  showPendantLamp = true,
  counterY = 760,
}) => {
  return (
    <g>
      {/* Fondo cielo nocturno exterior */}
      <rect width={1080} height={1100} fill="#0F172A" />

      {/* Marco de corte transversal de la cocina */}
      <rect
        x={42}
        y={84}
        width={996}
        height={932}
        rx={26}
        fill="#1E293B"
        stroke="#475569"
        strokeWidth={10}
      />

      {/* Pared interior de la cocina */}
      <rect
        x={54}
        y={96}
        width={972}
        height={908}
        rx={18}
        fill={MICROWAVE_STAGE_PALETTE.kitchenWall}
      />

      {/* Salpicadero de azulejos sutil sobre la mesada */}
      <rect
        x={54}
        y={counterY - 190}
        width={972}
        height={190}
        fill={MICROWAVE_STAGE_PALETTE.kitchenBacksplash}
        opacity={0.75}
      />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((col) => (
        <line
          key={`tile-v-${col}`}
          x1={54 + col * 108}
          y1={counterY - 190}
          x2={54 + col * 108}
          y2={counterY}
          stroke="#1E293B"
          strokeWidth={2}
          opacity={0.45}
        />
      ))}
      <line
        x1={54}
        y1={counterY - 95}
        x2={1026}
        y2={counterY - 95}
        stroke="#1E293B"
        strokeWidth={2}
        opacity={0.45}
      />

      {/* Alacena superior izquierda */}
      <rect
        x={84}
        y={144}
        width={240}
        height={176}
        rx={14}
        fill={MICROWAVE_STAGE_PALETTE.cabinetWood}
        stroke="#271912"
        strokeWidth={4}
      />
      <line x1={204} y1={154} x2={204} y2={310} stroke="#271912" strokeWidth={4} />
      <rect x={182} y={220} width={8} height={36} rx={4} fill="#CBD5E1" />
      <rect x={218} y={220} width={8} height={36} rx={4} fill="#CBD5E1" />

      {/* Ventana nocturna con luna y estrellas */}
      {showWindow ? (
        <NightKitchenWindowSvg
          x={684}
          y={148}
          width={254}
          height={186}
          prefix={prefix}
          frame={frame}
        />
      ) : null}

      {/* Lámpara colgante cálida */}
      {showPendantLamp ? (
        <g transform="translate(500, 96)">
          <ellipse cx={0} cy={290} rx={360} ry={340} fill={`url(#${prefix}-lamp-cone)`} />
          <line x1={0} y1={0} x2={0} y2={64} stroke="#64748B" strokeWidth={5} />
          <path d="M -52 106 Q 0 42 52 106 Z" fill="#F59E0B" stroke="#FDE68A" strokeWidth={3} />
          <ellipse cx={0} cy={106} rx={46} ry={10} fill="#FEF3C7" />
        </g>
      ) : null}

      {/* Mesada de madera y muebles bajos */}
      <rect
        x={54}
        y={counterY}
        width={972}
        height={28}
        rx={6}
        fill="#7C533D"
      />
      <rect
        x={54}
        y={counterY + 28}
        width={972}
        height={1004 - (counterY + 28)}
        fill={MICROWAVE_STAGE_PALETTE.cabinetWood}
      />
      <line
        x1={378}
        y1={counterY + 34}
        x2={378}
        y2={996}
        stroke="#271912"
        strokeWidth={4}
      />
      <line
        x1={702}
        y1={counterY + 34}
        x2={702}
        y2={996}
        stroke="#271912"
        strokeWidth={4}
      />
      <rect x={176} y={counterY + 56} width={76} height={10} rx={5} fill="#CBD5E1" opacity={0.75} />
      <rect x={502} y={counterY + 56} width={76} height={10} rx={5} fill="#CBD5E1" opacity={0.75} />
      <rect x={826} y={counterY + 56} width={76} height={10} rx={5} fill="#CBD5E1" opacity={0.75} />
    </g>
  );
};

export const MinimalKitchenCharacterSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  shirtColor?: string;
  holdingPlate?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  shirtColor = "#60A5FA",
  holdingPlate = true,
}) => {
  const skin = "#FBD5B5";
  const hair = "#1E293B";
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Piernas de pie */}
      <rect x={-26} y={76} width={22} height={96} rx={11} fill="#334155" />
      <rect x={4} y={76} width={22} height={96} rx={11} fill="#334155" />
      {/* Torso redondeado */}
      <rect x={-34} y={-8} width={68} height={94} rx={30} fill={shirtColor} />
      {/* Delantal sutil */}
      <rect x={-22} y={14} width={44} height={68} rx={12} fill="#E2E8F0" opacity={0.9} />
      {/* Cabeza */}
      <circle cx={0} cy={-44} r={28} fill={skin} />
      <path
        d="M -27 -50 Q -20 -80 8 -74 Q 30 -68 28 -44 Q 12 -56 -27 -50 Z"
        fill={hair}
      />
      {/* Ojos mirando al plato */}
      <circle cx={8} cy={-44} r={3.6} fill="#0F172A" />
      <circle cx={20} cy={-44} r={3.6} fill="#0F172A" />
      {/* Expresión sorprendida sutil */}
      <circle cx={14} cy={-31} r={4.2} fill="#9A3412" opacity={0.75} />

      {/* Brazo extendido sosteniendo el plato */}
      {holdingPlate ? (
        <>
          <path
            d="M 18 14 Q 56 32 88 22"
            stroke={shirtColor}
            strokeWidth={18}
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={92} cy={22} r={10} fill="#FF6B4A" />
        </>
      ) : (
        <path
          d="M 16 14 Q 44 26 56 42"
          stroke={shirtColor}
          strokeWidth={18}
          strokeLinecap="round"
          fill="none"
        />
      )}
    </g>
  );
};

export const SteamLinesSvg: React.FC<{
  x: number;
  y: number;
  frame: number;
  color?: string;
  scale?: number;
  filterId?: string;
}> = ({
  x,
  y,
  frame,
  color = MICROWAVE_STAGE_PALETTE.coral,
  scale = 1,
  filterId,
}) => {
  const offsets = [-34, 0, 34];
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={filterId ? `url(#${filterId})` : undefined}>
      {offsets.map((ox, i) => {
        const phase = (frame * 0.08 + i * 1.4) % (Math.PI * 2);
        const rise = ((frame * 1.4 + i * 24) % 52);
        const opacity = Math.sin((rise / 52) * Math.PI) * 0.92;
        const sway = Math.sin(phase) * 9;
        return (
          <path
            key={i}
            d={`M ${ox} ${10 - rise * 0.55} Q ${ox + sway} ${-24 - rise * 0.65} ${ox - sway * 0.7} ${-58 - rise * 0.75} Q ${ox + sway * 0.6} ${-86 - rise * 0.8} ${ox} ${-110 - rise * 0.85}`}
            stroke={color}
            strokeWidth={6}
            strokeLinecap="round"
            fill="none"
            opacity={opacity}
          />
        );
      })}
    </g>
  );
};

export const SoupBowlSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  hasSoup?: boolean;
  prefix?: string;
}> = ({ x, y, scale = 1, hasSoup = true, prefix = "mw" }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Sombra base */}
      <ellipse cx={0} cy={38} rx={68} ry={10} fill="rgba(15, 23, 42, 0.45)" />
      {/* Cuerpo del plato de cerámica */}
      <path
        d="M -72 -6 C -68 28 -44 38 0 38 C 44 38 68 28 72 -6 Z"
        fill="#E2E8F0"
        stroke="#94A3B8"
        strokeWidth={4}
      />
      {/* Borde superior */}
      <ellipse cx={0} cy={-6} rx={72} ry={18} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={3} />
      {hasSoup ? (
        <>
          <ellipse cx={0} cy={-4} rx={58} ry={12} fill={`url(#${prefix}-soup-grad)`} />
          <circle cx={-18} cy={-5} r={5} fill="#FEF3C7" opacity={0.85} />
          <circle cx={14} cy={-2} r={4} fill="#34D399" opacity={0.9} />
          <circle cx={26} cy={-7} r={3.5} fill="#FEF3C7" opacity={0.75} />
        </>
      ) : (
        <ellipse cx={0} cy={-4} rx={56} ry={11} fill="#CBD5E1" opacity={0.55} />
      )}
    </g>
  );
};

export const WaterMoleculeSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotationDeg?: number;
  heat?: number; // 0 = azul frío (#38BDF8), 0.5 = amarillo (#FBBF24), 1 = coral (#FF6B4A)
  filterId?: string;
  showLabel?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  rotationDeg = 0,
  heat = 0,
  filterId,
  showLabel = false,
}) => {
  const clampedHeat = Math.max(0, Math.min(1, heat));
  const oxygenColor = interpolateColors(
    clampedHeat,
    [0, 0.55, 1],
    [
      MICROWAVE_STAGE_PALETTE.cyan,
      MICROWAVE_STAGE_PALETTE.amber,
      MICROWAVE_STAGE_PALETTE.coral,
    ]
  );
  const hydrogenColor = interpolateColors(
    clampedHeat,
    [0, 0.55, 1],
    ["#E0F2FE", "#FEF3C7", "#FFE4D6"]
  );

  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotationDeg}) scale(${scale})`}
      filter={filterId ? `url(#${filterId})` : undefined}
    >
      {/* Enlaces O-H */}
      <line x1={0} y1={0} x2={-22} y2={16} stroke="#F8FAFC" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      <line x1={0} y1={0} x2={22} y2={16} stroke="#F8FAFC" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      {/* Átomo de oxígeno central */}
      <circle cx={0} cy={0} r={17} fill={oxygenColor} stroke="#FFFFFF" strokeWidth={2.5} />
      <circle cx={-5} cy={-5} r={4.5} fill="#FFFFFF" opacity={0.55} />
      {/* Dos átomos de hidrógeno */}
      <circle cx={-23} cy={17} r={10} fill={hydrogenColor} stroke={oxygenColor} strokeWidth={2.2} />
      <circle cx={23} cy={17} r={10} fill={hydrogenColor} stroke={oxygenColor} strokeWidth={2.2} />
      {showLabel ? (
        <text
          x={0}
          y={5}
          textAnchor="middle"
          fill="#0F172A"
          fontSize={12}
          fontWeight={900}
          fontFamily="sans-serif"
        >
          O
        </text>
      ) : null}
    </g>
  );
};

export const MicrowaveUnitSvg: React.FC<{
  x: number;
  y: number;
  width?: number;
  height?: number;
  xrayAlpha?: number; // 0 = carcasa cerrada, 1 = corte transversal translúcido
  magnetronGlow?: number;
  statusGreen?: boolean;
  timerText?: string;
  prefix?: string;
  children?: React.ReactNode;
}> = ({
  x,
  y,
  width = 580,
  height = 350,
  xrayAlpha = 0.85,
  magnetronGlow = 0,
  statusGreen = false,
  timerText = "01:00",
  prefix = "mw",
  children,
}) => {
  const cavityW = width * 0.67;
  const cavityH = height - 64;
  const panelX = cavityW + 32;
  const panelW = width - panelX - 20;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Patitas */}
      <rect x={42} y={height - 4} width={44} height={14} rx={6} fill="#0F172A" />
      <rect x={width - 86} y={height - 4} width={44} height={14} rx={6} fill="#0F172A" />

      {/* Carcasa exterior del microondas */}
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={26}
        fill={`url(#${prefix}-metal-grad)`}
        stroke="#64748B"
        strokeWidth={5}
        fillOpacity={1 - xrayAlpha * 0.32}
      />

      {/* Cavidad metálica interior */}
      <rect
        x={22}
        y={32}
        width={cavityW}
        height={cavityH}
        rx={16}
        fill={MICROWAVE_STAGE_PALETTE.metalCavity}
        stroke="#475569"
        strokeWidth={4}
      />

      {/* Rejilla metálica sutil de protección */}
      <rect
        x={22}
        y={32}
        width={cavityW}
        height={cavityH}
        rx={16}
        fill="none"
        stroke={MICROWAVE_STAGE_PALETTE.cyan}
        strokeWidth={2}
        strokeDasharray="6 8"
        opacity={0.22 + xrayAlpha * 0.25}
      />

      {/* Plato giratorio de vidrio */}
      <rect
        x={56}
        y={32 + cavityH - 22}
        width={cavityW - 68}
        height={10}
        rx={5}
        fill="#64748B"
        opacity={0.85}
      />

      {/* Contenido dentro de la cavidad (ondas, plato, aire frío, etc.) */}
      {children}

      {/* Panel derecho: al volverse translúcido revela el magnetrón */}
      <rect
        x={panelX}
        y={26}
        width={panelW}
        height={height - 52}
        rx={14}
        fill="#0F172A"
        stroke={magnetronGlow > 0.2 ? MICROWAVE_STAGE_PALETTE.cyan : "#475569"}
        strokeWidth={magnetronGlow > 0.2 ? 3.5 : 2.5}
        fillOpacity={0.92 - xrayAlpha * 0.3}
      />

      {/* Display digital superior */}
      <rect
        x={panelX + 14}
        y={42}
        width={panelW - 28}
        height={48}
        rx={8}
        fill="#020617"
        stroke="#334155"
        strokeWidth={2}
      />
      <text
        x={panelX + panelW / 2}
        y={74}
        textAnchor="middle"
        fill={statusGreen ? MICROWAVE_STAGE_PALETTE.mint : MICROWAVE_STAGE_PALETTE.cyan}
        fontSize={24}
        fontWeight={900}
        fontFamily="monospace"
        filter={statusGreen ? `url(#${prefix}-mint-glow)` : undefined}
      >
        {timerText}
      </text>

      {/* Luz de estado */}
      <circle
        cx={panelX + panelW - 24}
        cy={110}
        r={8}
        fill={statusGreen ? MICROWAVE_STAGE_PALETTE.mint : "#475569"}
        filter={statusGreen ? `url(#${prefix}-mint-glow)` : undefined}
      />

      {/* Magnetrón interior revelado cuando hay xray / magnetronGlow */}
      <g opacity={Math.max(0.18, magnetronGlow)}>
        <rect
          x={panelX + 18}
          y={132}
          width={panelW - 36}
          height={118}
          rx={12}
          fill="#13233A"
          stroke={MICROWAVE_STAGE_PALETTE.cyan}
          strokeWidth={3}
          filter={magnetronGlow > 0.4 ? `url(#${prefix}-cyan-glow)` : undefined}
        />
        {/* Aletas disipadoras del magnetrón */}
        {[0, 1, 2, 3, 4].map((fin) => (
          <rect
            key={fin}
            x={panelX + 28}
            y={146 + fin * 18}
            width={panelW - 56}
            height={7}
            rx={3.5}
            fill={MICROWAVE_STAGE_PALETTE.cyan}
            opacity={0.75}
          />
        ))}
        {/* Antena emisora hacia la cavidad */}
        <rect
          x={panelX - 12}
          y={178}
          width={32}
          height={24}
          rx={6}
          fill={MICROWAVE_STAGE_PALETTE.mint}
          filter={magnetronGlow > 0.4 ? `url(#${prefix}-mint-glow)` : undefined}
        />
      </g>

      {/* Botón inferior */}
      <rect
        x={panelX + 20}
        y={height - 76}
        width={panelW - 40}
        height={32}
        rx={16}
        fill={statusGreen ? MICROWAVE_STAGE_PALETTE.mint : "#334155"}
      />
    </g>
  );
};
