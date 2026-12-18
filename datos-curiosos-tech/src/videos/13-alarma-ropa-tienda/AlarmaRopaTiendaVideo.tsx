import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import { ALARMA_ROPA_CONFIG, ALARMA_ROPA_SCENES } from "./script";
import { Scene1DoorAlarmHook } from "./scenes/Scene1DoorAlarmHook";
import { Scene2RigidTagXray } from "./scenes/Scene2RigidTagXray";
import { Scene3MagneticAisle } from "./scenes/Scene3MagneticAisle";
import { Scene4ResonanceEcho } from "./scenes/Scene4ResonanceEcho";
import { Scene5SirenDetection } from "./scenes/Scene5SirenDetection";
import { Scene6AdhesiveTags } from "./scenes/Scene6AdhesiveTags";
import { Scene7RfSpiralXray } from "./scenes/Scene7RfSpiralXray";
import { Scene8CheckoutDeactivate } from "./scenes/Scene8CheckoutDeactivate";
import { Scene9WhyStillBeeps } from "./scenes/Scene9WhyStillBeeps";

export const AlarmaRopaTiendaVideo: React.FC = () => {
  const s1 = ALARMA_ROPA_SCENES.scene1DoorAlarmHook.from;
  const s2 = ALARMA_ROPA_SCENES.scene2RigidTagXray.from;
  const s3 = ALARMA_ROPA_SCENES.scene3MagneticAisle.from;
  const s4 = ALARMA_ROPA_SCENES.scene4ResonanceEcho.from;
  const s5 = ALARMA_ROPA_SCENES.scene5SirenDetection.from;
  const s6 = ALARMA_ROPA_SCENES.scene6AdhesiveTags.from;
  const s7 = ALARMA_ROPA_SCENES.scene7RfSpiralXray.from;
  const s8 = ALARMA_ROPA_SCENES.scene8CheckoutDeactivate.from;
  const s9 = ALARMA_ROPA_SCENES.scene9WhyStillBeeps.from;
  const s10 = ALARMA_ROPA_SCENES.scene10OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: se activa con `npm run sync:alarma` o en script.ts cuando exista public/audio/alarma-ropa-tienda-voice.mp3 */}
      {ALARMA_ROPA_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(ALARMA_ROPA_CONFIG.voiceover.src)}
          volume={ALARMA_ROPA_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Ticket "Pagado" + disparo de alarma en puerta + zoom al broche */}
      <SfxCue sound="uiTick" from={s1 + 42} volume={0.22} durationInFrames={16} />
      <SfxCue sound="errorLock" from={s1 + 180} volume={0.36} durationInFrames={45} />
      <SfxCue sound="errorLock" from={s1 + 212} volume={0.3} durationInFrames={45} />
      <SfxCue sound="uiTick" from={s1 + 235} volume={0.26} durationInFrames={18} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Radiografía del broche + comparación con campana */}
      <SfxCue sound="scanSweep" from={s2 + 45} volume={0.26} durationInFrames={65} />
      <SfxCue sound="uiTick" from={s2 + 165} volume={0.24} durationInFrames={18} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Campo magnético 58 kHz */}
      <SfxCue sound="irHum" from={s3 + 30} volume={0.22} durationInFrames={95} />
      <SfxCue sound="uiTick" from={s3 + 95} volume={0.24} durationInFrames={18} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Vibración metálica suave y eco de resonancia */}
      <SfxCue sound="irHum" from={s4 + 102} volume={0.26} durationInFrames={85} />
      <SfxCue sound="dataSync" from={s4 + 125} volume={0.26} durationInFrames={65} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Radar captura el eco y dispara la sirena */}
      <SfxCue sound="scanSweep" from={s5 + 36} volume={0.24} durationInFrames={58} />
      <SfxCue sound="errorLock" from={s5 + 95} volume={0.34} durationInFrames={45} />
      <SfxCue sound="errorLock" from={s5 + 140} volume={0.32} durationInFrames={45} />

      {/* Transición rápida 5 -> 6 (cambio de ritmo a fondo oscuro) */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} volume={0.28} durationInFrames={28} />

      {/* Escena 6: Carrusel de 3 productos + zoom a la pegatina blanca */}
      <SfxCue sound="uiTick" from={s6 + 12} volume={0.2} durationInFrames={14} />
      <SfxCue sound="uiTick" from={s6 + 42} volume={0.2} durationInFrames={14} />
      <SfxCue sound="uiTick" from={s6 + 72} volume={0.2} durationInFrames={14} />
      <SfxCue sound="scanSweep" from={s6 + 148} volume={0.24} durationInFrames={55} />

      {/* Transición 6 -> 7 */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={30} />

      {/* Escena 7: Radiografía de espiral RF */}
      <SfxCue sound="scanSweep" from={s7 + 42} volume={0.26} durationInFrames={70} />
      <SfxCue sound="uiTick" from={s7 + 125} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s7 + 175} volume={0.22} durationInFrames={16} />

      {/* Transición 7 -> 8 */}
      <SfxCue sound="transitionWhoosh" from={s8 - 8} durationInFrames={30} />

      {/* Escena 8: Pulso de desactivación + confirmación verde */}
      <SfxCue sound="dataSync" from={s8 + 145} volume={0.32} durationInFrames={55} />
      <SfxCue sound="unlockChime" from={s8 + 173} volume={0.36} durationInFrames={65} />

      {/* Transición 8 -> 9 */}
      <SfxCue sound="transitionWhoosh" from={s9 - 8} durationInFrames={30} />

      {/* Escena 9: Dos motivos por los que suena igual */}
      <SfxCue sound="uiTick" from={s9 + 14} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s9 + 85} volume={0.22} durationInFrames={16} />

      {/* Transición 9 -> 10 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s10 - 8} durationInFrames={28} />

      {/* Escena 10: Pop limpio en CTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s10 + 6} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s10 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (4200 frames = 70s @ 60fps, 10 escenas dinámicas)  */}
      {/* =================================================================== */}
      <Sequence
        from={ALARMA_ROPA_SCENES.scene1DoorAlarmHook.from}
        durationInFrames={ALARMA_ROPA_SCENES.scene1DoorAlarmHook.durationInFrames}
        name={ALARMA_ROPA_SCENES.scene1DoorAlarmHook.id}
      >
        <Scene1DoorAlarmHook />
      </Sequence>

      <Sequence
        from={ALARMA_ROPA_SCENES.scene2RigidTagXray.from}
        durationInFrames={ALARMA_ROPA_SCENES.scene2RigidTagXray.durationInFrames}
        name={ALARMA_ROPA_SCENES.scene2RigidTagXray.id}
      >
        <Scene2RigidTagXray />
      </Sequence>

      <Sequence
        from={ALARMA_ROPA_SCENES.scene3MagneticAisle.from}
        durationInFrames={ALARMA_ROPA_SCENES.scene3MagneticAisle.durationInFrames}
        name={ALARMA_ROPA_SCENES.scene3MagneticAisle.id}
      >
        <Scene3MagneticAisle />
      </Sequence>

      <Sequence
        from={ALARMA_ROPA_SCENES.scene4ResonanceEcho.from}
        durationInFrames={ALARMA_ROPA_SCENES.scene4ResonanceEcho.durationInFrames}
        name={ALARMA_ROPA_SCENES.scene4ResonanceEcho.id}
      >
        <Scene4ResonanceEcho />
      </Sequence>

      <Sequence
        from={ALARMA_ROPA_SCENES.scene5SirenDetection.from}
        durationInFrames={ALARMA_ROPA_SCENES.scene5SirenDetection.durationInFrames}
        name={ALARMA_ROPA_SCENES.scene5SirenDetection.id}
      >
        <Scene5SirenDetection />
      </Sequence>

      <Sequence
        from={ALARMA_ROPA_SCENES.scene6AdhesiveTags.from}
        durationInFrames={ALARMA_ROPA_SCENES.scene6AdhesiveTags.durationInFrames}
        name={ALARMA_ROPA_SCENES.scene6AdhesiveTags.id}
      >
        <Scene6AdhesiveTags />
      </Sequence>

      <Sequence
        from={ALARMA_ROPA_SCENES.scene7RfSpiralXray.from}
        durationInFrames={ALARMA_ROPA_SCENES.scene7RfSpiralXray.durationInFrames}
        name={ALARMA_ROPA_SCENES.scene7RfSpiralXray.id}
      >
        <Scene7RfSpiralXray />
      </Sequence>

      <Sequence
        from={ALARMA_ROPA_SCENES.scene8CheckoutDeactivate.from}
        durationInFrames={
          ALARMA_ROPA_SCENES.scene8CheckoutDeactivate.durationInFrames
        }
        name={ALARMA_ROPA_SCENES.scene8CheckoutDeactivate.id}
      >
        <Scene8CheckoutDeactivate />
      </Sequence>

      <Sequence
        from={ALARMA_ROPA_SCENES.scene9WhyStillBeeps.from}
        durationInFrames={ALARMA_ROPA_SCENES.scene9WhyStillBeeps.durationInFrames}
        name={ALARMA_ROPA_SCENES.scene9WhyStillBeeps.id}
      >
        <Scene9WhyStillBeeps />
      </Sequence>

      <Sequence
        from={ALARMA_ROPA_SCENES.scene10OutroCTA.from}
        durationInFrames={ALARMA_ROPA_SCENES.scene10OutroCTA.durationInFrames}
        name={ALARMA_ROPA_SCENES.scene10OutroCTA.id}
      >
        <BrandOutroCTA
          durationInFrames={ALARMA_ROPA_SCENES.scene10OutroCTA.durationInFrames}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
