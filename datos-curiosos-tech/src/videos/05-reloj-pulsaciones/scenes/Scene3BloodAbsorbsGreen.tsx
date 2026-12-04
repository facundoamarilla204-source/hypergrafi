import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BlueprintBackground,
  BlueprintCamera,
  EditorialHeadline,
} from "../../../components";
import {
  BLUEPRINT_FONTS,
  CARD_SHADOW_LIGHT,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { PULSE_WATCH_SCENES } from "../script";

export const Scene3BloodAbsorbsGreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PULSE_WATCH_SCENES.scene3BloodAbsorbsGreen;

  const diagramEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Dos momentos animados claros sincronizados con la locución (450 frames):
  // Momento 1 (frames 0..220): Latido (más sangre) -> Absorbe más luz
  // Momento 2 (frames 220..450): Pausa (menos sangre) -> Rebota más luz
  const phaseSwitch = spring({
    frame: Math.max(0, frame - 220),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const row1Pop = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const row2Pop = spring({
    frame: Math.max(0, frame - 226),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 265),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const isPausePhase = phaseSwitch > 0.5;

  // Altura del conducto sanguíneo: más lleno en Latido, más delgado en Pausa
  const vesselHeight = interpolate(phaseSwitch, [0, 1], [116, 62]);
  const vesselTop = 276 - vesselHeight / 2;

  // Intensidad de rebote de luz verde hacia arriba (bajo en Latido, alto en Pausa)
  const bounceStrength = interpolate(phaseSwitch, [0, 1], [0.22, 1]);
  const absorbGlow = interpolate(phaseSwitch, [0, 1], [1, 0.25]);

  // Movimiento continuo de gotitas/ondas de sangre dentro del conducto
  const flowShift = (frame * 2.4) % 140;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={-22}
      >
        {/* Tarjeta central de diagrama educativo redondeado */}
        <div
          style={{
            position: "absolute",
            top: 445,
            left: 68,
            right: 68,
            height: 440,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(diagramEnter, [0, 1], [0.85, 1])})`,
            opacity: diagramEnter,
          }}
        >
          <svg width={944} height={440} viewBox="0 0 944 440" fill="none">
            <defs>
              <linearGradient id="scene3GreenRay" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={FRIENDLY_COLORS.mint} stopOpacity={0.9} />
                <stop offset="100%" stopColor={FRIENDLY_COLORS.mint} stopOpacity={0.18} />
              </linearGradient>
              <clipPath id="vesselClip">
                <rect x={80} y={vesselTop} width={784} height={vesselHeight} rx={vesselHeight / 2} />
              </clipPath>
            </defs>

            {/* Emisor LED verde superior */}
            <rect
              x={382}
              y={22}
              width={180}
              height={48}
              rx={24}
              fill="#1E293B"
            />
            <circle cx={434} cy={46} r={14} fill={FRIENDLY_COLORS.mint} />
            <circle cx={510} cy={46} r={14} fill={FRIENDLY_COLORS.mint} />

            {/* Haz verde bajando hacia el conducto */}
            <path
              d="M 424 62 L 320 265 L 624 265 L 520 62 Z"
              fill="url(#scene3GreenRay)"
              opacity={0.7}
            />

            {/* Flechas verdes entrando hacia la sangre */}
            {[412, 472, 532].map((x, idx) => (
              <g key={idx} opacity={0.9}>
                <line
                  x1={x}
                  y1={84}
                  x2={x}
                  y2={170}
                  stroke={FRIENDLY_COLORS.mint}
                  strokeWidth={7}
                  strokeLinecap="round"
                />
                <path
                  d={`M ${x - 10} 156 L ${x} 172 L ${x + 10} 156`}
                  stroke={FRIENDLY_COLORS.mint}
                  strokeWidth={7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))}

            {/* Flechas verdes rebotando hacia arriba (fuertes en Pausa, débiles en Latido) */}
            {[270, 674].map((x, idx) => (
              <g key={idx} opacity={bounceStrength}>
                <line
                  x1={x}
                  y1={200}
                  x2={x}
                  y2={interpolate(bounceStrength, [0.22, 1], [150, 88])}
                  stroke={FRIENDLY_COLORS.mint}
                  strokeWidth={8}
                  strokeLinecap="round"
                />
                <path
                  d={`M ${x - 13} ${interpolate(bounceStrength, [0.22, 1], [166, 106])} L ${x} ${interpolate(bounceStrength, [0.22, 1], [148, 86])} L ${x + 13} ${interpolate(bounceStrength, [0.22, 1], [166, 106])}`}
                  stroke={FRIENDLY_COLORS.mint}
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))}

            {/* Etiqueta de estado arriba a la izquierda dentro del diagrama */}
            <rect
              x={36}
              y={26}
              width={248}
              height={46}
              rx={23}
              fill={isPausePhase ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.coral}
            />
            <text
              x={160}
              y={57}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={24}
              fontWeight={900}
            >
              {isPausePhase ? "PAUSA: REBOTA MÁS" : "LATIDO: ABSORBE MÁS"}
            </text>

            {/* Fondo piel suave alrededor del conducto */}
            <rect
              x={52}
              y={192}
              width={840}
              height={176}
              rx={40}
              fill={FRIENDLY_COLORS.skinBase}
              stroke="#E2E8F0"
              strokeWidth={4}
            />

            {/* Conducto sanguíneo coral redondeado */}
            <rect
              x={80}
              y={vesselTop}
              width={784}
              height={vesselHeight}
              rx={vesselHeight / 2}
              fill={FRIENDLY_COLORS.coral}
              stroke="#1E293B"
              strokeWidth={6}
            />

            {/* Gotitas/ondas amigables fluyendo dentro del conducto */}
            <g clipPath="url(#vesselClip)">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const cx = 60 + i * 140 + flowShift;
                const cy = 276 + (i % 2 === 0 ? -12 : 12);
                return (
                  <g key={i}>
                    <ellipse
                      cx={cx}
                      cy={cy}
                      rx={28}
                      ry={14}
                      fill="#FFF9F0"
                      opacity={0.34}
                    />
                    <circle
                      cx={cx - 48}
                      cy={276}
                      r={isPausePhase ? 9 : 14}
                      fill="#FCA5A5"
                      opacity={0.55}
                    />
                  </g>
                );
              })}

              {/* Halo suave de absorción en el centro durante el Latido */}
              <ellipse
                cx={472}
                cy={276}
                rx={120}
                ry={vesselHeight * 0.42}
                fill="#1E293B"
                opacity={absorbGlow * 0.22}
              />
            </g>

            {/* Indicador inferior dentro del diagrama */}
            <text
              x={472}
              y={408}
              textAnchor="middle"
              fill={FRIENDLY_COLORS.textMuted}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={24}
              fontWeight={800}
            >
              {isPausePhase
                ? "Menos sangre en el vaso → la luz verde vuelve al sensor"
                : "Más sangre en el vaso → la luz verde queda absorbida"}
            </text>
          </svg>
        </div>

        {/* Tarjetas comparativas de los 2 momentos */}
        <div
          style={{
            position: "absolute",
            top: 920,
            left: 68,
            right: 68,
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          {/* Momento 1: Latido */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "24px 32px",
              borderRadius: 30,
              backgroundColor: !isPausePhase
                ? "#FFF1ED"
                : FRIENDLY_COLORS.surfaceWhite,
              border: `5px solid ${!isPausePhase ? FRIENDLY_COLORS.coral : FRIENDLY_COLORS.borderSoft}`,
              boxShadow: CARD_SHADOW_LIGHT,
              transform: `scale(${interpolate(row1Pop, [0, 1], [0.85, !isPausePhase ? 1.02 : 0.98])})`,
              opacity: row1Pop * (!isPausePhase ? 1 : 0.68),
            }}
          >
            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 31,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Latido (más sangre) →{" "}
              <span style={{ color: FRIENDLY_COLORS.coral }}>
                Absorbe más luz
              </span>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: FRIENDLY_COLORS.coral,
                color: "#FFFFFF",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
                flexShrink: 0,
              }}
            >
              🟢⬇️
            </div>
          </div>

          {/* Momento 2: Pausa */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "24px 32px",
              borderRadius: 30,
              backgroundColor: isPausePhase
                ? "#ECFDF5"
                : FRIENDLY_COLORS.surfaceWhite,
              border: `5px solid ${isPausePhase ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.borderSoft}`,
              boxShadow: CARD_SHADOW_LIGHT,
              transform: `scale(${interpolate(row2Pop, [0, 1], [0.85, isPausePhase ? 1.02 : 0.98])})`,
              opacity: row2Pop * (isPausePhase ? 1 : 0.68),
            }}
          >
            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 31,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Pausa (menos sangre) →{" "}
              <span style={{ color: FRIENDLY_COLORS.mint }}>
                Rebota más luz
              </span>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: FRIENDLY_COLORS.mint,
                color: "#FFFFFF",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
                flexShrink: 0,
              }}
            >
              🟢⬆️
            </div>
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1350,
            left: 54,
            right: 54,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="Rojo y verde son colores opuestos: por eso funciona tan bien"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="La sangre"
        highlight="absorbe"
        suffix="la luz verde"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
