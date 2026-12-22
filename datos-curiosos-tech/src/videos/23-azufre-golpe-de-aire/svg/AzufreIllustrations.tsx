import React from "react";
import { AZUFRE_PALETTE } from "../components/CrossSectionStage";

/**
 * Fondo arquitectónico en corte transversal de un living argentino de noche:
 * pared cálida, piso de madera, lámpara de pie con halo ámbar, ventana nocturna
 * con corriente fría cian y sillón acogedor.
 */
export const LivingCrossSectionBackdrop: React.FC<{
  coldDraftOpacity?: number;
  windPhase?: number;
  warmLampIntensity?: number;
}> = ({ coldDraftOpacity = 0.75, windPhase = 0, warmLampIntensity = 1 }) => {
  return (
    <svg
      width={992}
      height={1100}
      viewBox="0 0 992 1100"
      fill="none"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <radialGradient id="lampGlow" cx="50%" cy="40%" r="55%">
          <stop
            offset="0%"
            stopColor="#FBBF24"
            stopOpacity={0.34 * warmLampIntensity}
          />
          <stop
            offset="55%"
            stopColor="#F59E0B"
            stopOpacity={0.11 * warmLampIntensity}
          />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B1324" />
          <stop offset="100%" stopColor="#162847" />
        </linearGradient>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#262840" />
          <stop offset="100%" stopColor="#1E2034" />
        </linearGradient>
        <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B2B2E" />
          <stop offset="100%" stopColor="#231A1F" />
        </linearGradient>
      </defs>

      {/* Marco exterior de corte transversal (muros y losa) */}
      <rect x={0} y={0} width={992} height={1100} fill="#121829" />

      {/* Interior del living */}
      <rect x={38} y={38} width={916} height={822} rx={18} fill="url(#wallGrad)" />
      {/* Zócalo y piso en corte transversal */}
      <rect x={38} y={842} width={916} height={22} fill="#4A3639" />
      <rect x={38} y={864} width={916} height={198} fill="url(#floorGrad)" />

      {/* Patrón sutil de tablas de madera en el corte del piso */}
      <line x1={38} y1={912} x2={954} y2={912} stroke="#4C3538" strokeWidth={2} opacity={0.5} />
      <line x1={38} y1={966} x2={954} y2={966} stroke="#4C3538" strokeWidth={2} opacity={0.4} />
      <line x1={38} y1={1020} x2={954} y2={1020} stroke="#4C3538" strokeWidth={2} opacity={0.35} />

      {/* Ladrillos sutiles en el borde izquierdo de corte arquitectónico */}
      <rect x={10} y={140} width={18} height={64} rx={4} fill="#2B354C" />
      <rect x={10} y={224} width={18} height={64} rx={4} fill="#2B354C" />
      <rect x={10} y={640} width={18} height={64} rx={4} fill="#2B354C" />
      <rect x={10} y={724} width={18} height={64} rx={4} fill="#2B354C" />

      {/* Ventana nocturna a la izquierda (entreabierta dejando pasar aire frío) */}
      <g transform="translate(86, 136)">
        <rect
          x={0}
          y={0}
          width={230}
          height={310}
          rx={16}
          fill="url(#nightSky)"
          stroke="#475569"
          strokeWidth={10}
        />
        {/* Luna creciente y estrellas */}
        <circle cx={68} cy={72} r={24} fill="#FDE68A" opacity={0.9} />
        <circle cx={78} cy={66} r={20} fill="#0F1C36" />
        <circle cx={154} cy={58} r={3.5} fill="#E2E8F0" opacity={0.8} />
        <circle cx={182} cy={104} r={2.5} fill="#E2E8F0" opacity={0.7} />
        <circle cx={130} cy={128} r={2.5} fill="#BAE6FD" opacity={0.8} />
        {/* Hoja de ventana entreabierta */}
        <line x1={115} y1={0} x2={115} y2={310} stroke="#475569" strokeWidth={7} />
        <line x1={0} y1={155} x2={230} y2={155} stroke="#475569" strokeWidth={7} />
        {/* Rendija luminosa fría */}
        <rect
          x={216}
          y={12}
          width={10}
          height={286}
          rx={5}
          fill={AZUFRE_PALETTE.cyanCold}
          opacity={0.7 * coldDraftOpacity}
        />
      </g>

      {/* Corrientes de aire frío entrando desde la ventana */}
      {coldDraftOpacity > 0.02 ? (
        <g
          opacity={coldDraftOpacity}
          style={{
            filter: `drop-shadow(0 0 12px ${AZUFRE_PALETTE.cyanCold})`,
          }}
        >
          {[0, 1, 2].map((idx) => {
            const yBase = 230 + idx * 62;
            const shift = ((windPhase * 28 + idx * 55) % 140) - 20;
            return (
              <path
                key={idx}
                d={`M ${260 + shift * 0.4} ${yBase} Q ${350 + shift * 0.5} ${yBase - 24} ${430 + shift * 0.6} ${yBase + 16} T ${565 + shift * 0.5} ${yBase + 40}`}
                stroke={AZUFRE_PALETTE.cyanCold}
                strokeWidth={idx === 1 ? 6 : 4}
                strokeLinecap="round"
                fill="none"
                opacity={0.62 - idx * 0.12}
                strokeDasharray="18 14"
              />
            );
          })}
        </g>
      ) : null}

      {/* Lámpara de pie cálida a la derecha */}
      <g transform="translate(768, 178)">
        <circle cx={42} cy={120} r={270} fill="url(#lampGlow)" />
        {/* Poste y base */}
        <rect x={37} y={96} width={10} height={572} rx={5} fill="#475569" />
        <ellipse cx={42} cy={668} rx={56} ry={14} fill="#334155" />
        {/* Pantalla cálida */}
        <path
          d="M 4 12 L 80 12 L 104 102 L -20 102 Z"
          fill="#F59E0B"
          stroke="#FDE68A"
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <ellipse cx={42} cy={102} rx={60} ry={12} fill="#FEF3C7" opacity={0.85} />
      </g>

      {/* Sillón minimalista cálido + mesita con mate argentino */}
      <g transform="translate(110, 610)">
        {/* Respaldo y cuerpo del sillón */}
        <rect x={0} y={40} width={520} height={190} rx={36} fill="#3B425E" />
        <rect x={28} y={120} width={464} height={110} rx={28} fill="#4B5578" />
        {/* Apoyabrazos redondeados */}
        <rect x={-18} y={92} width={66} height={144} rx={28} fill="#333A54" />
        <rect x={472} y={92} width={66} height={144} rx={28} fill="#333A54" />
        {/* Patitas de madera */}
        <rect x={16} y={228} width={18} height={26} rx={6} fill="#784C3A" />
        <rect x={486} y={228} width={18} height={26} rx={6} fill="#784C3A" />
      </g>

      {/* Mesita auxiliar con mate y bombilla (guiño argentino sutil) */}
      <g transform="translate(690, 720)">
        <rect x={0} y={46} width={136} height={16} rx={8} fill="#784C3A" />
        <rect x={22} y={62} width={12} height={82} rx={4} fill="#5C382A" />
        <rect x={102} y={62} width={12} height={82} rx={4} fill="#5C382A" />
        {/* Mate */}
        <path
          d="M 48 14 C 44 26 48 46 66 46 C 84 46 88 26 84 14 Z"
          fill="#9A5B37"
          stroke="#D99B66"
          strokeWidth={3}
        />
        <rect x={51} y={10} width={30} height={7} rx={3} fill="#CBD5E1" />
        {/* Bombilla */}
        <line x1={74} y1={12} x2={92} y2={-14} stroke="#E2E8F0" strokeWidth={4} strokeLinecap="round" />
      </g>
    </svg>
  );
};

/**
 * Barrita de azufre amarilla brillante (#FBBF24) con glow suave.
 * Soporta estado intacto o quebrado en dos piezas con destello.
 */
export const SulfurBarSvg: React.FC<{
  splitProgress?: number; // 0 = intacta, 1 = partida en dos
  width?: number;
  height?: number;
  showCracks?: number; // 0 a 1 para grietas internas antes de partirse
}> = ({ splitProgress = 0, width = 260, height = 90, showCracks = 0 }) => {
  const gap = splitProgress * 28;
  const leftRot = -splitProgress * 14;
  const rightRot = splitProgress * 16;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 260 90"
      fill="none"
      style={{
        overflow: "visible",
        filter: `drop-shadow(0 0 18px rgba(251, 191, 36, 0.72)) drop-shadow(0 8px 16px rgba(0, 0, 0, 0.45))`,
      }}
    >
      <defs>
        <linearGradient id="sulfurCyl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Mitad izquierda */}
      <g transform={`translate(${-gap}, 0) rotate(${leftRot} 126 45)`}>
        <path
          d="M 24 20 L 128 20 L 120 42 L 130 56 L 122 70 L 24 70 C 12 70 6 58 6 45 C 6 32 12 20 24 20 Z"
          fill="url(#sulfurCyl)"
          stroke="#FFFBEB"
          strokeWidth={3}
          strokeLinejoin="round"
        />
        {/* Brillo especular superior */}
        <line
          x1={26}
          y1={30}
          x2={112}
          y2={30}
          stroke="#FFFBEB"
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.7}
        />
      </g>

      {/* Mitad derecha */}
      <g transform={`translate(${gap}, 0) rotate(${rightRot} 134 45)`}>
        <path
          d="M 128 20 L 236 20 C 248 20 254 32 254 45 C 254 58 248 70 236 70 L 122 70 L 130 56 L 120 42 Z"
          fill="url(#sulfurCyl)"
          stroke="#FFFBEB"
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <line
          x1={142}
          y1={30}
          x2={232}
          y2={30}
          stroke="#FFFBEB"
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.7}
        />
      </g>

      {/* Grietas antes de separarse */}
      {showCracks > 0.02 && splitProgress < 0.15 ? (
        <path
          d="M 122 70 L 130 56 L 120 42 L 128 20"
          stroke="#78350F"
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={showCracks}
        />
      ) : null}

      {/* Chispas amarillas en el momento de quiebre */}
      {splitProgress > 0.08 ? (
        <g opacity={Math.max(0, 1 - splitProgress * 0.55)}>
          <line x1={130} y1={14} x2={130} y2={-10} stroke="#FEF08A" strokeWidth={5} strokeLinecap="round" />
          <line x1={110} y1={18} x2={94} y2={2} stroke="#FBBF24" strokeWidth={4} strokeLinecap="round" />
          <line x1={150} y1={18} x2={166} y2={2} stroke="#FBBF24" strokeWidth={4} strokeLinecap="round" />
          <line x1={130} y1={76} x2={130} y2={98} stroke="#FEF08A" strokeWidth={5} strokeLinecap="round" />
        </g>
      ) : null}
    </svg>
  );
};

/**
 * Personaje minimalista redondeado con expresión configurable:
 * - "pain": agarrándose el cuello con molestia y aura coral
 * - "surprised": mirando sorprendido el "¡CRAC!"
 * - "relaxed": sonriendo relajado con aura verde menta
 */
export const RoundedCharacterSvg: React.FC<{
  mood: "pain" | "surprised" | "relaxed";
  neckGlowColor?: string;
  neckGlowOpacity?: number;
}> = ({ mood, neckGlowColor = AZUFRE_PALETTE.coralHeat, neckGlowOpacity = 0.85 }) => {
  return (
    <svg
      width={380}
      height={460}
      viewBox="0 0 380 460"
      fill="none"
      style={{ overflow: "visible" }}
    >
      <defs>
        <radialGradient id="neckAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={neckGlowColor} stopOpacity={0.78 * neckGlowOpacity} />
          <stop offset="60%" stopColor={neckGlowColor} stopOpacity={0.26 * neckGlowOpacity} />
          <stop offset="100%" stopColor={neckGlowColor} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Halo de tensión o alivio en la zona del cuello / trapecio */}
      <circle cx={218} cy={224} r={78} fill="url(#neckAura)" />

      {/* Torso / buzo redondeado */}
      <path
        d="M 90 420 C 92 310 120 250 190 250 C 260 250 288 310 290 420 Z"
        fill="#3B82F6"
        stroke="#1E293B"
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* Cuello del buzo */}
      <ellipse cx={190} cy={252} rx={44} ry={16} fill="#2563EB" stroke="#1E293B" strokeWidth={5} />

      {/* Cuello */}
      <rect
        x={168}
        y={202}
        width={44}
        height={56}
        rx={18}
        fill="#FBD5B5"
        stroke="#1E293B"
        strokeWidth={5}
      />

      {/* Cabeza redondeada */}
      <circle
        cx={190}
        cy={138}
        r={76}
        fill="#FBD5B5"
        stroke="#1E293B"
        strokeWidth={6}
      />
      {/* Pelo minimalista */}
      <path
        d="M 116 128 C 116 74 150 54 196 56 C 242 58 266 82 266 126 C 248 102 222 94 190 94 C 158 94 134 104 116 128 Z"
        fill="#1E293B"
      />
      {/* Orejas */}
      <circle cx={114} cy={144} r={14} fill="#F3BD92" stroke="#1E293B" strokeWidth={5} />
      <circle cx={266} cy={144} r={14} fill="#F3BD92" stroke="#1E293B" strokeWidth={5} />

      {/* Mejillas */}
      <ellipse cx={146} cy={162} rx={12} ry={7} fill="#FDA4AF" opacity={0.65} />
      <ellipse cx={234} cy={162} rx={12} ry={7} fill="#FDA4AF" opacity={0.65} />

      {/* Expresión facial */}
      {mood === "pain" ? (
        <g>
          {/* Ojos apretados > < */}
          <path d="M 152 136 L 170 144 L 152 152" stroke="#1E293B" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 228 136 L 210 144 L 228 152" stroke="#1E293B" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          {/* Boca tensa */}
          <path d="M 168 178 Q 190 166 212 178" stroke="#1E293B" strokeWidth={6} strokeLinecap="round" fill="none" />
          {/* Mano agarrándose el cuello */}
          <path
            d="M 278 320 C 314 294 316 244 248 228"
            stroke="#3B82F6"
            strokeWidth={34}
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={238} cy={226} r={22} fill="#FBD5B5" stroke="#1E293B" strokeWidth={5} />
          {/* Líneas de molestia */}
          <path d="M 274 196 L 296 184 M 280 218 L 306 218 M 274 240 L 296 250" stroke={AZUFRE_PALETTE.coralHeat} strokeWidth={5} strokeLinecap="round" />
        </g>
      ) : mood === "surprised" ? (
        <g>
          <circle cx={162} cy={142} r={8} fill="#1E293B" />
          <circle cx={218} cy={142} r={8} fill="#1E293B" />
          <path d="M 150 124 Q 162 116 174 124" stroke="#1E293B" strokeWidth={5} strokeLinecap="round" fill="none" />
          <path d="M 206 124 Q 218 116 230 124" stroke="#1E293B" strokeWidth={5} strokeLinecap="round" fill="none" />
          <circle cx={190} cy={176} r={11} fill="#1E293B" />
        </g>
      ) : (
        <g>
          {/* Ojos sonrientes felices */}
          <path d="M 150 144 Q 162 132 174 144" stroke="#1E293B" strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d="M 206 144 Q 218 132 230 144" stroke="#1E293B" strokeWidth={6} strokeLinecap="round" fill="none" />
          {/* Sonrisa relajada */}
          <path d="M 164 170 Q 190 194 216 170" stroke="#1E293B" strokeWidth={6} strokeLinecap="round" fill="none" />
        </g>
      )}
    </svg>
  );
};
