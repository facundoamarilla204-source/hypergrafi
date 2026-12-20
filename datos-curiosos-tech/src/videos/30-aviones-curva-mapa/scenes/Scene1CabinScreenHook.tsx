import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { AVIONES_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import { AVIONES_CURVA_SCENES, AVIONES_CURVA_SUBTITLES } from "../script";
import { AirplaneIcon, StylizedWorldMapSvg } from "../svg/AvionesCurvaIllustrations";

export const Scene1CabinScreenHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Zoom-in ágil hacia la pantalla del asiento de adelante
  const camZoom = spring({
    frame: Math.max(0, frame - 60),
    fps,
    config: { damping: 16, stiffness: 115, mass: 0.9 },
  });

  const camScale = interpolate(camZoom, [0, 1], [1.0, 1.38]);
  const camPanY = interpolate(camZoom, [0, 1], [0, -75]);

  // Avioncito avanzando a lo largo de la curva en la pantallita
  const planeT = interpolate(frame, [40, 390], [0.1, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const planeX = interpolate(planeT, [0, 1], [230, 845]);
  const planeY = 1090 - Math.sin(planeT * Math.PI) * 195;
  const planeRot = interpolate(planeT, [0, 0.5, 1], [-32, 0, 32]);

  const badgeEnter = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={AVIONES_CURVA_SUBTITLES.scene1CabinScreenHook}
      durationInFrames={AVIONES_CURVA_SCENES.scene1CabinScreenHook.durationInFrames}
      transitionIn="zoom"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${camPanY}px) scale(${camScale})`,
          transformOrigin: "50% 55%",
        }}
      >
        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Fondo cabina nocturna de avión */}
          <rect x="0" y="0" width="1080" height="1920" fill="#09101E" />
          {/* Luces azules sutiles de cabina arriba */}
          <ellipse cx="540" cy="420" rx="520" ry="180" fill="#1D4ED8" opacity="0.16" style={{ filter: "blur(45px)" }} />

          {/* Respaldo del asiento de adelante */}
          <rect
            x="90"
            y="620"
            width="900"
            height="1220"
            rx="96"
            fill="#1E293B"
            stroke="#334155"
            strokeWidth="8"
          />

          {/* Marco de la pantallita del asiento */}
          <rect
            x="145"
            y="740"
            width="790"
            height="530"
            rx="34"
            fill="#0F172A"
            stroke="#475569"
            strokeWidth="8"
            style={{ filter: "drop-shadow(0 0 36px rgba(56, 189, 248, 0.35))" }}
          />

          {/* Mapa vectorial dentro de la pantallita */}
          <StylizedWorldMapSvg x={170} y={765} width={740} height={480} />

          {/* Ruta curva gigante hacia arriba */}
          <path
            d="M 230 1090 Q 540 700 845 1090"
            fill="none"
            stroke={AVIONES_PALETTE.cyanRoute}
            strokeWidth="8"
            strokeDasharray="20 14"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 12px rgba(56, 189, 248, 0.85))" }}
          />
          <circle cx="230" cy="1090" r="11" fill={AVIONES_PALETTE.amberPlane} />
          <circle cx="845" cy="1090" r="11" fill={AVIONES_PALETTE.amberPlane} />

          <AirplaneIcon x={planeX} y={planeY} rotationDeg={planeRot} scale={1.15} />
        </svg>
      </div>

      {/* Badge "¿Por qué da tanta vuelta? 🤔" */}
      {frame >= 205 && (
        <div
          style={{
            position: "absolute",
            bottom: 310,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgeEnter, [0, 1], [0.75, 1])})`,
            opacity: badgeEnter,
            padding: "18px 38px",
            borderRadius: 26,
            backgroundColor: "rgba(11, 18, 32, 0.94)",
            border: `3.5px solid ${AVIONES_PALETTE.amberPlane}`,
            color: AVIONES_PALETTE.amberLight,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: "0 0 36px rgba(251, 191, 36, 0.45)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          ¿Por qué da tanta vuelta? 🤔
        </div>
      )}
    </FullBleedStage>
  );
};
