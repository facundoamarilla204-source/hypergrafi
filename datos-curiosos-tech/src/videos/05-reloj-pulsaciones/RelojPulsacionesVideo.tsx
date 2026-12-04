import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import { PULSE_WATCH_CONFIG, PULSE_WATCH_SCENES } from "./script";
import { Scene1WristMystery } from "./scenes/Scene1WristMystery";
import { Scene2GreenLeds } from "./scenes/Scene2GreenLeds";
import { Scene3BloodAbsorbsGreen } from "./scenes/Scene3BloodAbsorbsGreen";
import { Scene4OpticalSensor } from "./scenes/Scene4OpticalSensor";
import { Scene5RealtimeBpm } from "./scenes/Scene5RealtimeBpm";

export const RelojPulsacionesVideo: React.FC = () => {
  const s1 = PULSE_WATCH_SCENES.scene1WristMystery.from;
  const s2 = PULSE_WATCH_SCENES.scene2GreenLeds.from;
  const s3 = PULSE_WATCH_SCENES.scene3BloodAbsorbsGreen.from;
  const s4 = PULSE_WATCH_SCENES.scene4OpticalSensor.from;
  const s5 = PULSE_WATCH_SCENES.scene5RealtimeBpm.from;
  const s6 = PULSE_WATCH_SCENES.scene6OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: activar en script.ts cuando exista public/audio/reloj-pulsaciones-voice.mp3 */}
      {PULSE_WATCH_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(PULSE_WATCH_CONFIG.voiceover.src)}
          volume={PULSE_WATCH_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Latidos suaves del reloj sobre la muñeca */}
      <SfxCue sound="uiTick" from={s1 + 12} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s1 + 58} volume={0.2} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s1 + 104} volume={0.2} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s1 + 196} volume={0.18} durationInFrames={16} />
      <SfxCue sound="irHum" from={s1 + 14} volume={0.18} durationInFrames={60} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Giro del reloj + encendido de los 2 LEDs verdes */}
      <SfxCue sound="uiTick" from={s2 + 12} volume={0.22} durationInFrames={18} />
      <SfxCue sound="irHum" from={s2 + 42} volume={0.24} durationInFrames={70} />
      <SfxCue sound="scanSweep" from={s2 + 46} volume={0.24} durationInFrames={75} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Absorción en Latido vs rebote en Pausa */}
      <SfxCue sound="uiTick" from={s3 + 28} volume={0.24} durationInFrames={18} />
      <SfxCue sound="dataSync" from={s3 + 220} volume={0.26} durationInFrames={55} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Pulsos ópticos sincronizados con los 4 picos de la onda */}
      <SfxCue sound="scanSweep" from={s4 + 34} volume={0.22} durationInFrames={75} />
      <SfxCue sound="uiTick" from={s4 + 62} volume={0.24} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s4 + 117} volume={0.24} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s4 + 172} volume={0.24} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s4 + 227} volume={0.26} durationInFrames={16} />
      <SfxCue sound="dataSync" from={s4 + 236} volume={0.26} durationInFrames={55} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Reposo -> Entrenando */}
      <SfxCue sound="uiTick" from={s5 + 20} volume={0.24} durationInFrames={18} />
      <SfxCue sound="dataSync" from={s5 + 158} volume={0.28} durationInFrames={55} />
      <SfxCue sound="uiTick" from={s5 + 188} volume={0.24} durationInFrames={16} />

      {/* Transición 5 -> 6 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Pop limpio en CTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s6 + 6} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s6 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (2100 frames = 35.0s @ 60fps, 6 escenas)           */}
      {/* =================================================================== */}
      <Sequence
        from={PULSE_WATCH_SCENES.scene1WristMystery.from}
        durationInFrames={PULSE_WATCH_SCENES.scene1WristMystery.durationInFrames}
        name={PULSE_WATCH_SCENES.scene1WristMystery.id}
      >
        <Scene1WristMystery />
      </Sequence>

      <Sequence
        from={PULSE_WATCH_SCENES.scene2GreenLeds.from}
        durationInFrames={PULSE_WATCH_SCENES.scene2GreenLeds.durationInFrames}
        name={PULSE_WATCH_SCENES.scene2GreenLeds.id}
      >
        <Scene2GreenLeds />
      </Sequence>

      <Sequence
        from={PULSE_WATCH_SCENES.scene3BloodAbsorbsGreen.from}
        durationInFrames={PULSE_WATCH_SCENES.scene3BloodAbsorbsGreen.durationInFrames}
        name={PULSE_WATCH_SCENES.scene3BloodAbsorbsGreen.id}
      >
        <Scene3BloodAbsorbsGreen />
      </Sequence>

      <Sequence
        from={PULSE_WATCH_SCENES.scene4OpticalSensor.from}
        durationInFrames={PULSE_WATCH_SCENES.scene4OpticalSensor.durationInFrames}
        name={PULSE_WATCH_SCENES.scene4OpticalSensor.id}
      >
        <Scene4OpticalSensor />
      </Sequence>

      <Sequence
        from={PULSE_WATCH_SCENES.scene5RealtimeBpm.from}
        durationInFrames={PULSE_WATCH_SCENES.scene5RealtimeBpm.durationInFrames}
        name={PULSE_WATCH_SCENES.scene5RealtimeBpm.id}
      >
        <Scene5RealtimeBpm />
      </Sequence>

      <Sequence
        from={PULSE_WATCH_SCENES.scene6OutroCTA.from}
        durationInFrames={PULSE_WATCH_SCENES.scene6OutroCTA.durationInFrames}
        name={PULSE_WATCH_SCENES.scene6OutroCTA.id}
      >
        <BrandOutroCTA
          durationInFrames={PULSE_WATCH_SCENES.scene6OutroCTA.durationInFrames}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
