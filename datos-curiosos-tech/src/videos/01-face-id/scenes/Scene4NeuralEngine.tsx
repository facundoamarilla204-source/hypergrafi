import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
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
import { FACE_ID_SCENES } from "../script";
import {
  FriendlyBadgePill,
  FriendlyFaceSvg,
  ShieldLockSvg,
} from "../svg/FriendlyIllustrations";

export const Scene4NeuralEngine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = FACE_ID_SCENES.scene4NeuralEngine;

  const enter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Transformación breve de puntitos a barras/números simples (frames 32 -> 76)
  const codeMorph = interpolate(frame, [32, 76], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Viaje y encaje perfecto de "Tu Cara" dentro de "En tu celular"
  const snapProgress = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: FRIENDLY_SPRING.snap,
  });

  // Tarjeta de privacidad local con escudo
  const shieldPop = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Píldora inferior de conclusión
  const bottomPillPop = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const leftPieceX = interpolate(snapProgress, [0, 1], [-52, 0]);
  const rightPieceX = interpolate(snapProgress, [0, 1], [52, 0]);
  const isMatched = snapProgress > 0.85;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={26}
      >
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 34,
            opacity: enter,
            transform: `scale(${interpolate(enter, [0, 1], [0.88, 1])})`,
          }}
        >
          {/* SVG de las 2 piezas de rompecabezas encajando */}
          <svg
            width={920}
            height={480}
            viewBox="0 0 920 500"
            fill="none"
            style={{ overflow: "visible" }}
          >
            {/* Pieza Derecha: "En tu celular" (código único en barras/números simples) */}
            <g transform={`translate(${rightPieceX}, 0)`}>
              <path
                d="M 466 32 L 826 32 Q 862 32 862 68 L 862 432 Q 862 468 826 468 L 466 468 L 466 302 C 466 302 522 308 522 250 C 522 192 466 198 466 198 Z"
                fill="rgba(30, 41, 59, 0.08)"
                transform="translate(0, 14)"
              />
              <path
                d="M 466 32 L 826 32 Q 862 32 862 68 L 862 432 Q 862 468 826 468 L 466 468 L 466 302 C 466 302 522 308 522 250 C 522 192 466 198 466 198 Z"
                fill="#EFF6FF"
                stroke={isMatched ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.skyBlue}
                strokeWidth={6}
                strokeLinejoin="round"
              />

              <rect
                x={556}
                y={64}
                width={254}
                height={52}
                rx={26}
                fill={FRIENDLY_COLORS.skyBlue}
              />
              <text
                x={683}
                y={99}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={28}
                fontWeight={800}
              >
                En tu celular
              </text>

              {/* Transición de puntitos a barras/números simples del código único */}
              <g transform="translate(683, 276)">
                <circle r={104} fill="#FFFFFF" stroke="#BFDBFE" strokeWidth={5} />

                {/* Fase 1: puntitos */}
                <g opacity={1 - codeMorph * 0.75}>
                  {[
                    { x: -34, y: -36 },
                    { x: 0, y: -48 },
                    { x: 34, y: -36 },
                    { x: -46, y: 0 },
                    { x: 0, y: -6 },
                    { x: 46, y: 0 },
                  ].map((pt, i) => (
                    <circle
                      key={i}
                      cx={pt.x}
                      cy={pt.y}
                      r={7}
                      fill={FRIENDLY_COLORS.skyBlue}
                    />
                  ))}
                </g>

                {/* Fase 2: barras + código numérico simple */}
                <g opacity={codeMorph}>
                  {[
                    { x: -52, h: 36 },
                    { x: -26, h: 64 },
                    { x: 0, h: 48 },
                    { x: 26, h: 72 },
                    { x: 52, h: 42 },
                  ].map((b, i) => (
                    <rect
                      key={i}
                      x={b.x - 8}
                      y={12 - b.h * codeMorph}
                      width={16}
                      height={b.h * codeMorph}
                      rx={8}
                      fill={isMatched ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.skyBlue}
                    />
                  ))}
                  <text
                    x={0}
                    y={54}
                    textAnchor="middle"
                    fill={isMatched ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.textNavy}
                    fontFamily={BLUEPRINT_FONTS.sans}
                    fontSize={28}
                    fontWeight={900}
                  >
                    04 • 82 • 91
                  </text>
                </g>
              </g>
            </g>

            {/* Pieza Izquierda: Tarjeta "Tu Cara" */}
            <g transform={`translate(${leftPieceX}, 0)`}>
              <path
                d="M 94 32 L 456 32 L 456 198 C 456 198 512 192 512 250 C 512 308 456 302 456 302 L 456 468 L 94 468 Q 58 468 58 432 L 58 68 Q 58 32 94 32 Z"
                fill="rgba(30, 41, 59, 0.08)"
                transform="translate(0, 14)"
              />
              <path
                d="M 94 32 L 456 32 L 456 198 C 456 198 512 192 512 250 C 512 308 456 302 456 302 L 456 468 L 94 468 Q 58 468 58 432 L 58 68 Q 58 32 94 32 Z"
                fill={FRIENDLY_COLORS.surfaceWhite}
                stroke={isMatched ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.coral}
                strokeWidth={6}
                strokeLinejoin="round"
              />

              <rect
                x={146}
                y={64}
                width={210}
                height={52}
                rx={26}
                fill={FRIENDLY_COLORS.coral}
              />
              <text
                x={251}
                y={99}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={28}
                fontWeight={800}
              >
                Tu Cara
              </text>

              <g transform="translate(134, 158)">
                <FriendlyFaceSvg
                  mood={isMatched ? "happy" : "neutral"}
                  constellationProgress={1}
                  size={235}
                />
              </g>
            </g>
          </svg>

          {/* Tarjeta de privacidad con escudo */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 28,
              padding: "20px 34px",
              border: `3.5px solid ${FRIENDLY_COLORS.skyBlue}`,
              boxShadow: CARD_SHADOW_LIGHT,
              display: "flex",
              alignItems: "center",
              gap: 20,
              maxWidth: 880,
              transform: `scale(${interpolate(shieldPop, [0, 1], [0.8, 1])})`,
              opacity: shieldPop,
            }}
          >
            <ShieldLockSvg size={78} />
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 31,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.textNavy,
                }}
              >
                Guardado solo en tu celular
              </span>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 27,
                  fontWeight: 700,
                  color: FRIENDLY_COLORS.skyBlue,
                }}
              >
                (no va a internet)
              </span>
            </div>
          </div>

          {/* Píldora inferior de conclusión */}
          <div
            style={{
              transform: `translateY(${interpolate(bottomPillPop, [0, 1], [20, 0])}px)`,
              opacity: bottomPillPop,
            }}
          >
            <FriendlyBadgePill
              text="Si los mapas coinciden → ¡Acceso permitido!"
              bg={FRIENDLY_COLORS.mint}
              textColor="#FFFFFF"
            />
          </div>
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Crea tu"
        highlight="código único"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
