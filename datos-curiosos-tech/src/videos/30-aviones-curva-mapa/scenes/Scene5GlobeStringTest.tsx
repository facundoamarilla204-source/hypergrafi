import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { AVIONES_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import { AVIONES_CURVA_SCENES, AVIONES_CURVA_SUBTITLES } from "../script";
import { AirplaneIcon, EarthGlobe25D } from "../svg/AvionesCurvaIllustrations";

export const Scene5GlobeStringTest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Hilo tenso trazándose sobre la curva superior de la esfera (140f -> 310f)
  const stringDraw = interpolate(frame, [135, 295], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 290),
    fps,
    config: { damping: 14, stiffness: 205, mass: 0.65 },
  });

  const planeX = interpolate(stringDraw, [0, 1], [310, 770]);
  const planeY = 985 - Math.sin(stringDraw * Math.PI) * 195;
  const planeRot = interpolate(stringDraw, [0, 0.5, 1], [-28, 0, 28]);

  return (
    <FullBleedStage
      subtitles={AVIONES_CURVA_SUBTITLES.scene5GlobeStringTest}
      durationInFrames={AVIONES_CURVA_SCENES.scene5GlobeStringTest.durationInFrames}
      transitionIn="zoom"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 52%, #0F2342 0%, #070E1C 62%, #040812 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Estrellas sutiles en el espacio */}
        {[
          [140, 540], [920, 610], [210, 1460], [880, 1420], [160, 1020], [950, 1100],
        ].map(([sx, sy], i) => (
          <circle
            key={i}
            cx={sx}
            cy={sy}
            r={3.5}
            fill="#E2E8F0"
            opacity={0.35 + Math.sin(frame * 0.08 + i) * 0.2}
          />
        ))}

        {/* Globo terráqueo 2.5D flotando */}
        <EarthGlobe25D cx={540} cy={1040} radius={340} spinOffset={frame * 0.6} />

        {/* Hilo tenso verde menta (#34D399) pasando por arriba de la esfera */}
        <path
          d="M 310 985 Q 540 600 770 985"
          fill="none"
          stroke={AVIONES_PALETTE.mintTrue}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray="680"
          strokeDashoffset={680 * (1 - stringDraw)}
          style={{ filter: "drop-shadow(0 0 22px rgba(52, 211, 153, 0.95))" }}
        />

        {/* Pines luminosos de las dos ciudades */}
        <circle cx="310" cy="985" r="18" fill={AVIONES_PALETTE.amberPlane} stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="770" cy="985" r="18" fill={AVIONES_PALETTE.amberPlane} stroke="#FFFFFF" strokeWidth="4" />

        {stringDraw > 0.08 && (
          <AirplaneIcon x={planeX} y={planeY} rotationDeg={planeRot} scale={1.3} />
        )}
      </svg>

      {/* Badge "La distancia más corta en 3D" */}
      {frame >= 285 && (
        <div
          style={{
            position: "absolute",
            bottom: 310,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.75, 1])})`,
            opacity: badgePop,
            padding: "18px 38px",
            borderRadius: 26,
            backgroundColor: "rgba(11, 18, 32, 0.94)",
            border: `3.5px solid ${AVIONES_PALETTE.mintTrue}`,
            color: AVIONES_PALETTE.mintTrue,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: "0 0 38px rgba(52, 211, 153, 0.55)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          La distancia más corta en 3D 🌍
        </div>
      )}
    </FullBleedStage>
  );
};
