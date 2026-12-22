import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { SfxCue } from "../01-face-id/sfx";
import { AIRE_PALETTE } from "./components/CrossSectionStage";
import { Scene1SplitErrorHook } from "./scenes/Scene1SplitErrorHook";
import { Scene2ColdAirPhysics } from "./scenes/Scene2ColdAirPhysics";
import { Scene3CoolModeUp } from "./scenes/Scene3CoolModeUp";
import { Scene4HeatModeTrap } from "./scenes/Scene4HeatModeTrap";
import { Scene5HeatModeDown } from "./scenes/Scene5HeatModeDown";
import { Scene6DryModeTip } from "./scenes/Scene6DryModeTip";
import { AIRE_CONFIG, AIRE_SCENES } from "./script";

export const AireAcondicionadoPaletasVideo: React.FC = () => {
  const s1 = AIRE_SCENES.scene1SplitErrorHook.from;
  const s2 = AIRE_SCENES.scene2ColdAirPhysics.from;
  const s3 = AIRE_SCENES.scene3CoolModeUp.from;
  const s4 = AIRE_SCENES.scene4HeatModeTrap.from;
  const s5 = AIRE_SCENES.scene5HeatModeDown.from;
  const s6 = AIRE_SCENES.scene6DryModeTip.from;
  const s7 = AIRE_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: AIRE_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {AIRE_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(AIRE_CONFIG.voiceover.src)}
          volume={AIRE_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME AL AUDIO REAL            */}
      {/* =================================================================== */}
      {/* Escena 1: Bip inicial al encender en frío + tick en "Error común" */}
      <Sequence from={s1 + 22} durationInFrames={18} name="sfx-ac-beep-s1">
        <Audio src={staticFile("sfx/aire/ac-beep.wav")} volume={0.36} />
      </Sequence>
      <SfxCue sound="uiTick" from={s1 + 425} volume={0.24} durationInFrames={16} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: Etiquetas de física de aire frío / caliente */}
      <SfxCue sound="uiTick" from={s2 + 24} volume={0.2} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s2 + 118} volume={0.2} durationInFrames={16} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Bip modo COOL + brisa suave al subir las paletas */}
      <Sequence from={s3 + 36} durationInFrames={18} name="sfx-ac-beep-cool">
        <Audio src={staticFile("sfx/aire/ac-beep.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={s3 + 180} durationInFrames={110} name="sfx-airflow-cool">
        <Audio src={staticFile("sfx/aire/airflow-breeze.wav")} volume={0.34} />
      </Sequence>
      <SfxCue sound="uiTick" from={s3 + 382} volume={0.22} durationInFrames={16} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />

      {/* Escena 4: Bip modo HEAT + etiqueta calor arriba */}
      <Sequence from={s4 + 96} durationInFrames={18} name="sfx-ac-beep-heat">
        <Audio src={staticFile("sfx/aire/ac-beep.wav")} volume={0.42} />
      </Sequence>
      <SfxCue sound="uiTick" from={s4 + 210} volume={0.2} durationInFrames={16} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Brisa cálida hacia abajo + etiqueta "Calienta desde abajo" */}
      <Sequence from={s5 + 165} durationInFrames={110} name="sfx-airflow-heat">
        <Audio src={staticFile("sfx/aire/airflow-breeze.wav")} volume={0.34} />
      </Sequence>
      <SfxCue sound="uiTick" from={s5 + 286} volume={0.22} durationInFrames={16} />

      {/* Transición 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Bip modo DRY + gotita cristalina + badge ahorro */}
      <Sequence from={s6 + 140} durationInFrames={18} name="sfx-ac-beep-dry">
        <Audio src={staticFile("sfx/aire/ac-beep.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={s6 + 165} durationInFrames={24} name="sfx-dry-droplet">
        <Audio src={staticFile("sfx/aire/dry-droplet.wav")} volume={0.5} />
      </Sequence>
      <SfxCue sound="uiTick" from={s6 + 225} volume={0.22} durationInFrames={16} />

      {/* Transición 6 -> 7 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={26} />

      {/* Escena 7: Pop final en BrandOutroCTA + chime */}
      <SfxCue sound="uiTick" from={s7 + 6} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (2820 frames = 47.0s @ 60fps, 7 escenas)           */}
      {/* =================================================================== */}
      <Sequence
        from={AIRE_SCENES.scene1SplitErrorHook.from}
        durationInFrames={AIRE_SCENES.scene1SplitErrorHook.durationInFrames}
        name={AIRE_SCENES.scene1SplitErrorHook.id}
      >
        <Scene1SplitErrorHook />
      </Sequence>

      <Sequence
        from={AIRE_SCENES.scene2ColdAirPhysics.from}
        durationInFrames={AIRE_SCENES.scene2ColdAirPhysics.durationInFrames}
        name={AIRE_SCENES.scene2ColdAirPhysics.id}
      >
        <Scene2ColdAirPhysics />
      </Sequence>

      <Sequence
        from={AIRE_SCENES.scene3CoolModeUp.from}
        durationInFrames={AIRE_SCENES.scene3CoolModeUp.durationInFrames}
        name={AIRE_SCENES.scene3CoolModeUp.id}
      >
        <Scene3CoolModeUp />
      </Sequence>

      <Sequence
        from={AIRE_SCENES.scene4HeatModeTrap.from}
        durationInFrames={AIRE_SCENES.scene4HeatModeTrap.durationInFrames}
        name={AIRE_SCENES.scene4HeatModeTrap.id}
      >
        <Scene4HeatModeTrap />
      </Sequence>

      <Sequence
        from={AIRE_SCENES.scene5HeatModeDown.from}
        durationInFrames={AIRE_SCENES.scene5HeatModeDown.durationInFrames}
        name={AIRE_SCENES.scene5HeatModeDown.id}
      >
        <Scene5HeatModeDown />
      </Sequence>

      <Sequence
        from={AIRE_SCENES.scene6DryModeTip.from}
        durationInFrames={AIRE_SCENES.scene6DryModeTip.durationInFrames}
        name={AIRE_SCENES.scene6DryModeTip.id}
      >
        <Scene6DryModeTip />
      </Sequence>

      <Sequence
        from={AIRE_SCENES.scene7OutroCTA.from}
        durationInFrames={AIRE_SCENES.scene7OutroCTA.durationInFrames}
        name={AIRE_SCENES.scene7OutroCTA.id}
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={AIRE_SCENES.scene7OutroCTA.durationInFrames}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
