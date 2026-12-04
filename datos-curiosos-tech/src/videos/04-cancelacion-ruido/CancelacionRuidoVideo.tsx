import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import { ANC_CONFIG, ANC_SCENES } from "./script";
import { Scene1BusMystery } from "./scenes/Scene1BusMystery";
import { Scene2MoreSound } from "./scenes/Scene2MoreSound";
import { Scene3ExternalMic } from "./scenes/Scene3ExternalMic";
import { Scene4OppositeWave } from "./scenes/Scene4OppositeWave";
import { Scene5SilenceCancel } from "./scenes/Scene5SilenceCancel";

export const CancelacionRuidoVideo: React.FC = () => {
  const s1 = ANC_SCENES.scene1BusMystery.from;
  const s2 = ANC_SCENES.scene2MoreSound.from;
  const s3 = ANC_SCENES.scene3ExternalMic.from;
  const s4 = ANC_SCENES.scene4OppositeWave.from;
  const s5 = ANC_SCENES.scene5SilenceCancel.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: activar en script.ts cuando exista public/audio/cancelacion-ruido-voice.mp3 */}
      {ANC_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(ANC_CONFIG.voiceover.src)}
          volume={ANC_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Ondas de ruido + colocación de auriculares + halo de calma */}
      <SfxCue sound="irHum" from={s1 + 14} volume={0.22} durationInFrames={65} />
      <SfxCue sound="uiTick" from={s1 + 72} volume={0.28} durationInFrames={20} />
      <SfxCue sound="dataSync" from={s1 + 96} volume={0.24} durationInFrames={55} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Aparición de tarjetas comparativas + barra -95% */}
      <SfxCue sound="uiTick" from={s2 + 18} volume={0.24} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s2 + 56} volume={0.24} durationInFrames={18} />
      <SfxCue sound="dataSync" from={s2 + 96} volume={0.28} durationInFrames={55} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Micrófono externo + pulsos hacia el chip ANC */}
      <SfxCue sound="uiTick" from={s3 + 42} volume={0.24} durationInFrames={18} />
      <SfxCue sound="scanSweep" from={s3 + 78} volume={0.24} durationInFrames={75} />
      <SfxCue sound="uiTick" from={s3 + 114} volume={0.22} durationInFrames={18} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Onda real + formación de onda opuesta (-1) + alineamiento */}
      <SfxCue sound="uiTick" from={s4 + 14} volume={0.22} durationInFrames={18} />
      <SfxCue sound="scanSweep" from={s4 + 74} volume={0.26} durationInFrames={75} />
      <SfxCue sound="dataSync" from={s4 + 132} volume={0.28} durationInFrames={55} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Choque de ondas + toque limpio de silencio final */}
      <SfxCue sound="uiTick" from={s5 + 70} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s5 + 88} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (1620 frames = 27s @ 60fps)                        */}
      {/* =================================================================== */}
      <Sequence
        from={ANC_SCENES.scene1BusMystery.from}
        durationInFrames={ANC_SCENES.scene1BusMystery.durationInFrames}
        name={ANC_SCENES.scene1BusMystery.id}
      >
        <Scene1BusMystery />
      </Sequence>

      <Sequence
        from={ANC_SCENES.scene2MoreSound.from}
        durationInFrames={ANC_SCENES.scene2MoreSound.durationInFrames}
        name={ANC_SCENES.scene2MoreSound.id}
      >
        <Scene2MoreSound />
      </Sequence>

      <Sequence
        from={ANC_SCENES.scene3ExternalMic.from}
        durationInFrames={ANC_SCENES.scene3ExternalMic.durationInFrames}
        name={ANC_SCENES.scene3ExternalMic.id}
      >
        <Scene3ExternalMic />
      </Sequence>

      <Sequence
        from={ANC_SCENES.scene4OppositeWave.from}
        durationInFrames={ANC_SCENES.scene4OppositeWave.durationInFrames}
        name={ANC_SCENES.scene4OppositeWave.id}
      >
        <Scene4OppositeWave />
      </Sequence>

      <Sequence
        from={ANC_SCENES.scene5SilenceCancel.from}
        durationInFrames={ANC_SCENES.scene5SilenceCancel.durationInFrames}
        name={ANC_SCENES.scene5SilenceCancel.id}
      >
        <Scene5SilenceCancel />
      </Sequence>
    </AbsoluteFill>
  );
};
