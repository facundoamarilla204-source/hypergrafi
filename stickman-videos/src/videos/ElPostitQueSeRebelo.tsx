import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Scene3DFrame } from "../components/Scene3DFrame";

export const EL_POSTIT_CONFIG = {
  id: "el-postit-que-se-rebelo",
  fps: 30,
  durationInFrames: 1740, // 58.0 segundos exactos a 30 FPS
  width: 1080,
  height: 1920,
} as const;

/**
 * BLACKLOOP — "El post-it que se rebeló" (~58s, 9:16, 1080x1920, 30 FPS)
 * Comedia física muda híbrida 2D/3D sin voces, sin diálogos, sin narración ni texto.
 */
export const ElPostitQueSeRebelo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#F4F3EF" }}>
      <Scene3DFrame slug="el-postit-que-se-rebelo" background="#F4F3EF" />

      <Sequence from={0} name="Audio 1 — Música cómica + silencios">
        <Audio
          src={staticFile("audio/el-postit-que-se-rebelo/01-music.wav")}
          volume={0.76}
        />
      </Sequence>

      <Sequence from={0} name="Audio 2 — Movimiento (boing, whoosh, carrera)">
        <Audio
          src={staticFile("audio/el-postit-que-se-rebelo/02-movement.wav")}
          volume={0.92}
        />
      </Sequence>

      <Sequence from={0} name="Audio 3 — Interacción (peel, snip, cinta, pop)">
        <Audio
          src={staticFile("audio/el-postit-que-se-rebelo/03-interaction.wav")}
          volume={0.90}
        />
      </Sequence>

      <Sequence from={0} name="Audio 4 — Impactos (clatter, thud)">
        <Audio
          src={staticFile("audio/el-postit-que-se-rebelo/04-impacts.wav")}
          volume={0.96}
        />
      </Sequence>

      <Sequence from={0} name="Audio 5 — Ambiente de estudio">
        <Audio
          src={staticFile("audio/el-postit-que-se-rebelo/05-ambient.wav")}
          volume={0.50}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
