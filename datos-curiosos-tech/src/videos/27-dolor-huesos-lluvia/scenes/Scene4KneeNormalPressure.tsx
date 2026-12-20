import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CrossSectionStage, HUESOS_PALETTE } from "../components/CrossSectionStage";
import { HUESOS_LLUVIA_SCENES, HUESOS_LLUVIA_SUBTITLES } from "../script";
import { KneeJointCrossSection } from "../svg/HuesosLluviaIllustrations";

export const Scene4KneeNormalPressure: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeEnter = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.7 },
  });

  const gentlePulse = 0.92 + Math.sin(frame * 0.1) * 0.08;

  return (
    <CrossSectionStage
      subtitles={HUESOS_LLUVIA_SUBTITLES.scene4KneeNormalPressure}
      durationInFrames={HUESOS_LLUVIA_SCENES.scene4KneeNormalPressure.durationInFrames}
      stageBackground="linear-gradient(180deg, #101A2F 0%, #15233D 68%, #0F172A 100%)"
      stageBorderColor="rgba(56, 189, 248, 0.35)"
    >
      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Grilla médica sutil */}
        <g opacity="0.12">
          {[200, 400, 600, 800].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="1100" stroke="#38BDF8" strokeWidth="1.5" />
          ))}
          {[220, 440, 660, 880].map((y) => (
            <line key={y} x1="0" y1={y} x2="992" y2={y} stroke="#38BDF8" strokeWidth="1.5" />
          ))}
        </g>

        <KneeJointCrossSection
          externalPressure={gentlePulse}
          expansion={0}
          nerveSignal={0}
          animFrame={frame}
        />
      </svg>

      {/* Etiqueta superior: "Día normal = presión estable ✅" */}
      <div
        style={{
          position: "absolute",
          top: 90,
          left: "50%",
          transform: `translate(-50%, ${interpolate(badgeEnter, [0, 1], [14, 0])}px)`,
          opacity: badgeEnter,
          padding: "16px 32px",
          borderRadius: 24,
          backgroundColor: "rgba(15, 23, 42, 0.94)",
          border: `3px solid ${HUESOS_PALETTE.mintScience}`,
          color: HUESOS_PALETTE.mintScience,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 34,
          fontWeight: 900,
          boxShadow: "0 0 30px rgba(52, 211, 153, 0.42)",
          whiteSpace: "nowrap",
        }}
      >
        Día normal = presión estable ✅
      </div>

      {/* Etiqueta inferior sutil */}
      <div
        style={{
          position: "absolute",
          bottom: 78,
          left: "50%",
          transform: "translate(-50%, 0)",
          padding: "12px 26px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: `2px solid ${HUESOS_PALETTE.cyanPressure}`,
          color: HUESOS_PALETTE.cyanLight,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 28,
          fontWeight: 700,
          whiteSpace: "nowrap",
        }}
      >
        Tejidos y líquido sinovial contenidos
      </div>
    </CrossSectionStage>
  );
};
