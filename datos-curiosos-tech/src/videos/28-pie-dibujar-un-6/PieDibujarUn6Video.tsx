import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { PIE_SEIS_PALETTE } from "./components/FullBleedStage";
import { Scene1FootChallenge } from "./scenes/Scene1FootChallenge";
import { Scene2HandDrawSix } from "./scenes/Scene2HandDrawSix";
import { Scene3FootGlitchReverse } from "./scenes/Scene3FootGlitchReverse";
import { Scene4BrainZoomThrough } from "./scenes/Scene4BrainZoomThrough";
import { Scene5AutopilotGear } from "./scenes/Scene5AutopilotGear";
import { Scene6ShortCircuit } from "./scenes/Scene6ShortCircuit";
import { Scene7FullBleedOutro } from "./scenes/Scene7FullBleedOutro";
import { PIE_SEIS_CONFIG, PIE_SEIS_SCENES } from "./script";

export const PieDibujarUn6Video: React.FC = () => {
  const s1 = PIE_SEIS_SCENES.scene1FootChallenge.from;
  const s2 = PIE_SEIS_SCENES.scene2HandDrawSix.from;
  const s3 = PIE_SEIS_SCENES.scene3FootGlitchReverse.from;
  const s4 = PIE_SEIS_SCENES.scene4BrainZoomThrough.from;
  const s5 = PIE_SEIS_SCENES.scene5AutopilotGear.from;
  const s6 = PIE_SEIS_SCENES.scene6ShortCircuit.from;
  const s7 = PIE_SEIS_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: PIE_SEIS_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {PIE_SEIS_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(PIE_SEIS_CONFIG.voiceover.src)}
          volume={PIE_SEIS_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME AL AUDIO REAL            */}
      {/* =================================================================== */}
      {/* Escena 1: Zoom-in + tick de reloj en "agujas del reloj" */}
      <SfxCue sound="transitionWhoosh" from={s1 + 175} volume={0.32} durationInFrames={24} />
      <Sequence from={s1 + 335} durationInFrames={56} name="sfx-clock-tick-s1">
        <Audio src={staticFile("sfx/pie-6/clock-tick.wav")} volume={0.44} />
      </Sequence>

      {/* Cambio de cámara 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: Swoosh/trazo rápido dibujando el 6 */}
      <Sequence from={s2 + 205} durationInFrames={48} name="sfx-draw-swoosh-s2">
        <Audio src={staticFile("sfx/pie-6/draw-swoosh.wav")} volume={0.5} />
      </Sequence>

      {/* Cambio de cámara 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={26} />

      {/* Escena 3: Glitch / cortocircuito divertido cuando el pie cambia de lado */}
      <Sequence from={s3 + 76} durationInFrames={30} name="sfx-brain-glitch-s3">
        <Audio src={staticFile("sfx/pie-6/brain-glitch.wav")} volume={0.55} />
      </Sequence>

      {/* Cambio de cámara 3 -> 4 (zoom-through al cerebro) */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s4 + 275} volume={0.24} durationInFrames={16} />

      {/* Cambio de cámara 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s5 + 145} volume={0.22} durationInFrames={16} />

      {/* Cambio de cámara 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Trazo del 6 antihorario + cortocircuito en "dos órdenes opuestas" */}
      <Sequence from={s6 + 38} durationInFrames={46} name="sfx-draw-swoosh-s6">
        <Audio src={staticFile("sfx/pie-6/draw-swoosh.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={s6 + 312} durationInFrames={30} name="sfx-brain-glitch-s6">
        <Audio src={staticFile("sfx/pie-6/brain-glitch.wav")} volume={0.58} />
      </Sequence>

      {/* Cambio de cámara 6 -> 7 (zoom-out CTA) */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={28} />

      {/* Escena 7: Pop final en BrandOutroCTA + chime en "Seguime para más datos" */}
      <SfxCue sound="uiTick" from={s7 + 195} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 220} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (3000 frames = 50.0s @ 60fps, 7 escenas)         */}
      {/* =================================================================== */}
      <Sequence
        from={PIE_SEIS_SCENES.scene1FootChallenge.from}
        durationInFrames={PIE_SEIS_SCENES.scene1FootChallenge.durationInFrames}
        name={PIE_SEIS_SCENES.scene1FootChallenge.id}
      >
        <Scene1FootChallenge />
      </Sequence>

      <Sequence
        from={PIE_SEIS_SCENES.scene2HandDrawSix.from}
        durationInFrames={PIE_SEIS_SCENES.scene2HandDrawSix.durationInFrames}
        name={PIE_SEIS_SCENES.scene2HandDrawSix.id}
      >
        <Scene2HandDrawSix />
      </Sequence>

      <Sequence
        from={PIE_SEIS_SCENES.scene3FootGlitchReverse.from}
        durationInFrames={PIE_SEIS_SCENES.scene3FootGlitchReverse.durationInFrames}
        name={PIE_SEIS_SCENES.scene3FootGlitchReverse.id}
      >
        <Scene3FootGlitchReverse />
      </Sequence>

      <Sequence
        from={PIE_SEIS_SCENES.scene4BrainZoomThrough.from}
        durationInFrames={PIE_SEIS_SCENES.scene4BrainZoomThrough.durationInFrames}
        name={PIE_SEIS_SCENES.scene4BrainZoomThrough.id}
      >
        <Scene4BrainZoomThrough />
      </Sequence>

      <Sequence
        from={PIE_SEIS_SCENES.scene5AutopilotGear.from}
        durationInFrames={PIE_SEIS_SCENES.scene5AutopilotGear.durationInFrames}
        name={PIE_SEIS_SCENES.scene5AutopilotGear.id}
      >
        <Scene5AutopilotGear />
      </Sequence>

      <Sequence
        from={PIE_SEIS_SCENES.scene6ShortCircuit.from}
        durationInFrames={PIE_SEIS_SCENES.scene6ShortCircuit.durationInFrames}
        name={PIE_SEIS_SCENES.scene6ShortCircuit.id}
      >
        <Scene6ShortCircuit />
      </Sequence>

      <Sequence
        from={PIE_SEIS_SCENES.scene7OutroCTA.from}
        durationInFrames={PIE_SEIS_SCENES.scene7OutroCTA.durationInFrames}
        name={PIE_SEIS_SCENES.scene7OutroCTA.id}
      >
        <Scene7FullBleedOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
