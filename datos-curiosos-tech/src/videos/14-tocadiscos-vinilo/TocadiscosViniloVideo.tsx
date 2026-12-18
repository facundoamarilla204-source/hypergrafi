import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import { TOCADISCOS_VINILO_CONFIG, TOCADISCOS_VINILO_SCENES } from "./script";
import { Scene1TurntableHook } from "./scenes/Scene1TurntableHook";
import { Scene2SpiralGrooveZoom } from "./scenes/Scene2SpiralGrooveZoom";
import { Scene3FrozenSoundWaves } from "./scenes/Scene3FrozenSoundWaves";
import { Scene4DiamondNeedle } from "./scenes/Scene4DiamondNeedle";
import { Scene5NeedleVibration } from "./scenes/Scene5NeedleVibration";
import { Scene6CartridgeProblem } from "./scenes/Scene6CartridgeProblem";
import { Scene7MagnetCoilXray } from "./scenes/Scene7MagnetCoilXray";
import { Scene8StereoGrooveWalls } from "./scenes/Scene8StereoGrooveWalls";
import { Scene9AmplifierSpeaker } from "./scenes/Scene9AmplifierSpeaker";

export const TocadiscosViniloVideo: React.FC = () => {
  const s1 = TOCADISCOS_VINILO_SCENES.scene1TurntableHook.from;
  const s2 = TOCADISCOS_VINILO_SCENES.scene2SpiralGrooveZoom.from;
  const s3 = TOCADISCOS_VINILO_SCENES.scene3FrozenSoundWaves.from;
  const s4 = TOCADISCOS_VINILO_SCENES.scene4DiamondNeedle.from;
  const s5 = TOCADISCOS_VINILO_SCENES.scene5NeedleVibration.from;
  const s6 = TOCADISCOS_VINILO_SCENES.scene6CartridgeProblem.from;
  const s7 = TOCADISCOS_VINILO_SCENES.scene7MagnetCoilXray.from;
  const s8 = TOCADISCOS_VINILO_SCENES.scene8StereoGrooveWalls.from;
  const s9 = TOCADISCOS_VINILO_SCENES.scene9AmplifierSpeaker.from;
  const s10 = TOCADISCOS_VINILO_SCENES.scene10OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: se activa con `npm run sync:tocadiscos` cuando exista public/audio/tocadiscos-vinilo-voice.mp3 */}
      {TOCADISCOS_VINILO_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(TOCADISCOS_VINILO_CONFIG.voiceover.src)}
          volume={TOCADISCOS_VINILO_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Bajada de aguja + notas musicales + badges */}
      <SfxCue sound="uiTick" from={s1 + 32} volume={0.2} durationInFrames={16} />
      <SfxCue sound="unlockChime" from={s1 + 88} volume={0.3} durationInFrames={55} />
      <SfxCue sound="uiTick" from={s1 + 125} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s1 + 160} volume={0.22} durationInFrames={16} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Zoom de lupa sobre el vinilo + marcador de 500m */}
      <SfxCue sound="scanSweep" from={s2 + 36} volume={0.26} durationInFrames={65} />
      <SfxCue sound="uiTick" from={s2 + 95} volume={0.24} durationInFrames={18} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Transformación de onda de sonido a relieve tallado */}
      <SfxCue sound="dataSync" from={s3 + 55} volume={0.26} durationInFrames={60} />
      <SfxCue sound="uiTick" from={s3 + 78} volume={0.22} durationInFrames={16} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Aguja de diamante siguiendo el canal en V */}
      <SfxCue sound="uiTick" from={s4 + 48} volume={0.22} durationInFrames={16} />
      <SfxCue sound="irHum" from={s4 + 70} volume={0.18} durationInFrames={80} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Vibración rápida de la aguja */}
      <SfxCue sound="irHum" from={s5 + 30} volume={0.26} durationInFrames={95} />
      <SfxCue sound="dataSync" from={s5 + 52} volume={0.24} durationInFrames={55} />
      <SfxCue sound="uiTick" from={s5 + 108} volume={0.22} durationInFrames={16} />

      {/* Transición rápida 5 -> 6 (cambio a fondo oscuro) */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} volume={0.28} durationInFrames={28} />

      {/* Escena 6: Zoom a la cápsula fonocaptora + flecha Movimiento -> Electricidad */}
      <SfxCue sound="scanSweep" from={s6 + 42} volume={0.26} durationInFrames={60} />
      <SfxCue sound="uiTick" from={s6 + 125} volume={0.24} durationInFrames={18} />

      {/* Transición 6 -> 7 */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={30} />

      {/* Escena 7: Pulso magnético imán + bobina de cobre */}
      <SfxCue sound="irHum" from={s7 + 36} volume={0.24} durationInFrames={90} />
      <SfxCue sound="dataSync" from={s7 + 82} volume={0.3} durationInFrames={65} />

      {/* Transición 7 -> 8 */}
      <SfxCue sound="transitionWhoosh" from={s8 - 8} durationInFrames={30} />

      {/* Escena 8: Sonido estéreo L y R */}
      <SfxCue sound="uiTick" from={s8 + 42} volume={0.24} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s8 + 86} volume={0.24} durationInFrames={16} />

      {/* Transición 8 -> 9 */}
      <SfxCue sound="transitionWhoosh" from={s9 - 8} durationInFrames={30} />

      {/* Escena 9: Amplificador + golpe de parlante */}
      <SfxCue sound="dataSync" from={s9 + 55} volume={0.28} durationInFrames={55} />
      <SfxCue sound="unlockChime" from={s9 + 115} volume={0.36} durationInFrames={65} />

      {/* Transición 9 -> 10 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s10 - 8} durationInFrames={28} />

      {/* Escena 10: Pop limpio en CTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s10 + 6} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s10 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (4080 frames iniciales = 68s @ 60fps, 10 escenas)  */}
      {/* =================================================================== */}
      <Sequence
        from={TOCADISCOS_VINILO_SCENES.scene1TurntableHook.from}
        durationInFrames={TOCADISCOS_VINILO_SCENES.scene1TurntableHook.durationInFrames}
        name={TOCADISCOS_VINILO_SCENES.scene1TurntableHook.id}
      >
        <Scene1TurntableHook />
      </Sequence>

      <Sequence
        from={TOCADISCOS_VINILO_SCENES.scene2SpiralGrooveZoom.from}
        durationInFrames={TOCADISCOS_VINILO_SCENES.scene2SpiralGrooveZoom.durationInFrames}
        name={TOCADISCOS_VINILO_SCENES.scene2SpiralGrooveZoom.id}
      >
        <Scene2SpiralGrooveZoom />
      </Sequence>

      <Sequence
        from={TOCADISCOS_VINILO_SCENES.scene3FrozenSoundWaves.from}
        durationInFrames={TOCADISCOS_VINILO_SCENES.scene3FrozenSoundWaves.durationInFrames}
        name={TOCADISCOS_VINILO_SCENES.scene3FrozenSoundWaves.id}
      >
        <Scene3FrozenSoundWaves />
      </Sequence>

      <Sequence
        from={TOCADISCOS_VINILO_SCENES.scene4DiamondNeedle.from}
        durationInFrames={TOCADISCOS_VINILO_SCENES.scene4DiamondNeedle.durationInFrames}
        name={TOCADISCOS_VINILO_SCENES.scene4DiamondNeedle.id}
      >
        <Scene4DiamondNeedle />
      </Sequence>

      <Sequence
        from={TOCADISCOS_VINILO_SCENES.scene5NeedleVibration.from}
        durationInFrames={TOCADISCOS_VINILO_SCENES.scene5NeedleVibration.durationInFrames}
        name={TOCADISCOS_VINILO_SCENES.scene5NeedleVibration.id}
      >
        <Scene5NeedleVibration />
      </Sequence>

      <Sequence
        from={TOCADISCOS_VINILO_SCENES.scene6CartridgeProblem.from}
        durationInFrames={TOCADISCOS_VINILO_SCENES.scene6CartridgeProblem.durationInFrames}
        name={TOCADISCOS_VINILO_SCENES.scene6CartridgeProblem.id}
      >
        <Scene6CartridgeProblem />
      </Sequence>

      <Sequence
        from={TOCADISCOS_VINILO_SCENES.scene7MagnetCoilXray.from}
        durationInFrames={TOCADISCOS_VINILO_SCENES.scene7MagnetCoilXray.durationInFrames}
        name={TOCADISCOS_VINILO_SCENES.scene7MagnetCoilXray.id}
      >
        <Scene7MagnetCoilXray />
      </Sequence>

      <Sequence
        from={TOCADISCOS_VINILO_SCENES.scene8StereoGrooveWalls.from}
        durationInFrames={TOCADISCOS_VINILO_SCENES.scene8StereoGrooveWalls.durationInFrames}
        name={TOCADISCOS_VINILO_SCENES.scene8StereoGrooveWalls.id}
      >
        <Scene8StereoGrooveWalls />
      </Sequence>

      <Sequence
        from={TOCADISCOS_VINILO_SCENES.scene9AmplifierSpeaker.from}
        durationInFrames={TOCADISCOS_VINILO_SCENES.scene9AmplifierSpeaker.durationInFrames}
        name={TOCADISCOS_VINILO_SCENES.scene9AmplifierSpeaker.id}
      >
        <Scene9AmplifierSpeaker />
      </Sequence>

      <Sequence
        from={TOCADISCOS_VINILO_SCENES.scene10OutroCTA.from}
        durationInFrames={TOCADISCOS_VINILO_SCENES.scene10OutroCTA.durationInFrames}
        name={TOCADISCOS_VINILO_SCENES.scene10OutroCTA.id}
      >
        <BrandOutroCTA
          durationInFrames={TOCADISCOS_VINILO_SCENES.scene10OutroCTA.durationInFrames}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
