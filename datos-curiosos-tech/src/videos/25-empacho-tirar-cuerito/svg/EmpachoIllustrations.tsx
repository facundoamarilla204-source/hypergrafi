import React from "react";
import { EMPACHO_PALETTE } from "../components/CrossSectionStage";

/**
 * Fondo de habitación argentina de noche en corte transversal:
 * - Pared cálida oscura, ventana nocturna, lámpara de mesa de luz con halo cálido
 * - Cama con respaldo de madera, colchón y piso de madera en corte
 */
export const BedroomCrossSectionBackdrop: React.FC<{
  lampIntensity?: number;
}> = ({ lampIntensity = 1 }) => {
  return (
    <svg
      viewBox="0 0 992 1100"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="empachoWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B2136" />
          <stop offset="68%" stopColor="#262238" />
          <stop offset="100%" stopColor="#1F1A2C" />
        </linearGradient>
        <radialGradient id="empachoLampGlow" cx="0.22" cy="0.32" r="0.55">
          <stop
            offset="0%"
            stopColor="#FBBF24"
            stopOpacity={0.32 * lampIntensity}
          />
          <stop
            offset="45%"
            stopColor="#F59E0B"
            stopOpacity={0.12 * lampIntensity}
          />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="empachoWoodBed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6D4C3D" />
          <stop offset="100%" stopColor="#4A3228" />
        </linearGradient>
      </defs>

      {/* Pared de la habitación */}
      <rect x="0" y="0" width="992" height="860" fill="url(#empachoWallGrad)" />
      <rect x="0" y="0" width="992" height="860" fill="url(#empachoLampGlow)" />

      {/* Zócalo y piso en corte transversal */}
      <rect x="0" y="845" width="992" height="18" fill="#3B2B27" />
      <rect x="0" y="863" width="992" height="237" fill="#2A1F24" />
      <line
        x1="0"
        y1="863"
        x2="992"
        y2="863"
        stroke="rgba(255, 249, 240, 0.14)"
        strokeWidth="3"
      />
      <line x1="160" y1="863" x2="120" y2="1100" stroke="rgba(0,0,0,0.28)" strokeWidth="3" />
      <line x1="420" y1="863" x2="400" y2="1100" stroke="rgba(0,0,0,0.28)" strokeWidth="3" />
      <line x1="690" y1="863" x2="710" y2="1100" stroke="rgba(0,0,0,0.28)" strokeWidth="3" />

      {/* Ventana nocturna a la derecha */}
      <g transform="translate(650, 95)">
        <rect
          x="0"
          y="0"
          width="220"
          height="260"
          rx="20"
          fill="#0F172A"
          stroke="#475569"
          strokeWidth="8"
        />
        <circle cx="162" cy="64" r="24" fill="#FDE68A" opacity="0.9" />
        <circle cx="172" cy="58" r="21" fill="#0F172A" />
        <circle cx="58" cy="70" r="3" fill="#E2E8F0" opacity="0.8" />
        <circle cx="105" cy="48" r="2.5" fill="#E2E8F0" opacity="0.65" />
        <circle cx="72" cy="140" r="2.5" fill="#E2E8F0" opacity="0.6" />
        <line x1="110" y1="0" x2="110" y2="260" stroke="#475569" strokeWidth="6" />
        <line x1="0" y1="130" x2="220" y2="130" stroke="#475569" strokeWidth="6" />
      </g>

      {/* Mesa de luz + lámpara cálida a la izquierda */}
      <g transform="translate(62, 470)">
        <path d="M44 0 L124 0 L146 68 L22 68 Z" fill="#FBBF24" />
        <path d="M44 0 L124 0 L146 68 L22 68 Z" fill="#FFF9F0" opacity="0.22" />
        <rect x="78" y="68" width="12" height="58" rx="6" fill="#94A3B8" />
        <rect x="52" y="122" width="64" height="12" rx="6" fill="#64748B" />

        <rect x="14" y="134" width="140" height="240" rx="16" fill="url(#empachoWoodBed)" />
        <rect x="28" y="156" width="112" height="72" rx="10" fill="#54392E" />
        <circle cx="84" cy="192" r="7" fill="#FBBF24" />
        <rect x="28" y="244" width="112" height="96" rx="10" fill="#54392E" />
        <circle cx="84" cy="292" r="7" fill="#FBBF24" />
      </g>

      {/* Cama en corte transversal */}
      <g transform="translate(230, 565)">
        <rect x="0" y="-50" width="38" height="335" rx="16" fill="url(#empachoWoodBed)" />
        <rect x="650" y="60" width="34" height="225" rx="14" fill="url(#empachoWoodBed)" />
        <rect x="24" y="190" width="640" height="56" rx="14" fill="url(#empachoWoodBed)" />
        <rect x="38" y="240" width="26" height="58" rx="8" fill="#3B261E" />
        <rect x="624" y="240" width="26" height="58" rx="8" fill="#3B261E" />
        <rect
          x="36"
          y="110"
          width="616"
          height="84"
          rx="26"
          fill="#E2E8F0"
          stroke="#CBD5E1"
          strokeWidth="4"
        />
        <rect x="220" y="128" width="428" height="64" rx="22" fill="#334155" />
        {/* Almohada mullida con depresión */}
        <path
          d="M 48 102 Q 48 74 96 76 Q 124 84 150 78 Q 186 76 186 102 Q 186 126 150 126 L 80 126 Q 48 126 48 102 Z"
          fill="#FFF9F0"
          stroke="#CBD5E1"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
};

/**
 * Personaje minimalista redondeado acostado boca abajo en la cama
 * con rostro expresivo (cejas, mejillas, nariz, oreja y cabello con volumen)
 */
export const ProneCharacter: React.FC<{
  mood?: "pain" | "surprised" | "relaxed";
  bellyGlow?: number;
  skinPinchLift?: number;
  animFrame?: number;
}> = ({ mood = "pain", bellyGlow = 0.65, skinPinchLift = 0, animFrame = 0 }) => {
  const skinColor = "#F6C39E";
  const skinShadow = "#E3A67C";
  const shirtColor = mood === "relaxed" ? "#2DD4BF" : "#60A5FA";
  const pantsColor = "#334155";
  const breathY = Math.sin(animFrame * 0.08) * 1.8;

  return (
    <g>
      {/* Aura suave de alivio o pesadez en panza */}
      {bellyGlow > 0 && (
        <ellipse
          cx="485"
          cy="115"
          rx="76"
          ry="44"
          fill={
            mood === "relaxed"
              ? EMPACHO_PALETTE.mintRelief
              : EMPACHO_PALETTE.coralHeaviness
          }
          opacity={0.28 * bellyGlow}
          style={{
            filter: "blur(14px)",
          }}
        />
      )}

      {/* Piernas / pies */}
      <rect x="595" y="72" width="165" height="44" rx="22" fill={pantsColor} />
      <ellipse cx="764" cy="94" rx="24" ry="18" fill="#F8FAFC" />

      {/* Torso acostado boca abajo */}
      <path
        d={`M 290 ${76 + breathY * 0.4}
            C 340 ${42 + breathY * 0.5}, 430 ${42 + breathY * 0.5}, 488 ${46 - skinPinchLift * 0.45}
            C 510 ${48 - skinPinchLift}, 526 ${48 - skinPinchLift}, 548 ${52 - skinPinchLift * 0.35}
            C 588 60, 616 74, 616 98
            C 616 126, 560 132, 480 132
            C 390 132, 315 124, 290 104 Z`}
        fill={shirtColor}
      />

      {/* Pliegue de piel levantado al pellizcar */}
      {skinPinchLift > 2 && (
        <path
          d={`M 498 ${52 - skinPinchLift * 0.35}
              Q 518 ${18 - skinPinchLift * 1.15} 538 ${52 - skinPinchLift * 0.35}`}
          fill={skinColor}
          stroke={skinShadow}
          strokeWidth="3"
        />
      )}

      {/* Brazo agarrándose la panza */}
      {mood === "pain" ? (
        <path
          d="M 332 95 C 345 126, 405 136, 455 126"
          fill="none"
          stroke={skinColor}
          strokeWidth="26"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M 320 98 C 340 120, 390 124, 430 116"
          fill="none"
          stroke={skinColor}
          strokeWidth="24"
          strokeLinecap="round"
        />
      )}

      {/* Cabeza apoyada de costado en la almohada */}
      <g transform={`translate(226, ${54 + breathY * 0.35})`}>
        {/* Sombra suave sobre la almohada */}
        <ellipse cx="-2" cy="54" rx="48" ry="10" fill="rgba(15, 23, 42, 0.16)" />

        {/* Cuello */}
        <rect x="38" y="4" width="30" height="32" rx="14" fill={skinShadow} />

        {/* Cabeza redondeada */}
        <circle cx="0" cy="0" r="58" fill={skinColor} />
        {/* Sombra sutil inferior del rostro */}
        <path
          d="M -54 14 A 58 58 0 0 0 54 14 A 58 46 0 0 1 -54 14 Z"
          fill={skinShadow}
          opacity="0.32"
        />

        {/* Oreja */}
        <circle cx="44" cy="4" r="13" fill={skinColor} stroke={skinShadow} strokeWidth="2.5" />
        <path
          d="M 41 0 Q 47 4 41 9"
          fill="none"
          stroke={skinShadow}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Cabello con volumen y mechón frontal */}
        <path
          d="M -54 -14
             C -54 -62, 34 -68, 56 -16
             C 42 -26, 20 -34, -2 -28
             C -16 -24, -28 -36, -38 -24
             C -46 -16, -50 -14, -54 -14 Z"
          fill="#334155"
        />
        <path
          d="M -32 -44 Q 4 -54 34 -34"
          fill="none"
          stroke="#475569"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Rubor / calor en mejillas */}
        <ellipse
          cx="-30"
          cy="16"
          rx="11"
          ry="6.5"
          fill={mood === "relaxed" ? "#FDA4AF" : "#FB7185"}
          opacity={mood === "pain" ? 0.52 : 0.36}
        />
        <ellipse
          cx="18"
          cy="16"
          rx="11"
          ry="6.5"
          fill={mood === "relaxed" ? "#FDA4AF" : "#FB7185"}
          opacity={mood === "pain" ? 0.52 : 0.36}
        />

        {/* Nariz pequeña */}
        <path
          d="M -6 8 Q -10 14 -3 16"
          fill="none"
          stroke={skinShadow}
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Expresión facial según mood */}
        {mood === "pain" && (
          <>
            {/* Cejas fruncidas */}
            <path
              d="M -30 -14 L -14 -8"
              stroke="#1E293B"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M 16 -14 L 0 -8"
              stroke="#1E293B"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Ojos apretados >< */}
            <path
              d="M -28 -2 L -15 3 L -28 8"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 14 -2 L 1 3 L 14 8"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Boca tensa ondulada */}
            <path
              d="M -18 28 Q -9 21 0 27 Q 9 33 16 26"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Gotita de molestia */}
            <path
              d="M -42 -12 C -46 -4, -44 2, -39 2 C -34 2, -34 -4, -42 -12 Z"
              fill="#38BDF8"
              opacity="0.85"
            />
          </>
        )}

        {mood === "surprised" && (
          <>
            {/* Cejas levantadas */}
            <path
              d="M -29 -16 Q -20 -22 -11 -16"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 3 -16 Q 12 -22 21 -16"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Ojos bien abiertos con brillo */}
            <circle cx="-20" cy="0" r="8.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="-20" cy="0" r="4.5" fill="#1E293B" />
            <circle cx="-21.5" cy="-1.8" r="1.8" fill="#FFFFFF" />

            <circle cx="12" cy="0" r="8.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="12" cy="0" r="4.5" fill="#1E293B" />
            <circle cx="10.5" cy="-1.8" r="1.8" fill="#FFFFFF" />

            {/* Boca en "O" */}
            <ellipse cx="-4" cy="27" rx="7.5" ry="9" fill="#1E293B" />
            <ellipse cx="-4" cy="30" rx="4" ry="3" fill="#FB7185" opacity="0.8" />
          </>
        )}

        {mood === "relaxed" && (
          <>
            {/* Cejas suaves */}
            <path
              d="M -28 -11 Q -20 -15 -12 -11"
              fill="none"
              stroke="#334155"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 4 -11 Q 12 -15 20 -11"
              fill="none"
              stroke="#334155"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Ojos cerrados felices */}
            <path
              d="M -28 2 Q -20 10 -12 2"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M 4 2 Q 12 10 20 2"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            {/* Sonrisa relajada */}
            <path
              d="M -14 23 Q -4 34 8 23"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </>
        )}
      </g>
    </g>
  );
};

/**
 * Manos y dedos redondeados de la abuela acercándose y pellizcando el cuerito:
 * - Pulgar + índice articulados con ángulo natural al cerrar la pinza
 * - Dedos acompañantes flexionados, uñas suaves y manga cálida del saquito
 */
export const GrandmaHands: React.FC<{
  pinchAmount?: number;
  pullTension?: number;
}> = ({ pinchAmount = 0, pullTension = 0 }) => {
  const skin = "#F5C6A5";
  const skinShade = "#DDA27D";
  const nail = "#FCE7D8";

  // Apertura entre pulgar (izq) e índice (der)
  const fingerSpread = 32 - pinchAmount * 22;
  const fingerAngle = (1 - pinchAmount) * 18 - pullTension * 6;
  const curlOffset = pullTension * 5;

  return (
    <g>
      {/* Mano izquierda (pulgar + palma suave) */}
      <g
        transform={`translate(${-fingerSpread}, ${-curlOffset}) rotate(${-fingerAngle})`}
      >
        {/* Manga cálida */}
        <path
          d="M -46 -138 L -2 -138 L 4 -98 L -42 -98 Z"
          fill="#A78BFA"
          stroke="#7C3AED"
          strokeWidth="2.5"
        />
        {/* Dorso / palma */}
        <path
          d="M -38 -102 C -42 -68, -32 -42, -16 -24 L 8 -34 C 4 -62, 2 -86, -2 -102 Z"
          fill={skin}
          stroke={skinShade}
          strokeWidth="2.5"
        />
        {/* Pulgar articulado */}
        <path
          d="M -16 -28 C -10 -10, -2 2, 10 2 C 19 2, 21 -10, 14 -24 L 6 -38 Z"
          fill={skin}
          stroke={skinShade}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Uña del pulgar */}
        <ellipse
          cx="9"
          cy="-7"
          rx="5.5"
          ry="4"
          transform="rotate(-15 9 -7)"
          fill={nail}
          opacity="0.85"
        />
      </g>

      {/* Mano derecha (índice + dedo medio flexionado) */}
      <g
        transform={`translate(${fingerSpread}, ${-curlOffset}) rotate(${fingerAngle})`}
      >
        {/* Manga cálida */}
        <path
          d="M 2 -138 L 46 -138 L 42 -98 L -4 -98 Z"
          fill="#A78BFA"
          stroke="#7C3AED"
          strokeWidth="2.5"
        />
        {/* Dedo medio flexionado atrás para dar volumen */}
        <path
          d="M 14 -68 C 28 -52, 30 -24, 18 -14 C 10 -8, 4 -18, 8 -34 Z"
          fill={skinShade}
          opacity="0.72"
        />
        {/* Dorso / palma */}
        <path
          d="M 2 -102 C -2 -86, -4 -62, -8 -34 L 16 -24 C 32 -42, 42 -68, 38 -102 Z"
          fill={skin}
          stroke={skinShade}
          strokeWidth="2.5"
        />
        {/* Dedo índice articulado */}
        <path
          d="M -6 -38 L -14 -22 C -21 -8, -19 2, -10 2 C 2 2, 10 -10, 16 -28 Z"
          fill={skin}
          stroke={skinShade}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Uña del índice */}
        <ellipse
          cx="-9"
          cy="-7"
          rx="5.5"
          ry="4"
          transform="rotate(15 -9 -7)"
          fill={nail}
          opacity="0.85"
        />
      </g>
    </g>
  );
};
