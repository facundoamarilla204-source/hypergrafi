import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import {
  PRIMERA_WEBCAM_CONFIG,
  PRIMERA_WEBCAM_SCENES,
  WEBCAM_STAGE_PALETTE,
} from "./script";
import { PrimeraWebcamSfxCue } from "./sfx";
import { Scene1StreamingToCoffeeHook } from "./scenes/Scene1StreamingToCoffeeHook";
import { Scene2CambridgeThreeFloors } from "./scenes/Scene2CambridgeThreeFloors";
import { Scene3EmptyCarafeDrama } from "./scenes/Scene3EmptyCarafeDrama";
import { Scene4FirstWebcamSetup } from "./scenes/Scene4FirstWebcamSetup";
import { Scene5BwFeedThreePerMin } from "./scenes/Scene5BwFeedThreePerMin";
import { Scene6GlobalCoffeeCam1993 } from "./scenes/Scene6GlobalCoffeeCam1993";

export const PrimeraWebcamCafeteraVideo: React.FC = () => {
  const s1 = PRIMERA_WEBCAM_SCENES.scene1StreamingToCoffeeHook.from;
  const s2 = PRIMERA_WEBCAM_SCENES.scene2CambridgeThreeFloors.from;
  const s3 = PRIMERA_WEBCAM_SCENES.scene3EmptyCarafeDrama.from;
  const s4 = PRIMERA_WEBCAM_SCENES.scene4FirstWebcamSetup.from;
  const s5 = PRIMERA_WEBCAM_SCENES.scene5BwFeedThreePerMin.from;
  const s6 = PRIMERA_WEBCAM_SCENES.scene6GlobalCoffeeCam1993.from;
  const s7 = PRIMERA_WEBCAM_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: WEBCAM_STAGE_PALETTE.bgDeep }}>
      {/* Voz en off sincronizada con public/audio/primera-webcam-cafetera-voice.mp3 */}
      {PRIMERA_WEBCAM_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(PRIMERA_WEBCAM_CONFIG.voiceover.src)}
          volume={PRIMERA_WEBCAM_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}

      {/* Escena 1: Tachado de íconos + foco a la cafetera */}
      <PrimeraWebcamSfxCue sound="uiTick" from={s1 + 26} volume={0.26} durationInFrames={18} />
      <PrimeraWebcamSfxCue sound="uiTick" from={s1 + 104} volume={0.28} durationInFrames={18} />

      {/* Transición 1 -> 2 */}
      <PrimeraWebcamSfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: Edificio de 3 pisos en Cambridge */}
      <PrimeraWebcamSfxCue sound="uiTick" from={s2 + 26} volume={0.26} durationInFrames={18} />

      {/* Transición 2 -> 3 */}
      <PrimeraWebcamSfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Pasos cansados bajando 3 pisos + decepción jarra vacía */}
      <PrimeraWebcamSfxCue sound="stairsSteps" from={s3 + 18} volume={0.42} durationInFrames={132} />
      <PrimeraWebcamSfxCue sound="emptyBuzz" from={s3 + 204} volume={0.38} durationInFrames={36} />

      {/* Transición 3 -> 4 */}
      <PrimeraWebcamSfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />

      {/* Escena 4: Montaje de la primera webcam */}
      <PrimeraWebcamSfxCue sound="uiTick" from={s4 + 20} volume={0.28} durationInFrames={18} />
      <PrimeraWebcamSfxCue sound="cameraShutter" from={s4 + 92} volume={0.34} durationInFrames={24} />

      {/* Transición 4 -> 5 */}
      <PrimeraWebcamSfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Clics de obturador de cámara antigua (3 fotos/min) */}
      <PrimeraWebcamSfxCue sound="cameraShutter" from={s5 + 75} volume={0.44} durationInFrames={24} />
      <PrimeraWebcamSfxCue sound="cameraShutter" from={s5 + 195} volume={0.44} durationInFrames={24} />
      <PrimeraWebcamSfxCue sound="cameraShutter" from={s5 + 315} volume={0.44} durationInFrames={24} />

      {/* Transición 5 -> 6 */}
      <PrimeraWebcamSfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Destello de conexión global 1993 */}
      <PrimeraWebcamSfxCue sound="globalConnect" from={s6 + 26} volume={0.4} durationInFrames={90} />
      <PrimeraWebcamSfxCue sound="uiTick" from={s6 + 84} volume={0.28} durationInFrames={18} />

      {/* Transición 6 -> 7 (Cierre CTA) */}
      <PrimeraWebcamSfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={26} />

      {/* Escena 7: Pop final en BrandOutroCTA */}
      <PrimeraWebcamSfxCue sound="uiTick" from={s7 + 6} volume={0.3} durationInFrames={18} />
      <PrimeraWebcamSfxCue sound="unlockChime" from={s7 + 30} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* 7 ESCENAS VISUALES                                                  */}
      {/* =================================================================== */}
      <Sequence
        from={PRIMERA_WEBCAM_SCENES.scene1StreamingToCoffeeHook.from}
        durationInFrames={
          PRIMERA_WEBCAM_SCENES.scene1StreamingToCoffeeHook.durationInFrames
        }
        name={PRIMERA_WEBCAM_SCENES.scene1StreamingToCoffeeHook.id}
      >
        <Scene1StreamingToCoffeeHook />
      </Sequence>

      <Sequence
        from={PRIMERA_WEBCAM_SCENES.scene2CambridgeThreeFloors.from}
        durationInFrames={
          PRIMERA_WEBCAM_SCENES.scene2CambridgeThreeFloors.durationInFrames
        }
        name={PRIMERA_WEBCAM_SCENES.scene2CambridgeThreeFloors.id}
      >
        <Scene2CambridgeThreeFloors />
      </Sequence>

      <Sequence
        from={PRIMERA_WEBCAM_SCENES.scene3EmptyCarafeDrama.from}
        durationInFrames={
          PRIMERA_WEBCAM_SCENES.scene3EmptyCarafeDrama.durationInFrames
        }
        name={PRIMERA_WEBCAM_SCENES.scene3EmptyCarafeDrama.id}
      >
        <Scene3EmptyCarafeDrama />
      </Sequence>

      <Sequence
        from={PRIMERA_WEBCAM_SCENES.scene4FirstWebcamSetup.from}
        durationInFrames={
          PRIMERA_WEBCAM_SCENES.scene4FirstWebcamSetup.durationInFrames
        }
        name={PRIMERA_WEBCAM_SCENES.scene4FirstWebcamSetup.id}
      >
        <Scene4FirstWebcamSetup />
      </Sequence>

      <Sequence
        from={PRIMERA_WEBCAM_SCENES.scene5BwFeedThreePerMin.from}
        durationInFrames={
          PRIMERA_WEBCAM_SCENES.scene5BwFeedThreePerMin.durationInFrames
        }
        name={PRIMERA_WEBCAM_SCENES.scene5BwFeedThreePerMin.id}
      >
        <Scene5BwFeedThreePerMin />
      </Sequence>

      <Sequence
        from={PRIMERA_WEBCAM_SCENES.scene6GlobalCoffeeCam1993.from}
        durationInFrames={
          PRIMERA_WEBCAM_SCENES.scene6GlobalCoffeeCam1993.durationInFrames
        }
        name={PRIMERA_WEBCAM_SCENES.scene6GlobalCoffeeCam1993.id}
      >
        <Scene6GlobalCoffeeCam1993 />
      </Sequence>

      <Sequence
        from={PRIMERA_WEBCAM_SCENES.scene7OutroCTA.from}
        durationInFrames={PRIMERA_WEBCAM_SCENES.scene7OutroCTA.durationInFrames}
        name={PRIMERA_WEBCAM_SCENES.scene7OutroCTA.id}
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={
            PRIMERA_WEBCAM_SCENES.scene7OutroCTA.durationInFrames
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
