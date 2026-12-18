import React from "react";
import { BLUEPRINT_FONTS, FRIENDLY_COLORS } from "../../../theme/tokens";

const INK = FRIENDLY_COLORS.textNavy;

/**
 * Escena 1 (Izquierda): Lector de transporte (estilo SUBE) + tarjeta acercándose.
 */
export const TransitCardReaderSvg: React.FC<{
  width?: number;
  tapProgress: number; // 0 a 1
  approved: boolean;
}> = ({ width = 340, tapProgress, approved }) => {
  const height = Math.round((width * 380) / 340);
  const cardY = 232 - tapProgress * 64;
  const cardRotate = -10 + tapProgress * 10;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 340 380"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Cuerpo redondeado del validador de transporte */}
      <rect
        x="48"
        y="24"
        width="244"
        height="278"
        rx="38"
        fill="#334155"
        stroke="#FFF9F0"
        strokeWidth="6"
      />
      {/* Pantalla superior */}
      <rect
        x="74"
        y="50"
        width="192"
        height="88"
        rx="20"
        fill={approved ? FRIENDLY_COLORS.mint : "#0F172A"}
        stroke="#FFF9F0"
        strokeWidth="4"
      />
      <text
        x="170"
        y="104"
        textAnchor="middle"
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize="30"
        fontWeight="900"
        fill="#FFFFFF"
      >
        {approved ? "¡BIP! ✓" : "APOYÁ"}
      </text>

      {/* Zona de apoyo contactless */}
      <circle
        cx="170"
        cy="214"
        r="54"
        fill="#1E293B"
        stroke={approved ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.skyBlue}
        strokeWidth="5"
        strokeDasharray="10 8"
      />
      {/* Ícono de ondas contactless */}
      <g stroke={approved ? FRIENDLY_COLORS.mint : "#93C5FD"} strokeWidth="5" strokeLinecap="round">
        <path d="M 158 202 A 18 18 0 0 1 158 226" />
        <path d="M 170 194 A 30 30 0 0 1 170 234" />
        <path d="M 182 186 A 42 42 0 0 1 182 242" />
      </g>

      {/* Tarjeta tipo SUBE acercándose */}
      <g transform={`translate(170, ${cardY}) rotate(${cardRotate})`}>
        <rect
          x="-92"
          y="-54"
          width="184"
          height="112"
          rx="18"
          fill={FRIENDLY_COLORS.skyBlue}
          stroke="#FFF9F0"
          strokeWidth="5"
        />
        <rect x="-72" y="-32" width="54" height="16" rx="8" fill="#BFDBFE" />
        <circle cx="54" cy="22" r="18" fill={FRIENDLY_COLORS.yellow} />
        <text
          x="-72"
          y="34"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize="24"
          fontWeight="900"
          fill="#FFFFFF"
        >
          SUBE
        </text>
      </g>
    </svg>
  );
};

/**
 * Escena 1 (Derecha): Posnet redondeado + celular acercándose para pagar.
 */
export const PosnetPhoneTapSvg: React.FC<{
  width?: number;
  tapProgress: number; // 0 a 1
  approved: boolean;
}> = ({ width = 340, tapProgress, approved }) => {
  const height = Math.round((width * 380) / 340);
  const phoneX = 248 - tapProgress * 58;
  const phoneY = 128 - tapProgress * 18;
  const phoneRot = 18 - tapProgress * 12;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 340 380"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Posnet redondeado */}
      <rect
        x="36"
        y="74"
        width="186"
        height="268"
        rx="32"
        fill="#F8FAFC"
        stroke={INK}
        strokeWidth="7"
      />
      {/* Pantalla del posnet */}
      <rect
        x="56"
        y="98"
        width="146"
        height="112"
        rx="18"
        fill={approved ? FRIENDLY_COLORS.mint : "#1E293B"}
        stroke={INK}
        strokeWidth="4"
      />
      {approved ? (
        <path
          d="M 102 154 L 122 174 L 160 134"
          stroke="#FFFFFF"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <g stroke={FRIENDLY_COLORS.yellow} strokeWidth="5" strokeLinecap="round">
          <path d="M 118 144 A 14 14 0 0 1 118 164" />
          <path d="M 130 136 A 24 24 0 0 1 130 172" />
          <path d="M 142 128 A 34 34 0 0 1 142 180" />
        </g>
      )}

      {/* Botonera amigable del posnet */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={64 + col * 46}
            y={228 + row * 32}
            width="34"
            height="22"
            rx="7"
            fill={
              row === 2 && col === 2
                ? FRIENDLY_COLORS.mint
                : row === 2 && col === 0
                  ? FRIENDLY_COLORS.coral
                  : "#CBD5E1"
            }
          />
        ))
      )}

      {/* Celular acercándose */}
      <g transform={`translate(${phoneX}, ${phoneY}) rotate(${phoneRot})`}>
        <rect
          x="-56"
          y="-96"
          width="112"
          height="192"
          rx="24"
          fill="#0F172A"
          stroke="#FFF9F0"
          strokeWidth="5"
        />
        <rect
          x="-46"
          y="-78"
          width="92"
          height="156"
          rx="16"
          fill="#1E293B"
        />
        {/* Tarjeta digital dentro del celu */}
        <rect
          x="-38"
          y="-54"
          width="76"
          height="48"
          rx="10"
          fill={FRIENDLY_COLORS.coral}
        />
        <circle cx="20" cy="-22" r="8" fill={FRIENDLY_COLORS.yellow} />
        <circle
          cx="0"
          cy="34"
          r="20"
          fill={approved ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.skyBlue}
        />
        <path
          d="M -8 34 L -2 40 L 10 28"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

/**
 * Escena 3: Tarjeta plástica con efecto radiografía que revela
 * la antena rectangular en espiral de cobre/coral + diminuto chip azul.
 */
export const NfcCardXraySvg: React.FC<{
  width?: number;
  xrayAmount: number; // 0 a 1
  glowPhase: number;
}> = ({ width = 720, xrayAmount, glowPhase }) => {
  const height = Math.round((width * 440) / 720);
  const pulse = 0.65 + 0.35 * Math.sin(glowPhase);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 720 440"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra de la tarjeta */}
      <rect
        x="48"
        y="46"
        width="624"
        height="364"
        rx="40"
        fill="rgba(30, 41, 59, 0.1)"
      />

      {/* Base de la tarjeta plástica */}
      <rect
        x="40"
        y="30"
        width="624"
        height="364"
        rx="40"
        fill={xrayAmount > 0.3 ? "#FFFBEB" : FRIENDLY_COLORS.skyBlue}
        stroke={INK}
        strokeWidth="8"
      />

      {/* Superficie azul que se vuelve translúcida en el centro */}
      <rect
        x="40"
        y="30"
        width="624"
        height="364"
        rx="40"
        fill={FRIENDLY_COLORS.skyBlue}
        opacity={1 - xrayAmount * 0.86}
      />

      {/* Ventana de radiografía interior */}
      <g opacity={xrayAmount}>
        <rect
          x="64"
          y="54"
          width="576"
          height="316"
          rx="28"
          fill="#FFF7ED"
          stroke="#FED7AA"
          strokeWidth="4"
          strokeDasharray="12 10"
        />

        {/* Espiral rectangular de cobre / coral rodeando todo el borde */}
        <rect
          x="84"
          y="74"
          width="536"
          height="276"
          rx="24"
          stroke={FRIENDLY_COLORS.coral}
          strokeWidth="9"
        />
        <rect
          x="104"
          y="94"
          width="496"
          height="236"
          rx="20"
          stroke="#EA580C"
          strokeWidth="8"
        />
        <rect
          x="124"
          y="114"
          width="456"
          height="196"
          rx="16"
          stroke={FRIENDLY_COLORS.coral}
          strokeWidth="7"
        />
        <rect
          x="144"
          y="134"
          width="416"
          height="156"
          rx="12"
          stroke="#FB923C"
          strokeWidth="6"
          opacity={pulse}
        />

        {/* Pistas de conexión desde la espiral hacia el micro chip */}
        <path
          d="M 144 212 H 230 M 124 234 H 230"
          stroke="#EA580C"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Diminuto micro chip azul conectado a la antena */}
        <rect
          x="228"
          y="174"
          width="96"
          height="78"
          rx="16"
          fill={FRIENDLY_COLORS.skyBlue}
          stroke={INK}
          strokeWidth="6"
        />
        <rect
          x="248"
          y="194"
          width="56"
          height="38"
          rx="8"
          fill="#93C5FD"
          stroke={INK}
          strokeWidth="3.5"
        />
        {/* Pines del chip */}
        {[190, 213, 236].map((py) => (
          <g key={py}>
            <line x1="214" y1={py} x2="228" y2={py} stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <line x1="324" y1={py} x2="338" y2={py} stroke={INK} strokeWidth="5" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </svg>
  );
};

/**
 * Escena 4: Posnet emitiendo ondas electromagnéticas azules hacia la espiral
 * de la tarjeta, que se ilumina en amarillo por inducción magnética.
 */
export const WirelessInductionSvg: React.FC<{
  width?: number;
  wavePhase: number;
  chargeLevel: number; // 0 a 1
}> = ({ width = 760, wavePhase, chargeLevel }) => {
  const height = Math.round((width * 440) / 760);
  const waveShift = (wavePhase % 1) * 42;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 760 440"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Lector / Posnet a la izquierda */}
      <rect
        x="24"
        y="78"
        width="196"
        height="284"
        rx="34"
        fill={FRIENDLY_COLORS.bgNight}
        stroke={INK}
        strokeWidth="7"
      />
      <rect
        x="48"
        y="106"
        width="148"
        height="104"
        rx="18"
        fill={FRIENDLY_COLORS.skyBlue}
        stroke="#FFF9F0"
        strokeWidth="4"
      />
      <text
        x="122"
        y="168"
        textAnchor="middle"
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize="28"
        fontWeight="900"
        fill="#FFFFFF"
      >
        LECTOR
      </text>
      {/* Bobina emisora dentro del lector */}
      <circle
        cx="122"
        cy="282"
        r="42"
        stroke={FRIENDLY_COLORS.skyBlue}
        strokeWidth="7"
        strokeDasharray="12 8"
      />
      <circle cx="122" cy="282" r="20" fill={FRIENDLY_COLORS.skyBlue} />

      {/* Ondas electromagnéticas azules viajando por el aire */}
      {[0, 1, 2, 3].map((i) => {
        const x = 250 + i * 44 + waveShift;
        const opacity = Math.max(0.15, 1 - (x - 245) / 190);
        return (
          <path
            key={i}
            d={`M ${x} 138 Q ${x + 28} 220 ${x} 302`}
            stroke={FRIENDLY_COLORS.skyBlue}
            strokeWidth="9"
            strokeLinecap="round"
            opacity={opacity}
          />
        );
      })}

      {/* Tarjeta a la derecha con espiral que se ilumina de amarillo */}
      <rect
        x="456"
        y="90"
        width="278"
        height="260"
        rx="34"
        fill={chargeLevel > 0.4 ? "#FFFBEB" : "#F8FAFC"}
        stroke={INK}
        strokeWidth="7"
      />
      {/* Espiral de cobre iluminándose */}
      <rect
        x="480"
        y="114"
        width="230"
        height="212"
        rx="22"
        stroke={chargeLevel > 0.35 ? FRIENDLY_COLORS.yellow : FRIENDLY_COLORS.coral}
        strokeWidth="10"
      />
      <rect
        x="500"
        y="134"
        width="190"
        height="172"
        rx="16"
        stroke={chargeLevel > 0.55 ? FRIENDLY_COLORS.yellow : "#EA580C"}
        strokeWidth="8"
      />

      {/* Ícono de rayo amarillo al energizarse */}
      <g opacity={0.25 + chargeLevel * 0.75}>
        <circle
          cx="595"
          cy="220"
          r="48"
          fill={FRIENDLY_COLORS.yellow}
          stroke={INK}
          strokeWidth="6"
        />
        <path
          d="M 604 186 L 572 224 H 594 L 584 254 L 618 214 H 596 L 604 186 Z"
          fill={INK}
        />
      </g>
    </svg>
  );
};

/**
 * Escena 5: Zoom al micro chip pasando de Reposo (💤) a Activo (⚡ verde menta).
 */
export const MicroChipWakeSvg: React.FC<{
  width?: number;
  awakeProgress: number; // 0 a 1
  pulsePhase: number;
}> = ({ width = 460, awakeProgress, pulsePhase }) => {
  const height = Math.round((width * 420) / 460);
  const isAwake = awakeProgress > 0.45;
  const glowScale = 1 + Math.sin(pulsePhase) * 0.05;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 460 420"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Halo verde menta cuando despierta */}
      <circle
        cx="230"
        cy="210"
        r={156 * glowScale}
        fill={FRIENDLY_COLORS.mint}
        opacity={awakeProgress * 0.2}
      />

      {/* Patitas metálicas del chip (arriba, abajo, izq, der) */}
      {[155, 192, 230, 268, 305].map((pos) => (
        <g key={pos} stroke={isAwake ? FRIENDLY_COLORS.mint : "#64748B"} strokeWidth="10" strokeLinecap="round">
          <line x1={pos} y1="74" x2={pos} y2="112" />
          <line x1={pos} y1="308" x2={pos} y2="346" />
        </g>
      ))}
      {[145, 188, 232, 275].map((pos) => (
        <g key={pos} stroke={isAwake ? FRIENDLY_COLORS.mint : "#64748B"} strokeWidth="10" strokeLinecap="round">
          <line x1="92" y1={pos} x2="130" y2={pos} />
          <line x1="330" y1={pos} x2="368" y2={pos} />
        </g>
      ))}

      {/* Cuerpo del micro chip */}
      <rect
        x="128"
        y="110"
        width="204"
        height="200"
        rx="34"
        fill={isAwake ? FRIENDLY_COLORS.mint : "#CBD5E1"}
        stroke={INK}
        strokeWidth="8"
      />
      <rect
        x="156"
        y="138"
        width="148"
        height="144"
        rx="22"
        fill={isAwake ? "#059669" : "#94A3B8"}
        stroke={INK}
        strokeWidth="5"
      />

      {/* Expresión amigable del chip: dormido vs despierto */}
      {isAwake ? (
        <g>
          {/* Ojos despiertos y sonrisa */}
          <circle cx="204" cy="196" r="10" fill="#FFFFFF" />
          <circle cx="256" cy="196" r="10" fill="#FFFFFF" />
          <path
            d="M 206 232 Q 230 254 254 232"
            stroke="#FFFFFF"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Rayitos de energía */}
          <path
            d="M 230 34 V 54 M 368 92 L 386 78 M 92 92 L 74 78"
            stroke={FRIENDLY_COLORS.yellow}
            strokeWidth="9"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g>
          {/* Ojos cerrados durmiendo */}
          <path d="M 192 200 Q 204 210 216 200" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          <path d="M 244 200 Q 256 210 268 200" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          <line x1="216" y1="238" x2="244" y2="238" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <text
            x="336"
            y="92"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize="40"
            fontWeight="900"
            fill="#64748B"
          >
            Zzz
          </text>
        </g>
      )}
    </svg>
  );
};

/**
 * Escena 7: Celular + Smartwatch redondeados mostrando billetera digital.
 */
export const WalletDevicesSvg: React.FC<{
  width?: number;
  pulse: number;
}> = ({ width = 680, pulse }) => {
  const height = Math.round((width * 410) / 680);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 680 410"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Smartphone a la izquierda */}
      <g transform="translate(88, 22)">
        <rect
          x="0"
          y="0"
          width="224"
          height="366"
          rx="42"
          fill="#0F172A"
          stroke="#FFF9F0"
          strokeWidth="7"
        />
        <rect x="18" y="22" width="188" height="322" rx="28" fill="#1E293B" />
        {/* Isla superior */}
        <rect x="76" y="34" width="72" height="14" rx="7" fill="#0F172A" />

        {/* Tarjeta digital en la billetera */}
        <rect
          x="32"
          y="74"
          width="160"
          height="104"
          rx="20"
          fill={FRIENDLY_COLORS.coral}
          stroke="#FFF9F0"
          strokeWidth="4"
        />
        <rect x="48" y="96" width="44" height="14" rx="7" fill="#FED7AA" />
        <text
          x="48"
          y="156"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize="20"
          fontWeight="900"
          fill="#FFFFFF"
        >
          WALLET
        </text>
        <circle cx="164" cy="146" r="14" fill={FRIENDLY_COLORS.yellow} />

        {/* Botón contactless animado */}
        <circle
          cx="112"
          cy="258"
          r={40 + pulse * 4}
          fill={FRIENDLY_COLORS.mint}
          opacity="0.22"
        />
        <circle cx="112" cy="258" r="32" fill={FRIENDLY_COLORS.mint} />
        <path
          d="M 98 258 L 108 268 L 128 248"
          stroke="#FFFFFF"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Smartwatch a la derecha */}
      <g transform="translate(414, 72)">
        {/* Correas superior e inferior */}
        <rect
          x="44"
          y="-42"
          width="106"
          height="66"
          rx="20"
          fill="#475569"
          stroke="#FFF9F0"
          strokeWidth="5"
        />
        <rect
          x="44"
          y="224"
          width="106"
          height="66"
          rx="20"
          fill="#475569"
          stroke="#FFF9F0"
          strokeWidth="5"
        />
        {/* Corona lateral */}
        <rect x="190" y="72" width="18" height="44" rx="8" fill="#94A3B8" stroke="#FFF9F0" strokeWidth="4" />

        {/* Caja redondeada del reloj */}
        <rect
          x="0"
          y="14"
          width="194"
          height="220"
          rx="48"
          fill="#0F172A"
          stroke="#FFF9F0"
          strokeWidth="7"
        />
        <rect x="18" y="34" width="158" height="180" rx="34" fill="#1E293B" />

        {/* Mini tarjeta en el reloj */}
        <rect
          x="34"
          y="58"
          width="126"
          height="78"
          rx="16"
          fill={FRIENDLY_COLORS.skyBlue}
          stroke="#FFF9F0"
          strokeWidth="3.5"
        />
        <circle cx="136" cy="112" r="11" fill={FRIENDLY_COLORS.yellow} />
        <text
          x="97"
          y="178"
          textAnchor="middle"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize="22"
          fontWeight="900"
          fill={FRIENDLY_COLORS.mint}
        >
          LISTO ✓
        </text>
      </g>
    </svg>
  );
};
