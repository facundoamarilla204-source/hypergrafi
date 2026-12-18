import React from "react";
import { BLUEPRINT_FONTS, FRIENDLY_COLORS } from "../../../theme/tokens";

/**
 * 1. Antena / columna de seguridad de salida de tienda.
 */
export const SecurityTowerSvg: React.FC<{
  width?: number;
  alarmActive?: boolean;
  flashPulse?: number; // 0..1
  roleLabel?: string;
  accentColor?: string;
}> = ({
  width = 110,
  alarmActive = false,
  flashPulse = 0,
  roleLabel,
  accentColor = FRIENDLY_COLORS.skyBlue,
}) => {
  const height = Math.round(width * 2.75);
  const topLightColor = alarmActive
    ? FRIENDLY_COLORS.coral
    : accentColor;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 110 302"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra en el piso */}
      <ellipse cx={55} cy={292} rx={44} ry={8} fill="rgba(15, 23, 42, 0.22)" />

      {/* Halo de alarma superior cuando suena */}
      {alarmActive ? (
        <circle
          cx={55}
          cy={26}
          r={24 + flashPulse * 20}
          fill={FRIENDLY_COLORS.coral}
          opacity={0.22 + flashPulse * 0.35}
        />
      ) : null}

      {/* Cuerpo principal redondeado */}
      <rect
        x={18}
        y={14}
        width={74}
        height={258}
        rx={24}
        fill={alarmActive ? "#FEF2F2" : "#F8FAFC"}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={6}
      />

      {/* Marco interno translúcido (panel de la antena) */}
      <rect
        x={30}
        y={52}
        width={50}
        height={196}
        rx={14}
        fill={alarmActive ? "#FEE2E2" : "#E2E8F0"}
        stroke={alarmActive ? FRIENDLY_COLORS.coral : "#94A3B8"}
        strokeWidth={4}
      />

      {/* Bobina interna estilizada */}
      <rect
        x={40}
        y={70}
        width={30}
        height={160}
        rx={10}
        fill="none"
        stroke={alarmActive ? FRIENDLY_COLORS.coral : accentColor}
        strokeWidth={4}
        strokeDasharray="10 8"
        opacity={0.75}
      />

      {/* Luz indicadora superior */}
      <rect
        x={32}
        y={22}
        width={46}
        height={18}
        rx={9}
        fill={topLightColor}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={4}
      />

      {/* Base de apoyo */}
      <rect
        x={10}
        y={266}
        width={90}
        height={24}
        rx={10}
        fill="#475569"
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={5}
      />

      {roleLabel ? (
        <g transform="translate(55, 294)">
          <rect
            x={-48}
            y={6}
            width={96}
            height={28}
            rx={14}
            fill={FRIENDLY_COLORS.textNavy}
          />
          <text
            x={0}
            y={25}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={16}
            fontWeight={900}
          >
            {roleLabel}
          </text>
        </g>
      ) : null}
    </svg>
  );
};

/**
 * 2. Personaje amigable saliendo de la tienda con bolsa y ticket "Pagado".
 */
export const FriendlyShopperSvg: React.FC<{
  width?: number;
  mood?: "happy" | "surprised";
  walkPhase?: number;
  showSleeveTag?: boolean;
}> = ({
  width = 210,
  mood = "happy",
  walkPhase = 0,
  showSleeveTag = true,
}) => {
  const height = Math.round(width * 1.45);
  const legSwing = Math.sin(walkPhase) * 9;
  const armSwing = Math.cos(walkPhase) * 6;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 210 305"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra en el piso */}
      <ellipse cx={102} cy={292} rx={58} ry={10} fill="rgba(15, 23, 42, 0.25)" />

      {/* Piernas */}
      <path
        d={`M 84 218 L ${74 + legSwing} 280`}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={18}
        strokeLinecap="round"
      />
      <path
        d={`M 118 218 L ${128 - legSwing} 280`}
        stroke="#334155"
        strokeWidth={18}
        strokeLinecap="round"
      />
      {/* Zapatillas */}
      <ellipse cx={72 + legSwing} cy={284} rx={16} ry={9} fill={FRIENDLY_COLORS.coral} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={4} />
      <ellipse cx={130 - legSwing} cy={284} rx={16} ry={9} fill={FRIENDLY_COLORS.coral} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={4} />

      {/* Torso (remera azul amigable) */}
      <rect
        x={58}
        y={114}
        width={86}
        height={110}
        rx={34}
        fill={FRIENDLY_COLORS.skyBlue}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={6}
      />

      {/* Brazo izquierdo (sostiene la bolsa de compras) */}
      <path
        d={`M 62 136 Q 36 164 ${44 + armSwing} 194`}
        stroke={FRIENDLY_COLORS.skyBlue}
        strokeWidth={22}
        strokeLinecap="round"
      />
      <path
        d={`M 62 136 Q 36 164 ${44 + armSwing} 194`}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />
      {/* Mano izquierda */}
      <circle
        cx={44 + armSwing}
        cy={196}
        r={11}
        fill={FRIENDLY_COLORS.skinBase}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={4.5}
      />

      {/* Bolsa de tienda colgando de la mano */}
      <g transform={`translate(${12 + armSwing}, 200)`}>
        <path
          d="M 18 6 C 18 -10 46 -10 46 6"
          stroke={FRIENDLY_COLORS.textNavy}
          strokeWidth={4.5}
          fill="none"
        />
        <rect
          x={4}
          y={6}
          width={58}
          height={64}
          rx={12}
          fill={FRIENDLY_COLORS.yellow}
          stroke={FRIENDLY_COLORS.textNavy}
          strokeWidth={5}
        />
        {/* Ticket blanco asomando */}
        <rect
          x={20}
          y={-8}
          width={28}
          height={20}
          rx={4}
          fill="#FFFFFF"
          stroke={FRIENDLY_COLORS.textNavy}
          strokeWidth={3.5}
        />
        <line x1={26} y1={-1} x2={42} y2={-1} stroke="#64748B" strokeWidth={2.5} strokeLinecap="round" />
        <line x1={26} y1={5} x2={38} y2={5} stroke="#10B981" strokeWidth={2.5} strokeLinecap="round" />
        {/* Check verde en la bolsa */}
        <circle cx={33} cy={38} r={14} fill={FRIENDLY_COLORS.mint} />
        <path
          d="M 27 38 L 31.5 42.5 L 40 33.5"
          stroke="#FFFFFF"
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Brazo derecho (donde cuelga el broche gris olvidado) */}
      <path
        d={`M 140 136 Q 168 160 ${158 - armSwing} 190`}
        stroke={FRIENDLY_COLORS.skyBlue}
        strokeWidth={22}
        strokeLinecap="round"
      />
      <path
        d={`M 140 136 Q 168 160 ${158 - armSwing} 190`}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />
      <circle
        cx={158 - armSwing}
        cy={193}
        r={11}
        fill={FRIENDLY_COLORS.skinBase}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={4.5}
      />

      {/* Broche gris de seguridad colgado en la manga derecha */}
      {showSleeveTag ? (
        <g transform={`translate(${156 - armSwing}, 162) rotate(18)`}>
          <rect
            x={0}
            y={0}
            width={28}
            height={14}
            rx={6}
            fill="#94A3B8"
            stroke={FRIENDLY_COLORS.textNavy}
            strokeWidth={3.5}
          />
          <circle cx={7} cy={7} r={3.5} fill={FRIENDLY_COLORS.coral} />
        </g>
      ) : null}

      {/* Cabeza redonda amigable */}
      <circle
        cx={101}
        cy={66}
        r={44}
        fill={FRIENDLY_COLORS.skinBase}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={6}
      />
      {/* Pelo redondeado */}
      <path
        d="M 60 56 C 62 24 140 20 144 56 C 130 42 78 40 60 56 Z"
        fill={FRIENDLY_COLORS.hairDark}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={5}
        strokeLinejoin="round"
      />

      {/* Mejillas */}
      <circle cx={76} cy={74} r={6} fill={FRIENDLY_COLORS.cheekBlush} opacity={0.75} />
      <circle cx={126} cy={74} r={6} fill={FRIENDLY_COLORS.cheekBlush} opacity={0.75} />

      {/* Ojos */}
      {mood === "surprised" ? (
        <>
          <circle cx={86} cy={64} r={6.5} fill={FRIENDLY_COLORS.textNavy} />
          <circle cx={116} cy={64} r={6.5} fill={FRIENDLY_COLORS.textNavy} />
          <circle cx={88} cy={62} r={2} fill="#FFFFFF" />
          <circle cx={118} cy={62} r={2} fill="#FFFFFF" />
          {/* Cejas levantadas */}
          <path d="M 76 50 Q 86 44 94 50" stroke={FRIENDLY_COLORS.textNavy} strokeWidth={4} strokeLinecap="round" />
          <path d="M 108 50 Q 116 44 126 50" stroke={FRIENDLY_COLORS.textNavy} strokeWidth={4} strokeLinecap="round" />
          {/* Boca sorprendida "O" */}
          <ellipse cx={101} cy={84} rx={8} ry={10} fill={FRIENDLY_COLORS.coral} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={4} />
        </>
      ) : (
        <>
          <circle cx={86} cy={64} r={5} fill={FRIENDLY_COLORS.textNavy} />
          <circle cx={116} cy={64} r={5} fill={FRIENDLY_COLORS.textNavy} />
          {/* Sonrisa alegre */}
          <path
            d="M 88 80 Q 101 93 114 80"
            stroke={FRIENDLY_COLORS.textNavy}
            strokeWidth={5}
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}
    </svg>
  );
};

/**
 * 3. Broche rígido acustomagnético (cerrado o en modo radiografía con 2 tiras metálicas).
 */
export const RigidSecurityTagSvg: React.FC<{
  width?: number;
  xrayAmount?: number; // 0 = plástico sólido, 1 = radiografía abierta
  vibrateOffset?: number; // desplazamiento px para vibración de resonancia
  glowCoral?: boolean;
}> = ({
  width = 340,
  xrayAmount = 0,
  vibrateOffset = 0,
  glowCoral = false,
}) => {
  const height = Math.round(width * 0.56);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 340 190"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra suave */}
      <ellipse cx={170} cy={176} rx={138} ry={12} fill="rgba(15, 23, 42, 0.14)" />

      {/* Alfiler trasero / domo de traba */}
      <circle
        cx={72}
        cy={92}
        r={38}
        fill="#CBD5E1"
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={6}
      />

      {/* Carcasa principal del broche rígido */}
      <rect
        x={24}
        y={42}
        width={292}
        height={100}
        rx={46}
        fill={xrayAmount > 0.2 ? "#E2E8F0" : "#94A3B8"}
        fillOpacity={1 - xrayAmount * 0.55}
        stroke={glowCoral ? FRIENDLY_COLORS.coral : FRIENDLY_COLORS.textNavy}
        strokeWidth={7}
      />

      {/* Domo del pin magnético */}
      <circle
        cx={78}
        cy={92}
        r={24}
        fill="#64748B"
        fillOpacity={1 - xrayAmount * 0.4}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={5}
      />
      <circle cx={78} cy={92} r={9} fill="#CBD5E1" />

      {/* Cavidad interna de radiografía */}
      {xrayAmount > 0.05 ? (
        <g opacity={xrayAmount}>
          <rect
            x={116}
            y={58}
            width={180}
            height={68}
            rx={18}
            fill={FRIENDLY_COLORS.bgNight}
            stroke={glowCoral ? FRIENDLY_COLORS.coral : FRIENDLY_COLORS.skyBlue}
            strokeWidth={4.5}
          />

          {/* Tira metálica superior (vibrante) */}
          <g transform={`translate(0, ${vibrateOffset})`}>
            <rect
              x={132}
              y={72}
              width={148}
              height={14}
              rx={7}
              fill={glowCoral ? FRIENDLY_COLORS.coral : "#93C5FD"}
              stroke="#FFFFFF"
              strokeWidth={2.5}
            />
            <line x1={144} y1={79} x2={266} y2={79} stroke="#FFFFFF" strokeWidth={2} strokeDasharray="14 8" opacity={0.8} />
          </g>

          {/* Tira metálica inferior (resonadora) */}
          <g transform={`translate(0, ${-vibrateOffset * 0.7})`}>
            <rect
              x={132}
              y={98}
              width={148}
              height={14}
              rx={7}
              fill={glowCoral ? "#FDA4AF" : FRIENDLY_COLORS.yellow}
              stroke="#FFFFFF"
              strokeWidth={2.5}
            />
          </g>
        </g>
      ) : (
        /* Relieves plásticos cuando está cerrado */
        <g opacity={1 - xrayAmount}>
          <rect x={126} y={76} width={154} height={12} rx={6} fill="#64748B" opacity={0.45} />
          <rect x={126} y={98} width={118} height={12} rx={6} fill="#64748B" opacity={0.35} />
        </g>
      )}
    </svg>
  );
};

/**
 * 4. Campana amarilla amigable (metáfora visual de resonancia).
 */
export const FriendlyBellSvg: React.FC<{
  size?: number;
  ringAngle?: number;
}> = ({ size = 165, ringAngle = 0 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 180 180"
    fill="none"
    style={{ overflow: "visible" }}
  >
    {/* Onditas de sonido a los lados */}
    <path
      d="M 24 68 C 14 82 14 102 24 116"
      stroke={FRIENDLY_COLORS.yellow}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <path
      d="M 156 68 C 166 82 166 102 156 116"
      stroke={FRIENDLY_COLORS.yellow}
      strokeWidth={7}
      strokeLinecap="round"
    />

    <g transform={`rotate(${ringAngle}, 90, 42)`}>
      {/* Argolla superior */}
      <circle
        cx={90}
        cy={34}
        r={12}
        fill={FRIENDLY_COLORS.yellow}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={6}
      />
      {/* Cuerpo de campana */}
      <path
        d="M 90 42 C 62 42 46 64 46 96 L 36 126 C 34 132 39 138 46 138 L 134 138 C 141 138 146 132 144 126 L 134 96 C 134 64 118 42 90 42 Z"
        fill={FRIENDLY_COLORS.yellow}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={6.5}
        strokeLinejoin="round"
      />
      {/* Brillo interno */}
      <path
        d="M 65 74 C 66 64 73 57 82 55"
        stroke="#FEF3C7"
        strokeWidth={6}
        strokeLinecap="round"
      />
      {/* Badajo */}
      <circle
        cx={90}
        cy={146}
        r={13}
        fill={FRIENDLY_COLORS.coral}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={5.5}
      />
    </g>
  </svg>
);

/**
 * 5. Ícono de sirena de alarma animada.
 */
export const AlarmSirenSvg: React.FC<{
  size?: number;
  pulse?: number; // 0..1
}> = ({ size = 150, pulse = 0 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 160 160"
    fill="none"
    style={{ overflow: "visible" }}
  >
    {/* Rayos de alerta */}
    <g
      stroke={FRIENDLY_COLORS.coral}
      strokeWidth={7}
      strokeLinecap="round"
      opacity={0.55 + pulse * 0.45}
    >
      <line x1={80} y1={8} x2={80} y2={24} />
      <line x1={26} y1={28} x2={38} y2={40} />
      <line x1={134} y1={28} x2={122} y2={40} />
      <line x1={12} y1={74} x2={28} y2={74} />
      <line x1={148} y1={74} x2={132} y2={74} />
    </g>

    {/* Domo de sirena */}
    <path
      d="M 44 112 V 76 C 44 54 60 38 80 38 C 100 38 116 54 116 76 V 112 Z"
      fill={FRIENDLY_COLORS.coral}
      stroke={FRIENDLY_COLORS.textNavy}
      strokeWidth={6.5}
      strokeLinejoin="round"
    />
    {/* Brillo del domo */}
    <path
      d="M 62 72 C 62 61 69 54 78 52"
      stroke="#FECACA"
      strokeWidth={6}
      strokeLinecap="round"
    />
    {/* Base */}
    <rect
      x={30}
      y={110}
      width={100}
      height={26}
      rx={12}
      fill={FRIENDLY_COLORS.textNavy}
      stroke={FRIENDLY_COLORS.textNavy}
      strokeWidth={5}
    />
  </svg>
);

/**
 * 6. Etiqueta adhesiva RF (pegatina cuadrada con código de barras falso y espiral de aluminio interna).
 */
export const RfStickerSvg: React.FC<{
  size?: number;
  revealSpiral?: number; // 0 = papel blanco opaco, 1 = radiografía completa
  bridgeCut?: boolean; // true cuando el pulso magnético corta el micro puente
  sparkIntensity?: number; // 0..1 chispita al cortar
}> = ({
  size = 280,
  revealSpiral = 0,
  bridgeCut = false,
  sparkIntensity = 0,
}) => {
  const spiralColor = bridgeCut ? "#94A3B8" : FRIENDLY_COLORS.skyBlue;
  const copperAccent = bridgeCut ? "#64748B" : "#F59E0B";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 280 280"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra */}
      <rect x={22} y={28} width={236} height={236} rx={30} fill="rgba(15, 23, 42, 0.14)" />

      {/* Base cuadrada de la pegatina */}
      <rect
        x={20}
        y={20}
        width={240}
        height={240}
        rx={28}
        fill={revealSpiral > 0.3 ? "#F8FAFC" : "#FFFFFF"}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={7}
      />

      {/* Código de barras falso exterior (se desvanece en modo radiografía) */}
      <g opacity={Math.max(0.1, 1 - revealSpiral * 0.9)}>
        {[46, 62, 72, 86, 102, 114, 130, 144, 154, 170, 184, 198, 212, 224].map(
          (x, idx) => (
            <rect
              key={x}
              x={x}
              y={52}
              width={idx % 3 === 0 ? 8 : 4.5}
              height={146}
              rx={2}
              fill={FRIENDLY_COLORS.textNavy}
            />
          )
        )}
        <text
          x={140}
          y={228}
          textAnchor="middle"
          fill="#64748B"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={18}
          fontWeight={800}
          letterSpacing="0.18em"
        >
          8492 0194 33
        </text>
      </g>

      {/* Circuito en espiral cuadrado interno (RF) */}
      {revealSpiral > 0.04 ? (
        <g opacity={revealSpiral}>
          {/* Espiral cuadrada limpia */}
          <path
            d="M 48 48 H 232 V 232 H 48 V 72 H 208 V 208 H 72 V 96 H 184 V 184 H 96 V 120 H 160 V 160 H 120"
            stroke={spiralColor}
            strokeWidth={9}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Borde cobrizo interior sutil */}
          <path
            d="M 48 48 H 232 V 232 H 48 V 72 H 208 V 208 H 72 V 96 H 184 V 184 H 96 V 120 H 160 V 160 H 120"
            stroke={copperAccent}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity={0.75}
          />

          {/* Micro puente central (capacitor) */}
          <rect
            x={124}
            y={124}
            width={32}
            height={32}
            rx={8}
            fill={bridgeCut ? "#FEF2F2" : FRIENDLY_COLORS.coral}
            stroke={FRIENDLY_COLORS.textNavy}
            strokeWidth={4}
          />

          {bridgeCut ? (
            /* Corte limpio en el puente */
            <path
              d="M 131 131 L 149 149 M 149 131 L 131 149"
              stroke={FRIENDLY_COLORS.coral}
              strokeWidth={5}
              strokeLinecap="round"
            />
          ) : (
            <circle cx={140} cy={140} r={6} fill="#FFFFFF" />
          )}

          {/* Chispita al momento de desactivar */}
          {sparkIntensity > 0.05 ? (
            <g
              opacity={sparkIntensity}
              stroke={FRIENDLY_COLORS.yellow}
              strokeWidth={6}
              strokeLinecap="round"
            >
              <line x1={140} y1={96} x2={140} y2={112} />
              <line x1={140} y1={168} x2={140} y2={184} />
              <line x1={96} y1={140} x2={112} y2={140} />
              <line x1={168} y1={140} x2={184} y2={140} />
              <line x1={110} y1={110} x2={121} y2={121} />
              <line x1={159} y1={159} x2={170} y2={170} />
            </g>
          ) : null}
        </g>
      ) : null}
    </svg>
  );
};
