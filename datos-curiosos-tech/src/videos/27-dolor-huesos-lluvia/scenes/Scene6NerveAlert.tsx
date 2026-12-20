import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CrossSectionStage, HUESOS_PALETTE } from "../components/CrossSectionStage";
import { HUESOS_LLUVIA_SCENES, HUESOS_LLUVIA_SUBTITLES } from "../script";
import { KneeJointCrossSection } from "../svg/HuesosLluviaIllustrations";

export const Scene6NerveAlert: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // El tejido roza el nervio en frame 115 ("apretar los nervios cercanos")
  const nerveSignal = interpolate(frame, [105, 145], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const alertBadgeEnter = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.68 },
  });

  const rainHintEnter = spring({
    frame: Math.max(0, frame - 355),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.7 },
  });

  return (
    <CrossSectionStage
      subtitles={HUESOS_LLUVIA_SUBTITLES.scene6NerveAlert}
      durationInFrames={HUESOS_LLUVIA_SCENES.scene6NerveAlert.durationInFrames}
      stageBackground="linear-gradient(180deg, #16182B 0%, #241A2C 68%, #121524 100%)"
      stageBorderColor="rgba(255, 107, 74, 0.45)"
    >
      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <g opacity="0.12">
          {[200, 400, 600, 800].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="1100" stroke="#FF6B4A" strokeWidth="1.5" />
          ))}
          {[220, 440, 660, 880].map((y) => (
            <line key={y} x1="0" y1={y} x2="992" y2={y} stroke="#FF6B4A" strokeWidth="1.5" />
          ))}
        </g>

        <KneeJointCrossSection
          externalPressure={0.28}
          expansion={1.08}
          nerveSignal={nerveSignal}
          animFrame={frame}
        />
      </svg>

      {/* Badge principal coral: "Aprieta el nervio ➔ ¡Alerta tormenta! 🌩️" */}
      {frame >= 145 && (
        <div
          style={{
            position: "absolute",
            top: 86,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(alertBadgeEnter, [0, 1], [0.76, 1])})`,
            opacity: alertBadgeEnter,
            padding: "16px 30px",
            borderRadius: 24,
            backgroundColor: "rgba(38, 16, 20, 0.94)",
            border: `3px solid ${HUESOS_PALETTE.coralNerve}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 32,
            fontWeight: 900,
            boxShadow: "0 0 36px rgba(255, 107, 74, 0.55)",
            whiteSpace: "nowrap",
          }}
        >
          Aprieta el nervio ➔ ¡Alerta tormenta! 🌩️
        </div>
      )}

      {/* Badge inferior al final: antes de la primera gota */}
      {frame >= 350 && (
        <div
          style={{
            position: "absolute",
            bottom: 82,
            left: "50%",
            transform: `translate(-50%, ${interpolate(rainHintEnter, [0, 1], [14, 0])}px)`,
            opacity: rainHintEnter,
            padding: "14px 28px",
            borderRadius: 22,
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: `2.5px solid ${HUESOS_PALETTE.mintScience}`,
            color: HUESOS_PALETTE.mintScience,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 30,
            fontWeight: 800,
            boxShadow: "0 0 26px rgba(52, 211, 153, 0.35)",
            whiteSpace: "nowrap",
          }}
        >
          Antes de la primera gota 💧✅
        </div>
      )}
    </CrossSectionStage>
  );
};
