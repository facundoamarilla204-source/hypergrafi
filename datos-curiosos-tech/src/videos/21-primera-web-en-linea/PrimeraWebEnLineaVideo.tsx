import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import {
  PRIMERA_WEB_CONFIG,
  PRIMERA_WEB_SCENES,
  WEB_STAGE_PALETTE,
} from "./script";
import { PrimeraWebSfxCue } from "./sfx";
import { Scene1FirstWebHook } from "./scenes/Scene1FirstWebHook";
import { Scene2CernOffice1991 } from "./scenes/Scene2CernOffice1991";
import { Scene3PlainTextBlueLinks } from "./scenes/Scene3PlainTextBlueLinks";
import { Scene4NextCubeWarningLabel } from "./scenes/Scene4NextCubeWarningLabel";
import { Scene5WorldWideConnect } from "./scenes/Scene5WorldWideConnect";
import { Scene6LivingMuseumOnline } from "./scenes/Scene6LivingMuseumOnline";

export const PrimeraWebEnLineaVideo: React.FC = () => {
  const s1 = PRIMERA_WEB_SCENES.scene1FirstWebHook.from;
  const s2 = PRIMERA_WEB_SCENES.scene2CernOffice1991.from;
  const s3 = PRIMERA_WEB_SCENES.scene3PlainTextBlueLinks.from;
  const s4 = PRIMERA_WEB_SCENES.scene4NextCubeWarningLabel.from;
  const s5 = PRIMERA_WEB_SCENES.scene5WorldWideConnect.from;
  const s6 = PRIMERA_WEB_SCENES.scene6LivingMuseumOnline.from;
  const s7 = PRIMERA_WEB_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: WEB_STAGE_PALETTE.bgDeep }}>
      {/* Voz en off sincronizada con public/audio/primera-web-en-linea-voice.mp3 */}
      {PRIMERA_WEB_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(PRIMERA_WEB_CONFIG.voiceover.src)}
          volume={PRIMERA_WEB_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}

      {/* Escena 1: Encendido del monitor CRT vintage */}
      <PrimeraWebSfxCue sound="crtPowerOn" from={s1 + 58} volume={0.38} durationInFrames={72} />
      <PrimeraWebSfxCue sound="uiTick" from={s1 + 92} volume={0.26} durationInFrames={18} />

      {/* Transición 1 -> 2 */}
      <PrimeraWebSfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: Placa CERN Suiza 1991 */}
      <PrimeraWebSfxCue sound="uiTick" from={s2 + 20} volume={0.28} durationInFrames={18} />

      {/* Transición 2 -> 3 */}
      <PrimeraWebSfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Clic de mouse vintage en el enlace azul subrayado */}
      <PrimeraWebSfxCue sound="mouseClick" from={s3 + 193} volume={0.46} durationInFrames={24} />

      {/* Transición 3 -> 4 */}
      <PrimeraWebSfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />

      {/* Escena 4: Zumbido suave de computadora antigua NeXT Cube + etiqueta */}
      <PrimeraWebSfxCue sound="serverHum" from={s4 + 10} volume={0.32} durationInFrames={180} />
      <PrimeraWebSfxCue sound="uiTick" from={s4 + 140} volume={0.3} durationInFrames={18} />

      {/* Transición 4 -> 5 */}
      <PrimeraWebSfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Destello de conexión/red saliendo del NeXT Cube hacia el globo */}
      <PrimeraWebSfxCue sound="netConnect" from={s5 + 34} volume={0.38} durationInFrames={90} />
      <PrimeraWebSfxCue sound="uiTick" from={s5 + 90} volume={0.26} durationInFrames={18} />

      {/* Transición 5 -> 6 */}
      <PrimeraWebSfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Calendario 1991->2026 + relicario digital en línea */}
      <PrimeraWebSfxCue sound="uiTick" from={s6 + 68} volume={0.26} durationInFrames={18} />
      <PrimeraWebSfxCue sound="unlockChime" from={s6 + 126} volume={0.34} durationInFrames={65} />

      {/* Transición 6 -> 7 (Cierre CTA) */}
      <PrimeraWebSfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={26} />

      {/* Escena 7: Pop final en BrandOutroCTA */}
      <PrimeraWebSfxCue sound="uiTick" from={s7 + 6} volume={0.3} durationInFrames={18} />
      <PrimeraWebSfxCue sound="unlockChime" from={s7 + 30} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* 7 ESCENAS VISUALES                                                  */}
      {/* =================================================================== */}
      <Sequence
        from={PRIMERA_WEB_SCENES.scene1FirstWebHook.from}
        durationInFrames={PRIMERA_WEB_SCENES.scene1FirstWebHook.durationInFrames}
        name={PRIMERA_WEB_SCENES.scene1FirstWebHook.id}
      >
        <Scene1FirstWebHook />
      </Sequence>

      <Sequence
        from={PRIMERA_WEB_SCENES.scene2CernOffice1991.from}
        durationInFrames={PRIMERA_WEB_SCENES.scene2CernOffice1991.durationInFrames}
        name={PRIMERA_WEB_SCENES.scene2CernOffice1991.id}
      >
        <Scene2CernOffice1991 />
      </Sequence>

      <Sequence
        from={PRIMERA_WEB_SCENES.scene3PlainTextBlueLinks.from}
        durationInFrames={
          PRIMERA_WEB_SCENES.scene3PlainTextBlueLinks.durationInFrames
        }
        name={PRIMERA_WEB_SCENES.scene3PlainTextBlueLinks.id}
      >
        <Scene3PlainTextBlueLinks />
      </Sequence>

      <Sequence
        from={PRIMERA_WEB_SCENES.scene4NextCubeWarningLabel.from}
        durationInFrames={
          PRIMERA_WEB_SCENES.scene4NextCubeWarningLabel.durationInFrames
        }
        name={PRIMERA_WEB_SCENES.scene4NextCubeWarningLabel.id}
      >
        <Scene4NextCubeWarningLabel />
      </Sequence>

      <Sequence
        from={PRIMERA_WEB_SCENES.scene5WorldWideConnect.from}
        durationInFrames={
          PRIMERA_WEB_SCENES.scene5WorldWideConnect.durationInFrames
        }
        name={PRIMERA_WEB_SCENES.scene5WorldWideConnect.id}
      >
        <Scene5WorldWideConnect />
      </Sequence>

      <Sequence
        from={PRIMERA_WEB_SCENES.scene6LivingMuseumOnline.from}
        durationInFrames={
          PRIMERA_WEB_SCENES.scene6LivingMuseumOnline.durationInFrames
        }
        name={PRIMERA_WEB_SCENES.scene6LivingMuseumOnline.id}
      >
        <Scene6LivingMuseumOnline />
      </Sequence>

      <Sequence
        from={PRIMERA_WEB_SCENES.scene7OutroCTA.from}
        durationInFrames={PRIMERA_WEB_SCENES.scene7OutroCTA.durationInFrames}
        name={PRIMERA_WEB_SCENES.scene7OutroCTA.id}
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={PRIMERA_WEB_SCENES.scene7OutroCTA.durationInFrames}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
