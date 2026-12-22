import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CELULAR_PALETTE } from "./components/FullBleedStage";
import { Scene1CafeAdRain } from "./scenes/Scene1CafeAdRain";
import { Scene2MicCrossedOut } from "./scenes/Scene2MicCrossedOut";
import { Scene3GpsRadarMap } from "./scenes/Scene3GpsRadarMap";
import { Scene4DataCrossLink } from "./scenes/Scene4DataCrossLink";
import { Scene5FeedMicroSignals } from "./scenes/Scene5FeedMicroSignals";
import { Scene6AlgorithmBrain } from "./scenes/Scene6AlgorithmBrain";
import { Scene7FullBleedOutro } from "./scenes/Scene7FullBleedOutro";
import { CELULAR_ESCUCHA_CONFIG, CELULAR_ESCUCHA_SCENES } from "./script";

export const ElCelularNosEscuchaVideo: React.FC = () => {
  const s1 = CELULAR_ESCUCHA_SCENES.scene1CafeAdRain.from;
  const s2 = CELULAR_ESCUCHA_SCENES.scene2MicCrossedOut.from;
  const s3 = CELULAR_ESCUCHA_SCENES.scene3GpsRadarMap.from;
  const s4 = CELULAR_ESCUCHA_SCENES.scene4DataCrossLink.from;
  const s5 = CELULAR_ESCUCHA_SCENES.scene5FeedMicroSignals.from;
  const s6 = CELULAR_ESCUCHA_SCENES.scene6AlgorithmBrain.from;
  const s7 = CELULAR_ESCUCHA_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: CELULAR_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {CELULAR_ESCUCHA_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(CELULAR_ESCUCHA_CONFIG.voiceover.src)}
          volume={CELULAR_ESCUCHA_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME AL AUDIO REAL            */}
      {/* =================================================================== */}
      {/* Escena 1: Pops de notificaciones/anuncios al decir "¡pam!" y "vuelos y hoteles" */}
      <SfxCue sound="uiTick" from={s1 + 92} volume={0.22} durationInFrames={16} />
      <Sequence from={s1 + 306} durationInFrames={20} name="sfx-ad-pop-1">
        <Audio src={staticFile("sfx/celular-escucha/ad-pop.wav")} volume={0.56} />
      </Sequence>
      <Sequence from={s1 + 365} durationInFrames={20} name="sfx-ad-pop-2">
        <Audio src={staticFile("sfx/celular-escucha/ad-pop.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={s1 + 420} durationInFrames={20} name="sfx-ad-pop-3">
        <Audio src={staticFile("sfx/celular-escucha/ad-pop.wav")} volume={0.44} />
      </Sequence>

      {/* Cambio de cámara 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s2 + 195} volume={0.28} durationInFrames={16} />

      {/* Cambio de cámara 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Radar / ping suave GPS */}
      <Sequence from={s3 + 125} durationInFrames={54} name="sfx-radar-ping-1">
        <Audio src={staticFile("sfx/celular-escucha/radar-ping.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={s3 + 265} durationInFrames={54} name="sfx-radar-ping-2">
        <Audio src={staticFile("sfx/celular-escucha/radar-ping.wav")} volume={0.38} />
      </Sequence>

      {/* Cambio de cámara 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />

      {/* Escena 4: Clic de conexión / cruce de datos */}
      <Sequence from={s4 + 210} durationInFrames={26} name="sfx-data-connect-s4">
        <Audio src={staticFile("sfx/celular-escucha/data-connect.wav")} volume={0.55} />
      </Sequence>
      <SfxCue sound="uiTick" from={s4 + 335} volume={0.24} durationInFrames={16} />

      {/* Cambio de cámara 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Barrido rápido de datos + pausa */}
      <Sequence from={s5 + 22} durationInFrames={42} name="sfx-data-sweep-s5">
        <Audio src={staticFile("sfx/celular-escucha/data-sweep.wav")} volume={0.46} />
      </Sequence>
      <SfxCue sound="uiTick" from={s5 + 110} volume={0.24} durationInFrames={16} />

      {/* Cambio de cámara 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Conexión algorítmica predictiva */}
      <Sequence from={s6 + 135} durationInFrames={26} name="sfx-data-connect-s6">
        <Audio src={staticFile("sfx/celular-escucha/data-connect.wav")} volume={0.48} />
      </Sequence>

      {/* Cambio de cámara 6 -> 7 (zoom-out CTA) */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={28} />

      {/* Escena 7: Pop final en BrandOutroCTA + chime en "Seguime para más datos" */}
      <SfxCue sound="uiTick" from={s7 + 168} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 194} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (3200 frames = 53.33s @ 60fps, 7 escenas)        */}
      {/* =================================================================== */}
      <Sequence
        from={CELULAR_ESCUCHA_SCENES.scene1CafeAdRain.from}
        durationInFrames={CELULAR_ESCUCHA_SCENES.scene1CafeAdRain.durationInFrames}
        name={CELULAR_ESCUCHA_SCENES.scene1CafeAdRain.id}
      >
        <Scene1CafeAdRain />
      </Sequence>

      <Sequence
        from={CELULAR_ESCUCHA_SCENES.scene2MicCrossedOut.from}
        durationInFrames={CELULAR_ESCUCHA_SCENES.scene2MicCrossedOut.durationInFrames}
        name={CELULAR_ESCUCHA_SCENES.scene2MicCrossedOut.id}
      >
        <Scene2MicCrossedOut />
      </Sequence>

      <Sequence
        from={CELULAR_ESCUCHA_SCENES.scene3GpsRadarMap.from}
        durationInFrames={CELULAR_ESCUCHA_SCENES.scene3GpsRadarMap.durationInFrames}
        name={CELULAR_ESCUCHA_SCENES.scene3GpsRadarMap.id}
      >
        <Scene3GpsRadarMap />
      </Sequence>

      <Sequence
        from={CELULAR_ESCUCHA_SCENES.scene4DataCrossLink.from}
        durationInFrames={CELULAR_ESCUCHA_SCENES.scene4DataCrossLink.durationInFrames}
        name={CELULAR_ESCUCHA_SCENES.scene4DataCrossLink.id}
      >
        <Scene4DataCrossLink />
      </Sequence>

      <Sequence
        from={CELULAR_ESCUCHA_SCENES.scene5FeedMicroSignals.from}
        durationInFrames={CELULAR_ESCUCHA_SCENES.scene5FeedMicroSignals.durationInFrames}
        name={CELULAR_ESCUCHA_SCENES.scene5FeedMicroSignals.id}
      >
        <Scene5FeedMicroSignals />
      </Sequence>

      <Sequence
        from={CELULAR_ESCUCHA_SCENES.scene6AlgorithmBrain.from}
        durationInFrames={CELULAR_ESCUCHA_SCENES.scene6AlgorithmBrain.durationInFrames}
        name={CELULAR_ESCUCHA_SCENES.scene6AlgorithmBrain.id}
      >
        <Scene6AlgorithmBrain />
      </Sequence>

      <Sequence
        from={CELULAR_ESCUCHA_SCENES.scene7OutroCTA.from}
        durationInFrames={CELULAR_ESCUCHA_SCENES.scene7OutroCTA.durationInFrames}
        name={CELULAR_ESCUCHA_SCENES.scene7OutroCTA.id}
      >
        <Scene7FullBleedOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
