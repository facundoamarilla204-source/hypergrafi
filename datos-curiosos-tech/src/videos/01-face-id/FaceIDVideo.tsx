import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { FACE_ID_CONFIG, FACE_ID_SCENES } from "./script";
import { SfxCue } from "./sfx";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Illuminator } from "./scenes/Scene2Illuminator";
import { Scene3DotProjector } from "./scenes/Scene3DotProjector";
import { Scene4NeuralEngine } from "./scenes/Scene4NeuralEngine";
import { Scene5Unlock } from "./scenes/Scene5Unlock";

export const FaceIDVideo: React.FC = () => {
  const s1 = FACE_ID_SCENES.scene1Hook.from;
  const s2 = FACE_ID_SCENES.scene2Illuminator.from;
  const s3 = FACE_ID_SCENES.scene3DotProjector.from;
  const s4 = FACE_ID_SCENES.scene4NeuralEngine.from;
  const s5 = FACE_ID_SCENES.scene5Unlock.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista principal de voz en off */}
      {FACE_ID_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(FACE_ID_CONFIG.voiceover.src)}
          volume={FACE_ID_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) ANCLADO AL INICIO DE CADA ESCENA                */}
      {/* =================================================================== */}
      {/* Escena 1: Click al apagarse la lamparita + pop celular + tarjeta foto en negro */}
      <SfxCue sound="uiTick" from={s1 + 42} volume={0.32} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s1 + 70} volume={0.2} durationInFrames={18} />
      <SfxCue sound="errorLock" from={s1 + 94} durationInFrames={36} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Pop celular + linterna invisible + tarjeta control remoto */}
      <SfxCue sound="uiTick" from={s2 + 12} volume={0.2} durationInFrames={18} />
      <SfxCue sound="irHum" from={s2 + 44} durationInFrames={80} />
      <SfxCue sound="uiTick" from={s2 + 115} volume={0.22} durationInFrames={18} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Ticks del contador 30.000 + barrido constelación + tarjetas 2D vs 3D */}
      <SfxCue sound="uiTick" from={s3 + 22} volume={0.16} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s3 + 38} volume={0.16} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s3 + 54} volume={0.16} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s3 + 70} volume={0.16} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s3 + 86} volume={0.16} durationInFrames={16} />
      <SfxCue sound="scanSweep" from={s3 + 32} durationInFrames={85} />
      <SfxCue sound="uiTick" from={s3 + 120} volume={0.22} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s3 + 145} volume={0.22} durationInFrames={18} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Código + encaje de rompecabezas + escudo de privacidad */}
      <SfxCue sound="uiTick" from={s4 + 10} volume={0.22} durationInFrames={18} />
      <SfxCue sound="dataSync" from={s4 + 82} durationInFrames={55} />
      <SfxCue sound="uiTick" from={s4 + 115} volume={0.2} durationInFrames={18} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Salto y apertura del candado + confeti + píldoras finales */}
      <SfxCue sound="unlockChime" from={s5 + 26} durationInFrames={60} />
      <SfxCue sound="uiTick" from={s5 + 55} volume={0.2} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s5 + 76} volume={0.2} durationInFrames={18} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (1938 frames = 32.3s @ 60fps)                      */}
      {/* =================================================================== */}
      <Sequence
        from={FACE_ID_SCENES.scene1Hook.from}
        durationInFrames={FACE_ID_SCENES.scene1Hook.durationInFrames}
        name={FACE_ID_SCENES.scene1Hook.id}
      >
        <Scene1Hook />
      </Sequence>

      <Sequence
        from={FACE_ID_SCENES.scene2Illuminator.from}
        durationInFrames={FACE_ID_SCENES.scene2Illuminator.durationInFrames}
        name={FACE_ID_SCENES.scene2Illuminator.id}
      >
        <Scene2Illuminator />
      </Sequence>

      <Sequence
        from={FACE_ID_SCENES.scene3DotProjector.from}
        durationInFrames={FACE_ID_SCENES.scene3DotProjector.durationInFrames}
        name={FACE_ID_SCENES.scene3DotProjector.id}
      >
        <Scene3DotProjector />
      </Sequence>

      <Sequence
        from={FACE_ID_SCENES.scene4NeuralEngine.from}
        durationInFrames={FACE_ID_SCENES.scene4NeuralEngine.durationInFrames}
        name={FACE_ID_SCENES.scene4NeuralEngine.id}
      >
        <Scene4NeuralEngine />
      </Sequence>

      <Sequence
        from={FACE_ID_SCENES.scene5Unlock.from}
        durationInFrames={FACE_ID_SCENES.scene5Unlock.durationInFrames}
        name={FACE_ID_SCENES.scene5Unlock.id}
      >
        <Scene5Unlock />
      </Sequence>
    </AbsoluteFill>
  );
};
