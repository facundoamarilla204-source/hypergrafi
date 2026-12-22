import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, MATE_PALETTE } from "../components/FullBleedStage";
import { MATE_LAVADO_SCENES, MATE_LAVADO_SUBTITLES } from "../script";
import { MateGourdSvg, WarmKitchenBackdrop } from "../svg/MateIllustrations";

export const Scene1BoilingMateHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Zoom-in rápido hacia el mate al decir "A los tres mates ya es agua caliente sin sabor" (305f)
  const camZoom = spring({
    frame: Math.max(0, frame - 305),
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });

  const camScale = interpolate(camZoom, [0, 1], [1.0, 1.48]);
  const camPanY = interpolate(camZoom, [0, 1], [0, -180]);

  const washedOut = frame >= 340;
  const badgePop = spring({
    frame: Math.max(0, frame - 420),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });

  const pourOffset = -(frame * 12);

  return (
    <FullBleedStage
      subtitles={MATE_LAVADO_SUBTITLES.scene1BoilingMateHook}
      durationInFrames={MATE_LAVADO_SCENES.scene1BoilingMateHook.durationInFrames}
      transitionIn="zoom"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${camPanY}px) scale(${camScale})`,
          transformOrigin: "50% 62%",
        }}
      >
        <WarmKitchenBackdrop animFrame={frame} />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Pava/termo inclinado arriba a la izquierda echando agua hirviendo */}
          <g transform="translate(230, 815) rotate(28)">
            <rect x="-120" y="-110" width="220" height="220" rx="54" fill="#DC2626" stroke="#FCA5A5" strokeWidth="5" />
            <path d="M 95 -20 L 185 -48 L 195 -14 L 100 32 Z" fill="#CBD5E1" />
            <path d="M -120 -45 C -185 -45, -185 65, -120 65" fill="none" stroke="#1E293B" strokeWidth="22" strokeLinecap="round" />
            {/* Etiqueta 100°C en la pava */}
            <text x="-10" y="16" textAnchor="middle" fill="#FFFFFF" fontFamily="monospace" fontSize="40" fontWeight="900">
              100°C
            </text>
          </g>

          {/* Chorro de agua hirviendo coral cayendo directo al mate */}
          <path
            d="M 415 885 Q 500 940 532 1170"
            fill="none"
            stroke={MATE_PALETTE.coralBoiling}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray="34 18"
            strokeDashoffset={pourOffset}
            style={{ filter: "drop-shadow(0 0 18px rgba(255, 107, 74, 0.9))" }}
          />

          {/* Mate protagonista con agua que se vuelve aguada/transparente */}
          <MateGourdSvg
            cx={540}
            cy={1280}
            scale={1.32}
            waterColor={washedOut ? "#94A3B8" : "#15803D"}
            steamIntensity={1}
            animFrame={frame}
          />
        </svg>
      </div>

      {/* Badge "Mate lavado al toque ❌" */}
      {frame >= 415 && (
        <div
          style={{
            position: "absolute",
            bottom: 310,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`,
            opacity: badgePop,
            padding: "18px 40px",
            borderRadius: 26,
            backgroundColor: "rgba(32, 14, 18, 0.94)",
            border: `4px solid ${MATE_PALETTE.coralBoiling}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 42,
            fontWeight: 900,
            boxShadow: "0 0 38px rgba(255, 107, 74, 0.55)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Mate lavado al toque ❌
        </div>
      )}
    </FullBleedStage>
  );
};
