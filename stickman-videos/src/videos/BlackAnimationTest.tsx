import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Scene3DFrame } from "../components/Scene3DFrame";

export const BLACK_ANIMATION_TEST_CONFIG = {
  id: "black-animation-test",
  fps: 30,
  durationInFrames: 300, // 10.0 segundos exactos a 30 FPS
  width: 1080,
  height: 1920,
} as const;

/**
 * DEMO TÉCNICO — BLACK ANIMATION TEST (10s @ 30fps, 1080x1920)
 * Secuencia continua híbrida 2D/3D (Three.js + BLACK 2D rig) con 5 capas de audio separadas.
 * Cero narrador, cero voces en off, cero diálogos.
 */
export const BlackAnimationTest: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#13192a" }}>
      {/* Escena híbrida 2D/3D continua (00:00 - 00:10) */}
      <Scene3DFrame slug="black-animation-test" background="#13192a" />

      {/* Capa 1: Música de fondo instrumental cómica dinámica */}
      <Sequence from={0} name="Audio 1 — Música de fondo">
        <Audio
          src={staticFile("audio/black-animation-test/01-music.wav")}
          volume={0.78}
        />
      </Sequence>

      {/* Capa 2: Efectos de movimiento (pasos, frenada, whooshes, boing, resbalón) */}
      <Sequence from={0} name="Audio 2 — Efectos de movimiento">
        <Audio
          src={staticFile("audio/black-animation-test/02-movement.wav")}
          volume={0.92}
        />
      </Sequence>

      {/* Capa 3: Efectos de interacción (descubrimiento, carga electrónica, click, parpadeo) */}
      <Sequence from={0} name="Audio 3 — Efectos de interacción">
        <Audio
          src={staticFile("audio/black-animation-test/03-interaction.wav")}
          volume={0.88}
        />
      </Sequence>

      {/* Capa 4: Efectos de impactos (zap eléctrico, impacto grave, caídas, explosión + rumble) */}
      <Sequence from={0} name="Audio 4 — Efectos de impactos">
        <Audio
          src={staticFile("audio/black-animation-test/04-impacts.wav")}
          volume={0.98}
        />
      </Sequence>

      {/* Capa 5: Efectos ambientales de laboratorio */}
      <Sequence from={0} name="Audio 5 — Ambiente de laboratorio">
        <Audio
          src={staticFile("audio/black-animation-test/05-ambient.wav")}
          volume={0.55}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
