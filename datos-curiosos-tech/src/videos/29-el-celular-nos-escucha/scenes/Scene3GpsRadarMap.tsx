import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CELULAR_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import { CELULAR_ESCUCHA_SCENES, CELULAR_ESCUCHA_SUBTITLES } from "../script";

export const Scene3GpsRadarMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mapPanX = interpolate(frame, [0, 422], [-35, 35]);
  const mapPanY = interpolate(frame, [0, 422], [30, -30]);

  const badgeEnter = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  const ring1 = (frame * 3.2) % 240;
  const ring2 = ((frame + 40) * 3.2) % 240;

  return (
    <FullBleedStage
      subtitles={CELULAR_ESCUCHA_SUBTITLES.scene3GpsRadarMap}
      durationInFrames={CELULAR_ESCUCHA_SCENES.scene3GpsRadarMap.durationInFrames}
      transitionIn="slideUp"
    >
      {/* Mapa nocturno cenital full-bleed con paneo suave */}
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${mapPanX}px, ${mapPanY}px) scale(1.12)`,
        }}
      >
        <rect x="0" y="0" width="1080" height="1920" fill="#0A1324" />

        {/* Calles y manzanas de ciudad nocturna */}
        <g stroke="#1E293B" strokeWidth="18">
          {[220, 460, 700, 940].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="1920" />
          ))}
          {[360, 620, 880, 1140, 1400, 1660].map((y) => (
            <line key={y} x1="0" y1={y} x2="1080" y2={y} />
          ))}
        </g>
        {/* Avenidas diagonales sutiles */}
        <line x1="0" y1="740" x2="1080" y2="1280" stroke="#1E3A5F" strokeWidth="26" opacity="0.55" />

        {/* Anillos de radar GPS superpuestos de ambos celulares */}
        {[
          { cx: 455, cy: 1020, label: "Tu celu" },
          { cx: 625, cy: 1055, label: "Tu amigo" },
        ].map((p, idx) => (
          <g key={idx}>
            <circle
              cx={p.cx}
              cy={p.cy}
              r={40 + ring1}
              fill="none"
              stroke={CELULAR_PALETTE.cyanGps}
              strokeWidth="5"
              opacity={Math.max(0, 1 - ring1 / 240) * 0.85}
            />
            <circle
              cx={p.cx}
              cy={p.cy}
              r={40 + ring2}
              fill="none"
              stroke={CELULAR_PALETTE.mintAlgo}
              strokeWidth="4"
              opacity={Math.max(0, 1 - ring2 / 240) * 0.65}
            />
            {/* Punto GPS central */}
            <circle
              cx={p.cx}
              cy={p.cy}
              r="28"
              fill={CELULAR_PALETTE.cyanGps}
              stroke="#FFFFFF"
              strokeWidth="6"
              style={{ filter: "drop-shadow(0 0 22px rgba(56, 189, 248, 0.95))" }}
            />
            <text
              x={p.cx}
              y={p.cy + 72}
              textAnchor="middle"
              fill="#E2E8F0"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize="30"
              fontWeight="800"
            >
              {p.label}
            </text>
          </g>
        ))}

        {/* Zona de superposición GPS iluminada */}
        <ellipse
          cx="540"
          cy="1038"
          rx="165"
          ry="110"
          fill="rgba(56, 189, 248, 0.16)"
          stroke={CELULAR_PALETTE.cyanGps}
          strokeWidth="3"
          strokeDasharray="12 10"
        />
      </svg>

      {/* Badge "Misma ubicación • 1 hora 📍" */}
      {frame >= 205 && (
        <div
          style={{
            position: "absolute",
            bottom: 340,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgeEnter, [0, 1], [0.75, 1])})`,
            opacity: badgeEnter,
            padding: "18px 38px",
            borderRadius: 999,
            backgroundColor: "rgba(11, 18, 32, 0.94)",
            border: `3.5px solid ${CELULAR_PALETTE.cyanGps}`,
            color: CELULAR_PALETTE.cyanGps,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: "0 0 36px rgba(56, 189, 248, 0.55)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Misma ubicación • 1 hora 📍
        </div>
      )}
    </FullBleedStage>
  );
};
