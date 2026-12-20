import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CELULAR_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import { CELULAR_ESCUCHA_SCENES, CELULAR_ESCUCHA_SUBTITLES } from "../script";

export const Scene4DataCrossLink: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Línea de energía conectando celular del amigo -> tu celular (frames 205 -> 295)
  const linkProgress = interpolate(frame, [205, 295], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const decisionBadge = spring({
    frame: Math.max(0, frame - 335),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.65 },
  });

  const pulseOffset = -(frame * 7);

  return (
    <FullBleedStage
      subtitles={CELULAR_ESCUCHA_SUBTITLES.scene4DataCrossLink}
      durationInFrames={CELULAR_ESCUCHA_SCENES.scene4DataCrossLink.durationInFrames}
      transitionIn="slideLeft"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, #112A34 0%, #0B1424 62%, #070C17 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Celular del amigo (izquierda) */}
        <g transform="translate(115, 760)">
          <rect
            x="0"
            y="0"
            width="285"
            height="540"
            rx="42"
            fill="#0F172A"
            stroke={CELULAR_PALETTE.cyanGps}
            strokeWidth="7"
            style={{ filter: "drop-shadow(0 0 24px rgba(56, 189, 248, 0.4))" }}
          />
          <text
            x="142"
            y="62"
            textAnchor="middle"
            fill={CELULAR_PALETTE.cyanLight}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize="28"
            fontWeight="800"
          >
            Celular amigo
          </text>
          {/* Tarjetas de búsqueda previa */}
          <rect x="26" y="105" width="233" height="86" rx="18" fill="#1E293B" stroke="#38BDF8" strokeWidth="3" />
          <text x="142" y="158" textAnchor="middle" fill="#FFFFFF" fontFamily={BLUEPRINT_FONTS.sans} fontSize="26" fontWeight="800">
            🔍 Google: vuelos
          </text>

          <rect x="26" y="220" width="233" height="86" rx="18" fill="#1E293B" stroke="#FBBF24" strokeWidth="3" />
          <text x="142" y="273" textAnchor="middle" fill={CELULAR_PALETTE.amberLight} fontFamily={BLUEPRINT_FONTS.sans} fontSize="26" fontWeight="800">
            🏨 Hoteles Brasil
          </text>
        </g>

        {/* Línea de energía luminosa verde menta cruzando los datos */}
        {linkProgress > 0 && (
          <g style={{ filter: "drop-shadow(0 0 18px rgba(52, 211, 153, 0.9))" }}>
            <line
              x1="405"
              y1="1030"
              x2={405 + 270 * linkProgress}
              y2="1030"
              stroke={CELULAR_PALETTE.mintAlgo}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="28 20"
              strokeDashoffset={pulseOffset}
            />
            {linkProgress >= 0.95 && (
              <polygon points="682,1030 652,1012 652,1048" fill={CELULAR_PALETTE.mintAlgo} />
            )}
          </g>
        )}

        {/* Tu celular (derecha) */}
        <g transform="translate(680, 760)">
          <rect
            x="0"
            y="0"
            width="285"
            height="540"
            rx="42"
            fill="#0F172A"
            stroke={linkProgress > 0.8 ? CELULAR_PALETTE.mintAlgo : "#64748B"}
            strokeWidth="7"
            style={{
              filter:
                linkProgress > 0.8
                  ? "drop-shadow(0 0 28px rgba(52, 211, 153, 0.55))"
                  : "none",
            }}
          />
          <text
            x="142"
            y="62"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize="28"
            fontWeight="800"
          >
            Tu celular
          </text>
          {linkProgress > 0.85 && (
            <>
              <rect x="26" y="135" width="233" height="105" rx="20" fill="rgba(255, 107, 74, 0.28)" stroke={CELULAR_PALETTE.coralAd} strokeWidth="3.5" />
              <text x="142" y="182" textAnchor="middle" fill="#FFFFFF" fontFamily={BLUEPRINT_FONTS.sans} fontSize="26" fontWeight="900">
                ✈️ ANUNCIO
              </text>
              <text x="142" y="218" textAnchor="middle" fill={CELULAR_PALETTE.amberLight} fontFamily={BLUEPRINT_FONTS.sans} fontSize="24" fontWeight="700">
                Viajá a Brasil
              </text>
            </>
          )}
        </g>
      </svg>

      {/* Cartel "Probable viaje juntos ➔ Mostrar anuncios" */}
      {frame >= 330 && (
        <div
          style={{
            position: "absolute",
            bottom: 300,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(decisionBadge, [0, 1], [0.72, 1])})`,
            opacity: decisionBadge,
            padding: "20px 34px",
            borderRadius: 26,
            backgroundColor: "rgba(11, 18, 32, 0.94)",
            border: `3.5px solid ${CELULAR_PALETTE.mintAlgo}`,
            color: CELULAR_PALETTE.mintAlgo,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 34,
            fontWeight: 900,
            boxShadow: "0 0 38px rgba(52, 211, 153, 0.55)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Probable viaje juntos ➔ Mostrar anuncios
        </div>
      )}
    </FullBleedStage>
  );
};
