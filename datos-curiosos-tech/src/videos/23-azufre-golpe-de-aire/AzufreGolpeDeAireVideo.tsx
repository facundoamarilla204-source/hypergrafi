import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { SfxCue } from "../01-face-id/sfx";
import { AZUFRE_PALETTE } from "./components/CrossSectionStage";
import { Scene1LivingHook } from "./scenes/Scene1LivingHook";
import { Scene2CrackCelebration } from "./scenes/Scene2CrackCelebration";
import { Scene3MuscleXray } from "./scenes/Scene3MuscleXray";
import { Scene4KeyQuestion } from "./scenes/Scene4KeyQuestion";
import { Scene5ThermalShock } from "./scenes/Scene5ThermalShock";
import { Scene6PhysicsAndRelief } from "./scenes/Scene6PhysicsAndRelief";
import { AZUFRE_CONFIG, AZUFRE_SCENES } from "./script";

export const AzufreGolpeDeAireVideo: React.FC = () => {
  const s1 = AZUFRE_SCENES.scene1LivingHook.from;
  const s2 = AZUFRE_SCENES.scene2CrackCelebration.from;
  const s3 = AZUFRE_SCENES.scene3MuscleXray.from;
  const s4 = AZUFRE_SCENES.scene4KeyQuestion.from;
  const s5 = AZUFRE_SCENES.scene5ThermalShock.from;
  const s6 = AZUFRE_SCENES.scene6PhysicsAndRelief.from;
  const s7 = AZUFRE_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: AZUFRE_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo)      */}
      {/* =================================================================== */}
      {AZUFRE_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(AZUFRE_CONFIG.voiceover.src)}
          volume={AZUFRE_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Aparición globo "¡Me agarró aire!" y entrada de barrita */}
      <SfxCue sound="uiTick" from={s1 + 188} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s1 + 308} volume={0.2} durationInFrames={16} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: ¡CRAC! seco de la barrita de azufre quebrándose (frame 68) */}
      <Sequence from={s2 + 66} durationInFrames={54} name="sfx-sulfur-crack-s2">
        <Audio src={staticFile("sfx/azufre/sulfur-crack.mp3")} volume={0.65} />
      </Sequence>
      <SfxCue sound="uiTick" from={s2 + 150} volume={0.22} durationInFrames={16} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Etiqueta contractura + viento frío suave en "del calor al frío" */}
      <SfxCue sound="uiTick" from={s3 + 170} volume={0.22} durationInFrames={16} />
      <Sequence from={s3 + 298} durationInFrames={120} name="sfx-cold-wind-s3">
        <Audio src={staticFile("sfx/azufre/cold-wind.mp3")} volume={0.38} />
      </Sequence>

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s4 + 42} volume={0.22} durationInFrames={16} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Choque térmico 20 °C vs 36 °C y quiebre interno en frame 558 */}
      <SfxCue sound="uiTick" from={s5 + 90} volume={0.18} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s5 + 285} volume={0.2} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s5 + 455} volume={0.22} durationInFrames={16} />
      <Sequence from={s5 + 556} durationInFrames={54} name="sfx-sulfur-crack-s5">
        <Audio src={staticFile("sfx/azufre/sulfur-crack.mp3")} volume={0.68} />
      </Sequence>

      {/* Transición 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Tarjetas físicas + pulso cálido de alivio (frame 365) */}
      <SfxCue sound="uiTick" from={s6 + 200} volume={0.2} durationInFrames={16} />
      <Sequence from={s6 + 365} durationInFrames={110} name="sfx-warm-pulse-s6">
        <Audio src={staticFile("sfx/azufre/warm-pulse.mp3")} volume={0.42} />
      </Sequence>

      {/* Transición 6 -> 7 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={26} />

      {/* Escena 7: Pop final en BrandOutroCTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s7 + 6} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (3120 frames = 52.0s @ 60fps, 7 escenas)           */}
      {/* =================================================================== */}
      <Sequence
        from={AZUFRE_SCENES.scene1LivingHook.from}
        durationInFrames={AZUFRE_SCENES.scene1LivingHook.durationInFrames}
        name={AZUFRE_SCENES.scene1LivingHook.id}
      >
        <Scene1LivingHook />
      </Sequence>

      <Sequence
        from={AZUFRE_SCENES.scene2CrackCelebration.from}
        durationInFrames={AZUFRE_SCENES.scene2CrackCelebration.durationInFrames}
        name={AZUFRE_SCENES.scene2CrackCelebration.id}
      >
        <Scene2CrackCelebration />
      </Sequence>

      <Sequence
        from={AZUFRE_SCENES.scene3MuscleXray.from}
        durationInFrames={AZUFRE_SCENES.scene3MuscleXray.durationInFrames}
        name={AZUFRE_SCENES.scene3MuscleXray.id}
      >
        <Scene3MuscleXray />
      </Sequence>

      <Sequence
        from={AZUFRE_SCENES.scene4KeyQuestion.from}
        durationInFrames={AZUFRE_SCENES.scene4KeyQuestion.durationInFrames}
        name={AZUFRE_SCENES.scene4KeyQuestion.id}
      >
        <Scene4KeyQuestion />
      </Sequence>

      <Sequence
        from={AZUFRE_SCENES.scene5ThermalShock.from}
        durationInFrames={AZUFRE_SCENES.scene5ThermalShock.durationInFrames}
        name={AZUFRE_SCENES.scene5ThermalShock.id}
      >
        <Scene5ThermalShock />
      </Sequence>

      <Sequence
        from={AZUFRE_SCENES.scene6PhysicsAndRelief.from}
        durationInFrames={AZUFRE_SCENES.scene6PhysicsAndRelief.durationInFrames}
        name={AZUFRE_SCENES.scene6PhysicsAndRelief.id}
      >
        <Scene6PhysicsAndRelief />
      </Sequence>

      <Sequence
        from={AZUFRE_SCENES.scene7OutroCTA.from}
        durationInFrames={AZUFRE_SCENES.scene7OutroCTA.durationInFrames}
        name={AZUFRE_SCENES.scene7OutroCTA.id}
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={AZUFRE_SCENES.scene7OutroCTA.durationInFrames}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
