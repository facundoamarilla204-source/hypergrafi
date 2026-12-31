import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Stickman2D } from "./Stickman2D";
import { OnScreenText } from "./OnScreenText";

/**
 * Tarjeta mínima de verificación del entorno (NO es un video de historia).
 * Sirve únicamente para comprobar que Remotion Studio arranca al 100%
 * antes de crear el primer video de prueba.
 */
export const StudioReadyCheck: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #1b2238 0%, #2a3352 62%, #394867 100%)",
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <rect x={0} y={height * 0.68} width={width} height={height * 0.32} fill="#212840" />
        <line
          x1={0}
          y1={height * 0.68}
          x2={width}
          y2={height * 0.68}
          stroke="#121626"
          strokeWidth={8}
        />
        <Stickman2D
          x={width / 2}
          y={height * 0.72}
          scale={1.45}
          timeSec={t}
          pose="idle"
          expression="happy"
          reaction="spark"
          accentColor="#ffd43b"
        />
      </svg>

      <OnScreenText
        text="STUDIO LISTO"
        subtext="Stickman 2D + 3D · Sin narrador"
        variant="card"
        position="top"
        cardBg="#242c47"
      />
    </AbsoluteFill>
  );
};
