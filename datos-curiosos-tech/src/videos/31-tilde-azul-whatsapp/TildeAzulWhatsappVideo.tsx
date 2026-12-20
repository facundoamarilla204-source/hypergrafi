import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { TILDE_PALETTE } from "./components/FullBleedStage";
import { Scene1BlueTicksHook } from "./scenes/Scene1BlueTicksHook";
import { Scene2ZeigarnikBrain } from "./scenes/Scene2ZeigarnikBrain";
import { Scene3VintageRestaurant } from "./scenes/Scene3VintageRestaurant";
import { Scene4OpenVsClosedTasks } from "./scenes/Scene4OpenVsClosedTasks";
import { Scene5OpenBrainTab } from "./scenes/Scene5OpenBrainTab";
import { Scene6PhoneCheckLoop } from "./scenes/Scene6PhoneCheckLoop";
import { Scene7FullBleedOutro } from "./scenes/Scene7FullBleedOutro";
import { TILDE_AZUL_CONFIG, TILDE_AZUL_SCENES } from "./script";

export const TildeAzulWhatsappVideo: React.FC = () => {
  const s1 = TILDE_AZUL_SCENES.scene1BlueTicksHook.from;
  const s2 = TILDE_AZUL_SCENES.scene2ZeigarnikBrain.from;
  const s3 = TILDE_AZUL_SCENES.scene3VintageRestaurant.from;
  const s4 = TILDE_AZUL_SCENES.scene4OpenVsClosedTasks.from;
  const s5 = TILDE_AZUL_SCENES.scene5OpenBrainTab.from;
  const s6 = TILDE_AZUL_SCENES.scene6PhoneCheckLoop.from;
  const s7 = TILDE_AZUL_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: TILDE_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {TILDE_AZUL_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(TILDE_AZUL_CONFIG.voiceover.src)}
          volume={TILDE_AZUL_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME AL AUDIO REAL            */}
      {/* =================================================================== */}
      {/* Escena 1: Mensaje enviado + doble tick + tic-tac de reloj */}
      <Sequence from={s1 + 148} durationInFrames={28} name="sfx-msg-send-ticks">
        <Audio src={staticFile("sfx/tilde-azul/msg-send-ticks.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={s1 + 255} durationInFrames={62} name="sfx-clock-tictac-s1">
        <Audio src={staticFile("sfx/tilde-azul/clock-tictac.wav")} volume={0.38} />
      </Sequence>

      {/* Cambio de cámara 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s2 + 210} volume={0.26} durationInFrames={16} />

      {/* Cambio de cámara 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Campanita de comanda / restaurante al cerrar la cuenta */}
      <Sequence from={s3 + 398} durationInFrames={52} name="sfx-restaurant-bell-s3">
        <Audio src={staticFile("sfx/tilde-azul/restaurant-bell.wav")} volume={0.46} />
      </Sequence>

      {/* Cambio de cámara 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s4 + 168} volume={0.24} durationInFrames={16} />

      {/* Cambio de cámara 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Notificación / alerta de pestaña abierta */}
      <Sequence from={s5 + 215} durationInFrames={24} name="sfx-tab-alert-s5">
        <Audio src={staticFile("sfx/tilde-azul/tab-alert.wav")} volume={0.5} />
      </Sequence>

      {/* Cambio de cámara 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Tic-tac de reloj + alivio al aparecer "escribiendo..." */}
      <Sequence from={s6 + 170} durationInFrames={62} name="sfx-clock-tictac-s6">
        <Audio src={staticFile("sfx/tilde-azul/clock-tictac.wav")} volume={0.36} />
      </Sequence>
      <SfxCue sound="uiTick" from={s6 + 295} volume={0.24} durationInFrames={16} />

      {/* Cambio de cámara 6 -> 7 */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={28} />

      {/* Escena 7: Pop final en BrandOutroCTA + chime en "Seguime para más datos" (local 165f) */}
      <SfxCue sound="uiTick" from={s7 + 168} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 194} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (3040 frames = 50.67s @ 60fps, 7 escenas)        */}
      {/* =================================================================== */}
      <Sequence
        from={TILDE_AZUL_SCENES.scene1BlueTicksHook.from}
        durationInFrames={TILDE_AZUL_SCENES.scene1BlueTicksHook.durationInFrames}
        name={TILDE_AZUL_SCENES.scene1BlueTicksHook.id}
      >
        <Scene1BlueTicksHook />
      </Sequence>

      <Sequence
        from={TILDE_AZUL_SCENES.scene2ZeigarnikBrain.from}
        durationInFrames={TILDE_AZUL_SCENES.scene2ZeigarnikBrain.durationInFrames}
        name={TILDE_AZUL_SCENES.scene2ZeigarnikBrain.id}
      >
        <Scene2ZeigarnikBrain />
      </Sequence>

      <Sequence
        from={TILDE_AZUL_SCENES.scene3VintageRestaurant.from}
        durationInFrames={TILDE_AZUL_SCENES.scene3VintageRestaurant.durationInFrames}
        name={TILDE_AZUL_SCENES.scene3VintageRestaurant.id}
      >
        <Scene3VintageRestaurant />
      </Sequence>

      <Sequence
        from={TILDE_AZUL_SCENES.scene4OpenVsClosedTasks.from}
        durationInFrames={TILDE_AZUL_SCENES.scene4OpenVsClosedTasks.durationInFrames}
        name={TILDE_AZUL_SCENES.scene4OpenVsClosedTasks.id}
      >
        <Scene4OpenVsClosedTasks />
      </Sequence>

      <Sequence
        from={TILDE_AZUL_SCENES.scene5OpenBrainTab.from}
        durationInFrames={TILDE_AZUL_SCENES.scene5OpenBrainTab.durationInFrames}
        name={TILDE_AZUL_SCENES.scene5OpenBrainTab.id}
      >
        <Scene5OpenBrainTab />
      </Sequence>

      <Sequence
        from={TILDE_AZUL_SCENES.scene6PhoneCheckLoop.from}
        durationInFrames={TILDE_AZUL_SCENES.scene6PhoneCheckLoop.durationInFrames}
        name={TILDE_AZUL_SCENES.scene6PhoneCheckLoop.id}
      >
        <Scene6PhoneCheckLoop />
      </Sequence>

      <Sequence
        from={TILDE_AZUL_SCENES.scene7OutroCTA.from}
        durationInFrames={TILDE_AZUL_SCENES.scene7OutroCTA.durationInFrames}
        name={TILDE_AZUL_SCENES.scene7OutroCTA.id}
      >
        <Scene7FullBleedOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
