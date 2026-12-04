import React from "react";
import { interpolate } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_COLORS } from "../../../theme/tokens";

/**
 * 1. Lamparita ilustrada amigable (se apaga con un click en Escena 1).
 */
export const LightbulbSvg: React.FC<{
  isOn: boolean;
  clickFlash: number; // 0..1 chispa breve al apagarse
  size?: number;
}> = ({ isOn, clickFlash, size = 190 }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" style={{ overflow: "visible" }}>
      {/* Rayitos alegres cuando está encendida */}
      {isOn ? (
        <g stroke={FRIENDLY_COLORS.yellow} strokeWidth={7} strokeLinecap="round">
          <line x1={100} y1={8} x2={100} y2={24} />
          <line x1={32} y1={36} x2={44} y2={48} />
          <line x1={168} y1={36} x2={156} y2={48} />
          <line x1={12} y1={96} x2={28} y2={96} />
          <line x1={188} y1={96} x2={172} y2={96} />
        </g>
      ) : null}

      {/* Halo suave mate detrás de la lamparita encendida */}
      {isOn ? <circle cx={100} cy={92} r={70} fill="rgba(251, 191, 36, 0.22)" /> : null}

      {/* Chispa breve de "click" al apagarse */}
      {clickFlash > 0.05 ? (
        <g opacity={clickFlash} stroke="#FFF9F0" strokeWidth={5} strokeLinecap="round">
          <line x1={100} y1={18} x2={100} y2={30} />
          <line x1={42} y1={42} x2={52} y2={52} />
          <line x1={158} y1={42} x2={148} y2={52} />
        </g>
      ) : null}

      {/* Bulbo redondeado */}
      <path
        d="M 100 36 C 68 36 46 60 46 90 C 46 112 60 126 70 138 C 74 143 76 149 76 155 L 124 155 C 124 149 126 143 130 138 C 140 126 154 112 154 90 C 154 60 132 36 100 36 Z"
        fill={isOn ? FRIENDLY_COLORS.yellow : "#475569"}
        stroke="#0F172A"
        strokeWidth={5}
        strokeLinejoin="round"
      />

      {/* Brillo interno suave */}
      <path
        d="M 70 76 C 72 62 82 54 94 52"
        stroke={isOn ? "#FEF3C7" : "#64748B"}
        strokeWidth={6}
        strokeLinecap="round"
      />

      {/* Filamento simpático */}
      <path
        d="M 86 122 L 93 102 L 100 112 L 107 102 L 114 122"
        stroke={isOn ? "#B45309" : "#334155"}
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Casquillo redondeado */}
      <rect
        x={76}
        y={152}
        width={48}
        height={16}
        rx={7}
        fill="#94A3B8"
        stroke="#0F172A"
        strokeWidth={4.5}
      />
      <rect
        x={82}
        y={168}
        width={36}
        height={14}
        rx={7}
        fill="#64748B"
        stroke="#0F172A"
        strokeWidth={4.5}
      />
    </svg>
  );
};

/**
 * 2. Smartphone redondeado amigable con personalidad (ojos, inclinación y gestos).
 */
export const FriendlyPhoneSvg: React.FC<{
  mood: "confused" | "flashlight" | "scanning" | "happy";
  blink?: boolean;
  eyeShiftX?: number;
  width?: number;
  height?: number;
}> = ({ mood, blink = false, eyeShiftX = 0, width = 260, height = 460 }) => {
  const screenBg =
    mood === "confused"
      ? "#334155"
      : mood === "happy"
      ? "#ECFDF5"
      : "#F8FAFC";

  return (
    <svg width={width} height={height} viewBox="0 0 260 460" fill="none" style={{ overflow: "visible" }}>
      {/* Sombra suave redondeada debajo */}
      <ellipse cx={130} cy={446} rx={86} ry={12} fill="rgba(15, 23, 42, 0.16)" />

      {/* Cuerpo principal súper redondeado */}
      <rect
        x={14}
        y={12}
        width={232}
        height={422}
        rx={48}
        fill="#3B82F6"
        stroke="#1E293B"
        strokeWidth={7}
      />

      {/* Reflejo lateral amigable */}
      <rect x={24} y={56} width={8} height={90} rx={4} fill="rgba(255,255,255,0.35)" />

      {/* Pantalla interior redondeada */}
      <rect
        x={30}
        y={28}
        width={200}
        height={390}
        rx={36}
        fill={screenBg}
        stroke="#1E293B"
        strokeWidth={5}
      />

      {/* Cápsula superior (Dynamic Island amigable) */}
      <rect x={92} y={42} width={76} height={22} rx={11} fill="#1E293B" />
      <circle
        cx={148}
        cy={53}
        r={6}
        fill={
          mood === "flashlight" || mood === "scanning"
            ? FRIENDLY_COLORS.coral
            : "#64748B"
        }
      />

      {/* Expresión del celular en el centro de la pantalla */}
      <g transform="translate(130, 215)">
        {mood === "confused" ? (
          <>
            {/* Ojos confundidos mirando alrededor */}
            <circle cx={-34} cy={-12} r={18} fill="#FFF9F0" stroke="#1E293B" strokeWidth={4} />
            <circle cx={34} cy={-12} r={18} fill="#FFF9F0" stroke="#1E293B" strokeWidth={4} />
            {blink ? (
              <>
                <line x1={-46} y1={-12} x2={-22} y2={-12} stroke="#1E293B" strokeWidth={5} strokeLinecap="round" />
                <line x1={22} y1={-12} x2={46} y2={-12} stroke="#1E293B" strokeWidth={5} strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx={-34 + eyeShiftX} cy={-12} r={8} fill="#1E293B" />
                <circle cx={34 + eyeShiftX} cy={-12} r={8} fill="#1E293B" />
              </>
            )}
            {/* Cejas levantadas */}
            <path d="M -48 -38 Q -34 -48 -20 -36" stroke="#FFF9F0" strokeWidth={5} strokeLinecap="round" />
            <path d="M 20 -42 Q 34 -50 48 -40" stroke="#FFF9F0" strokeWidth={5} strokeLinecap="round" />
            {/* Boquita confundida ondulada */}
            <path
              d="M -22 34 Q -10 24 0 34 Q 10 44 22 34"
              stroke="#FFF9F0"
              strokeWidth={5.5}
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            {/* Ojos amigables */}
            {blink ? (
              <>
                <path d="M -44 -10 Q -32 -2 -20 -10" stroke="#1E293B" strokeWidth={5.5} strokeLinecap="round" />
                <path d="M 20 -10 Q 32 -2 44 -10" stroke="#1E293B" strokeWidth={5.5} strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx={-32 + eyeShiftX} cy={-12} r={10} fill="#1E293B" />
                <circle cx={-29 + eyeShiftX} cy={-16} r={3.5} fill="#FFFFFF" />
                <circle cx={32 + eyeShiftX} cy={-12} r={10} fill="#1E293B" />
                <circle cx={35 + eyeShiftX} cy={-16} r={3.5} fill="#FFFFFF" />
              </>
            )}
            {/* Mejillas rosadas sutiles */}
            <ellipse cx={-52} cy={8} rx={11} ry={6} fill={FRIENDLY_COLORS.cheekBlush} opacity={0.65} />
            <ellipse cx={52} cy={8} rx={11} ry={6} fill={FRIENDLY_COLORS.cheekBlush} opacity={0.65} />
            {/* Sonrisa simpática */}
            <path
              d={mood === "happy" ? "M -26 16 Q 0 42 26 16" : "M -18 18 Q 0 32 18 18"}
              stroke="#1E293B"
              strokeWidth={5.5}
              strokeLinecap="round"
            />
          </>
        )}
      </g>

      {/* Barrita inferior */}
      <rect x={96} y={398} width={68} height={7} rx={3.5} fill="#CBD5E1" />
    </svg>
  );
};

// Constelación amigable de puntos sobre la cara (Escena 3 y 4)
export const CONSTELLATION_DOTS = [
  { x: -56, y: -58, order: 0.05, color: FRIENDLY_COLORS.coral },
  { x: 0, y: -74, order: 0.1, color: FRIENDLY_COLORS.yellow },
  { x: 56, y: -58, order: 0.15, color: FRIENDLY_COLORS.coral },
  { x: -78, y: -14, order: 0.2, color: FRIENDLY_COLORS.yellow },
  { x: -38, y: -22, order: 0.25, color: FRIENDLY_COLORS.coral },
  { x: 0, y: -26, order: 0.3, color: FRIENDLY_COLORS.coral },
  { x: 38, y: -22, order: 0.35, color: FRIENDLY_COLORS.coral },
  { x: 78, y: -14, order: 0.4, color: FRIENDLY_COLORS.yellow },
  { x: -66, y: 26, order: 0.46, color: FRIENDLY_COLORS.coral },
  { x: -28, y: 18, order: 0.52, color: FRIENDLY_COLORS.yellow },
  { x: 0, y: 14, order: 0.58, color: FRIENDLY_COLORS.coral },
  { x: 28, y: 18, order: 0.64, color: FRIENDLY_COLORS.yellow },
  { x: 66, y: 26, order: 0.7, color: FRIENDLY_COLORS.coral },
  { x: -46, y: 66, order: 0.76, color: FRIENDLY_COLORS.yellow },
  { x: 0, y: 58, order: 0.82, color: FRIENDLY_COLORS.coral },
  { x: 46, y: 66, order: 0.88, color: FRIENDLY_COLORS.yellow },
  { x: 0, y: 100, order: 0.94, color: FRIENDLY_COLORS.coral },
] as const;

/**
 * 3. Rostro humano ilustrado flat moderno y cálido (estilo Duolingo / Google).
 */
export const FriendlyFaceSvg: React.FC<{
  mood?: "neutral" | "curious" | "happy";
  blink?: boolean;
  constellationProgress?: number; // 0..1 puntitos que se encienden como constelación
  size?: number;
}> = ({ mood = "neutral", blink = false, constellationProgress = 0, size = 340 }) => {
  return (
    <svg width={size} height={size} viewBox="-150 -165 300 330" fill="none" style={{ overflow: "visible" }}>
      {/* Cuello suave */}
      <rect
        x={-30}
        y={104}
        width={60}
        height={44}
        rx={22}
        fill={FRIENDLY_COLORS.skinShadow}
        stroke="#1E293B"
        strokeWidth={6}
      />

      {/* Orejas redondeadas */}
      <circle cx={-98} cy={6} r={22} fill={FRIENDLY_COLORS.skinShadow} stroke="#1E293B" strokeWidth={6} />
      <circle cx={98} cy={6} r={22} fill={FRIENDLY_COLORS.skinShadow} stroke="#1E293B" strokeWidth={6} />

      {/* Cabeza redondeada */}
      <rect
        x={-98}
        y={-114}
        width={196}
        height={232}
        rx={94}
        fill={FRIENDLY_COLORS.skinBase}
        stroke="#1E293B"
        strokeWidth={6.5}
      />

      {/* Cabello moderno flat amigable */}
      <path
        d="M -100 -34 C -102 -106 -56 -138 6 -136 C 68 -134 106 -96 102 -30 C 86 -52 64 -68 28 -70 C -18 -72 -58 -62 -100 -34 Z"
        fill={FRIENDLY_COLORS.hairDark}
        stroke="#1E293B"
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* Mechón suave */}
      <path
        d="M -26 -112 C -6 -124 26 -120 46 -104"
        stroke="#475569"
        strokeWidth={6}
        strokeLinecap="round"
      />

      {/* Cejas expresivas */}
      <path
        d={mood === "curious" ? "M -58 -40 Q -38 -52 -20 -42" : "M -58 -36 Q -38 -44 -20 -36"}
        stroke="#1E293B"
        strokeWidth={6}
        strokeLinecap="round"
      />
      <path
        d={mood === "curious" ? "M 20 -44 Q 38 -54 58 -42" : "M 20 -36 Q 38 -44 58 -36"}
        stroke="#1E293B"
        strokeWidth={6}
        strokeLinecap="round"
      />

      {/* Ojos con parpadeo */}
      {blink ? (
        <>
          <path d="M -54 -10 Q -38 2 -22 -10" stroke="#1E293B" strokeWidth={6} strokeLinecap="round" />
          <path d="M 22 -10 Q 38 2 54 -10" stroke="#1E293B" strokeWidth={6} strokeLinecap="round" />
        </>
      ) : mood === "happy" ? (
        <>
          <path d="M -54 -8 Q -38 -24 -22 -8" stroke="#1E293B" strokeWidth={6.5} strokeLinecap="round" />
          <path d="M 22 -8 Q 38 -24 54 -8" stroke="#1E293B" strokeWidth={6.5} strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-38} cy={-12} r={11} fill="#1E293B" />
          <circle cx={-34} cy={-16} r={3.8} fill="#FFFFFF" />
          <circle cx={38} cy={-12} r={11} fill="#1E293B" />
          <circle cx={42} cy={-16} r={3.8} fill="#FFFFFF" />
        </>
      )}

      {/* Mejillas rosadas cálidas */}
      <ellipse cx={-62} cy={18} rx={16} ry={10} fill={FRIENDLY_COLORS.cheekBlush} opacity={0.65} />
      <ellipse cx={62} cy={18} rx={16} ry={10} fill={FRIENDLY_COLORS.cheekBlush} opacity={0.65} />

      {/* Naricita redondeada */}
      <path
        d="M -6 14 Q 0 24 8 16"
        stroke="#C2845A"
        strokeWidth={5.5}
        strokeLinecap="round"
      />

      {/* Boca / Sonrisa */}
      {mood === "happy" ? (
        <path
          d="M -36 44 Q 0 84 36 44 Z"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth={6}
          strokeLinejoin="round"
        />
      ) : mood === "curious" ? (
        <path
          d="M -20 52 Q 0 64 20 50"
          stroke="#1E293B"
          strokeWidth={6}
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M -24 50 Q 0 68 24 50"
          stroke="#1E293B"
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}

      {/* Constelación de puntitos amigables (Escena 3 y 4) */}
      {constellationProgress > 0 ? (
        <g>
          {/* Líneas de constelación muy suaves conectando algunos puntos */}
          {constellationProgress > 0.45 ? (
            <g
              stroke={FRIENDLY_COLORS.coral}
              strokeWidth={2.5}
              strokeDasharray="4 6"
              opacity={0.45}
            >
              <line x1={-56} y1={-58} x2={0} y2={-74} />
              <line x1={0} y1={-74} x2={56} y2={-58} />
              <line x1={-38} y1={-22} x2={0} y2={14} />
              <line x1={38} y1={-22} x2={0} y2={14} />
              <line x1={-46} y1={66} x2={0} y2={100} />
              <line x1={46} y1={66} x2={0} y2={100} />
            </g>
          ) : null}

          {CONSTELLATION_DOTS.map((pt, idx) => {
            if (constellationProgress < pt.order) return null;
            return (
              <g key={idx}>
                <circle cx={pt.x} cy={pt.y} r={10} fill={pt.color} opacity={0.28} />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={6.5}
                  fill={pt.color}
                  stroke="#FFFFFF"
                  strokeWidth={2.5}
                />
              </g>
            );
          })}
        </g>
      ) : null}
    </svg>
  );
};

/**
 * 4. Candado redondeado y alegre (Coral cuando bloqueado, Verde Menta al saltar y abrirse).
 */
export const FriendlyLockSvg: React.FC<{
  unlockProgress: number; // 0 = cerrado, 1 = abierto con salto
  size?: number;
}> = ({ unlockProgress, size = 170 }) => {
  const isUnlocked = unlockProgress > 0.4;
  const bodyColor = isUnlocked ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.coral;
  const shackleLiftY = interpolate(unlockProgress, [0, 1], [0, -24]);
  const shackleRotate = interpolate(unlockProgress, [0.3, 1], [0, -22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg width={size} height={size} viewBox="0 -26 160 186" fill="none" style={{ overflow: "visible" }}>
      {/* Arco grueso redondeado */}
      <g transform={`translate(0, ${shackleLiftY}) rotate(${shackleRotate}, 50, 74)`}>
        <path
          d="M 50 76 L 50 48 C 50 26 64 14 80 14 C 96 14 110 26 110 48 L 110 76"
          stroke="#1E293B"
          strokeWidth={20}
          strokeLinecap="round"
        />
        <path
          d="M 50 76 L 50 48 C 50 26 64 14 80 14 C 96 14 110 26 110 48 L 110 76"
          stroke="#CBD5E1"
          strokeWidth={10}
          strokeLinecap="round"
        />
      </g>

      {/* Cuerpo redondeado */}
      <rect
        x={28}
        y={68}
        width={104}
        height={84}
        rx={26}
        fill={bodyColor}
        stroke="#1E293B"
        strokeWidth={6.5}
      />

      {/* Brillo sutil arriba */}
      <rect x={44} y={78} width={38} height={8} rx={4} fill="rgba(255,255,255,0.38)" />

      {/* Cerradura o Tilde grande blanco */}
      {isUnlocked ? (
        <path
          d="M 60 110 L 74 124 L 104 94"
          stroke="#FFFFFF"
          strokeWidth={10}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <g>
          <circle cx={80} cy={104} r={10} fill="#FFF9F0" />
          <rect x={75} y={108} width={10} height={22} rx={5} fill="#FFF9F0" />
        </g>
      )}
    </svg>
  );
};

/**
 * 5. Estallido limpio de confeti y estrellitas geométricas simples (Escena 5).
 */
export const ConfettiBurstSvg: React.FC<{
  progress: number; // 0..1
  cx: number;
  cy: number;
}> = ({ progress, cx, cy }) => {
  if (progress <= 0.01) return null;

  const pieces = [
    { angle: -155, dist: 380, color: FRIENDLY_COLORS.coral, shape: "star", size: 32 },
    { angle: -125, dist: 420, color: FRIENDLY_COLORS.yellow, shape: "circle", size: 22 },
    { angle: -88, dist: 390, color: FRIENDLY_COLORS.skyBlue, shape: "diamond", size: 26 },
    { angle: -42, dist: 410, color: FRIENDLY_COLORS.mint, shape: "star", size: 34 },
    { angle: -12, dist: 430, color: FRIENDLY_COLORS.yellow, shape: "diamond", size: 24 },
    { angle: 28, dist: 410, color: FRIENDLY_COLORS.coral, shape: "circle", size: 22 },
    { angle: 68, dist: 390, color: FRIENDLY_COLORS.skyBlue, shape: "star", size: 30 },
    { angle: 118, dist: 410, color: FRIENDLY_COLORS.mint, shape: "circle", size: 24 },
    { angle: 158, dist: 420, color: FRIENDLY_COLORS.yellow, shape: "star", size: 30 },
    { angle: -140, dist: 270, color: FRIENDLY_COLORS.skyBlue, shape: "circle", size: 18 },
    { angle: -60, dist: 280, color: FRIENDLY_COLORS.coral, shape: "diamond", size: 22 },
    { angle: 42, dist: 275, color: FRIENDLY_COLORS.mint, shape: "star", size: 26 },
    { angle: 142, dist: 285, color: FRIENDLY_COLORS.coral, shape: "diamond", size: 22 },
  ] as const;

  const fade = interpolate(progress, [0, 0.15, 0.85, 1], [0, 1, 1, 0.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g opacity={fade}>
      {pieces.map((p, idx) => {
        const rad = (p.angle * Math.PI) / 180;
        const r = interpolate(progress, [0, 1], [18, p.dist]);
        const x = cx + Math.cos(rad) * r;
        const y = cy + Math.sin(rad) * r;
        const rot = progress * (idx % 2 === 0 ? 95 : -95);
        const s = p.size;

        return (
          <g key={idx} transform={`translate(${x}, ${y}) rotate(${rot})`}>
            {p.shape === "circle" ? (
              <circle r={s * 0.55} fill={p.color} />
            ) : p.shape === "diamond" ? (
              <rect
                x={-s * 0.45}
                y={-s * 0.45}
                width={s * 0.9}
                height={s * 0.9}
                rx={4}
                fill={p.color}
                transform="rotate(45)"
              />
            ) : (
              <path
                d={`M 0 ${-s * 0.7} Q 0 0 ${s * 0.7} 0 Q 0 0 0 ${s * 0.7} Q 0 0 ${-s * 0.7} 0 Q 0 0 0 ${-s * 0.7} Z`}
                fill={p.color}
              />
            )}
          </g>
        );
      })}
    </g>
  );
};

/**
 * Etiqueta amigable tipo burbuja de texto redondeada (para subtítulos/píldoras inferiores).
 */
export const FriendlyBadgePill: React.FC<{
  text: string;
  bg: string;
  textColor?: string;
  borderColor?: string;
}> = ({ text, bg, textColor = "#FFFFFF", borderColor }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "16px 34px",
      borderRadius: 999,
      backgroundColor: bg,
      color: textColor,
      border: borderColor ? `3px solid ${borderColor}` : undefined,
      fontFamily: BLUEPRINT_FONTS.sans,
      fontSize: 31,
      fontWeight: 800,
      textAlign: "center",
      boxShadow: "0 12px 26px rgba(15, 23, 42, 0.16)",
    }}
  >
    {text}
  </div>
);

/**
 * 6. Ícono amigable de control remoto de TV emitiendo luz infrarroja (Escena 2).
 */
export const TvRemoteSvg: React.FC<{ size?: number }> = ({ size = 84 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    {/* Onditas infrarrojas saliendo de la punta */}
    <path d="M 38 14 Q 50 4 62 14" stroke={FRIENDLY_COLORS.coral} strokeWidth={4.5} strokeLinecap="round" />
    <path d="M 43 22 Q 50 16 57 22" stroke={FRIENDLY_COLORS.yellow} strokeWidth={4} strokeLinecap="round" />
    {/* LED IR rojo/coral */}
    <circle cx={50} cy={29} r={5} fill={FRIENDLY_COLORS.coral} />
    {/* Cuerpo redondeado del control */}
    <rect x={31} y={30} width={38} height={64} rx={14} fill="#334155" stroke="#0F172A" strokeWidth={4.5} />
    {/* Botón rojo de encendido */}
    <circle cx={42} cy={44} r={5} fill={FRIENDLY_COLORS.coral} />
    {/* Botoncitos */}
    <circle cx={58} cy={44} r={4} fill="#94A3B8" />
    <circle cx={42} cy={60} r={4} fill="#CBD5E1" />
    <circle cx={58} cy={60} r={4} fill="#CBD5E1" />
    <rect x={39} y={73} width={22} height={10} rx={5} fill="#64748B" />
  </svg>
);

/**
 * 7. Ícono amigable de foto plana en papel (Escena 3 - comparación 2D vs 3D).
 */
export const FlatPhotoSvg: React.FC<{ size?: number }> = ({ size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 130 130" fill="none">
    {/* Hoja polaroid plana levemente inclinada */}
    <g transform="rotate(-6, 65, 65)">
      <rect
        x={18}
        y={14}
        width={94}
        height={102}
        rx={14}
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth={5}
      />
      {/* Foto interior plana */}
      <rect x={28} y={24} width={74} height={64} rx={8} fill="#E2E8F0" />
      {/* Silueta plana simple */}
      <circle cx={65} cy={48} r={14} fill="#94A3B8" />
      <path d="M 42 84 C 42 70 88 70 88 84" fill="#94A3B8" />
    </g>
    {/* Círculo con cruz coral */}
    <circle cx={98} cy={96} r={22} fill={FRIENDLY_COLORS.coral} stroke="#FFFFFF" strokeWidth={4} />
    <path d="M 90 88 L 106 104 M 106 88 L 90 104" stroke="#FFFFFF" strokeWidth={5.5} strokeLinecap="round" />
  </svg>
);

/**
 * 8. Ícono amigable de escudo de privacidad local (Escena 4).
 */
export const ShieldLockSvg: React.FC<{ size?: number }> = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 90 90" fill="none">
    <path
      d="M 45 10 L 74 21 V 45 C 74 63 61 75 45 82 C 29 75 16 63 16 45 V 21 L 45 10 Z"
      fill="#DBEAFE"
      stroke={FRIENDLY_COLORS.skyBlue}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <rect x={34} y={42} width={22} height={18} rx={5} fill={FRIENDLY_COLORS.skyBlue} />
    <path
      d="M 39 42 V 36 C 39 32 41.5 30 45 30 C 48.5 30 51 32 51 36 V 42"
      stroke={FRIENDLY_COLORS.skyBlue}
      strokeWidth={4.5}
      strokeLinecap="round"
    />
  </svg>
);
