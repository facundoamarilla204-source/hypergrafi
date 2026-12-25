import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, NERVE_PALETTE } from "../components/FullBleedStage";
import { PIERNA_DORMIDA_SCENES, PIERNA_DORMIDA_SUBTITLES } from "../script";
import { NeuralNetworkBackdrop } from "../svg/NerveIllustrations";

export const Scene4AplastandoCable: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fuerza/peso aplastando el cable al decir "tu propio peso aplasta ese cable" (~220f)
  const crush = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.95 },
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 265),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.62 },
  });

  // Deformación del cable horizontal por la presión superior
  const pressY = interpolate(crush, [0, 1], [860, 1140]);
  const pinchDepth = interpolate(crush, [0, 1], [0, 74]);
  const isBlocked = crush > 0.55;

  // Pulsos que avanzan desde la izquierda y rebotan en el bloqueo
  const pulseT = (frame % 48) / 48;
  const bounceX = isBlocked
    ? pulseT < 0.55
      ? interpolate(pulseT, [0, 0.55], [140, 475])
      : interpolate(pulseT, [0.55, 1], [475, 290])
    : interpolate(pulseT, [0, 1], [120, 960]);

  return (
    <FullBleedStage
      subtitles={PIERNA_DORMIDA_SUBTITLES.scene4AplastandoCable}
      durationInFrames={PIERNA_DORMIDA_SCENES.scene4AplastandoCable.durationInFrames}
      transitionIn="slideLeft"
      shakeIntensity={frame >= 225 && frame <= 265 ? 5.5 : 0}
    >
      <NeuralNetworkBackdrop
        animFrame={frame}
        accentColor={isBlocked ? NERVE_PALETTE.coralBlock : NERVE_PALETTE.cyanSignal}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Silueta superior estilizada de piernas cruzadas haciendo peso */}
        <g transform={`translate(0, ${pressY - 1140})`}>
          {/* Bloque de peso / pierna superior apoyada */}
          <path
            d="M 280 730 C 340 890, 430 1065, 540 1125 C 650 1065, 740 890, 800 730 Z"
            fill="rgba(255, 107, 74, 0.16)"
            stroke={NERVE_PALETTE.coralBlock}
            strokeWidth="6"
          />
          {/* Flechas de fuerza descendente */}
          {[-95, 0, 95].map((dx, i) => (
            <g
              key={i}
              transform={`translate(${540 + dx}, ${890 + Math.sin(frame * 0.18 + i) * 10})`}
            >
              <line
                x1="0"
                y1="-45"
                x2="0"
                y2="45"
                stroke={NERVE_PALETTE.coralBlock}
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M -22 22 L 0 52 L 22 22"
                fill="none"
                stroke={NERVE_PALETTE.coralBlock}
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))}
          {/* Etiqueta PESO */}
          <text
            x="540"
            y="815"
            textAnchor="middle"
            fill={NERVE_PALETTE.amberSpark}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize="40"
            fontWeight="900"
            letterSpacing="0.08em"
          >
            PESO CORPORAL
          </text>
        </g>

        {/* Cable nervioso horizontal que se achata en el centro (x=540, y=1230) */}
        <g>
          {/* Contorno superior del cable aplastado */}
          <path
            d={`M 40 1140 L 340 1140 C 440 1140, 465 ${1140 + pinchDepth}, 540 ${1140 + pinchDepth} C 615 ${1140 + pinchDepth}, 640 1140, 740 1140 L 1040 1140 L 1040 1320 L 740 1320 C 640 1320, 615 ${1320 - pinchDepth * 0.45}, 540 ${1320 - pinchDepth * 0.45} C 465 ${1320 - pinchDepth * 0.45}, 440 1320, 340 1320 L 40 1320 Z`}
            fill={isBlocked ? "rgba(255, 107, 74, 0.14)" : "rgba(56, 189, 248, 0.15)"}
            stroke={isBlocked ? NERVE_PALETTE.coralBlock : NERVE_PALETTE.cyanSignal}
            strokeWidth="7"
          />

          {/* Zona de compresión brillante en coral */}
          {isBlocked && (
            <ellipse
              cx="540"
              cy="1245"
              rx="92"
              ry="42"
              fill={NERVE_PALETTE.coralBlock}
              opacity={0.35 + Math.sin(frame * 0.25) * 0.12}
              style={{ filter: "blur(14px)" }}
            />
          )}

          {/* Pulsos eléctricos que chocan y rebotan en el aplastamiento */}
          <circle
            cx={bounceX}
            cy="1230"
            r="22"
            fill={isBlocked && pulseT >= 0.5 ? NERVE_PALETTE.amberSpark : NERVE_PALETTE.cyanLight}
            style={{
              filter: `drop-shadow(0 0 20px ${isBlocked && pulseT >= 0.5 ? NERVE_PALETTE.amberSpark : NERVE_PALETTE.cyanSignal})`,
            }}
          />
          <line
            x1={bounceX - 55}
            y1="1230"
            x2={bounceX}
            y2="1230"
            stroke={NERVE_PALETTE.cyanSignal}
            strokeWidth="12"
            strokeLinecap="round"
            opacity={0.75}
          />

          {/* Onda de choque cuando el pulso rebota en el bloqueo */}
          {isBlocked && pulseT > 0.48 && pulseT < 0.72 && (
            <circle
              cx="495"
              cy="1230"
              r={interpolate(pulseT, [0.48, 0.72], [15, 78])}
              fill="none"
              stroke={NERVE_PALETTE.amberSpark}
              strokeWidth="6"
              opacity={interpolate(pulseT, [0.48, 0.72], [0.95, 0])}
            />
          )}

          {/* Lado derecho apagado sin señal tras el bloqueo */}
          {isBlocked && (
            <line
              x1="635"
              y1="1230"
              x2="990"
              y2="1230"
              stroke="#475569"
              strokeWidth="8"
              strokeDasharray="16 20"
              opacity={0.55}
            />
          )}
        </g>
      </svg>

      {/* Badge "Presión = Señal bloqueada ⛔" */}
      {frame >= 260 && (
        <div
          style={{
            position: "absolute",
            bottom: 270,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`,
            opacity: badgePop,
            padding: "20px 40px",
            borderRadius: 28,
            backgroundColor: "rgba(32, 14, 18, 0.94)",
            border: `4px solid ${NERVE_PALETTE.coralBlock}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: "0 0 42px rgba(255, 107, 74, 0.58)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Presión = Señal bloqueada ⛔
        </div>
      )}
    </FullBleedStage>
  );
};
