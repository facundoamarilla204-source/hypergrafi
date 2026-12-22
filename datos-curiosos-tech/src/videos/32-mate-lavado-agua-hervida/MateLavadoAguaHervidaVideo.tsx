import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { MATE_PALETTE } from "./components/FullBleedStage";
import { Scene1BoilingMateHook } from "./scenes/Scene1BoilingMateHook";
import { Scene2ZoomIntoYerba } from "./scenes/Scene2ZoomIntoYerba";
import { Scene3LeafEssentialOils } from "./scenes/Scene3LeafEssentialOils";
import { Scene4BoilingExtraction } from "./scenes/Scene4BoilingExtraction";
import { Scene5FlavorCrash } from "./scenes/Scene5FlavorCrash";
import { Scene6IdealTempMontanita } from "./scenes/Scene6IdealTempMontanita";
import { Scene7FullBleedOutro } from "./scenes/Scene7FullBleedOutro";
import { MATE_LAVADO_CONFIG, MATE_LAVADO_SCENES } from "./script";

export const MateLavadoAguaHervidaVideo: React.FC = () => {
  const s1 = MATE_LAVADO_SCENES.scene1BoilingMateHook.from;
  const s2 = MATE_LAVADO_SCENES.scene2ZoomIntoYerba.from;
  const s3 = MATE_LAVADO_SCENES.scene3LeafEssentialOils.from;
  const s4 = MATE_LAVADO_SCENES.scene4BoilingExtraction.from;
  const s5 = MATE_LAVADO_SCENES.scene5FlavorCrash.from;
  const s6 = MATE_LAVADO_SCENES.scene6IdealTempMontanita.from;
  const s7 = MATE_LAVADO_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: MATE_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {MATE_LAVADO_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(MATE_LAVADO_CONFIG.voiceover.src)}
          volume={MATE_LAVADO_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME AL AUDIO REAL            */}
      {/* =================================================================== */}
      {/* Escena 1: Pava silbando/burbujas + tick al decir "se lavó" */}
      <Sequence from={s1 + 75} durationInFrames={96} name="sfx-kettle-boil-s1">
        <Audio src={staticFile("sfx/mate-lavado/kettle-boil.wav")} volume={0.38} />
      </Sequence>
      <SfxCue sound="uiTick" from={s1 + 420} volume={0.24} durationInFrames={16} />

      {/* Cambio de cámara 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s2 + 90} volume={0.22} durationInFrames={16} />

      {/* Cambio de cámara 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s3 + 125} volume={0.22} durationInFrames={16} />

      {/* Cambio de cámara 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />

      {/* Escena 4: Pava hirviendo + chisporroteo de hoja quemándose a 100°C */}
      <Sequence from={s4 + 65} durationInFrames={96} name="sfx-kettle-boil-s4">
        <Audio src={staticFile("sfx/mate-lavado/kettle-boil.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={s4 + 175} durationInFrames={54} name="sfx-burn-sizzle-s4">
        <Audio src={staticFile("sfx/mate-lavado/burn-sizzle.wav")} volume={0.55} />
      </Sequence>

      {/* Cambio de cámara 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s5 + 68} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s5 + 220} volume={0.24} durationInFrames={16} />

      {/* Cambio de cámara 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Agua cálida sirviéndose suavemente a 75–80°C */}
      <Sequence from={s6 + 75} durationInFrames={90} name="sfx-gentle-pour-s6">
        <Audio src={staticFile("sfx/mate-lavado/gentle-pour.wav")} volume={0.44} />
      </Sequence>
      <SfxCue sound="uiTick" from={s6 + 220} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s6 + 390} volume={0.24} durationInFrames={16} />

      {/* Cambio de cámara 6 -> 7 */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={28} />

      {/* Escena 7: Pop final en BrandOutroCTA + chime en "Seguime para más datos" (local 205f) */}
      <SfxCue sound="uiTick" from={s7 + 207} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 233} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (2880 frames = 48.0s @ 60fps, 7 escenas)         */}
      {/* =================================================================== */}
      <Sequence
        from={MATE_LAVADO_SCENES.scene1BoilingMateHook.from}
        durationInFrames={MATE_LAVADO_SCENES.scene1BoilingMateHook.durationInFrames}
        name={MATE_LAVADO_SCENES.scene1BoilingMateHook.id}
      >
        <Scene1BoilingMateHook />
      </Sequence>

      <Sequence
        from={MATE_LAVADO_SCENES.scene2ZoomIntoYerba.from}
        durationInFrames={MATE_LAVADO_SCENES.scene2ZoomIntoYerba.durationInFrames}
        name={MATE_LAVADO_SCENES.scene2ZoomIntoYerba.id}
      >
        <Scene2ZoomIntoYerba />
      </Sequence>

      <Sequence
        from={MATE_LAVADO_SCENES.scene3LeafEssentialOils.from}
        durationInFrames={MATE_LAVADO_SCENES.scene3LeafEssentialOils.durationInFrames}
        name={MATE_LAVADO_SCENES.scene3LeafEssentialOils.id}
      >
        <Scene3LeafEssentialOils />
      </Sequence>

      <Sequence
        from={MATE_LAVADO_SCENES.scene4BoilingExtraction.from}
        durationInFrames={MATE_LAVADO_SCENES.scene4BoilingExtraction.durationInFrames}
        name={MATE_LAVADO_SCENES.scene4BoilingExtraction.id}
      >
        <Scene4BoilingExtraction />
      </Sequence>

      <Sequence
        from={MATE_LAVADO_SCENES.scene5FlavorCrash.from}
        durationInFrames={MATE_LAVADO_SCENES.scene5FlavorCrash.durationInFrames}
        name={MATE_LAVADO_SCENES.scene5FlavorCrash.id}
      >
        <Scene5FlavorCrash />
      </Sequence>

      <Sequence
        from={MATE_LAVADO_SCENES.scene6IdealTempMontanita.from}
        durationInFrames={MATE_LAVADO_SCENES.scene6IdealTempMontanita.durationInFrames}
        name={MATE_LAVADO_SCENES.scene6IdealTempMontanita.id}
      >
        <Scene6IdealTempMontanita />
      </Sequence>

      <Sequence
        from={MATE_LAVADO_SCENES.scene7OutroCTA.from}
        durationInFrames={MATE_LAVADO_SCENES.scene7OutroCTA.durationInFrames}
        name={MATE_LAVADO_SCENES.scene7OutroCTA.id}
      >
        <Scene7FullBleedOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
