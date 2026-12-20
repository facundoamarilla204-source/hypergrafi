import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CrossSectionStage, HUESOS_PALETTE } from "../components/CrossSectionStage";
import { HUESOS_LLUVIA_SCENES, HUESOS_LLUVIA_SUBTITLES } from "../script";
import { KneeJointCrossSection } from "../svg/HuesosLluviaIllustrations";

export const Scene5TissueExpansion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Presión externa baja (frames 35 -> 160), tejidos se expanden (frames 120 -> 300)
  const externalPressure = interpolate(frame, [35, 160], [1, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const expansion = interpolate(frame, [120, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const expandBadgeEnter = spring({
    frame: Math.max(0, frame - 235),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  return (
    <CrossSectionStage
      subtitles={HUESOS_LLUVIA_SUBTITLES.scene5TissueExpansion}
      durationInFrames={HUESOS_LLUVIA_SCENES.scene5TissueExpansion.durationInFrames}
      stageBackground="linear-gradient(180deg, #131B31 0%, #1D2238 68%, #101728 100%)"
      stageBorderColor="rgba(251, 191, 36, 0.38)"
    >
      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <g opacity="0.12">
          {[200, 400, 600, 800].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="1100" stroke="#38BDF8" strokeWidth="1.5" />
          ))}
          {[220, 440, 660, 880].map((y) => (
            <line key={y} x1="0" y1={y} x2="992" y2={y} stroke="#38BDF8" strokeWidth="1.5" />
          ))}
        </g>

        <KneeJointCrossSection
          externalPressure={externalPressure}
          expansion={expansion}
          nerveSignal={0}
          animFrame={frame}
        />
      </svg>

      {/* Indicador de presión baja arriba */}
      <div
        style={{
          position: "absolute",
          top: 86,
          left: "50%",
          transform: "translate(-50%, 0)",
          padding: "12px 26px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: `2.5px solid ${HUESOS_PALETTE.cyanPressure}`,
          color: HUESOS_PALETTE.cyanPressure,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 30,
          fontWeight: 800,
          whiteSpace: "nowrap",
        }}
      >
        Presión externa baja ⬇️
      </div>

      {/* Badge amarillo cálido: "Tejidos se expanden" */}
      {frame >= 230 && (
        <div
          style={{
            position: "absolute",
            bottom: 82,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(expandBadgeEnter, [0, 1], [0.78, 1])})`,
            opacity: expandBadgeEnter,
            padding: "16px 34px",
            borderRadius: 24,
            backgroundColor: "rgba(32, 24, 16, 0.94)",
            border: `3px solid ${HUESOS_PALETTE.amberTissue}`,
            color: HUESOS_PALETTE.amberTissue,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 36,
            fontWeight: 900,
            boxShadow: "0 0 34px rgba(251, 191, 36, 0.48)",
            whiteSpace: "nowrap",
          }}
        >
          Tejidos se expanden (+1 mm)
        </div>
      )}
    </CrossSectionStage>
  );
};
