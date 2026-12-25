import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { PUNTADA_PALETTE } from "./components/FullBleedStage";
import { Scene1HookPuntada } from "./scenes/Scene1HookPuntada";
import { Scene2MitoBazo } from "./scenes/Scene2MitoBazo";
import { Scene3DiafragmaLigamentos } from "./scenes/Scene3DiafragmaLigamentos";
import { Scene4ReboteZancada } from "./scenes/Scene4ReboteZancada";
import { Scene5AlertaDolor } from "./scenes/Scene5AlertaDolor";
import { Scene6TrucoRespiracion } from "./scenes/Scene6TrucoRespiracion";
import { Scene7OutroCTA } from "./scenes/Scene7OutroCTA";
import { PUNTADA_CONFIG, PUNTADA_SCENES } from "./script";

export const PuntadaCostadoCorrerVideo: React.FC = () => {
  const s1 = PUNTADA_SCENES.scene1HookPuntada.from;
  const s2 = PUNTADA_SCENES.scene2MitoBazo.from;
  const s3 = PUNTADA_SCENES.scene3DiafragmaLigamentos.from;
  const s4 = PUNTADA_SCENES.scene4ReboteZancada.from;
  const s5 = PUNTADA_SCENES.scene5AlertaDolor.from;
  const s6 = PUNTADA_SCENES.scene6TrucoRespiracion.from;
  const s7 = PUNTADA_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: PUNTADA_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {PUNTADA_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(PUNTADA_CONFIG.voiceover.src)}
          volume={PUNTADA_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (Respiración/latidos sutiles + SFX tech de la serie)  */}
      {/* =================================================================== */}
      {/* Escena 1: Respiración agitada + golpe de puntada */}
      <Sequence from={s1 + 20} durationInFrames={160} name="sfx-heartbeat-breath-s1">
        <Audio src={staticFile("sfx/puntada/heartbeat-breath.mp3")} volume={0.18} />
      </Sequence>
      <SfxCue sound="errorLock" from={s1 + 165} volume={0.28} durationInFrames={24} />
      <SfxCue sound="uiTick" from={s1 + 210} volume={0.22} durationInFrames={16} />

      {/* Corte 1 -> 2: Mito del bazo tachado */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />
      <SfxCue sound="errorLock" from={s2 + 90} volume={0.24} durationInFrames={24} />

      {/* Corte 2 -> 3: Diafragma y ligamentos */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />
      <SfxCue sound="dataSync" from={s3 + 80} volume={0.22} durationInFrames={36} />

      {/* Corte 3 -> 4: Rebote de zancada + latido sutil */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />
      <Sequence from={s4 + 120} durationInFrames={160} name="sfx-heartbeat-breath-s4">
        <Audio src={staticFile("sfx/puntada/heartbeat-breath.mp3")} volume={0.14} />
      </Sequence>
      <SfxCue sound="uiTick" from={s4 + 425} volume={0.24} durationInFrames={16} />

      {/* Corte 4 -> 5: Alerta de dolor eléctrico */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />
      <SfxCue sound="errorLock" from={s5 + 220} volume={0.26} durationInFrames={24} />

      {/* Corte 5 -> 6: Truco rápido de respiración en verde menta */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />
      <SfxCue sound="scanSweep" from={s6 + 35} volume={0.22} durationInFrames={34} />
      <SfxCue sound="uiTick" from={s6 + 35} volume={0.24} durationInFrames={16} />

      {/* Corte 6 -> 7: Zoom-out + BrandOutroCTA */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s7 + 216} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 238} volume={0.36} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (3545 frames = 59.08s @ 60fps, 7 escenas)        */}
      {/* =================================================================== */}
      <Sequence
        from={PUNTADA_SCENES.scene1HookPuntada.from}
        durationInFrames={PUNTADA_SCENES.scene1HookPuntada.durationInFrames}
        name={PUNTADA_SCENES.scene1HookPuntada.id}
      >
        <Scene1HookPuntada />
      </Sequence>

      <Sequence
        from={PUNTADA_SCENES.scene2MitoBazo.from}
        durationInFrames={PUNTADA_SCENES.scene2MitoBazo.durationInFrames}
        name={PUNTADA_SCENES.scene2MitoBazo.id}
      >
        <Scene2MitoBazo />
      </Sequence>

      <Sequence
        from={PUNTADA_SCENES.scene3DiafragmaLigamentos.from}
        durationInFrames={PUNTADA_SCENES.scene3DiafragmaLigamentos.durationInFrames}
        name={PUNTADA_SCENES.scene3DiafragmaLigamentos.id}
      >
        <Scene3DiafragmaLigamentos />
      </Sequence>

      <Sequence
        from={PUNTADA_SCENES.scene4ReboteZancada.from}
        durationInFrames={PUNTADA_SCENES.scene4ReboteZancada.durationInFrames}
        name={PUNTADA_SCENES.scene4ReboteZancada.id}
      >
        <Scene4ReboteZancada />
      </Sequence>

      <Sequence
        from={PUNTADA_SCENES.scene5AlertaDolor.from}
        durationInFrames={PUNTADA_SCENES.scene5AlertaDolor.durationInFrames}
        name={PUNTADA_SCENES.scene5AlertaDolor.id}
      >
        <Scene5AlertaDolor />
      </Sequence>

      <Sequence
        from={PUNTADA_SCENES.scene6TrucoRespiracion.from}
        durationInFrames={PUNTADA_SCENES.scene6TrucoRespiracion.durationInFrames}
        name={PUNTADA_SCENES.scene6TrucoRespiracion.id}
      >
        <Scene6TrucoRespiracion />
      </Sequence>

      <Sequence
        from={PUNTADA_SCENES.scene7OutroCTA.from}
        durationInFrames={PUNTADA_SCENES.scene7OutroCTA.durationInFrames}
        name={PUNTADA_SCENES.scene7OutroCTA.id}
      >
        <Scene7OutroCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
