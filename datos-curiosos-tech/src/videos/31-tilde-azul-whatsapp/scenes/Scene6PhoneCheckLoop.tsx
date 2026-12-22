import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, TILDE_PALETTE } from "../components/FullBleedStage";
import { TILDE_AZUL_SCENES, TILDE_AZUL_SUBTITLES } from "../script";

export const Scene6PhoneCheckLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Al aparecer "escribiendo..." en verde menta (frame 295) el bucle se relaja
  const typingArrived = frame >= 295;
  const typingPop = spring({
    frame: Math.max(0, frame - 295),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.65 },
  });

  const ringSpin = typingArrived ? 295 * 4 : frame * 4;
  const headCheckTilt = typingArrived
    ? 0
    : Math.sin(frame * 0.14) * 8;

  return (
    <FullBleedStage
      subtitles={TILDE_AZUL_SUBTITLES.scene6PhoneCheckLoop}
      durationInFrames={TILDE_AZUL_SCENES.scene6PhoneCheckLoop.durationInFrames}
      transitionIn="slideLeft"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: typingArrived
            ? "radial-gradient(circle at 50% 54%, #10332B 0%, #0B1422 60%, #070C17 100%)"
            : "radial-gradient(circle at 50% 54%, #1E2038 0%, #0B1220 62%, #070C17 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Aro de progreso girando alrededor del personaje */}
        <g
          transform={`translate(540, 1020) rotate(${ringSpin})`}
          style={{
            filter: typingArrived
              ? "drop-shadow(0 0 22px rgba(52, 211, 153, 0.8))"
              : "drop-shadow(0 0 22px rgba(255, 107, 74, 0.75))",
          }}
        >
          <circle
            cx="0"
            cy="0"
            r="310"
            fill="none"
            stroke={typingArrived ? TILDE_PALETTE.mintRelief : TILDE_PALETTE.coralAnxiety}
            strokeWidth="12"
            strokeDasharray="160 60"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>

        {/* Personaje minimalista mirando su celular */}
        <g transform={`translate(540, 1040)`}>
          <rect x="-90" y="75" width="180" height="220" rx="70" fill="#3B82F6" />
          {/* Cabeza inclinándose a mirar el celular */}
          <g transform={`translate(0, -18) rotate(${headCheckTilt})`}>
            <circle cx="0" cy="0" r="88" fill="#F6C39E" />
            <path d="M -84 -20 C -84 -96, 62 -102, 84 -20 C 52 -44, -36 -46, -84 -20 Z" fill="#1E293B" />
            <circle cx="-26" cy="8" r="9" fill="#0F172A" />
            <circle cx="26" cy="8" r="9" fill="#0F172A" />
            {typingArrived ? (
              <path d="M -18 38 Q 0 52 18 38" fill="none" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" />
            ) : (
              <path d="M -16 42 Q 0 36 16 42" fill="none" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" />
            )}
          </g>

          {/* Celular iluminado en sus manos */}
          <rect
            x="-58"
            y="140"
            width="116"
            height="170"
            rx="20"
            fill="#0F172A"
            stroke={typingArrived ? TILDE_PALETTE.mintRelief : TILDE_PALETTE.cyanTicks}
            strokeWidth="5"
            style={{
              filter: typingArrived
                ? "drop-shadow(0 0 24px rgba(52, 211, 153, 0.85))"
                : "drop-shadow(0 0 22px rgba(56, 189, 248, 0.7))",
            }}
          />
          <text
            x="0"
            y="235"
            textAnchor="middle"
            fill={typingArrived ? TILDE_PALETTE.mintRelief : TILDE_PALETTE.cyanTicks}
            fontSize="36"
            fontWeight="900"
          >
            {typingArrived ? "..." : "✓✓"}
          </text>
        </g>
      </svg>

      {/* Badge inferior: "Revisando cada 2 min..." -> cambia a "escribiendo..." en verde menta */}
      {!typingArrived ? (
        <div
          style={{
            position: "absolute",
            bottom: 310,
            left: "50%",
            transform: "translate(-50%, 0)",
            padding: "18px 38px",
            borderRadius: 999,
            backgroundColor: "rgba(32, 14, 18, 0.94)",
            border: `3.5px solid ${TILDE_PALETTE.coralAnxiety}`,
            color: TILDE_PALETTE.coralAnxiety,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 38,
            fontWeight: 900,
            boxShadow: "0 0 34px rgba(255, 107, 74, 0.45)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Revisando cada 2 min... 🔄
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            bottom: 310,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(typingPop, [0, 1], [0.7, 1])})`,
            opacity: typingPop,
            padding: "20px 44px",
            borderRadius: 999,
            backgroundColor: "rgba(11, 28, 24, 0.95)",
            border: `4px solid ${TILDE_PALETTE.mintRelief}`,
            color: TILDE_PALETTE.mintRelief,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 42,
            fontWeight: 900,
            boxShadow: "0 0 42px rgba(52, 211, 153, 0.6)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          escribiendo... 💬✅
        </div>
      )}
    </FullBleedStage>
  );
};
