import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, PIE_SEIS_PALETTE } from "../components/FullBleedStage";
import { PIE_SEIS_SCENES, PIE_SEIS_SUBTITLES } from "../script";
import { RotationRing } from "../svg/PieSeisIllustrations";

export const Scene6ShortCircuit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Trazo antihorario del 6 en coral (frames 30 -> 185)
  const sixDraw = interpolate(frame, [30, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cortocircuito al decir "dos órdenes opuestas a la vez" (frame 310)
  const clashActive = frame >= 310;
  const footSabotaged = frame >= 440;

  const clashShake =
    frame >= 310 && frame <= 360
      ? interpolate(frame, [310, 330, 360], [16, 10, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const errorBadgePop = spring({
    frame: Math.max(0, frame - 315),
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.6 },
  });

  const sixPathLength = 820;

  return (
    <FullBleedStage
      subtitles={PIE_SEIS_SUBTITLES.scene6ShortCircuit}
      durationInFrames={PIE_SEIS_SCENES.scene6ShortCircuit.durationInFrames}
      transitionIn="slideLeft"
      shakeIntensity={clashShake}
    >
      {/* Fondo dividido diagonalmente (coral antihorario arriba-izq vs cian horario abajo-der) */}
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <polygon points="0,0 1080,0 1080,820 0,1240" fill="#1F1222" />
        <polygon points="0,1240 1080,820 1080,1920 0,1920" fill="#0C1C30" />
        {/* Línea diagonal de choque */}
        <line
          x1="0"
          y1="1240"
          x2="1080"
          y2="820"
          stroke={clashActive ? PIE_SEIS_PALETTE.coralConflict : "rgba(255,255,255,0.2)"}
          strokeWidth={clashActive ? 8 : 4}
          style={{
            filter: clashActive ? "drop-shadow(0 0 20px #FF6B4A)" : "none",
          }}
        />

        {/* Arriba-izquierda: Número 6 girando en sentido ANTIHORARIO (↺) en coral */}
        <g transform="translate(310, 740)">
          <RotationRing
            cx={0}
            cy={0}
            radius={190}
            direction="ccw"
            color={PIE_SEIS_PALETTE.coralConflict}
            rotationDeg={frame * 4.2}
          />
          <path
            d="M 62 -105 C -18 -112, -80 -38, -76 46 C -72 122, 8 148, 58 110 C 106 74, 92 2, 30 -4 C -28 -10, -72 32, -70 68"
            fill="none"
            stroke={PIE_SEIS_PALETTE.coralConflict}
            strokeWidth="22"
            strokeLinecap="round"
            strokeDasharray={sixPathLength}
            strokeDashoffset={sixPathLength * (1 - sixDraw)}
            style={{ filter: "drop-shadow(0 0 22px rgba(255, 107, 74, 0.9))" }}
          />
        </g>

        {/* Abajo-derecha: Pie intentando girar horario (↻) hasta ser saboteado a antihorario (↺) */}
        <g transform="translate(760, 1400)">
          <RotationRing
            cx={0}
            cy={0}
            radius={175}
            direction={footSabotaged ? "ccw" : "cw"}
            color={
              footSabotaged
                ? PIE_SEIS_PALETTE.coralConflict
                : PIE_SEIS_PALETTE.cyanClockwise
            }
            rotationDeg={frame * 4.5}
          />
          <text x="0" y="28" textAnchor="middle" fontSize="110">
            🦶
          </text>
        </g>

        {/* Chispas de cortocircuito en el centro al chocar ambas órdenes */}
        {clashActive && (
          <g
            transform="translate(540, 1030)"
            style={{ filter: "drop-shadow(0 0 24px #FBBF24)" }}
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
              const pulse = 70 + Math.sin(frame * 0.45 + idx) * 34;
              return (
                <line
                  key={deg}
                  x1={Math.cos((deg * Math.PI) / 180) * 34}
                  y1={Math.sin((deg * Math.PI) / 180) * 34}
                  x2={Math.cos((deg * Math.PI) / 180) * pulse}
                  y2={Math.sin((deg * Math.PI) / 180) * pulse}
                  stroke={idx % 2 === 0 ? PIE_SEIS_PALETTE.amberSix : PIE_SEIS_PALETTE.coralConflict}
                  strokeWidth="9"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        )}
      </svg>

      {/* Badge central de conflicto "↻ vs ↺ = ¡ERROR!" */}
      {clashActive && (
        <div
          style={{
            position: "absolute",
            top: 970,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(errorBadgePop, [0, 1], [0.5, 1])}) rotate(-3deg)`,
            opacity: errorBadgePop,
            padding: "20px 44px",
            borderRadius: 28,
            backgroundColor: "rgba(24, 12, 18, 0.96)",
            border: `4px solid ${PIE_SEIS_PALETTE.amberSix}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 48,
            fontWeight: 900,
            boxShadow: "0 0 46px rgba(251, 191, 36, 0.65)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          ↻ vs ↺ = ¡ERROR! ⚡
        </div>
      )}
    </FullBleedStage>
  );
};
