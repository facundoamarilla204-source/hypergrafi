import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CELULAR_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import { CELULAR_ESCUCHA_SCENES, CELULAR_ESCUCHA_SUBTITLES } from "../script";

const NETWORK_NODES = [
  { x: 160, y: 560 },
  { x: 910, y: 520 },
  { x: 130, y: 1120 },
  { x: 940, y: 1080 },
  { x: 240, y: 1560 },
  { x: 840, y: 1580 },
  { x: 540, y: 1660 },
  { x: 540, y: 500 },
];

export const Scene2MicCrossedOut: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tacha el micrófono con X cian al decir "micrófono" (195f)
  const crossEnter = spring({
    frame: Math.max(0, frame - 195),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.6 },
  });

  // Zoom-out rápido revelando la red gigante de datos detrás
  const zoomOut = spring({
    frame: Math.max(0, frame - 240),
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });

  const micScale = interpolate(zoomOut, [0, 1], [1.22, 0.85]);
  const netOpacity = interpolate(zoomOut, [0, 1], [0.15, 0.9]);
  const pulseOffset = -(frame * 5);

  return (
    <FullBleedStage
      subtitles={CELULAR_ESCUCHA_SUBTITLES.scene2MicCrossedOut}
      durationInFrames={CELULAR_ESCUCHA_SCENES.scene2MicCrossedOut.durationInFrames}
      transitionIn="cut"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 52%, #13253E 0%, #0B1220 65%, #070C17 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Red gigante de datos revelada detrás */}
        <g opacity={netOpacity}>
          {NETWORK_NODES.map((n, i) => (
            <g key={i}>
              <line
                x1={540}
                y1={1020}
                x2={n.x}
                y2={n.y}
                stroke={CELULAR_PALETTE.cyanGps}
                strokeWidth="4"
                strokeDasharray="18 16"
                strokeDashoffset={pulseOffset - i * 15}
                opacity="0.65"
              />
              <circle
                cx={n.x}
                cy={n.y}
                r={14 + Math.sin(frame * 0.1 + i) * 4}
                fill={i % 2 === 0 ? CELULAR_PALETTE.cyanGps : CELULAR_PALETTE.mintAlgo}
                style={{ filter: "drop-shadow(0 0 12px #38BDF8)" }}
              />
            </g>
          ))}
        </g>

        {/* Gran ícono de micrófono central */}
        <g transform={`translate(540, 1020) scale(${micScale})`}>
          <circle
            cx="0"
            cy="0"
            r="225"
            fill="rgba(15, 23, 42, 0.85)"
            stroke={crossEnter > 0.2 ? CELULAR_PALETTE.cyanGps : CELULAR_PALETTE.coralAd}
            strokeWidth="8"
            style={{
              filter:
                crossEnter > 0.2
                  ? "drop-shadow(0 0 28px rgba(56, 189, 248, 0.5))"
                  : "drop-shadow(0 0 28px rgba(255, 107, 74, 0.55))",
            }}
          />
          {/* Cápsula del micrófono */}
          <rect
            x="-46"
            y="-118"
            width="92"
            height="148"
            rx="46"
            fill="#E2E8F0"
            stroke="#94A3B8"
            strokeWidth="6"
          />
          <line x1="-26" y1="-70" x2="26" y2="-70" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          <line x1="-26" y1="-42" x2="26" y2="-42" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          {/* Soporte del micrófono */}
          <path
            d="M -78 -16 A 78 78 0 0 0 78 -16"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <line x1="0" y1="62" x2="0" y2="112" stroke="#CBD5E1" strokeWidth="12" strokeLinecap="round" />
          <line x1="-48" y1="112" x2="48" y2="112" stroke="#CBD5E1" strokeWidth="12" strokeLinecap="round" />

          {/* Gran "X" luminosa en cian tachando el micrófono */}
          <g
            opacity={crossEnter}
            transform={`scale(${interpolate(crossEnter, [0, 1], [1.4, 1])})`}
            style={{ filter: "drop-shadow(0 0 20px rgba(56, 189, 248, 0.9))" }}
          >
            <line
              x1="-145"
              y1="-145"
              x2="145"
              y2="145"
              stroke={CELULAR_PALETTE.cyanGps}
              strokeWidth="24"
              strokeLinecap="round"
            />
            <line
              x1="145"
              y1="-145"
              x2="-145"
              y2="145"
              stroke={CELULAR_PALETTE.cyanGps}
              strokeWidth="24"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>

      {/* Badge "No es el micrófono ❌" */}
      {frame >= 190 && (
        <div
          style={{
            position: "absolute",
            bottom: 330,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(crossEnter, [0, 1], [0.75, 1])})`,
            opacity: crossEnter,
            padding: "18px 38px",
            borderRadius: 26,
            backgroundColor: "rgba(11, 18, 32, 0.94)",
            border: `3.5px solid ${CELULAR_PALETTE.cyanGps}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 42,
            fontWeight: 900,
            boxShadow: "0 0 36px rgba(56, 189, 248, 0.5)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          No es el micrófono ❌
        </div>
      )}
    </FullBleedStage>
  );
};
