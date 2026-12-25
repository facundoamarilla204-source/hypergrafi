import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { MOSQUITO_PALETTE } from "./components/FullBleedStage";
import { Scene1HookPatio } from "./scenes/Scene1HookPatio";
import { Scene2SangreDulceRadar } from "./scenes/Scene2SangreDulceRadar";
import { Scene3RadarCO2 } from "./scenes/Scene3RadarCO2";
import { Scene4RadarCalorLactico } from "./scenes/Scene4RadarCalorLactico";
import { Scene5RadarBacteriasTipoO } from "./scenes/Scene5RadarBacteriasTipoO";
import { Scene6InvitacionPerfecta } from "./scenes/Scene6InvitacionPerfecta";
import { Scene7OutroCTA } from "./scenes/Scene7OutroCTA";
import { MOSQUITOS_CONFIG, MOSQUITOS_SCENES } from "./script";

export const MosquitosPicanAAlgunosVideo: React.FC = () => {
  const s1 = MOSQUITOS_SCENES.scene1HookPatio.from;
  const s2 = MOSQUITOS_SCENES.scene2SangreDulceRadar.from;
  const s3 = MOSQUITOS_SCENES.scene3RadarCO2.from;
  const s4 = MOSQUITOS_SCENES.scene4RadarCalorLactico.from;
  const s5 = MOSQUITOS_SCENES.scene5RadarBacteriasTipoO.from;
  const s6 = MOSQUITOS_SCENES.scene6InvitacionPerfecta.from;
  const s7 = MOSQUITOS_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: MOSQUITO_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {MOSQUITOS_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(MOSQUITOS_CONFIG.voiceover.src)}
          volume={MOSQUITOS_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (Zumbido sutil de mosquito + SFX tech de la serie)    */}
      {/* =================================================================== */}
      {/* Escena 1: Zumbido sutil de mosquito en el patio + pop callout */}
      <Sequence from={s1 + 145} durationInFrames={180} name="sfx-mosquito-buzz-s1">
        <Audio src={staticFile("sfx/mosquitos/mosquito-buzz.mp3")} volume={0.14} />
      </Sequence>
      <SfxCue sound="uiTick" from={s1 + 185} volume={0.22} durationInFrames={16} />

      {/* Corte 1 -> 2: Cruz roja + activación de 3 radares */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />
      <SfxCue sound="errorLock" from={s2 + 68} volume={0.24} durationInFrames={24} />
      <SfxCue sound="scanSweep" from={s2 + 178} volume={0.24} durationInFrames={36} />
      <SfxCue sound="uiTick" from={s2 + 355} volume={0.24} durationInFrames={16} />

      {/* Corte 2 -> 3: Radar CO₂ */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />
      <SfxCue sound="dataSync" from={s3 + 42} volume={0.22} durationInFrames={36} />
      <Sequence from={s3 + 220} durationInFrames={150} name="sfx-mosquito-buzz-s3">
        <Audio src={staticFile("sfx/mosquitos/mosquito-buzz.mp3")} volume={0.11} />
      </Sequence>

      {/* Corte 3 -> 4: Visión térmica Calor + Ácido láctico */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />
      <SfxCue sound="scanSweep" from={s4 + 35} volume={0.22} durationInFrames={34} />

      {/* Corte 4 -> 5: Bacterias + Sangre tipo O */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s5 + 265} volume={0.28} durationInFrames={18} />
      <SfxCue sound="dataSync" from={s5 + 275} volume={0.22} durationInFrames={34} />

      {/* Corte 5 -> 6: La invitación perfecta (cartel de neón) */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s6 + 24} volume={0.24} durationInFrames={16} />

      {/* Corte 6 -> 7: Zoom-out + BrandOutroCTA */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s7 + 198} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 220} volume={0.36} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (3540 frames = 59.0s @ 60fps, 7 escenas)         */}
      {/* =================================================================== */}
      <Sequence
        from={MOSQUITOS_SCENES.scene1HookPatio.from}
        durationInFrames={MOSQUITOS_SCENES.scene1HookPatio.durationInFrames}
        name={MOSQUITOS_SCENES.scene1HookPatio.id}
      >
        <Scene1HookPatio />
      </Sequence>

      <Sequence
        from={MOSQUITOS_SCENES.scene2SangreDulceRadar.from}
        durationInFrames={MOSQUITOS_SCENES.scene2SangreDulceRadar.durationInFrames}
        name={MOSQUITOS_SCENES.scene2SangreDulceRadar.id}
      >
        <Scene2SangreDulceRadar />
      </Sequence>

      <Sequence
        from={MOSQUITOS_SCENES.scene3RadarCO2.from}
        durationInFrames={MOSQUITOS_SCENES.scene3RadarCO2.durationInFrames}
        name={MOSQUITOS_SCENES.scene3RadarCO2.id}
      >
        <Scene3RadarCO2 />
      </Sequence>

      <Sequence
        from={MOSQUITOS_SCENES.scene4RadarCalorLactico.from}
        durationInFrames={MOSQUITOS_SCENES.scene4RadarCalorLactico.durationInFrames}
        name={MOSQUITOS_SCENES.scene4RadarCalorLactico.id}
      >
        <Scene4RadarCalorLactico />
      </Sequence>

      <Sequence
        from={MOSQUITOS_SCENES.scene5RadarBacteriasTipoO.from}
        durationInFrames={MOSQUITOS_SCENES.scene5RadarBacteriasTipoO.durationInFrames}
        name={MOSQUITOS_SCENES.scene5RadarBacteriasTipoO.id}
      >
        <Scene5RadarBacteriasTipoO />
      </Sequence>

      <Sequence
        from={MOSQUITOS_SCENES.scene6InvitacionPerfecta.from}
        durationInFrames={MOSQUITOS_SCENES.scene6InvitacionPerfecta.durationInFrames}
        name={MOSQUITOS_SCENES.scene6InvitacionPerfecta.id}
      >
        <Scene6InvitacionPerfecta />
      </Sequence>

      <Sequence
        from={MOSQUITOS_SCENES.scene7OutroCTA.from}
        durationInFrames={MOSQUITOS_SCENES.scene7OutroCTA.durationInFrames}
        name={MOSQUITOS_SCENES.scene7OutroCTA.id}
      >
        <Scene7OutroCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
