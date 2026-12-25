import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, NERVE_PALETTE } from "../components/FullBleedStage";
import { PIERNA_DORMIDA_SCENES, PIERNA_DORMIDA_SUBTITLES } from "../script";
import { NeuralNetworkBackdrop } from "../svg/NerveIllustrations";

export const Scene2SangreVsNervio: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrada de la gota de sangre tachada (~65f)
  const bloodPop = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 15, stiffness: 210, mass: 0.65 },
  });

  const crossProgress = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.6 },
  });

  // Activación del haz de fibras nerviosas al decir "el verdadero culpable es uno de tus nervios" (~165f)
  const nervePop = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: { damping: 14, stiffness: 215, mass: 0.68 },
  });

  const pulseOffset = -(frame * 11);

  return (
    <FullBleedStage
      subtitles={PIERNA_DORMIDA_SUBTITLES.scene2SangreVsNervio}
      durationInFrames={PIERNA_DORMIDA_SCENES.scene2SangreVsNervio.durationInFrames}
      transitionIn="cut"
    >
      <NeuralNetworkBackdrop
        animFrame={frame}
        accentColor={frame >= 165 ? NERVE_PALETTE.cyanSignal : NERVE_PALETTE.coralBlock}
      />

      {/* División vertical full-bleed (arriba sangre tachada, abajo haz nervioso cian) */}
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Separador diagonal sutil entre ambos bloques */}
        <line
          x1="90"
          y1="1085"
          x2="990"
          y2="1055"
          stroke="rgba(148, 163, 184, 0.25)"
          strokeWidth="4"
          strokeDasharray="16 14"
        />

        {/* MITAD SUPERIOR: Gota de sangre tachada suavemente */}
        <g
          transform={`translate(540, 745) scale(${interpolate(bloodPop, [0, 1], [0.75, 1])})`}
          opacity={interpolate(nervePop, [0, 1], [1, 0.42])}
        >
          <circle
            cx="0"
            cy="0"
            r="175"
            fill="rgba(255, 107, 74, 0.1)"
            stroke="rgba(255, 107, 74, 0.35)"
            strokeWidth="4"
          />
          {/* Gota de sangre */}
          <path
            d="M 0 -105 C 55 -35, 86 12, 86 52 C 86 98, 48 132, 0 132 C -48 132, -86 98, -86 52 C -86 12, -55 -35, 0 -105 Z"
            fill="#DC2626"
            stroke="#FCA5A5"
            strokeWidth="6"
          />
          {/* Brillo de la gota */}
          <path
            d="M -36 32 C -38 56, -24 78, -8 86"
            fill="none"
            stroke="rgba(255, 255, 255, 0.55)"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Tache suave coral animado */}
          <g opacity={crossProgress}>
            <line
              x1="-125"
              y1="-110"
              x2={interpolate(crossProgress, [0, 1], [-125, 125])}
              y2={interpolate(crossProgress, [0, 1], [-110, 110])}
              stroke={NERVE_PALETTE.coralBlock}
              strokeWidth="18"
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 16px rgba(255, 107, 74, 0.85))" }}
            />
            <line
              x1="125"
              y1="-110"
              x2={interpolate(crossProgress, [0, 1], [125, -125])}
              y2={interpolate(crossProgress, [0, 1], [-110, 110])}
              stroke={NERVE_PALETTE.coralBlock}
              strokeWidth="18"
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 16px rgba(255, 107, 74, 0.85))" }}
            />
          </g>
        </g>

        {/* MITAD INFERIOR: Haz de fibras nerviosas iluminándose en cian */}
        <g
          transform={`translate(540, 1385) scale(${interpolate(nervePop, [0, 1], [0.82, 1.06])})`}
          opacity={interpolate(nervePop, [0, 1], [0.22, 1])}
        >
          {/* Glow cian de fondo */}
          <ellipse
            cx="0"
            cy="0"
            rx="380"
            ry="150"
            fill={NERVE_PALETTE.cyanSignal}
            opacity={0.14}
            style={{ filter: "blur(24px)" }}
          />
          {/* Vaina translúcida del nervio */}
          <rect
            x="-390"
            y="-88"
            width="780"
            height="176"
            rx="88"
            fill="rgba(56, 189, 248, 0.14)"
            stroke={NERVE_PALETTE.cyanSignal}
            strokeWidth="5"
          />
          {/* Fibras nerviosas internas con pulsos eléctricos cian */}
          {[-42, -14, 14, 42].map((dy, idx) => (
            <g key={idx}>
              <path
                d={`M -370 ${dy} Q -180 ${dy - 14} 0 ${dy} T 370 ${dy}`}
                fill="none"
                stroke="#0284C7"
                strokeWidth="9"
                opacity={0.6}
              />
              <path
                d={`M -370 ${dy} Q -180 ${dy - 14} 0 ${dy} T 370 ${dy}`}
                fill="none"
                stroke={idx % 2 === 0 ? NERVE_PALETTE.cyanLight : NERVE_PALETTE.mintRecovery}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="48 76"
                strokeDashoffset={pulseOffset - idx * 32}
                style={{
                  filter: "drop-shadow(0 0 14px rgba(56, 189, 248, 0.95))",
                }}
              />
            </g>
          ))}
        </g>
      </svg>

      {/* Etiqueta 1: "Sangre cortada ❌" */}
      <div
        style={{
          position: "absolute",
          top: 955,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(crossProgress, [0, 1], [0.85, 1])})`,
          opacity: interpolate(nervePop, [0, 1], [1, 0.55]),
          padding: "14px 36px",
          borderRadius: 24,
          backgroundColor: "rgba(32, 14, 18, 0.92)",
          border: `3.5px solid ${NERVE_PALETTE.coralBlock}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 38,
          fontWeight: 900,
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        Sangre cortada ❌
      </div>

      {/* Etiqueta 2: "Nervio aplastado ✅" */}
      {frame >= 165 && (
        <div
          style={{
            position: "absolute",
            bottom: 245,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(nervePop, [0, 1], [0.72, 1])})`,
            opacity: nervePop,
            padding: "18px 42px",
            borderRadius: 26,
            backgroundColor: "rgba(11, 24, 42, 0.95)",
            border: `4px solid ${NERVE_PALETTE.cyanSignal}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 42,
            fontWeight: 900,
            boxShadow: "0 0 38px rgba(56, 189, 248, 0.55)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Nervio aplastado ✅
        </div>
      )}
    </FullBleedStage>
  );
};
