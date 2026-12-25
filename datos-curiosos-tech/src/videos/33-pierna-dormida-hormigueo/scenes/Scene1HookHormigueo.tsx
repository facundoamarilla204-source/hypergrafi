import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, NERVE_PALETTE } from "../components/FullBleedStage";
import { PIERNA_DORMIDA_SCENES, PIERNA_DORMIDA_SUBTITLES } from "../script";
import {
  ElectricSparksGroup,
  WarmLivingRoomBackdrop,
} from "../svg/NerveIllustrations";

export const Scene1HookHormigueo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // El personaje se levanta del sillón al decir "te parás" (175f)
  const standProgress = spring({
    frame: Math.max(0, frame - 170),
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.9 },
  });

  // Zoom dinámico hacia la pierna con chispas al decir "mil agujas" (265f)
  const camZoom = spring({
    frame: Math.max(0, frame - 260),
    fps,
    config: { damping: 15, stiffness: 125, mass: 0.85 },
  });

  const camScale = interpolate(camZoom, [0, 1], [1.0, 1.38]);
  const camPanY = interpolate(camZoom, [0, 1], [0, -180]);

  const sparksActive = frame >= 225;
  const sparkIntensity = interpolate(frame, [225, 255], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 270),
    fps,
    config: { damping: 13, stiffness: 225, mass: 0.6 },
  });

  // Posiciones del personaje al pasar de sentado a parado
  const torsoY = interpolate(standProgress, [0, 1], [1045, 835]);
  const hipY = interpolate(standProgress, [0, 1], [1235, 1080]);
  const kneeX = interpolate(standProgress, [0, 1], [670, 625]);
  const kneeY = interpolate(standProgress, [0, 1], [1255, 1275]);
  const footX = interpolate(standProgress, [0, 1], [690, 635]);
  const footY = interpolate(standProgress, [0, 1], [1465, 1485]);

  // Vibración rápida de la pierna acalambrada
  const legBuzzX = sparksActive ? Math.sin(frame * 2.8) * 6 : 0;

  return (
    <FullBleedStage
      subtitles={PIERNA_DORMIDA_SUBTITLES.scene1HookHormigueo}
      durationInFrames={PIERNA_DORMIDA_SCENES.scene1HookHormigueo.durationInFrames}
      transitionIn="zoom"
      shakeIntensity={frame >= 265 && frame <= 360 ? 4.5 : 0}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${camPanY}px) scale(${camScale})`,
          transformOrigin: "58% 66%",
        }}
      >
        <WarmLivingRoomBackdrop animFrame={frame} />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Sillón moderno minimalista */}
          <g>
            {/* Respaldo */}
            <rect
              x="255"
              y="980"
              width="290"
              height="330"
              rx="42"
              fill="#273449"
              stroke="#475569"
              strokeWidth="5"
            />
            {/* Asiento */}
            <rect
              x="275"
              y="1235"
              width="370"
              height="120"
              rx="32"
              fill="#334155"
              stroke="#64748B"
              strokeWidth="5"
            />
            {/* Apoyabrazos */}
            <rect
              x="225"
              y="1135"
              width="95"
              height="220"
              rx="28"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="5"
            />
            {/* Patas de madera */}
            <line x1="290" y1="1355" x2="275" y2="1475" stroke="#92400E" strokeWidth="16" strokeLinecap="round" />
            <line x1="600" y1="1355" x2="615" y2="1475" stroke="#92400E" strokeWidth="16" strokeLinecap="round" />
          </g>

          {/* Personaje minimalista moderno */}
          <g>
            {/* Pierna trasera (apoyo normal) */}
            <path
              d={`M 510 ${hipY} L ${kneeX - 60} ${kneeY + 10} L ${footX - 85} ${footY}`}
              fill="none"
              stroke="#475569"
              strokeWidth="44"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Pierna delantera (la que se duerme y chispea) */}
            <g transform={`translate(${legBuzzX}, 0)`}>
              {/* Halo coral/amarillo al activarse el hormigueo */}
              {sparksActive && (
                <path
                  d={`M 535 ${hipY} L ${kneeX} ${kneeY} L ${footX} ${footY}`}
                  fill="none"
                  stroke={NERVE_PALETTE.coralBlock}
                  strokeWidth="66"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={0.32 * sparkIntensity}
                  style={{ filter: "blur(12px)" }}
                />
              )}
              <path
                d={`M 535 ${hipY} L ${kneeX} ${kneeY} L ${footX} ${footY}`}
                fill="none"
                stroke={sparksActive ? NERVE_PALETTE.coralBlock : "#64748B"}
                strokeWidth="46"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Línea interna de nervio chispeando */}
              {sparksActive && (
                <path
                  d={`M 535 ${hipY + 12} L ${kneeX} ${kneeY} L ${footX} ${footY - 10}`}
                  fill="none"
                  stroke={NERVE_PALETTE.amberSpark}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="16 14"
                  strokeDashoffset={-frame * 12}
                  style={{
                    filter: "drop-shadow(0 0 12px rgba(251, 191, 36, 0.95))",
                  }}
                />
              )}
              {/* Pie / zapatilla */}
              <ellipse
                cx={footX + 22}
                cy={footY + 12}
                rx="46"
                ry="20"
                fill={sparksActive ? NERVE_PALETTE.amberSpark : "#E2E8F0"}
              />
            </g>

            {/* Torso */}
            <rect
              x="462"
              y={torsoY}
              width="124"
              height="215"
              rx="52"
              fill="#38BDF8"
              stroke="#7DD3FC"
              strokeWidth="4"
            />
            {/* Cabeza */}
            <circle
              cx="524"
              cy={torsoY - 68}
              r="54"
              fill="#FDE68A"
              stroke="#F59E0B"
              strokeWidth="4"
            />
            {/* Expresión sorprendida al pararse */}
            {sparksActive && (
              <g>
                <circle cx="540" cy={torsoY - 76} r="6" fill="#0F172A" />
                <ellipse cx="546" cy={torsoY - 52} rx="8" ry="11" fill="#0F172A" />
              </g>
            )}
            {/* Brazo apoyándose / reacción */}
            <path
              d={`M 520 ${torsoY + 55} Q 585 ${torsoY + 120} ${interpolate(standProgress, [0, 1], [595, 635])} ${interpolate(standProgress, [0, 1], [1220, torsoY + 175])}`}
              fill="none"
              stroke="#0EA5E9"
              strokeWidth="32"
              strokeLinecap="round"
            />
          </g>

          {/* Chispas de agujas coral y amarillas vibrando alrededor de la pierna */}
          {sparksActive && (
            <ElectricSparksGroup
              cx={kneeX + 12}
              cy={kneeY + 95}
              animFrame={frame}
              intensity={sparkIntensity}
              spreadX={135}
              spreadY={175}
            />
          )}
        </svg>
      </div>

      {/* Badge "¡Mil agujas! ⚡😖" */}
      {frame >= 268 && (
        <div
          style={{
            position: "absolute",
            bottom: 300,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`,
            opacity: badgePop,
            padding: "20px 44px",
            borderRadius: 28,
            backgroundColor: "rgba(32, 14, 18, 0.94)",
            border: `4px solid ${NERVE_PALETTE.coralBlock}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 44,
            fontWeight: 900,
            boxShadow: "0 0 42px rgba(255, 107, 74, 0.6)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          ¡Mil agujas! ⚡😖
        </div>
      )}
    </FullBleedStage>
  );
};
