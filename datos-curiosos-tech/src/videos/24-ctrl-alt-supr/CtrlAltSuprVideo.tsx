import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { SfxCue } from "../01-face-id/sfx";
import { CTRL_ALT_PALETTE } from "./components/CrossSectionStage";
import { Scene1FrozenHook } from "./scenes/Scene1FrozenHook";
import { Scene2InternalBlueprint } from "./scenes/Scene2InternalBlueprint";
import { Scene3IbmLab1981 } from "./scenes/Scene3IbmLab1981";
import { Scene4OneMinuteWait } from "./scenes/Scene4OneMinuteWait";
import { Scene5FiveMinuteShortcut } from "./scenes/Scene5FiveMinuteShortcut";
import { Scene6GlobalLifesaver } from "./scenes/Scene6GlobalLifesaver";
import { CTRL_ALT_CONFIG, CTRL_ALT_SCENES } from "./script";

export const CtrlAltSuprVideo: React.FC = () => {
  const s1 = CTRL_ALT_SCENES.scene1FrozenHook.from;
  const s2 = CTRL_ALT_SCENES.scene2InternalBlueprint.from;
  const s3 = CTRL_ALT_SCENES.scene3IbmLab1981.from;
  const s4 = CTRL_ALT_SCENES.scene4OneMinuteWait.from;
  const s5 = CTRL_ALT_SCENES.scene5FiveMinuteShortcut.from;
  const s6 = CTRL_ALT_SCENES.scene6GlobalLifesaver.from;
  const s7 = CTRL_ALT_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: CTRL_ALT_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · speed 1.05)           */}
      {/* =================================================================== */}
      {CTRL_ALT_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(CTRL_ALT_CONFIG.voiceover.src)}
          volume={CTRL_ALT_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Error de pantalla congelada + 3 teclas mecánicas vintage (Ctrl, Alt, Supr) */}
      <SfxCue sound="errorLock" from={s1 + 52} volume={0.34} durationInFrames={30} />
      <Sequence from={s1 + 324} durationInFrames={16} name="sfx-mech-ctrl-s1">
        <Audio src={staticFile("sfx/ctrl-alt-supr/mech-key.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={s1 + 354} durationInFrames={16} name="sfx-mech-alt-s1">
        <Audio src={staticFile("sfx/ctrl-alt-supr/mech-key.wav")} volume={0.68} />
      </Sequence>
      <Sequence from={s1 + 388} durationInFrames={16} name="sfx-mech-supr-s1">
        <Audio src={staticFile("sfx/ctrl-alt-supr/mech-key.wav")} volume={0.72} />
      </Sequence>

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s2 + 106} volume={0.24} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s2 + 170} volume={0.24} durationInFrames={16} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Beep clásico de PC IBM antigua al mencionar IBM */}
      <Sequence from={s3 + 156} durationInFrames={24} name="sfx-pc-beep-s3">
        <Audio src={staticFile("sfx/ctrl-alt-supr/pc-beep.wav")} volume={0.42} />
      </Sequence>

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />

      {/* Escena 4: Fallo de código y ticks de reloj rápido */}
      <SfxCue sound="errorLock" from={s4 + 62} volume={0.32} durationInFrames={30} />
      <SfxCue sound="uiTick" from={s4 + 140} volume={0.22} durationInFrames={14} />
      <SfxCue sound="uiTick" from={s4 + 215} volume={0.2} durationInFrames={14} />
      <SfxCue sound="uiTick" from={s4 + 275} volume={0.2} durationInFrames={14} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Teclas mecánicas vintage (Ctrl + Alt + Supr) + sonido de reinicio rápido */}
      <Sequence from={s5 + 404} durationInFrames={16} name="sfx-mech-ctrl-s5">
        <Audio src={staticFile("sfx/ctrl-alt-supr/mech-key.wav")} volume={0.68} />
      </Sequence>
      <Sequence from={s5 + 434} durationInFrames={16} name="sfx-mech-alt-s5">
        <Audio src={staticFile("sfx/ctrl-alt-supr/mech-key.wav")} volume={0.7} />
      </Sequence>
      <Sequence from={s5 + 468} durationInFrames={16} name="sfx-mech-supr-s5">
        <Audio src={staticFile("sfx/ctrl-alt-supr/mech-key.wav")} volume={0.75} />
      </Sequence>
      <Sequence from={s5 + 482} durationInFrames={35} name="sfx-fast-reboot-s5">
        <Audio src={staticFile("sfx/ctrl-alt-supr/fast-reboot.wav")} volume={0.58} />
      </Sequence>

      {/* Transición 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Pulso de éxito/alivio al salvar millones de computadoras */}
      <SfxCue sound="uiTick" from={s6 + 212} volume={0.18} durationInFrames={14} />
      <SfxCue sound="uiTick" from={s6 + 274} volume={0.18} durationInFrames={14} />
      <Sequence from={s6 + 384} durationInFrames={76} name="sfx-relief-pulse-s6">
        <Audio src={staticFile("sfx/ctrl-alt-supr/relief-pulse.wav")} volume={0.48} />
      </Sequence>

      {/* Transición 6 -> 7 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={26} />

      {/* Escena 7: Pop final en BrandOutroCTA + chime */}
      <SfxCue sound="uiTick" from={s7 + 6} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (2885 frames = 48.08s @ 60fps, 7 escenas)          */}
      {/* =================================================================== */}
      <Sequence
        from={CTRL_ALT_SCENES.scene1FrozenHook.from}
        durationInFrames={CTRL_ALT_SCENES.scene1FrozenHook.durationInFrames}
        name={CTRL_ALT_SCENES.scene1FrozenHook.id}
      >
        <Scene1FrozenHook />
      </Sequence>

      <Sequence
        from={CTRL_ALT_SCENES.scene2InternalBlueprint.from}
        durationInFrames={CTRL_ALT_SCENES.scene2InternalBlueprint.durationInFrames}
        name={CTRL_ALT_SCENES.scene2InternalBlueprint.id}
      >
        <Scene2InternalBlueprint />
      </Sequence>

      <Sequence
        from={CTRL_ALT_SCENES.scene3IbmLab1981.from}
        durationInFrames={CTRL_ALT_SCENES.scene3IbmLab1981.durationInFrames}
        name={CTRL_ALT_SCENES.scene3IbmLab1981.id}
      >
        <Scene3IbmLab1981 />
      </Sequence>

      <Sequence
        from={CTRL_ALT_SCENES.scene4OneMinuteWait.from}
        durationInFrames={CTRL_ALT_SCENES.scene4OneMinuteWait.durationInFrames}
        name={CTRL_ALT_SCENES.scene4OneMinuteWait.id}
      >
        <Scene4OneMinuteWait />
      </Sequence>

      <Sequence
        from={CTRL_ALT_SCENES.scene5FiveMinuteShortcut.from}
        durationInFrames={CTRL_ALT_SCENES.scene5FiveMinuteShortcut.durationInFrames}
        name={CTRL_ALT_SCENES.scene5FiveMinuteShortcut.id}
      >
        <Scene5FiveMinuteShortcut />
      </Sequence>

      <Sequence
        from={CTRL_ALT_SCENES.scene6GlobalLifesaver.from}
        durationInFrames={CTRL_ALT_SCENES.scene6GlobalLifesaver.durationInFrames}
        name={CTRL_ALT_SCENES.scene6GlobalLifesaver.id}
      >
        <Scene6GlobalLifesaver />
      </Sequence>

      <Sequence
        from={CTRL_ALT_SCENES.scene7OutroCTA.from}
        durationInFrames={CTRL_ALT_SCENES.scene7OutroCTA.durationInFrames}
        name={CTRL_ALT_SCENES.scene7OutroCTA.id}
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={CTRL_ALT_SCENES.scene7OutroCTA.durationInFrames}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
