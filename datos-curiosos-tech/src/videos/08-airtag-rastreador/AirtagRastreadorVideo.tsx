import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import {
  AIRTAG_RASTREADOR_CONFIG,
  AIRTAG_RASTREADOR_SCENES,
} from "./script";
import { Scene1TrackerMystery } from "./scenes/Scene1TrackerMystery";
import { Scene2CrowdNetwork } from "./scenes/Scene2CrowdNetwork";
import { Scene3BluetoothPulse } from "./scenes/Scene3BluetoothPulse";
import { Scene4PasserbyBridge } from "./scenes/Scene4PasserbyBridge";
import { Scene5PrivateMap } from "./scenes/Scene5PrivateMap";

export const AirtagRastreadorVideo: React.FC = () => {
  const s1 = AIRTAG_RASTREADOR_SCENES.scene1TrackerMystery.from;
  const s2 = AIRTAG_RASTREADOR_SCENES.scene2CrowdNetwork.from;
  const s3 = AIRTAG_RASTREADOR_SCENES.scene3BluetoothPulse.from;
  const s4 = AIRTAG_RASTREADOR_SCENES.scene4PasserbyBridge.from;
  const s5 = AIRTAG_RASTREADOR_SCENES.scene5PrivateMap.from;
  const s6 = AIRTAG_RASTREADOR_SCENES.scene6OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: activar en script.ts cuando exista public/audio/airtag-rastreador-voice.mp3 */}
      {AIRTAG_RASTREADOR_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(AIRTAG_RASTREADOR_CONFIG.voiceover.src)}
          volume={AIRTAG_RASTREADOR_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Pop de tarjetas ("Sin GPS", "Sin chip 4G") + Pin ubicación */}
      <SfxCue sound="uiTick" from={s1 + 90} volume={0.25} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s1 + 180} volume={0.25} durationInFrames={16} />
      <SfxCue sound="dataSync" from={s1 + 285} volume={0.28} durationInFrames={55} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Nodos encendiéndose en la red colaborativa */}
      <SfxCue sound="uiTick" from={s2 + 45} volume={0.2} durationInFrames={14} />
      <SfxCue sound="uiTick" from={s2 + 135} volume={0.22} durationInFrames={14} />
      <SfxCue sound="dataSync" from={s2 + 225} volume={0.26} durationInFrames={55} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Pulsos Bluetooth cada 2s (frames 30, 150, 270) + badge */}
      <SfxCue sound="scanSweep" from={s3 + 30} volume={0.22} durationInFrames={65} />
      <SfxCue sound="scanSweep" from={s3 + 150} volume={0.22} durationInFrames={65} />
      <SfxCue sound="uiTick" from={s3 + 205} volume={0.24} durationInFrames={16} />
      <SfxCue sound="scanSweep" from={s3 + 270} volume={0.2} durationInFrames={65} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Paso 1 señal -> Paso 2 candado cifrado -> Paso 3 subida nube */}
      <SfxCue sound="uiTick" from={s4 + 12} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s4 + 130} volume={0.26} durationInFrames={18} />
      <SfxCue sound="dataSync" from={s4 + 260} volume={0.28} durationInFrames={55} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Llave privada descifra + notificación "Mochila encontrada" */}
      <SfxCue sound="uiTick" from={s5 + 45} volume={0.24} durationInFrames={16} />
      <SfxCue sound="unlockChime" from={s5 + 150} volume={0.35} durationInFrames={65} />

      {/* Transición 5 -> 6 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Pop limpio en CTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s6 + 6} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s6 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (2400 frames = 40.0s @ 60fps, 6 escenas)           */}
      {/* =================================================================== */}
      <Sequence
        from={AIRTAG_RASTREADOR_SCENES.scene1TrackerMystery.from}
        durationInFrames={
          AIRTAG_RASTREADOR_SCENES.scene1TrackerMystery.durationInFrames
        }
        name={AIRTAG_RASTREADOR_SCENES.scene1TrackerMystery.id}
      >
        <Scene1TrackerMystery />
      </Sequence>

      <Sequence
        from={AIRTAG_RASTREADOR_SCENES.scene2CrowdNetwork.from}
        durationInFrames={
          AIRTAG_RASTREADOR_SCENES.scene2CrowdNetwork.durationInFrames
        }
        name={AIRTAG_RASTREADOR_SCENES.scene2CrowdNetwork.id}
      >
        <Scene2CrowdNetwork />
      </Sequence>

      <Sequence
        from={AIRTAG_RASTREADOR_SCENES.scene3BluetoothPulse.from}
        durationInFrames={
          AIRTAG_RASTREADOR_SCENES.scene3BluetoothPulse.durationInFrames
        }
        name={AIRTAG_RASTREADOR_SCENES.scene3BluetoothPulse.id}
      >
        <Scene3BluetoothPulse />
      </Sequence>

      <Sequence
        from={AIRTAG_RASTREADOR_SCENES.scene4PasserbyBridge.from}
        durationInFrames={
          AIRTAG_RASTREADOR_SCENES.scene4PasserbyBridge.durationInFrames
        }
        name={AIRTAG_RASTREADOR_SCENES.scene4PasserbyBridge.id}
      >
        <Scene4PasserbyBridge />
      </Sequence>

      <Sequence
        from={AIRTAG_RASTREADOR_SCENES.scene5PrivateMap.from}
        durationInFrames={
          AIRTAG_RASTREADOR_SCENES.scene5PrivateMap.durationInFrames
        }
        name={AIRTAG_RASTREADOR_SCENES.scene5PrivateMap.id}
      >
        <Scene5PrivateMap />
      </Sequence>

      <Sequence
        from={AIRTAG_RASTREADOR_SCENES.scene6OutroCTA.from}
        durationInFrames={
          AIRTAG_RASTREADOR_SCENES.scene6OutroCTA.durationInFrames
        }
        name={AIRTAG_RASTREADOR_SCENES.scene6OutroCTA.id}
      >
        <BrandOutroCTA
          durationInFrames={
            AIRTAG_RASTREADOR_SCENES.scene6OutroCTA.durationInFrames
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
