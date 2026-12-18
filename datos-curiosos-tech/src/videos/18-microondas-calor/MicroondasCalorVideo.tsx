import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import {
  MICROONDAS_CALOR_CONFIG,
  MICROONDAS_CALOR_SCENES,
  MICROWAVE_STAGE_PALETTE,
} from "./script";
import { MicroondasSfxCue } from "./sfx";
import { Scene1HotPlateColdAirHook } from "./scenes/Scene1HotPlateColdAirHook";
import { Scene2OvenVsMagnetron } from "./scenes/Scene2OvenVsMagnetron";
import { Scene3InvisibleWaves } from "./scenes/Scene3InvisibleWaves";
import { Scene4WaterMoleculesTarget } from "./scenes/Scene4WaterMoleculesTarget";
import { Scene5MolecularFrictionHeat } from "./scenes/Scene5MolecularFrictionHeat";
import { Scene6SoupVsEmptyPlate } from "./scenes/Scene6SoupVsEmptyPlate";

export const MicroondasCalorVideo: React.FC = () => {
  const s1 = MICROONDAS_CALOR_SCENES.scene1HotPlateColdAirHook.from;
  const s2 = MICROONDAS_CALOR_SCENES.scene2OvenVsMagnetron.from;
  const s3 = MICROONDAS_CALOR_SCENES.scene3InvisibleWaves.from;
  const s4 = MICROONDAS_CALOR_SCENES.scene4WaterMoleculesTarget.from;
  const s5 = MICROONDAS_CALOR_SCENES.scene5MolecularFrictionHeat.from;
  const s6 = MICROONDAS_CALOR_SCENES.scene6SoupVsEmptyPlate.from;
  const s6Dur = MICROONDAS_CALOR_SCENES.scene6SoupVsEmptyPlate.durationInFrames;
  const s7 = MICROONDAS_CALOR_SCENES.scene7OutroCTA.from;

  const dingFrame = s6 + Math.floor(s6Dur * 0.72);

  return (
    <AbsoluteFill style={{ backgroundColor: MICROWAVE_STAGE_PALETTE.bgDeep }}>
      {/* Voz en off sincronizada con public/audio/microondas-calor-voice.mp3 */}
      {MICROONDAS_CALOR_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(MICROONDAS_CALOR_CONFIG.voiceover.src)}
          volume={MICROONDAS_CALOR_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}

      {/* Escena 1: Vapor caliente + contraste de aire frío */}
      <MicroondasSfxCue sound="uiTick" from={s1 + 24} volume={0.26} durationInFrames={18} />
      <MicroondasSfxCue sound="uiTick" from={s1 + 105} volume={0.26} durationInFrames={18} />

      {/* Transición 1 -> 2 */}
      <MicroondasSfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: Zumbido suave de microondas + revelación del Magnetrón */}
      <MicroondasSfxCue sound="microwaveHum" from={s2 + 120} volume={0.26} durationInFrames={180} />
      <MicroondasSfxCue sound="dataSync" from={s2 + 155} volume={0.28} durationInFrames={60} />

      {/* Transición 2 -> 3 */}
      <MicroondasSfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Ondas electromagnéticas rebotando y atravesando cerámica */}
      <MicroondasSfxCue sound="scanSweep" from={s3 + 14} volume={0.26} durationInFrames={85} />
      <MicroondasSfxCue sound="microwaveHum" from={s3 + 30} volume={0.22} durationInFrames={190} />

      {/* Transición 3 -> 4 */}
      <MicroondasSfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />

      {/* Escena 4: Zoom a las moléculas H2O iluminadas */}
      <MicroondasSfxCue sound="dataSync" from={s4 + 42} volume={0.26} durationInFrames={65} />
      <MicroondasSfxCue sound="scanSweep" from={s4 + 120} volume={0.22} durationInFrames={85} />

      {/* Transición 4 -> 5 */}
      <MicroondasSfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Fricción molecular y chisporroteo/calor creciente */}
      <MicroondasSfxCue sound="microwaveHum" from={s5 + 16} volume={0.24} durationInFrames={180} />
      <MicroondasSfxCue sound="microwaveSizzle" from={s5 + 95} volume={0.32} durationInFrames={180} />
      <MicroondasSfxCue sound="uiTick" from={s5 + 150} volume={0.28} durationInFrames={18} />

      {/* Transición 5 -> 6 */}
      <MicroondasSfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Sopa hirviendo vs cerámica vacía + timbre clásico "¡DING!" */}
      <MicroondasSfxCue sound="microwaveHum" from={s6 + 12} volume={0.22} durationInFrames={Math.max(60, Math.floor(s6Dur * 0.68))} />
      <MicroondasSfxCue sound="uiTick" from={s6 + 115} volume={0.24} durationInFrames={18} />
      <MicroondasSfxCue sound="microwaveDing" from={dingFrame} volume={0.46} durationInFrames={95} />

      {/* Transición 6 -> 7 (Cierre CTA) */}
      <MicroondasSfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={26} />

      {/* Escena 7: Pop limpio en BrandOutroCTA + chime */}
      <MicroondasSfxCue sound="uiTick" from={s7 + 6} volume={0.28} durationInFrames={18} />
      <MicroondasSfxCue sound="unlockChime" from={s7 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* 7 ESCENAS VISUALES (~40s @ 60fps)                                   */}
      {/* =================================================================== */}
      <Sequence
        from={MICROONDAS_CALOR_SCENES.scene1HotPlateColdAirHook.from}
        durationInFrames={
          MICROONDAS_CALOR_SCENES.scene1HotPlateColdAirHook.durationInFrames
        }
        name={MICROONDAS_CALOR_SCENES.scene1HotPlateColdAirHook.id}
      >
        <Scene1HotPlateColdAirHook />
      </Sequence>

      <Sequence
        from={MICROONDAS_CALOR_SCENES.scene2OvenVsMagnetron.from}
        durationInFrames={
          MICROONDAS_CALOR_SCENES.scene2OvenVsMagnetron.durationInFrames
        }
        name={MICROONDAS_CALOR_SCENES.scene2OvenVsMagnetron.id}
      >
        <Scene2OvenVsMagnetron />
      </Sequence>

      <Sequence
        from={MICROONDAS_CALOR_SCENES.scene3InvisibleWaves.from}
        durationInFrames={
          MICROONDAS_CALOR_SCENES.scene3InvisibleWaves.durationInFrames
        }
        name={MICROONDAS_CALOR_SCENES.scene3InvisibleWaves.id}
      >
        <Scene3InvisibleWaves />
      </Sequence>

      <Sequence
        from={MICROONDAS_CALOR_SCENES.scene4WaterMoleculesTarget.from}
        durationInFrames={
          MICROONDAS_CALOR_SCENES.scene4WaterMoleculesTarget.durationInFrames
        }
        name={MICROONDAS_CALOR_SCENES.scene4WaterMoleculesTarget.id}
      >
        <Scene4WaterMoleculesTarget />
      </Sequence>

      <Sequence
        from={MICROONDAS_CALOR_SCENES.scene5MolecularFrictionHeat.from}
        durationInFrames={
          MICROONDAS_CALOR_SCENES.scene5MolecularFrictionHeat.durationInFrames
        }
        name={MICROONDAS_CALOR_SCENES.scene5MolecularFrictionHeat.id}
      >
        <Scene5MolecularFrictionHeat />
      </Sequence>

      <Sequence
        from={MICROONDAS_CALOR_SCENES.scene6SoupVsEmptyPlate.from}
        durationInFrames={
          MICROONDAS_CALOR_SCENES.scene6SoupVsEmptyPlate.durationInFrames
        }
        name={MICROONDAS_CALOR_SCENES.scene6SoupVsEmptyPlate.id}
      >
        <Scene6SoupVsEmptyPlate />
      </Sequence>

      <Sequence
        from={MICROONDAS_CALOR_SCENES.scene7OutroCTA.from}
        durationInFrames={MICROONDAS_CALOR_SCENES.scene7OutroCTA.durationInFrames}
        name={MICROONDAS_CALOR_SCENES.scene7OutroCTA.id}
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={
            MICROONDAS_CALOR_SCENES.scene7OutroCTA.durationInFrames
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
