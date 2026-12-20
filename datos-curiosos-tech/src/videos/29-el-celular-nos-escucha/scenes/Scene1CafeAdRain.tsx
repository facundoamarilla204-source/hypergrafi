import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CELULAR_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import { CELULAR_ESCUCHA_SCENES, CELULAR_ESCUCHA_SUBTITLES } from "../script";
import { NightCafeSceneSvg } from "../svg/CelularEscuchaIllustrations";

export const Scene1CafeAdRain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const brasilBubble = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  // Zoom-in rápido hacia el celular sobre la mesa al decir "agarrás el celular y ¡pam!" (240f)
  const camZoom = spring({
    frame: Math.max(0, frame - 240),
    fps,
    config: { damping: 15, stiffness: 130, mass: 0.85 },
  });

  const camScale = interpolate(camZoom, [0, 1], [1.0, 1.52]);
  const camPanY = interpolate(camZoom, [0, 1], [0, -290]);

  const ad1 = spring({
    frame: Math.max(0, frame - 307),
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.6 },
  });
  const ad2 = spring({
    frame: Math.max(0, frame - 365),
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.6 },
  });
  const ad3 = spring({
    frame: Math.max(0, frame - 420),
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.6 },
  });

  return (
    <FullBleedStage
      subtitles={CELULAR_ESCUCHA_SUBTITLES.scene1CafeAdRain}
      durationInFrames={CELULAR_ESCUCHA_SCENES.scene1CafeAdRain.durationInFrames}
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
        <NightCafeSceneSvg
          parallaxX={Math.sin(frame * 0.03) * 14}
          animFrame={frame}
        />
      </div>

      {/* Globito de diálogo "Brasil ✈️" */}
      {frame >= 88 && frame < 305 && (
        <div
          style={{
            position: "absolute",
            top: 830,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(brasilBubble, [0, 1], [0.65, 1])})`,
            opacity: brasilBubble * interpolate(frame, [265, 300], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            padding: "18px 36px",
            borderRadius: 28,
            backgroundColor: CELULAR_PALETTE.cream,
            color: "#0F172A",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 42,
            fontWeight: 900,
            border: `4px solid ${CELULAR_PALETTE.cyanGps}`,
            boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
            zIndex: 20,
          }}
        >
          Brasil ✈️
        </div>
      )}

      {/* Lluvia de anuncios luminosos saltando desde el celular */}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          zIndex: 22,
        }}
      >
        {frame >= 305 && (
          <div
            style={{
              padding: "22px 42px",
              borderRadius: 26,
              backgroundColor: "rgba(32, 14, 18, 0.94)",
              border: `4px solid ${CELULAR_PALETTE.coralAd}`,
              color: "#FFFFFF",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 44,
              fontWeight: 900,
              boxShadow: "0 0 40px rgba(255, 107, 74, 0.65)",
              opacity: ad1,
              transform: `scale(${interpolate(ad1, [0, 1], [0.55, 1])}) rotate(-3deg)`,
            }}
          >
            ✈️ Vuelos a Brasil
          </div>
        )}

        {frame >= 363 && (
          <div
            style={{
              padding: "22px 42px",
              borderRadius: 26,
              backgroundColor: "rgba(32, 24, 12, 0.94)",
              border: `4px solid ${CELULAR_PALETTE.amberHighlight}`,
              color: CELULAR_PALETTE.amberLight,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 44,
              fontWeight: 900,
              boxShadow: "0 0 40px rgba(251, 191, 36, 0.6)",
              opacity: ad2,
              transform: `scale(${interpolate(ad2, [0, 1], [0.55, 1])}) rotate(2.5deg)`,
            }}
          >
            🏨 Hoteles -40%
          </div>
        )}

        {frame >= 418 && (
          <div
            style={{
              padding: "20px 38px",
              borderRadius: 26,
              backgroundColor: "rgba(32, 14, 18, 0.94)",
              border: `4px solid ${CELULAR_PALETTE.coralAd}`,
              color: "#FFFFFF",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 40,
              fontWeight: 900,
              boxShadow: "0 0 36px rgba(255, 107, 74, 0.55)",
              opacity: ad3,
              transform: `scale(${interpolate(ad3, [0, 1], [0.55, 1])}) rotate(-1.8deg)`,
            }}
          >
            🌴 Paquetes All-Inclusive
          </div>
        )}
      </div>
    </FullBleedStage>
  );
};
