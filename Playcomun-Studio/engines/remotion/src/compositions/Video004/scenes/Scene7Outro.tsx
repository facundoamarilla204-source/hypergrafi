import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";

export const Scene7Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEnter = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });

  return (
    <SceneFade fadeOutFrames={0} background="linear-gradient(180deg, #FFFFFF 0%, #F5F3FF 100%)">
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: "195px 132px 525px 72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            padding: "60px 44px",
            borderRadius: 40,
            backgroundColor: "#FFFFFF",
            border: `2.5px solid ${COLORS.border}`,
            boxShadow: "0 32px 84px rgba(124, 58, 237, 0.14)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 30,
            opacity: cardEnter,
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.94, 1])}) translateY(${interpolate(cardEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <Img src={staticFile("logos/logo.png")} style={{ width: 350, height: "auto" }} />
          <div style={{ width: 120, height: 6, borderRadius: 99, backgroundColor: COLORS.secondary }} />
          <h2
            style={{
              margin: 0,
              fontFamily: FONT_DISPLAY,
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              color: COLORS.text,
            }}
          >
            Tu negocio necesita herramientas pensadas para{" "}
            <span style={{ color: COLORS.primary }}>funcionar mejor</span>.
          </h2>
          <p
            style={{
              margin: 0,
              fontFamily: FONT_BODY,
              fontSize: 34,
              fontWeight: 600,
              color: COLORS.primary,
            }}
          >
            Desarrollamos sistemas a medida.
          </p>
        </div>
      </div>
    </SceneFade>
  );
};
