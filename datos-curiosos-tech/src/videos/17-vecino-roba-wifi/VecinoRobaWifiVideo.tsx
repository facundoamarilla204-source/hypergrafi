import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { SfxCue } from "../01-face-id/sfx";
import {
  VECINO_ROBA_WIFI_CONFIG,
  VECINO_ROBA_WIFI_SCENES,
  WIFI_STAGE_PALETTE,
} from "./script";
import { Scene1SlowWifiHook } from "./scenes/Scene1SlowWifiHook";
import { Scene2WavesThroughWall } from "./scenes/Scene2WavesThroughWall";
import { Scene3OfficialAppMethod } from "./scenes/Scene3OfficialAppMethod";
import { Scene4BrowserAdminPanel } from "./scenes/Scene4BrowserAdminPanel";
import { Scene5DetectIntruder } from "./scenes/Scene5DetectIntruder";
import { Scene6ChangePasswordWpa3 } from "./scenes/Scene6ChangePasswordWpa3";

export const VecinoRobaWifiVideo: React.FC = () => {
  const s1 = VECINO_ROBA_WIFI_SCENES.scene1SlowWifiHook.from;
  const s2 = VECINO_ROBA_WIFI_SCENES.scene2WavesThroughWall.from;
  const s3 = VECINO_ROBA_WIFI_SCENES.scene3OfficialAppMethod.from;
  const s4 = VECINO_ROBA_WIFI_SCENES.scene4BrowserAdminPanel.from;
  const s5 = VECINO_ROBA_WIFI_SCENES.scene5DetectIntruder.from;
  const s6 = VECINO_ROBA_WIFI_SCENES.scene6ChangePasswordWpa3.from;
  const s7 = VECINO_ROBA_WIFI_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: WIFI_STAGE_PALETTE.bgDeep }}>
      {/* Voz en off sincronizada con public/audio/vecino-roba-wifi.voice.mp3 */}
      {VECINO_ROBA_WIFI_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(VECINO_ROBA_WIFI_CONFIG.voiceover.src)}
          volume={VECINO_ROBA_WIFI_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}

      {/* Escena 1: Carga lenta trabada en TV + sospecha hacia la casa vecina */}
      <SfxCue sound="irHum" from={s1 + 26} volume={0.2} durationInFrames={110} />
      <SfxCue sound="uiTick" from={s1 + 185} volume={0.28} durationInFrames={18} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: Expansión luminosa de ondas Wi-Fi atravesando la pared */}
      <SfxCue sound="scanSweep" from={s2 + 16} volume={0.26} durationInFrames={70} />
      <SfxCue sound="irHum" from={s2 + 64} volume={0.22} durationInFrames={140} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Apertura de la app oficial Mi Wi-Fi */}
      <SfxCue sound="uiTick" from={s3 + 18} volume={0.28} durationInFrames={16} />
      <SfxCue sound="dataSync" from={s3 + 84} volume={0.26} durationInFrames={60} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />

      {/* Escena 4: Navegador 192.168.1.1 + escaneo en tiempo real de clientes */}
      <SfxCue sound="uiTick" from={s4 + 16} volume={0.24} durationInFrames={16} />
      <SfxCue sound="scanSweep" from={s4 + 84} volume={0.28} durationInFrames={80} />
      <SfxCue sound="dataSync" from={s4 + 160} volume={0.26} durationInFrames={65} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Lista de dispositivos + alerta roja del intruso (85% uso) */}
      <SfxCue sound="uiTick" from={s5 + 18} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s5 + 50} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s5 + 82} volume={0.22} durationInFrames={16} />
      <SfxCue sound="errorLock" from={s5 + 128} volume={0.38} durationInFrames={55} />

      {/* Transición 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: WPA2/WPA3 + Guardar + desconexión del vecino + 100% velocidad */}
      <SfxCue sound="uiTick" from={s6 + 52} volume={0.24} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s6 + 234} volume={0.36} durationInFrames={18} />
      <SfxCue sound="scanSweep" from={s6 + 238} volume={0.3} durationInFrames={65} />
      <SfxCue sound="errorLock" from={s6 + 254} volume={0.28} durationInFrames={36} />
      <SfxCue sound="unlockChime" from={s6 + 274} volume={0.38} durationInFrames={68} />

      {/* Transición 6 -> 7 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={26} />

      {/* Escena 7: Pop limpio en BrandOutroCTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s7 + 6} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* 7 ESCENAS VISUALES (2990 frames = 49.83s @ 60fps)                   */}
      {/* =================================================================== */}
      <Sequence
        from={VECINO_ROBA_WIFI_SCENES.scene1SlowWifiHook.from}
        durationInFrames={
          VECINO_ROBA_WIFI_SCENES.scene1SlowWifiHook.durationInFrames
        }
        name={VECINO_ROBA_WIFI_SCENES.scene1SlowWifiHook.id}
      >
        <Scene1SlowWifiHook />
      </Sequence>

      <Sequence
        from={VECINO_ROBA_WIFI_SCENES.scene2WavesThroughWall.from}
        durationInFrames={
          VECINO_ROBA_WIFI_SCENES.scene2WavesThroughWall.durationInFrames
        }
        name={VECINO_ROBA_WIFI_SCENES.scene2WavesThroughWall.id}
      >
        <Scene2WavesThroughWall />
      </Sequence>

      <Sequence
        from={VECINO_ROBA_WIFI_SCENES.scene3OfficialAppMethod.from}
        durationInFrames={
          VECINO_ROBA_WIFI_SCENES.scene3OfficialAppMethod.durationInFrames
        }
        name={VECINO_ROBA_WIFI_SCENES.scene3OfficialAppMethod.id}
      >
        <Scene3OfficialAppMethod />
      </Sequence>

      <Sequence
        from={VECINO_ROBA_WIFI_SCENES.scene4BrowserAdminPanel.from}
        durationInFrames={
          VECINO_ROBA_WIFI_SCENES.scene4BrowserAdminPanel.durationInFrames
        }
        name={VECINO_ROBA_WIFI_SCENES.scene4BrowserAdminPanel.id}
      >
        <Scene4BrowserAdminPanel />
      </Sequence>

      <Sequence
        from={VECINO_ROBA_WIFI_SCENES.scene5DetectIntruder.from}
        durationInFrames={
          VECINO_ROBA_WIFI_SCENES.scene5DetectIntruder.durationInFrames
        }
        name={VECINO_ROBA_WIFI_SCENES.scene5DetectIntruder.id}
      >
        <Scene5DetectIntruder />
      </Sequence>

      <Sequence
        from={VECINO_ROBA_WIFI_SCENES.scene6ChangePasswordWpa3.from}
        durationInFrames={
          VECINO_ROBA_WIFI_SCENES.scene6ChangePasswordWpa3.durationInFrames
        }
        name={VECINO_ROBA_WIFI_SCENES.scene6ChangePasswordWpa3.id}
      >
        <Scene6ChangePasswordWpa3 />
      </Sequence>

      <Sequence
        from={VECINO_ROBA_WIFI_SCENES.scene7OutroCTA.from}
        durationInFrames={VECINO_ROBA_WIFI_SCENES.scene7OutroCTA.durationInFrames}
        name={VECINO_ROBA_WIFI_SCENES.scene7OutroCTA.id}
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={
            VECINO_ROBA_WIFI_SCENES.scene7OutroCTA.durationInFrames
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
