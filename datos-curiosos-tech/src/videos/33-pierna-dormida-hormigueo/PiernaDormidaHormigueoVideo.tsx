import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { NERVE_PALETTE } from "./components/FullBleedStage";
import { Scene1HookHormigueo } from "./scenes/Scene1HookHormigueo";
import { Scene2SangreVsNervio } from "./scenes/Scene2SangreVsNervio";
import { Scene3NervioCableElectrico } from "./scenes/Scene3NervioCableElectrico";
import { Scene4AplastandoCable } from "./scenes/Scene4AplastandoCable";
import { Scene5PiernaDormida } from "./scenes/Scene5PiernaDormida";
import { Scene6ExplosionHormigueo } from "./scenes/Scene6ExplosionHormigueo";
import { Scene7OutroCTA } from "./scenes/Scene7OutroCTA";
import { PIERNA_DORMIDA_CONFIG, PIERNA_DORMIDA_SCENES } from "./script";

export const PiernaDormidaHormigueoVideo: React.FC = () => {
  const s1 = PIERNA_DORMIDA_SCENES.scene1HookHormigueo.from;
  const s2 = PIERNA_DORMIDA_SCENES.scene2SangreVsNervio.from;
  const s3 = PIERNA_DORMIDA_SCENES.scene3NervioCableElectrico.from;
  const s4 = PIERNA_DORMIDA_SCENES.scene4AplastandoCable.from;
  const s5 = PIERNA_DORMIDA_SCENES.scene5PiernaDormida.from;
  const s6 = PIERNA_DORMIDA_SCENES.scene6ExplosionHormigueo.from;
  const s7 = PIERNA_DORMIDA_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: NERVE_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {PIERNA_DORMIDA_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(PIERNA_DORMIDA_CONFIG.voiceover.src)}
          volume={PIERNA_DORMIDA_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX suaves del sistema de la serie, balanceados)     */}
      {/* =================================================================== */}
      {/* Escena 1: Pulso sutil al activarse las chispas / "mil agujas" */}
      <SfxCue sound="scanSweep" from={s1 + 258} volume={0.22} durationInFrames={32} />
      <SfxCue sound="uiTick" from={s1 + 270} volume={0.22} durationInFrames={16} />

      {/* Cambio de cámara 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />
      <SfxCue sound="errorLock" from={s2 + 95} volume={0.22} durationInFrames={24} />
      <SfxCue sound="uiTick" from={s2 + 165} volume={0.24} durationInFrames={16} />

      {/* Cambio de cámara 2 -> 3 (Zoom-through al cable nervioso) */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />
      <SfxCue sound="dataSync" from={s3 + 65} volume={0.22} durationInFrames={36} />

      {/* Cambio de cámara 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />
      <SfxCue sound="errorLock" from={s4 + 225} volume={0.26} durationInFrames={28} />

      {/* Cambio de cámara 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s5 + 42} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s5 + 190} volume={0.2} durationInFrames={16} />

      {/* Cambio de cámara 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />
      <SfxCue sound="scanSweep" from={s6 + 60} volume={0.24} durationInFrames={36} />
      <SfxCue sound="dataSync" from={s6 + 185} volume={0.24} durationInFrames={38} />
      <SfxCue sound="uiTick" from={s6 + 245} volume={0.22} durationInFrames={16} />

      {/* Cambio de cámara 6 -> 7 (Zoom-out recuperación + CTA clásico de la serie) */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s7 + 173} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 195} volume={0.36} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (2970 frames = 49.5s @ 60fps, 7 escenas)         */}
      {/* =================================================================== */}
      <Sequence
        from={PIERNA_DORMIDA_SCENES.scene1HookHormigueo.from}
        durationInFrames={PIERNA_DORMIDA_SCENES.scene1HookHormigueo.durationInFrames}
        name={PIERNA_DORMIDA_SCENES.scene1HookHormigueo.id}
      >
        <Scene1HookHormigueo />
      </Sequence>

      <Sequence
        from={PIERNA_DORMIDA_SCENES.scene2SangreVsNervio.from}
        durationInFrames={PIERNA_DORMIDA_SCENES.scene2SangreVsNervio.durationInFrames}
        name={PIERNA_DORMIDA_SCENES.scene2SangreVsNervio.id}
      >
        <Scene2SangreVsNervio />
      </Sequence>

      <Sequence
        from={PIERNA_DORMIDA_SCENES.scene3NervioCableElectrico.from}
        durationInFrames={PIERNA_DORMIDA_SCENES.scene3NervioCableElectrico.durationInFrames}
        name={PIERNA_DORMIDA_SCENES.scene3NervioCableElectrico.id}
      >
        <Scene3NervioCableElectrico />
      </Sequence>

      <Sequence
        from={PIERNA_DORMIDA_SCENES.scene4AplastandoCable.from}
        durationInFrames={PIERNA_DORMIDA_SCENES.scene4AplastandoCable.durationInFrames}
        name={PIERNA_DORMIDA_SCENES.scene4AplastandoCable.id}
      >
        <Scene4AplastandoCable />
      </Sequence>

      <Sequence
        from={PIERNA_DORMIDA_SCENES.scene5PiernaDormida.from}
        durationInFrames={PIERNA_DORMIDA_SCENES.scene5PiernaDormida.durationInFrames}
        name={PIERNA_DORMIDA_SCENES.scene5PiernaDormida.id}
      >
        <Scene5PiernaDormida />
      </Sequence>

      <Sequence
        from={PIERNA_DORMIDA_SCENES.scene6ExplosionHormigueo.from}
        durationInFrames={PIERNA_DORMIDA_SCENES.scene6ExplosionHormigueo.durationInFrames}
        name={PIERNA_DORMIDA_SCENES.scene6ExplosionHormigueo.id}
      >
        <Scene6ExplosionHormigueo />
      </Sequence>

      <Sequence
        from={PIERNA_DORMIDA_SCENES.scene7OutroCTA.from}
        durationInFrames={PIERNA_DORMIDA_SCENES.scene7OutroCTA.durationInFrames}
        name={PIERNA_DORMIDA_SCENES.scene7OutroCTA.id}
      >
        <Scene7OutroCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
