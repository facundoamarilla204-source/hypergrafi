import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import { BORRAR_CONFIG, BORRAR_SCENES } from "./script";
import { Scene1TrashMyth } from "./scenes/Scene1TrashMyth";
import { Scene2BookIndex } from "./scenes/Scene2BookIndex";
import { Scene3RipIndex } from "./scenes/Scene3RipIndex";
import { Scene4Recovery } from "./scenes/Scene4Recovery";
import { Scene5Overwrite } from "./scenes/Scene5Overwrite";

export const BorrarArchivoVideo: React.FC = () => {
  const s1 = BORRAR_SCENES.scene1Trash.from;
  const s2 = BORRAR_SCENES.scene2Book.from;
  const s3 = BORRAR_SCENES.scene3RipIndex.from;
  const s4 = BORRAR_SCENES.scene4Recovery.from;
  const s5 = BORRAR_SCENES.scene5Overwrite.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: activar en script.ts cuando exista public/audio/borrar-archivo-voice.mp3 */}
      {BORRAR_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(BORRAR_CONFIG.voiceover.src)}
          volume={BORRAR_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Apertura de tapa, cierre seco de papelera y foto asomándose */}
      <SfxCue sound="uiTick" from={s1 + 18} volume={0.22} durationInFrames={18} />
      <SfxCue sound="errorLock" from={s1 + 86} durationInFrames={36} />
      <SfxCue sound="uiTick" from={s1 + 126} volume={0.28} durationInFrames={18} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Aparición de los 3 renglones del índice + conexión a Pág. 12 */}
      <SfxCue sound="uiTick" from={s2 + 32} volume={0.22} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s2 + 52} volume={0.22} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s2 + 72} volume={0.22} durationInFrames={18} />
      <SfxCue sound="scanSweep" from={s2 + 95} volume={0.2} durationInFrames={70} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Tachado del índice, caída del renglón y tarjetas comparativas */}
      <SfxCue sound="errorLock" from={s3 + 36} volume={0.26} durationInFrames={32} />
      <SfxCue sound="uiTick" from={s3 + 92} volume={0.24} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s3 + 132} volume={0.22} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s3 + 156} volume={0.22} durationInFrames={18} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Lupa escaneando y revelando la foto intacta */}
      <SfxCue sound="scanSweep" from={s4 + 50} durationInFrames={80} />
      <SfxCue sound="dataSync" from={s4 + 120} durationInFrames={55} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Bloque cayendo encima (golpe) + sellado verde menta final */}
      <SfxCue sound="errorLock" from={s5 + 54} volume={0.3} durationInFrames={30} />
      <SfxCue sound="unlockChime" from={s5 + 76} durationInFrames={60} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (1620 frames exactos = 27s @ 60fps)                */}
      {/* =================================================================== */}
      <Sequence
        from={BORRAR_SCENES.scene1Trash.from}
        durationInFrames={BORRAR_SCENES.scene1Trash.durationInFrames}
        name={BORRAR_SCENES.scene1Trash.id}
      >
        <Scene1TrashMyth />
      </Sequence>

      <Sequence
        from={BORRAR_SCENES.scene2Book.from}
        durationInFrames={BORRAR_SCENES.scene2Book.durationInFrames}
        name={BORRAR_SCENES.scene2Book.id}
      >
        <Scene2BookIndex />
      </Sequence>

      <Sequence
        from={BORRAR_SCENES.scene3RipIndex.from}
        durationInFrames={BORRAR_SCENES.scene3RipIndex.durationInFrames}
        name={BORRAR_SCENES.scene3RipIndex.id}
      >
        <Scene3RipIndex />
      </Sequence>

      <Sequence
        from={BORRAR_SCENES.scene4Recovery.from}
        durationInFrames={BORRAR_SCENES.scene4Recovery.durationInFrames}
        name={BORRAR_SCENES.scene4Recovery.id}
      >
        <Scene4Recovery />
      </Sequence>

      <Sequence
        from={BORRAR_SCENES.scene5Overwrite.from}
        durationInFrames={BORRAR_SCENES.scene5Overwrite.durationInFrames}
        name={BORRAR_SCENES.scene5Overwrite.id}
      >
        <Scene5Overwrite />
      </Sequence>
    </AbsoluteFill>
  );
};
