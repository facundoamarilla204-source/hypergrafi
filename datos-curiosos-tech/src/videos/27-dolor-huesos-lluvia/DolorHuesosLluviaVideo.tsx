import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { SfxCue } from "../01-face-id/sfx";
import { HUESOS_PALETTE } from "./components/CrossSectionStage";
import { Scene1StormKneeHook } from "./scenes/Scene1StormKneeHook";
import { Scene2MythBusting } from "./scenes/Scene2MythBusting";
import { Scene3BarometerDrop } from "./scenes/Scene3BarometerDrop";
import { Scene4KneeNormalPressure } from "./scenes/Scene4KneeNormalPressure";
import { Scene5TissueExpansion } from "./scenes/Scene5TissueExpansion";
import { Scene6NerveAlert } from "./scenes/Scene6NerveAlert";
import { HUESOS_LLUVIA_CONFIG, HUESOS_LLUVIA_SCENES } from "./script";

export const DolorHuesosLluviaVideo: React.FC = () => {
  const s1 = HUESOS_LLUVIA_SCENES.scene1StormKneeHook.from;
  const s2 = HUESOS_LLUVIA_SCENES.scene2MythBusting.from;
  const s3 = HUESOS_LLUVIA_SCENES.scene3BarometerDrop.from;
  const s4 = HUESOS_LLUVIA_SCENES.scene4KneeNormalPressure.from;
  const s5 = HUESOS_LLUVIA_SCENES.scene5TissueExpansion.from;
  const s6 = HUESOS_LLUVIA_SCENES.scene6NerveAlert.from;
  const s7 = HUESOS_LLUVIA_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: HUESOS_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {HUESOS_LLUVIA_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(HUESOS_LLUVIA_CONFIG.voiceover.src)}
          volume={HUESOS_LLUVIA_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME AL AUDIO REAL            */}
      {/* =================================================================== */}
      {/* Escena 1: Globo rodilla + trueno lejano en "seguro va a llover" (255f) */}
      <SfxCue sound="uiTick" from={s1 + 132} volume={0.22} durationInFrames={16} />
      <Sequence from={s1 + 250} durationInFrames={132} name="sfx-distant-thunder-s1">
        <Audio src={staticFile("sfx/huesos-lluvia/distant-thunder.wav")} volume={0.38} />
      </Sequence>

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: Tachado rápido de mitos */}
      <SfxCue sound="uiTick" from={s2 + 82} volume={0.24} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s2 + 188} volume={0.24} durationInFrames={16} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Trueno sutil de tormenta + caída de aguja del barómetro */}
      <Sequence from={s3 + 120} durationInFrames={132} name="sfx-distant-thunder-s3">
        <Audio src={staticFile("sfx/huesos-lluvia/distant-thunder.wav")} volume={0.34} />
      </Sequence>
      <SfxCue sound="uiTick" from={s3 + 175} volume={0.22} durationInFrames={16} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s4 + 92} volume={0.2} durationInFrames={16} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Sonido suave de presión atmosférica bajando + expansión */}
      <Sequence from={s5 + 42} durationInFrames={76} name="sfx-pressure-drop-s5">
        <Audio src={staticFile("sfx/huesos-lluvia/pressure-drop.wav")} volume={0.44} />
      </Sequence>
      <SfxCue sound="uiTick" from={s5 + 235} volume={0.22} durationInFrames={16} />

      {/* Transición 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Pulso eléctrico del nervio en "apretar los nervios cercanos" */}
      <Sequence from={s6 + 118} durationInFrames={42} name="sfx-nerve-pulse-s6">
        <Audio src={staticFile("sfx/huesos-lluvia/nerve-pulse.wav")} volume={0.5} />
      </Sequence>
      <SfxCue sound="uiTick" from={s6 + 355} volume={0.22} durationInFrames={16} />

      {/* Transición 6 -> 7 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={26} />

      {/* Escena 7: Pop final en BrandOutroCTA + chime en "Seguime para más datos" */}
      <SfxCue sound="uiTick" from={s7 + 148} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 174} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (2760 frames = 46.0s @ 60fps, 7 escenas)           */}
      {/* =================================================================== */}
      <Sequence
        from={HUESOS_LLUVIA_SCENES.scene1StormKneeHook.from}
        durationInFrames={HUESOS_LLUVIA_SCENES.scene1StormKneeHook.durationInFrames}
        name={HUESOS_LLUVIA_SCENES.scene1StormKneeHook.id}
      >
        <Scene1StormKneeHook />
      </Sequence>

      <Sequence
        from={HUESOS_LLUVIA_SCENES.scene2MythBusting.from}
        durationInFrames={HUESOS_LLUVIA_SCENES.scene2MythBusting.durationInFrames}
        name={HUESOS_LLUVIA_SCENES.scene2MythBusting.id}
      >
        <Scene2MythBusting />
      </Sequence>

      <Sequence
        from={HUESOS_LLUVIA_SCENES.scene3BarometerDrop.from}
        durationInFrames={HUESOS_LLUVIA_SCENES.scene3BarometerDrop.durationInFrames}
        name={HUESOS_LLUVIA_SCENES.scene3BarometerDrop.id}
      >
        <Scene3BarometerDrop />
      </Sequence>

      <Sequence
        from={HUESOS_LLUVIA_SCENES.scene4KneeNormalPressure.from}
        durationInFrames={HUESOS_LLUVIA_SCENES.scene4KneeNormalPressure.durationInFrames}
        name={HUESOS_LLUVIA_SCENES.scene4KneeNormalPressure.id}
      >
        <Scene4KneeNormalPressure />
      </Sequence>

      <Sequence
        from={HUESOS_LLUVIA_SCENES.scene5TissueExpansion.from}
        durationInFrames={HUESOS_LLUVIA_SCENES.scene5TissueExpansion.durationInFrames}
        name={HUESOS_LLUVIA_SCENES.scene5TissueExpansion.id}
      >
        <Scene5TissueExpansion />
      </Sequence>

      <Sequence
        from={HUESOS_LLUVIA_SCENES.scene6NerveAlert.from}
        durationInFrames={HUESOS_LLUVIA_SCENES.scene6NerveAlert.durationInFrames}
        name={HUESOS_LLUVIA_SCENES.scene6NerveAlert.id}
      >
        <Scene6NerveAlert />
      </Sequence>

      <Sequence
        from={HUESOS_LLUVIA_SCENES.scene7OutroCTA.from}
        durationInFrames={HUESOS_LLUVIA_SCENES.scene7OutroCTA.durationInFrames}
        name={HUESOS_LLUVIA_SCENES.scene7OutroCTA.id}
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={HUESOS_LLUVIA_SCENES.scene7OutroCTA.durationInFrames}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
