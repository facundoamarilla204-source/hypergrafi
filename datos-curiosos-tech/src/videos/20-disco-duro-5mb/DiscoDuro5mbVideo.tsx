import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import {
  DISCO_DURO_5MB_CONFIG,
  DISCO_DURO_5MB_SCENES,
  RAMAC_STAGE_PALETTE,
} from "./script";
import { RamacSfxCue } from "./sfx";
import { Scene1ScaleHook } from "./scenes/Scene1ScaleHook";
import { Scene2RamacOffice1956 } from "./scenes/Scene2RamacOffice1956";
import { Scene3FiftyPizzaPlatters } from "./scenes/Scene3FiftyPizzaPlatters";
import { Scene4Spinning1200RpmArm } from "./scenes/Scene4Spinning1200RpmArm";
import { Scene5CraneWindowLift } from "./scenes/Scene5CraneWindowLift";
import { Scene6FiveMbOnePhoto } from "./scenes/Scene6FiveMbOnePhoto";

export const DiscoDuro5mbVideo: React.FC = () => {
  const s1 = DISCO_DURO_5MB_SCENES.scene1ScaleHook.from;
  const s2 = DISCO_DURO_5MB_SCENES.scene2RamacOffice1956.from;
  const s3 = DISCO_DURO_5MB_SCENES.scene3FiftyPizzaPlatters.from;
  const s4 = DISCO_DURO_5MB_SCENES.scene4Spinning1200RpmArm.from;
  const s5 = DISCO_DURO_5MB_SCENES.scene5CraneWindowLift.from;
  const s6 = DISCO_DURO_5MB_SCENES.scene6FiveMbOnePhoto.from;
  const s7 = DISCO_DURO_5MB_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: RAMAC_STAGE_PALETTE.bgDeep }}>
      {/* Voz en off sincronizada con public/audio/disco-duro-5mb-voice.mp3 */}
      {DISCO_DURO_5MB_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(DISCO_DURO_5MB_CONFIG.voiceover.src)}
          volume={DISCO_DURO_5MB_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}

      {/* Escena 1: Foto 5 MB vs caída pesada en la balanza */}
      <RamacSfxCue sound="uiTick" from={s1 + 14} volume={0.26} durationInFrames={18} />
      <RamacSfxCue sound="craneHoist" from={s1 + 88} volume={0.26} durationInFrames={110} />

      {/* Transición 1 -> 2 */}
      <RamacSfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: Oficina de 1956 + IBM RAMAC 350 */}
      <RamacSfxCue sound="uiTick" from={s2 + 24} volume={0.26} durationInFrames={18} />

      {/* Transición 2 -> 3 */}
      <RamacSfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Radiografía de 50 discos tamaño pizza */}
      <RamacSfxCue sound="scaleWhoosh" from={s3 + 115} volume={0.34} durationInFrames={45} />

      {/* Transición 3 -> 4 */}
      <RamacSfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />

      {/* Escena 4: Motor industrial girando a 1.200 RPM + clics del brazo mecánico */}
      <RamacSfxCue sound="motorSpin" from={s4 + 12} volume={0.32} durationInFrames={192} />
      <RamacSfxCue sound="armSeek" from={s4 + 62} volume={0.36} durationInFrames={36} />
      <RamacSfxCue sound="armSeek" from={s4 + 150} volume={0.36} durationInFrames={36} />
      <RamacSfxCue sound="armSeek" from={s4 + 235} volume={0.34} durationInFrames={36} />

      {/* Transición 4 -> 5 */}
      <RamacSfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Grúa levantando 1 tonelada hacia la ventana */}
      <RamacSfxCue sound="craneHoist" from={s5 + 16} volume={0.4} durationInFrames={112} />
      <RamacSfxCue sound="uiTick" from={s5 + 90} volume={0.28} durationInFrames={18} />

      {/* Transición 5 -> 6 */}
      <RamacSfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Comparación rápida 5 MB = 1 sola foto moderna */}
      <RamacSfxCue sound="scaleWhoosh" from={s6 + 40} volume={0.38} durationInFrames={45} />
      <RamacSfxCue sound="uiTick" from={s6 + 96} volume={0.28} durationInFrames={18} />

      {/* Transición 6 -> 7 (Cierre CTA) */}
      <RamacSfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={26} />

      {/* Escena 7: Pop limpio en BrandOutroCTA + chime */}
      <RamacSfxCue sound="uiTick" from={s7 + 6} volume={0.28} durationInFrames={18} />
      <RamacSfxCue sound="unlockChime" from={s7 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* 7 ESCENAS VISUALES                                                  */}
      {/* =================================================================== */}
      <Sequence
        from={DISCO_DURO_5MB_SCENES.scene1ScaleHook.from}
        durationInFrames={DISCO_DURO_5MB_SCENES.scene1ScaleHook.durationInFrames}
        name={DISCO_DURO_5MB_SCENES.scene1ScaleHook.id}
      >
        <Scene1ScaleHook />
      </Sequence>

      <Sequence
        from={DISCO_DURO_5MB_SCENES.scene2RamacOffice1956.from}
        durationInFrames={
          DISCO_DURO_5MB_SCENES.scene2RamacOffice1956.durationInFrames
        }
        name={DISCO_DURO_5MB_SCENES.scene2RamacOffice1956.id}
      >
        <Scene2RamacOffice1956 />
      </Sequence>

      <Sequence
        from={DISCO_DURO_5MB_SCENES.scene3FiftyPizzaPlatters.from}
        durationInFrames={
          DISCO_DURO_5MB_SCENES.scene3FiftyPizzaPlatters.durationInFrames
        }
        name={DISCO_DURO_5MB_SCENES.scene3FiftyPizzaPlatters.id}
      >
        <Scene3FiftyPizzaPlatters />
      </Sequence>

      <Sequence
        from={DISCO_DURO_5MB_SCENES.scene4Spinning1200RpmArm.from}
        durationInFrames={
          DISCO_DURO_5MB_SCENES.scene4Spinning1200RpmArm.durationInFrames
        }
        name={DISCO_DURO_5MB_SCENES.scene4Spinning1200RpmArm.id}
      >
        <Scene4Spinning1200RpmArm />
      </Sequence>

      <Sequence
        from={DISCO_DURO_5MB_SCENES.scene5CraneWindowLift.from}
        durationInFrames={
          DISCO_DURO_5MB_SCENES.scene5CraneWindowLift.durationInFrames
        }
        name={DISCO_DURO_5MB_SCENES.scene5CraneWindowLift.id}
      >
        <Scene5CraneWindowLift />
      </Sequence>

      <Sequence
        from={DISCO_DURO_5MB_SCENES.scene6FiveMbOnePhoto.from}
        durationInFrames={
          DISCO_DURO_5MB_SCENES.scene6FiveMbOnePhoto.durationInFrames
        }
        name={DISCO_DURO_5MB_SCENES.scene6FiveMbOnePhoto.id}
      >
        <Scene6FiveMbOnePhoto />
      </Sequence>

      <Sequence
        from={DISCO_DURO_5MB_SCENES.scene7OutroCTA.from}
        durationInFrames={DISCO_DURO_5MB_SCENES.scene7OutroCTA.durationInFrames}
        name={DISCO_DURO_5MB_SCENES.scene7OutroCTA.id}
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={
            DISCO_DURO_5MB_SCENES.scene7OutroCTA.durationInFrames
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
