import React from "react";
import { HUESOS_PALETTE } from "../components/CrossSectionStage";

/**
 * Living argentino cálido en corte transversal con ventana hacia cielo nublado / tormenta
 */
export const StormLivingRoomBackdrop: React.FC<{
  stormProgress?: number; // 0 = nublándose, 1 = tormenta oscura
  lightningFlash?: number; // 0..1
}> = ({ stormProgress = 0.6, lightningFlash = 0 }) => {
  return (
    <svg
      viewBox="0 0 992 1100"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="stormLivingWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B2238" />
          <stop offset="68%" stopColor="#272238" />
          <stop offset="100%" stopColor="#1D1A2B" />
        </linearGradient>
        <radialGradient id="livingLampWarmth" cx="0.18" cy="0.46" r="0.52">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Pared cálida */}
      <rect x="0" y="0" width="992" height="870" fill="url(#stormLivingWall)" />
      <rect x="0" y="0" width="992" height="870" fill="url(#livingLampWarmth)" />

      {/* Zócalo y piso de madera */}
      <rect x="0" y="852" width="992" height="18" fill="#3B2B27" />
      <rect x="0" y="870" width="992" height="230" fill="#2A1F24" />
      <line
        x1="0"
        y1="870"
        x2="992"
        y2="870"
        stroke="rgba(255, 249, 240, 0.14)"
        strokeWidth="3"
      />
      <line x1="180" y1="870" x2="145" y2="1100" stroke="rgba(0,0,0,0.28)" strokeWidth="3" />
      <line x1="480" y1="870" x2="470" y2="1100" stroke="rgba(0,0,0,0.28)" strokeWidth="3" />
      <line x1="760" y1="870" x2="785" y2="1100" stroke="rgba(0,0,0,0.28)" strokeWidth="3" />

      {/* Ventana con nubes de tormenta acercándose */}
      <g transform="translate(555, 110)">
        <rect
          x="0"
          y="0"
          width="340"
          height="330"
          rx="22"
          fill={lightningFlash > 0.2 ? "#334155" : "#0F172A"}
          stroke="#475569"
          strokeWidth="10"
        />

        {/* Nubes oscuras deslizándose */}
        <g transform={`translate(${(1 - stormProgress) * 55}, 0)`}>
          <ellipse cx="115" cy="95" rx="75" ry="36" fill="#334155" />
          <ellipse cx="185" cy="86" rx="82" ry="42" fill="#1E293B" />
          <ellipse cx="255" cy="106" rx="64" ry="34" fill="#334155" />
        </g>

        {/* Destello de rayo sutil */}
        {lightningFlash > 0.1 && (
          <path
            d="M 185 118 L 155 178 L 185 178 L 160 248"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={lightningFlash}
            style={{ filter: "drop-shadow(0 0 14px #FBBF24)" }}
          />
        )}

        {/* Marco de ventana */}
        <line x1="170" y1="0" x2="170" y2="330" stroke="#475569" strokeWidth="7" />
        <line x1="0" y1="165" x2="340" y2="165" stroke="#475569" strokeWidth="7" />
      </g>

      {/* Lámpara de pie cálida a la izquierda */}
      <g transform="translate(88, 435)">
        <path d="M 32 0 L 106 0 L 128 72 L 10 72 Z" fill="#FBBF24" />
        <rect x="64" y="72" width="10" height="358" rx="5" fill="#64748B" />
        <ellipse cx="69" cy="432" rx="44" ry="11" fill="#475569" />
      </g>

      {/* Sillón cómodo */}
      <g transform="translate(225, 610)">
        <rect x="38" y="0" width="290" height="145" rx="34" fill="#334155" stroke="#475569" strokeWidth="4" />
        <rect x="20" y="114" width="326" height="92" rx="28" fill="#3B4963" stroke="#475569" strokeWidth="4" />
        <rect x="0" y="76" width="48" height="132" rx="22" fill="#2A364B" stroke="#475569" strokeWidth="3" />
        <rect x="318" y="76" width="48" height="132" rx="22" fill="#2A364B" stroke="#475569" strokeWidth="3" />
        <rect x="36" y="206" width="20" height="48" rx="8" fill="#5C4033" />
        <rect x="310" y="206" width="20" height="48" rx="8" fill="#5C4033" />
      </g>
    </svg>
  );
};

/**
 * Personaje minimalista sentado agarrándose la rodilla con pulso de molestia
 */
export const KneeHoldingCharacter: React.FC<{
  animFrame?: number;
  painPulse?: number;
}> = ({ animFrame = 0, painPulse = 0.8 }) => {
  const skin = "#F6C39E";
  const skinShade = "#E3A67C";
  const breathY = Math.sin(animFrame * 0.08) * 1.8;

  return (
    <g transform={`translate(390, ${596 + breathY})`}>
      {/* Piernas sentadas (rodilla derecha destacada) */}
      <path
        d="M -22 145 L 44 145 Q 74 145 74 176 L 74 246"
        fill="none"
        stroke="#1E293B"
        strokeWidth="36"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M -54 145 L 12 145 Q 40 145 40 176 L 40 246"
        fill="none"
        stroke="#334155"
        strokeWidth="36"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Pulso de molestia en la rodilla */}
      <circle
        cx="68"
        cy="160"
        r={24 + Math.sin(animFrame * 0.16) * 8}
        fill={HUESOS_PALETTE.coralNerve}
        opacity={0.34 * painPulse}
        style={{ filter: "blur(8px)" }}
      />
      <circle
        cx="68"
        cy="160"
        r={18 + ((animFrame * 0.9) % 24)}
        fill="none"
        stroke={HUESOS_PALETTE.amberTissue}
        strokeWidth="3.5"
        opacity={Math.max(0, 1 - ((animFrame * 0.9) % 24) / 24) * painPulse}
      />

      {/* Torso inclinado levemente hacia la rodilla */}
      <rect x="-54" y="42" width="108" height="120" rx="44" fill="#60A5FA" />

      {/* Brazos agarrándose la rodilla */}
      <path
        d="M -38 82 C -26 124, 16 146, 56 154"
        fill="none"
        stroke={skinShade}
        strokeWidth="23"
        strokeLinecap="round"
      />
      <path
        d="M 38 78 C 52 108, 66 128, 66 152"
        fill="none"
        stroke={skin}
        strokeWidth="23"
        strokeLinecap="round"
      />

      {/* Cabeza con rostro detallado mirando hacia la ventana / gesto de dolor */}
      <g transform="translate(4, -14)">
        <rect x="-14" y="42" width="28" height="24" rx="10" fill={skinShade} />
        <circle cx="0" cy="0" r="56" fill={skin} />
        <path
          d="M -52 14 A 56 56 0 0 0 52 14 A 56 44 0 0 1 -52 14 Z"
          fill={skinShade}
          opacity="0.3"
        />
        <circle cx="-54" cy="4" r="11" fill={skin} stroke={skinShade} strokeWidth="2.5" />
        <circle cx="54" cy="4" r="11" fill={skin} stroke={skinShade} strokeWidth="2.5" />
        <path
          d="M -54 -14 C -54 -62, 38 -66, 54 -14 C 36 -28, 12 -32, -8 -24 C -24 -18, -42 -26, -54 -14 Z"
          fill="#334155"
        />
        <ellipse cx="-26" cy="14" rx="10" ry="6" fill="#FB7185" opacity="0.35" />
        <ellipse cx="28" cy="14" rx="10" ry="6" fill="#FB7185" opacity="0.35" />
        <path d="M 2 6 Q 6 12 2 15" fill="none" stroke={skinShade} strokeWidth="3" strokeLinecap="round" />

        {/* Cejas preocupadas */}
        <path d="M -26 -14 L -10 -10" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        <path d="M 28 -14 L 12 -10" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        {/* Ojos mirando hacia la derecha (ventana) */}
        <circle cx="-14" cy="0" r="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
        <circle cx="-11.5" cy="0" r="3.8" fill="#1E293B" />
        <circle cx="18" cy="0" r="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
        <circle cx="20.5" cy="0" r="3.8" fill="#1E293B" />
        {/* Boca de molestia leve */}
        <path d="M -10 26 Q 2 20 14 26" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      </g>
    </g>
  );
};

/**
 * Corte transversal anatómico limpio de la articulación de la rodilla:
 * - Fémur (arriba), Tibia (abajo), Rótula (izq), cápsula de tejido/líquido sinovial
 * - Flechas de presión atmosférica externa en cian (#38BDF8)
 * - Fibra nerviosa cercana a la derecha que enciende pulso coral (#FF6B4A)
 */
export const KneeJointCrossSection: React.FC<{
  externalPressure: number; // 0.25..1 (tamaño/fuerza de flechas cian)
  expansion: number; // 0..1 (expansión de la cápsula de tejido en amarillo)
  nerveSignal?: number; // 0..1 (pulso eléctrico subiendo por el nervio)
  animFrame?: number;
}> = ({ externalPressure, expansion, nerveSignal = 0, animFrame = 0 }) => {
  const expandPx = expansion * 26;
  const pulsePos = (animFrame * 6.5) % 420;

  return (
    <g transform="translate(496, 545)">
      {/* Contorno translúcido de la pierna */}
      <path
        d="M -190 -360 C -175 -160, -185 160, -170 360 L 175 360 C 185 160, 175 -160, 190 -360 Z"
        fill="rgba(56, 189, 248, 0.08)"
        stroke="rgba(56, 189, 248, 0.35)"
        strokeWidth="4"
      />

      {/* Cápsula de tejido y líquido sinovial (se expande hacia afuera) */}
      <ellipse
        cx="0"
        cy="0"
        rx={122 + expandPx}
        ry={102 + expandPx * 0.72}
        fill={
          expansion > 0.25
            ? "rgba(251, 191, 36, 0.32)"
            : "rgba(56, 189, 248, 0.24)"
        }
        stroke={
          expansion > 0.25
            ? HUESOS_PALETTE.amberTissue
            : HUESOS_PALETTE.cyanPressure
        }
        strokeWidth={4 + expansion * 2.5}
        style={{
          filter:
            expansion > 0.25
              ? "drop-shadow(0 0 22px rgba(251, 191, 36, 0.78))"
              : "drop-shadow(0 0 14px rgba(56, 189, 248, 0.5))",
        }}
      />

      {/* Fémur (hueso superior) */}
      <path
        d="M -54 -340 L -48 -105 C -68 -86, -72 -48, -42 -36 C -16 -28, 16 -28, 42 -36 C 72 -48, 68 -86, 48 -105 L 54 -340 Z"
        fill="#E2E8F0"
        stroke="#94A3B8"
        strokeWidth="4"
      />
      {/* Cartílago superior */}
      <path
        d="M -46 -40 Q 0 -22 46 -40"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Tibia (hueso inferior) */}
      <path
        d="M -52 340 L -46 105 C -70 86, -68 50, -40 38 C -14 30, 14 30, 40 38 C 68 50, 70 86, 46 105 L 52 340 Z"
        fill="#E2E8F0"
        stroke="#94A3B8"
        strokeWidth="4"
      />
      {/* Cartílago inferior */}
      <path
        d="M -46 40 Q 0 22 46 40"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Rótula (lado izquierdo) */}
      <ellipse
        cx="-108"
        cy="-4"
        rx="24"
        ry="46"
        fill="#F1F5F9"
        stroke="#94A3B8"
        strokeWidth="4"
      />

      {/* Fibra nerviosa cercana al lado derecho */}
      <g>
        <path
          d="M 162 290 C 156 170, 152 65, 152 0 C 152 -65, 156 -170, 164 -320"
          fill="none"
          stroke={nerveSignal > 0.1 ? HUESOS_PALETTE.coralNerve : "#94A3B8"}
          strokeWidth={nerveSignal > 0.1 ? 8 : 5}
          strokeLinecap="round"
          style={{
            filter:
              nerveSignal > 0.1
                ? "drop-shadow(0 0 14px rgba(255, 107, 74, 0.9))"
                : "none",
          }}
        />
        {/* Punto de roce/presión en el nervio */}
        {nerveSignal > 0.1 && (
          <>
            <circle
              cx="152"
              cy="0"
              r={18 + Math.sin(animFrame * 0.25) * 6}
              fill={HUESOS_PALETTE.coralNerve}
              opacity={0.85 * nerveSignal}
              style={{ filter: "drop-shadow(0 0 18px #FF6B4A)" }}
            />
            {/* Pulso eléctrico subiendo hacia el cerebro */}
            <circle
              cx="156"
              cy={10 - pulsePos * 0.78}
              r="11"
              fill={HUESOS_PALETTE.amberLight}
              opacity={nerveSignal}
              style={{ filter: "drop-shadow(0 0 14px #FBBF24)" }}
            />
            <circle
              cx="154"
              cy={-110 - ((pulsePos + 160) % 240)}
              r="8"
              fill={HUESOS_PALETTE.coralNerve}
              opacity={nerveSignal * 0.85}
            />
          </>
        )}
      </g>

      {/* Flechas externas de presión atmosférica en cian (#38BDF8) */}
      {[
        { x: -295, y: -55, dir: 1 },
        { x: -295, y: 55, dir: 1 },
        { x: 295, y: -55, dir: -1 },
        { x: 295, y: 55, dir: -1 },
      ].map((arrow, idx) => {
        const len = 76 * externalPressure;
        const opacity = 0.25 + externalPressure * 0.75;
        return (
          <g
            key={idx}
            transform={`translate(${arrow.x}, ${arrow.y})`}
            opacity={opacity}
            style={{ filter: "drop-shadow(0 0 10px rgba(56, 189, 248, 0.75))" }}
          >
            <line
              x1={0}
              y1={0}
              x2={arrow.dir * len}
              y2={0}
              stroke={HUESOS_PALETTE.cyanPressure}
              strokeWidth={7 * Math.max(0.55, externalPressure)}
              strokeLinecap="round"
            />
            <polygon
              points={`${arrow.dir * (len + 18)},0 ${arrow.dir * (len - 8)},-13 ${arrow.dir * (len - 8)},13`}
              fill={HUESOS_PALETTE.cyanPressure}
            />
          </g>
        );
      })}
    </g>
  );
};
