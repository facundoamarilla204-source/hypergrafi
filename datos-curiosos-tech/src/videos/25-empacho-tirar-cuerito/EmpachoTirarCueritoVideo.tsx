import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { SfxCue } from "../01-face-id/sfx";
import { EMPACHO_PALETTE } from "./components/CrossSectionStage";
import { Scene1BedroomHook } from "./scenes/Scene1BedroomHook";
import { Scene2CrackQuestion } from "./scenes/Scene2CrackQuestion";
import { Scene3StomachVsBack } from "./scenes/Scene3StomachVsBack";
import { Scene4SpineZoom } from "./scenes/Scene4SpineZoom";
import { Scene5FasciaLayers } from "./scenes/Scene5FasciaLayers";
import { Scene6PhysicsAndRelief } from "./scenes/Scene6PhysicsAndRelief";
import { EMPACHO_CONFIG, EMPACHO_SCENES } from "./script";

export const EmpachoTirarCueritoVideo: React.FC = () => {
  const s1 = EMPACHO_SCENES.scene1BedroomHook.from;
  const s2 = EMPACHO_SCENES.scene2CrackQuestion.from;
  const s3 = EMPACHO_SCENES.scene3StomachVsBack.from;
  const s4 = EMPACHO_SCENES.scene4SpineZoom.from;
  const s5 = EMPACHO_SCENES.scene5FasciaLayers.from;
  const s6 = EMPACHO_SCENES.scene6PhysicsAndRelief.from;
  const s7 = EMPACHO_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: EMPACHO_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {EMPACHO_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(EMPACHO_CONFIG.voiceover.src)}
          volume={EMPACHO_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME AL AUDIO REAL            */}
      {/* =================================================================== */}
      {/* Escena 1: Globo "¡Qué empacho!" y primer "crac." en frame 475 */}
      <SfxCue sound="uiTick" from={s1 + 78} volume={0.22} durationInFrames={16} />
      <Sequence from={s1 + 474} durationInFrames={30} name="sfx-cuerito-crack-s1">
        <Audio src={staticFile("sfx/empacho/cuerito-crack.wav")} volume={0.58} />
      </Sequence>

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: ¡CRAC! seco y claro en "ese ruido" (local 85f) + pregunta (local 255f) */}
      <Sequence from={s2 + 84} durationInFrames={30} name="sfx-cuerito-crack-s2">
        <Audio src={staticFile("sfx/empacho/cuerito-crack.wav")} volume={0.72} />
      </Sequence>
      <SfxCue sound="uiTick" from={s2 + 255} volume={0.22} durationInFrames={16} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Sonido de panza llena / pesadez (local 270f) + etiqueta espalda (local 385f) */}
      <Sequence from={s3 + 270} durationInFrames={85} name="sfx-stomach-heaviness-s3">
        <Audio src={staticFile("sfx/empacho/stomach-heaviness.wav")} volume={0.48} />
      </Sequence>
      <SfxCue sound="uiTick" from={s3 + 385} volume={0.22} durationInFrames={16} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s4 + 34} volume={0.22} durationInFrames={16} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Etiqueta fascia (local 228f) + ¡CRAC! en "suenan así." (local 642f) */}
      <SfxCue sound="uiTick" from={s5 + 228} volume={0.2} durationInFrames={16} />
      <Sequence from={s5 + 642} durationInFrames={30} name="sfx-cuerito-crack-s5">
        <Audio src={staticFile("sfx/empacho/cuerito-crack.wav")} volume={0.76} />
      </Sequence>

      {/* Transición 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Tarjetas físicas + pulso suave de alivio en "masaje suave / placebo" (local 270f) */}
      <SfxCue sound="uiTick" from={s6 + 44} volume={0.2} durationInFrames={16} />
      <Sequence from={s6 + 270} durationInFrames={90} name="sfx-relief-pulse-s6">
        <Audio src={staticFile("sfx/empacho/relief-pulse.wav")} volume={0.46} />
      </Sequence>

      {/* Transición 6 -> 7 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={26} />

      {/* Escena 7: Pop final en BrandOutroCTA + chime */}
      <SfxCue sound="uiTick" from={s7 + 6} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (3240 frames = 54.0s @ 60fps, 7 escenas)           */}
      {/* =================================================================== */}
      <Sequence
        from={EMPACHO_SCENES.scene1BedroomHook.from}
        durationInFrames={EMPACHO_SCENES.scene1BedroomHook.durationInFrames}
        name={EMPACHO_SCENES.scene1BedroomHook.id}
      >
        <Scene1BedroomHook />
      </Sequence>

      <Sequence
        from={EMPACHO_SCENES.scene2CrackQuestion.from}
        durationInFrames={EMPACHO_SCENES.scene2CrackQuestion.durationInFrames}
        name={EMPACHO_SCENES.scene2CrackQuestion.id}
      >
        <Scene2CrackQuestion />
      </Sequence>

      <Sequence
        from={EMPACHO_SCENES.scene3StomachVsBack.from}
        durationInFrames={EMPACHO_SCENES.scene3StomachVsBack.durationInFrames}
        name={EMPACHO_SCENES.scene3StomachVsBack.id}
      >
        <Scene3StomachVsBack />
      </Sequence>

      <Sequence
        from={EMPACHO_SCENES.scene4SpineZoom.from}
        durationInFrames={EMPACHO_SCENES.scene4SpineZoom.durationInFrames}
        name={EMPACHO_SCENES.scene4SpineZoom.id}
      >
        <Scene4SpineZoom />
      </Sequence>

      <Sequence
        from={EMPACHO_SCENES.scene5FasciaLayers.from}
        durationInFrames={EMPACHO_SCENES.scene5FasciaLayers.durationInFrames}
        name={EMPACHO_SCENES.scene5FasciaLayers.id}
      >
        <Scene5FasciaLayers />
      </Sequence>

      <Sequence
        from={EMPACHO_SCENES.scene6PhysicsAndRelief.from}
        durationInFrames={EMPACHO_SCENES.scene6PhysicsAndRelief.durationInFrames}
        name={EMPACHO_SCENES.scene6PhysicsAndRelief.id}
      >
        <Scene6PhysicsAndRelief />
      </Sequence>

      <Sequence
        from={EMPACHO_SCENES.scene7OutroCTA.from}
        durationInFrames={EMPACHO_SCENES.scene7OutroCTA.durationInFrames}
        name={EMPACHO_SCENES.scene7OutroCTA.id}
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={EMPACHO_SCENES.scene7OutroCTA.durationInFrames}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
