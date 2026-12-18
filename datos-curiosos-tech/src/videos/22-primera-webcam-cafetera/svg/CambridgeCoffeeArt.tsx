import React from "react";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { WEBCAM_STAGE_PALETTE } from "../script";

export const WebcamGlowDefs: React.FC<{ prefix?: string }> = ({
  prefix = "wc22",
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
      <feGaussianBlur stdDeviation="7" result="b1" />
      <feGaussianBlur stdDeviation="16" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <radialGradient id={`${prefix}-lamp-cone`} cx="50%" cy="10%" r="85%">
      <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.46" />
      <stop offset="52%" stopColor="#F59E0B" stopOpacity="0.16" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>

    <linearGradient id={`${prefix}-night-sky`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#091124" />
      <stop offset="100%" stopColor="#1B2B4B" />
    </linearGradient>

    <linearGradient id={`${prefix}-wood-table`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#8B5E42" />
      <stop offset="100%" stopColor="#5C3A28" />
    </linearGradient>

    <linearGradient id={`${prefix}-coffee-liquid`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#7C4328" />
      <stop offset="100%" stopColor="#3B1D12" />
    </linearGradient>

    <radialGradient id={`${prefix}-globe-grad`} cx="35%" cy="30%" r="72%">
      <stop offset="0%" stopColor="#1E3A5F" />
      <stop offset="60%" stopColor="#0F223D" />
      <stop offset="100%" stopColor="#091326" />
    </radialGradient>
  </defs>
);

export const CoffeeMakerSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  fillLevel?: number; // 0 = vacía, 1 = llena
  frame?: number;
  prefix?: string;
  highlightEmpty?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  fillLevel = 0.78,
  frame = 0,
  prefix = "wc22",
  highlightEmpty = false,
}) => {
  const clamped = Math.max(0, Math.min(1, fillLevel));
  const liquidHeight = Math.round(clamped * 78);
  const liquidY = 178 - liquidHeight;
  const steamOffset = (frame * 1.4) % 44;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Vapor caliente si queda café */}
      {clamped > 0.12 ? (
        <g opacity={0.62}>
          {[0, 1, 2].map((i) => {
            const dy = (steamOffset + i * 15) % 44;
            const alpha = Math.sin((dy / 44) * Math.PI);
            const sx = 68 + i * 24;
            return (
              <path
                key={i}
                d={`M ${sx} ${72 - dy} Q ${sx - 8} ${56 - dy} ${sx + 4} ${42 - dy}`}
                stroke="#FDE68A"
                strokeWidth={4.5}
                strokeLinecap="round"
                fill="none"
                opacity={alpha * 0.75}
              />
            );
          })}
        </g>
      ) : null}

      {/* Cuerpo trasero de la cafetera vintage */}
      <rect
        x={0}
        y={16}
        width={62}
        height={186}
        rx={12}
        fill="#E2E8F0"
        stroke="#475569"
        strokeWidth={4}
      />
      {/* Tapa superior del filtro */}
      <rect
        x={0}
        y={12}
        width={156}
        height={42}
        rx={12}
        fill="#334155"
        stroke="#64748B"
        strokeWidth={4}
      />
      <rect x={16} y={54} width={124} height={20} rx={6} fill="#1E293B" />

      {/* Placa calentadora inferior */}
      <rect
        x={0}
        y={184}
        width={162}
        height={24}
        rx={10}
        fill="#1E293B"
        stroke="#475569"
        strokeWidth={4}
      />
      {/* Botón indicador encendido */}
      <circle
        cx={24}
        cy={196}
        r={5.5}
        fill={highlightEmpty ? WEBCAM_STAGE_PALETTE.coral : WEBCAM_STAGE_PALETTE.amber}
        filter={
          highlightEmpty
            ? `url(#${prefix}-coral-glow)`
            : `url(#${prefix}-amber-glow)`
        }
      />

      {/* Asa de la jarra */}
      <path
        d="M 142 104 C 174 104 174 162 142 162"
        stroke="#1E293B"
        strokeWidth={11}
        strokeLinecap="round"
        fill="none"
      />

      {/* Jarra de vidrio */}
      <path
        d="M 52 94 L 142 94 L 148 172 Q 148 184 134 184 L 60 184 Q 46 184 46 172 Z"
        fill="rgba(226, 232, 240, 0.22)"
        stroke={highlightEmpty ? WEBCAM_STAGE_PALETTE.coral : "#CBD5E1"}
        strokeWidth={highlightEmpty ? 5 : 4}
        filter={highlightEmpty ? `url(#${prefix}-coral-glow)` : undefined}
      />

      {/* Café dentro de la jarra */}
      {liquidHeight > 2 ? (
        <path
          d={`M 50 ${liquidY} L 144 ${liquidY} L 147 172 Q 147 182 134 182 L 60 182 Q 47 182 47 172 Z`}
          fill={`url(#${prefix}-coffee-liquid)`}
        />
      ) : null}

      {/* Reflejo de vidrio */}
      <line
        x1={62}
        y1={106}
        x2={58}
        y2={166}
        stroke="rgba(255,255,255,0.45)"
        strokeWidth={5}
        strokeLinecap="round"
      />

      {/* Banda metálica de la jarra */}
      <rect x={48} y={90} width={98} height={14} rx={5} fill="#1E293B" />
    </g>
  );
};

export const VintageWebcamTripodSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame?: number;
  prefix?: string;
  facingLeft?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  frame = 0,
  prefix = "wc22",
  facingLeft = false,
}) => {
  const ledBlink = 0.55 + Math.sin(frame * 0.2) * 0.45;
  const flip = facingLeft ? -1 : 1;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flip}, ${scale})`}>
      {/* Trípode metálico pequeño */}
      <line x1={0} y1={42} x2={-36} y2={118} stroke="#64748B" strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={42} x2={36} y2={118} stroke="#64748B" strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={42} x2={0} y2={114} stroke="#94A3B8" strokeWidth={7} strokeLinecap="round" />
      <rect x={-14} y={30} width={28} height={16} rx={5} fill="#334155" />

      {/* Cuerpo cuadrado de la cámara CCD vintage (1991) */}
      <rect
        x={-48}
        y={-28}
        width={92}
        height={60}
        rx={10}
        fill="#CBD5E1"
        stroke="#475569"
        strokeWidth={4}
      />
      <rect x={-48} y={-28} width={92} height={16} rx={8} fill="#94A3B8" />

      {/* Lente cilíndrico apuntando al frente */}
      <rect
        x={42}
        y={-18}
        width={28}
        height={40}
        rx={6}
        fill="#1E293B"
        stroke="#475569"
        strokeWidth={3}
      />
      <ellipse
        cx={70}
        cy={2}
        rx={6}
        ry={16}
        fill="#0EA5E9"
        stroke="#38BDF8"
        strokeWidth={2.5}
        filter={`url(#${prefix}-cyan-glow)`}
      />

      {/* LED indicador de transmisión */}
      <circle
        cx={-26}
        cy={4}
        r={5.5}
        fill={WEBCAM_STAGE_PALETTE.mint}
        opacity={ledBlink}
        filter={`url(#${prefix}-mint-glow)`}
      />
      <rect x={-12} y={-2} width={36} height={12} rx={4} fill="#334155" />
    </g>
  );
};

export const MinimalScientistSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  shirtColor?: string;
  holdingMug?: boolean;
  sad?: boolean;
  flipX?: boolean;
  frame?: number;
}> = ({
  x,
  y,
  scale = 1,
  shirtColor = "#3B82F6",
  holdingMug = false,
  sad = false,
  flipX = false,
  frame = 0,
}) => {
  const breathe = Math.sin(frame * 0.09) * 2;
  const dir = flipX ? -1 : 1;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * dir}, ${scale})`}>
      {/* Piernas */}
      <line x1={-12} y1={52} x2={-14} y2={98} stroke="#1E293B" strokeWidth={12} strokeLinecap="round" />
      <line x1={12} y1={52} x2={14} y2={98} stroke="#1E293B" strokeWidth={12} strokeLinecap="round" />

      {/* Torso */}
      <g transform={`translate(0, ${breathe})`}>
        <path
          d="M -24 56 L -20 4 Q -20 -12 0 -12 Q 20 -12 20 4 L 24 56 Z"
          fill={shirtColor}
          stroke="rgba(15,23,42,0.4)"
          strokeWidth={3}
        />

        {/* Brazo sosteniendo taza vacía opcional */}
        {holdingMug ? (
          <g>
            <path
              d="M 14 14 Q 34 22 48 16"
              stroke={shirtColor}
              strokeWidth={13}
              strokeLinecap="round"
              fill="none"
            />
            {/* Taza blanca vacía */}
            <rect
              x={44}
              y={2}
              width={20}
              height={22}
              rx={4}
              fill="#F8FAFC"
              stroke="#475569"
              strokeWidth={2.5}
            />
            <path
              d="M 64 7 C 71 7 71 19 64 19"
              stroke="#475569"
              strokeWidth={2.5}
              fill="none"
            />
          </g>
        ) : null}

        {/* Cabeza */}
        <circle cx={0} cy={-34} r={22} fill="#FDE6D2" />
        {/* Cabello */}
        <path
          d="M -22 -38 Q -16 -60 4 -58 Q 22 -56 22 -36 Q 10 -46 -6 -44 Z"
          fill="#475569"
        />
        {/* Ojo y expresión */}
        <circle cx={9} cy={-34} r={2.6} fill="#0F172A" />
        {sad ? (
          <path
            d="M 4 -22 Q 10 -27 16 -22"
            stroke="#DC2626"
            strokeWidth={2.5}
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <path
            d="M 5 -24 Q 10 -20 15 -24"
            stroke="#9A3412"
            strokeWidth={2.4}
            strokeLinecap="round"
            fill="none"
          />
        )}
      </g>
    </g>
  );
};

export const MiniCrtDeskSvg: React.FC<{
  x: number;
  y: number;
  showCoffeeFeed?: boolean;
  feedFlash?: number;
  prefix?: string;
}> = ({
  x,
  y,
  showCoffeeFeed = false,
  feedFlash = 0,
  prefix = "wc22",
}) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Escritorio */}
    <rect x={0} y={76} width={156} height={14} rx={4} fill="#7C533D" />
    <rect x={12} y={90} width={12} height={54} fill="#4A2E20" />
    <rect x={132} y={90} width={12} height={54} fill="#4A2E20" />

    {/* Monitor CRT */}
    <rect x={34} y={6} width={96} height={68} rx={10} fill="#CBD5E1" stroke="#475569" strokeWidth={3} />
    <rect
      x={44}
      y={15}
      width={76}
      height={46}
      rx={6}
      fill={showCoffeeFeed ? "#E2E8F0" : "#1E293B"}
      filter={showCoffeeFeed ? `url(#${prefix}-mint-glow)` : undefined}
    />

    {showCoffeeFeed ? (
      <g>
        {/* Mini ventanita B&N mostrando la cafetera */}
        <rect x={54} y={20} width={56} height={36} rx={3} fill="#CBD5E1" stroke="#0F172A" strokeWidth={2} />
        <rect x={70} y={28} width={22} height={22} rx={3} fill="#94A3B8" stroke="#1E293B" strokeWidth={1.5} />
        <rect x={72} y={37} width={18} height={12} fill="#0F172A" />
        {feedFlash > 0 ? (
          <rect
            x={44}
            y={15}
            width={76}
            height={46}
            rx={6}
            fill="#34D399"
            opacity={feedFlash * 0.55}
          />
        ) : null}
      </g>
    ) : (
      <g>
        <line x1={52} y1={28} x2={98} y2={28} stroke="#38BDF8" strokeWidth={3} strokeLinecap="round" />
        <line x1={52} y1={38} x2={86} y2={38} stroke="#64748B" strokeWidth={3} strokeLinecap="round" />
        <line x1={52} y1={48} x2={106} y2={48} stroke="#64748B" strokeWidth={3} strokeLinecap="round" />
      </g>
    )}
  </g>
);

export const CambridgeThreeFloorBuildingSvg: React.FC<{
  prefix?: string;
  frame?: number;
  coffeeFill?: number;
  showCoffeeFeeds?: boolean;
  feedFlash?: number;
  showCameraOnTable?: boolean;
  highlightEmpty?: boolean;
}> = ({
  prefix = "wc22",
  frame = 0,
  coffeeFill = 0.76,
  showCoffeeFeeds = false,
  feedFlash = 0,
  showCameraOnTable = false,
  highlightEmpty = false,
}) => (
  <g>
    {/* Fondo nocturno exterior */}
    <rect width={1080} height={1100} fill="#0F172A" />

    {/* Tejado triangular británico sutil */}
    <polygon
      points="44,126 540,46 1036,126"
      fill="#3B2426"
      stroke="#64748B"
      strokeWidth={6}
    />
    <text
      x={540}
      y={108}
      textAnchor="middle"
      fill="#FDE68A"
      fontFamily={BLUEPRINT_FONTS.sans}
      fontSize={22}
      fontWeight={900}
      letterSpacing="0.08em"
    >
      UNIVERSITY OF CAMBRIDGE • COMPUTER LAB
    </text>

    {/* Estructura exterior del edificio de 3 pisos */}
    <rect
      x={56}
      y={126}
      width={968}
      height={846}
      rx={18}
      fill="#1E293B"
      stroke="#64748B"
      strokeWidth={10}
    />

    {/* PISO 3 (y: 136 - 404) */}
    <rect x={66} y={136} width={948} height={268} fill="#262238" />
    {/* Lámpara cálida Piso 3 */}
    <ellipse cx={450} cy={270} rx={240} ry={140} fill={`url(#${prefix}-lamp-cone)`} />
    <text x={224} y={172} fill="#94A3B8" fontFamily={BLUEPRINT_FONTS.mono} fontSize={20} fontWeight={800}>
      PISO 3 • OFICINAS
    </text>
    <MiniCrtDeskSvg x={256} y={248} showCoffeeFeed={showCoffeeFeeds} feedFlash={feedFlash} prefix={prefix} />
    <MiniCrtDeskSvg x={548} y={248} showCoffeeFeed={showCoffeeFeeds} feedFlash={feedFlash} prefix={prefix} />
    <MiniCrtDeskSvg x={776} y={248} showCoffeeFeed={showCoffeeFeeds} feedFlash={feedFlash} prefix={prefix} />

    {/* Divisoria Piso 3 / Piso 2 */}
    <rect x={66} y={404} width={948} height={18} fill="#475569" />

    {/* PISO 2 (y: 422 - 686) */}
    <rect x={66} y={422} width={948} height={264} fill="#2A253D" />
    <ellipse cx={640} cy={550} rx={240} ry={140} fill={`url(#${prefix}-lamp-cone)`} />
    <text x={224} y={458} fill="#94A3B8" fontFamily={BLUEPRINT_FONTS.mono} fontSize={20} fontWeight={800}>
      PISO 2 • LABORATORIO
    </text>
    <MiniCrtDeskSvg x={274} y={530} showCoffeeFeed={showCoffeeFeeds} feedFlash={feedFlash} prefix={prefix} />
    <MiniCrtDeskSvg x={596} y={530} showCoffeeFeed={showCoffeeFeeds} feedFlash={feedFlash} prefix={prefix} />

    {/* Divisoria Piso 2 / Planta Baja */}
    <rect x={66} y={686} width={948} height={18} fill="#475569" />

    {/* PLANTA BAJA: Trojan Room con la cafetera (y: 704 - 962) */}
    <rect x={66} y={704} width={948} height={258} fill="#31293B" />
    <ellipse cx={660} cy={835} rx={260} ry={150} fill={`url(#${prefix}-lamp-cone)`} />
    <text x={224} y={740} fill="#FDE68A" fontFamily={BLUEPRINT_FONTS.mono} fontSize={20} fontWeight={800}>
      PLANTA BAJA • TROJAN ROOM
    </text>

    {/* Escalera en corte transversal a la izquierda conectando los 3 pisos */}
    <g>
      <rect x={76} y={190} width={130} height={762} fill="rgba(15, 23, 42, 0.45)" rx={8} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((s) => {
        const yStep = 236 + s * 60;
        const xStep = s % 2 === 0 ? 86 : 122;
        return (
          <rect
            key={s}
            x={xStep}
            y={yStep}
            width={74}
            height={12}
            rx={4}
            fill="#64748B"
          />
        );
      })}
    </g>

    {/* Mesa de madera de la salita de descanso */}
    <rect x={510} y={874} width={356} height={20} rx={6} fill={`url(#${prefix}-wood-table)`} />
    <rect x={534} y={894} width={16} height={68} fill="#4A2E20" />
    <rect x={826} y={894} width={16} height={68} fill="#4A2E20" />

    {/* La única cafetera en la planta baja */}
    <CoffeeMakerSvg
      x={636}
      y={748}
      scale={0.62}
      fillLevel={coffeeFill}
      frame={frame}
      prefix={prefix}
      highlightEmpty={highlightEmpty}
    />

    {/* Webcam opcional apuntando a la cafetera */}
    {showCameraOnTable ? (
      <VintageWebcamTripodSvg
        x={566}
        y={822}
        scale={0.44}
        frame={frame}
        prefix={prefix}
      />
    ) : null}
  </g>
);
