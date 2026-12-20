import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CrossSectionStage, HUESOS_PALETTE } from "../components/CrossSectionStage";
import { HUESOS_LLUVIA_SCENES, HUESOS_LLUVIA_SUBTITLES } from "../script";

export const Scene3BarometerDrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dialEnter = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 16, stiffness: 170, mass: 0.8 },
  });

  // Aguja del barómetro baja rápido al decir "la presión atmosférica del aire baja de golpe" (170f -> 300f)
  const dropProgress = interpolate(frame, [165, 290], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const needleAngle = interpolate(dropProgress, [0, 1], [48, -56]);
  const hpaValue = Math.round(interpolate(dropProgress, [0, 1], [1022, 986]));

  const badgeEnter = spring({
    frame: Math.max(0, frame - 175),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  return (
    <CrossSectionStage
      subtitles={HUESOS_LLUVIA_SUBTITLES.scene3BarometerDrop}
      durationInFrames={HUESOS_LLUVIA_SCENES.scene3BarometerDrop.durationInFrames}
      stageBackground="linear-gradient(180deg, #0D1528 0%, #16223C 55%, #1E2438 100%)"
      stageBorderColor="rgba(56, 189, 248, 0.35)"
    >
      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Nubes de tormenta en el cielo */}
        <g opacity="0.85">
          <ellipse cx="220" cy="145" rx="135" ry="54" fill="#1E293B" />
          <ellipse cx="775" cy="155" rx="145" ry="58" fill="#1E293B" />
          <ellipse cx="496" cy="115" rx="190" ry="62" fill="#334155" opacity="0.7" />
        </g>

        {/* Casa en corte transversal en la parte inferior */}
        <g transform="translate(156, 650)">
          {/* Techo a dos aguas */}
          <polygon
            points="340,-105 -20,55 700,55"
            fill="#475569"
            stroke="#64748B"
            strokeWidth="6"
          />
          {/* Estructura interior */}
          <rect
            x="30"
            y="55"
            width="620"
            height="340"
            rx="16"
            fill="#1F2438"
            stroke="#475569"
            strokeWidth="6"
          />
          {/* Luz cálida interior */}
          <rect x="65" y="95" width="210" height="220" rx="12" fill="#2A2438" />
          <circle cx="170" cy="180" r="56" fill="#FBBF24" opacity="0.18" />
          {/* Ventana interior */}
          <rect x="370" y="110" width="215" height="170" rx="14" fill="#0F172A" stroke="#475569" strokeWidth="6" />
          <line x1="477" y1="110" x2="477" y2="280" stroke="#475569" strokeWidth="5" />
          <line x1="370" y1="195" x2="585" y2="195" stroke="#475569" strokeWidth="5" />
        </g>

        {/* Barómetro analógico/digital sobre el techo */}
        <g
          transform={`translate(496, 370) scale(${interpolate(dialEnter, [0, 1], [0.8, 1])})`}
          opacity={dialEnter}
        >
          <circle
            cx="0"
            cy="0"
            r="175"
            fill="#0F172A"
            stroke={HUESOS_PALETTE.cyanPressure}
            strokeWidth="10"
            style={{ filter: "drop-shadow(0 0 28px rgba(56, 189, 248, 0.5))" }}
          />

          {/* Arco de tormenta (izq) a estable (der) */}
          <path
            d="M -125 25 A 128 128 0 0 1 0 -128"
            fill="none"
            stroke={HUESOS_PALETTE.coralNerve}
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 0 -128 A 128 128 0 0 1 125 25"
            fill="none"
            stroke={HUESOS_PALETTE.mintScience}
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* Etiquetas de zona */}
          <text
            x="-98"
            y="60"
            textAnchor="middle"
            fill={HUESOS_PALETTE.coralNerve}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize="22"
            fontWeight="800"
          >
            TORMENTA ⛈️
          </text>
          <text
            x="98"
            y="60"
            textAnchor="middle"
            fill={HUESOS_PALETTE.mintScience}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize="22"
            fontWeight="800"
          >
            ESTABLE ☀️
          </text>

          {/* Aguja animada */}
          <g transform={`rotate(${needleAngle})`}>
            <polygon points="-8,12 0,-118 8,12" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="14" fill={HUESOS_PALETTE.cyanPressure} />
          </g>

          {/* Lectura digital hPa */}
          <rect x="-78" y="80" width="156" height="48" rx="12" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.5" />
          <text
            x="0"
            y="112"
            textAnchor="middle"
            fill={dropProgress > 0.5 ? HUESOS_PALETTE.cyanPressure : "#FFFFFF"}
            fontFamily="monospace"
            fontSize="28"
            fontWeight="900"
          >
            {hpaValue} hPa
          </text>
        </g>
      </svg>

      {/* Badge "Presión atmosférica ⬇️" */}
      {frame >= 170 && (
        <div
          style={{
            position: "absolute",
            top: 86,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgeEnter, [0, 1], [0.8, 1])})`,
            opacity: badgeEnter,
            padding: "16px 32px",
            borderRadius: 24,
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: `3px solid ${HUESOS_PALETTE.cyanPressure}`,
            color: HUESOS_PALETTE.cyanPressure,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 36,
            fontWeight: 900,
            boxShadow: "0 0 32px rgba(56, 189, 248, 0.45)",
            whiteSpace: "nowrap",
          }}
        >
          Presión atmosférica ⬇️
        </div>
      )}
    </CrossSectionStage>
  );
};
