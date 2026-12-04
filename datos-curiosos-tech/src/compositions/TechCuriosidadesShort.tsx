import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import {
  ContextBadge,
  KineticSubtitle,
  SceneCamera,
  TechBackground,
} from "../components";
import { TechSceneCanvas } from "../scenes/TechSceneCanvas";
import type { TechScriptData } from "../types/script";
import demoScriptJson from "../../data/demo-tech.json";

export type TechCuriosidadesShortProps = {
  script?: TechScriptData;
};

const DEFAULT_SCRIPT = demoScriptJson as TechScriptData;

export function getTotalScriptFrames(script: TechScriptData = DEFAULT_SCRIPT): number {
  return script.scenes.reduce(
    (acc, scene) => acc + Math.round(scene.durationSec * script.fps),
    0
  );
}

export const TechCuriosidadesShort: React.FC<TechCuriosidadesShortProps> = ({
  script = DEFAULT_SCRIPT,
}) => {
  const { fps } = useVideoConfig();

  let cursorFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05050A" }}>
      {script.scenes.map((scene) => {
        const durationInFrames = Math.round(scene.durationSec * fps);
        const fromFrame = cursorFrame;
        cursorFrame += durationInFrames;

        return (
          <Sequence
            key={scene.id}
            from={fromFrame}
            durationInFrames={durationInFrames}
            name={scene.id}
          >
            {/* Fondo atmosférico oscuro con grilla técnica y partículas flotantes */}
            <TechBackground tone={scene.tone} />

            {/* Escena vectorial animada con cámara suave */}
            <SceneCamera
              camera={scene.camera}
              durationInFrames={durationInFrames}
            >
              <TechSceneCanvas scene={scene} />
            </SceneCamera>

            {/* Subtítulo cinético en el tercio superior */}
            <KineticSubtitle
              text={scene.subtitle}
              keywords={scene.keywords}
              durationInFrames={durationInFrames}
              topicTag={script.topicTag}
            />

            {/* Etiqueta contextual técnica en el tercio inferior */}
            <ContextBadge
              label={scene.contextBadge}
              sublabel={scene.badgeSublabel}
              tone={scene.tone}
              durationInFrames={durationInFrames}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
