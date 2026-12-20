import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { AVIONES_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import { AVIONES_CURVA_SCENES, AVIONES_CURVA_SUBTITLES } from "../script";
import { EarthGlobe25D, StylizedWorldMapSvg } from "../svg/AvionesCurvaIllustrations";

export const Scene4MercatorMorph: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Transformación de esfera (0) a rectángulo plano Mercator (1) en "Para estirar una esfera en un rectángulo" (290f -> 460f)
  const morphProgress = interpolate(frame, [290, 445], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Brillo amarillo en los polos al decir "las zonas cercanas a los polos se agrandan muchísimo" (455f)
  const polarGlow = interpolate(frame, [450, 540], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgeEnter = spring({
    frame: Math.max(0, frame - 455),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  return (
    <FullBleedStage
      subtitles={AVIONES_CURVA_SUBTITLES.scene4MercatorMorph}
      durationInFrames={AVIONES_CURVA_SCENES.scene4MercatorMorph.durationInFrames}
      transitionIn="slideLeft"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 52%, #11223E 0%, #091120 65%, #060B15 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Globo terráqueo 2.5D que se abre/desvanece al estirarse */}
        <g
          opacity={1 - morphProgress}
          transform={`translate(540, 1020) scale(${1 + morphProgress * 0.35}, ${1 - morphProgress * 0.12}) translate(-540, -1020)`}
        >
          <EarthGlobe25D cx={540} cy={1020} radius={290} spinOffset={frame} />
        </g>

        {/* Mapa plano Mercator apareciendo y estirándose horizontalmente */}
        <g
          opacity={morphProgress}
          transform={`translate(540, 1020) scale(${0.55 + morphProgress * 0.45}, 1) translate(-540, -1020)`}
        >
          <StylizedWorldMapSvg
            x={40}
            y={650}
            width={1000}
            height={740}
            polarGlow={polarGlow}
          />
          {/* Flechas amarillas mostrando estiramiento en la zona polar superior */}
          {polarGlow > 0.1 && (
            <g
              opacity={polarGlow}
              style={{ filter: "drop-shadow(0 0 14px rgba(251, 191, 36, 0.85))" }}
            >
              <line x1="250" y1="710" x2="110" y2="710" stroke={AVIONES_PALETTE.amberPlane} strokeWidth="9" strokeLinecap="round" />
              <polygon points="90,710 124,694 124,726" fill={AVIONES_PALETTE.amberPlane} />
              <line x1="830" y1="710" x2="970" y2="710" stroke={AVIONES_PALETTE.amberPlane} strokeWidth="9" strokeLinecap="round" />
              <polygon points="990,710 956,694 956,726" fill={AVIONES_PALETTE.amberPlane} />
            </g>
          )}
        </g>
      </svg>

      {/* Badge "Distorsión del mapa plano" */}
      {frame >= 450 && (
        <div
          style={{
            position: "absolute",
            bottom: 310,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgeEnter, [0, 1], [0.75, 1])})`,
            opacity: badgeEnter,
            padding: "18px 38px",
            borderRadius: 26,
            backgroundColor: "rgba(32, 24, 12, 0.94)",
            border: `3.5px solid ${AVIONES_PALETTE.amberPlane}`,
            color: AVIONES_PALETTE.amberPlane,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: "0 0 36px rgba(251, 191, 36, 0.5)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Distorsión del mapa plano 🗺️
        </div>
      )}
    </FullBleedStage>
  );
};
