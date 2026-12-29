import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import {
  ATRACO_AMBERES_PALETTE,
  AtracoAmberesStage,
} from "./components/AtracoAmberesStage";
import { Scene7Cierre } from "./scenes/Scene7Cierre";
import {
  ATRACO_AMBERES_CONFIG,
  ATRACO_AMBERES_SCENES,
  ATRACO_AMBERES_SUBTITLES,
} from "./script";

export type AtracoAmberesVideoProps = {
  /** Portada embebida al inicio del video para Reels/TikTok (default: 2 frames) */
  coverFrames?: number;
};

export const AtracoAmberesVideo: React.FC<AtracoAmberesVideoProps> = ({
  coverFrames = ATRACO_AMBERES_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s2 = ATRACO_AMBERES_SCENES.scene2CapasSeguridad.from;
  const s3 = ATRACO_AMBERES_SCENES.scene3OficinaFachada.from;
  const s4 = ATRACO_AMBERES_SCENES.scene4CajasLacaPelo.from;
  const s5 = ATRACO_AMBERES_SCENES.scene5BasuraSandwich.from;
  const s6 = ATRACO_AMBERES_SCENES.scene6AdnCondena.from;

  return (
    <AbsoluteFill style={{ backgroundColor: ATRACO_AMBERES_PALETTE.bgNight }}>
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={ATRACO_AMBERES_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: ATRACO_AMBERES_PALETTE.bgNight }}>
          {ATRACO_AMBERES_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(ATRACO_AMBERES_CONFIG.voiceover.src)}
              volume={ATRACO_AMBERES_CONFIG.voiceover.volume}
            />
          ) : null}

          <Sequence from={s2 - 10} durationInFrames={24} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s2 + 16} volume={0.2} durationInFrames={16} />

          <Sequence from={s3 - 10} durationInFrames={24} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s3 + 16} volume={0.2} durationInFrames={16} />

          <Sequence from={s4 - 10} durationInFrames={24} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="unlockChime" from={s4 + 18} volume={0.18} durationInFrames={40} />

          <Sequence from={s5 - 10} durationInFrames={24} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="uiTick" from={s5 + 16} volume={0.22} durationInFrames={16} />

          <Sequence from={s6 - 10} durationInFrames={24} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s6 + 16} volume={0.2} durationInFrames={16} />

          <Sequence
            from={ATRACO_AMBERES_SCENES.scene1GanchoBoveda.from}
            durationInFrames={ATRACO_AMBERES_SCENES.scene1GanchoBoveda.durationInFrames}
            name={ATRACO_AMBERES_SCENES.scene1GanchoBoveda.id}
          >
            <AtracoAmberesStage
              videoStartSec={ATRACO_AMBERES_SCENES.scene1GanchoBoveda.videoStartSec}
              videoEndSec={ATRACO_AMBERES_SCENES.scene1GanchoBoveda.videoEndSec}
              durationInFrames={ATRACO_AMBERES_SCENES.scene1GanchoBoveda.durationInFrames}
              subtitles={ATRACO_AMBERES_SUBTITLES.scene1GanchoBoveda}
              transitionIn="cut"
            />
          </Sequence>

          <Sequence
            from={ATRACO_AMBERES_SCENES.scene2CapasSeguridad.from}
            durationInFrames={ATRACO_AMBERES_SCENES.scene2CapasSeguridad.durationInFrames}
            name={ATRACO_AMBERES_SCENES.scene2CapasSeguridad.id}
          >
            <AtracoAmberesStage
              videoStartSec={ATRACO_AMBERES_SCENES.scene2CapasSeguridad.videoStartSec}
              videoEndSec={ATRACO_AMBERES_SCENES.scene2CapasSeguridad.videoEndSec}
              durationInFrames={ATRACO_AMBERES_SCENES.scene2CapasSeguridad.durationInFrames}
              subtitles={ATRACO_AMBERES_SUBTITLES.scene2CapasSeguridad}
              transitionIn="zoom"
              badge={{
                text: "FEB 2003 · 10 CAPAS DE SEGURIDAD",
                accentColor: ATRACO_AMBERES_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={ATRACO_AMBERES_SCENES.scene3OficinaFachada.from}
            durationInFrames={ATRACO_AMBERES_SCENES.scene3OficinaFachada.durationInFrames}
            name={ATRACO_AMBERES_SCENES.scene3OficinaFachada.id}
          >
            <AtracoAmberesStage
              videoStartSec={ATRACO_AMBERES_SCENES.scene3OficinaFachada.videoStartSec}
              videoEndSec={ATRACO_AMBERES_SCENES.scene3OficinaFachada.videoEndSec}
              durationInFrames={ATRACO_AMBERES_SCENES.scene3OficinaFachada.durationInFrames}
              subtitles={ATRACO_AMBERES_SUBTITLES.scene3OficinaFachada}
              transitionIn="slideLeft"
              badge={{
                text: "2 AÑOS · OFICINA FACHADA",
                accentColor: ATRACO_AMBERES_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={ATRACO_AMBERES_SCENES.scene4CajasLacaPelo.from}
            durationInFrames={ATRACO_AMBERES_SCENES.scene4CajasLacaPelo.durationInFrames}
            name={ATRACO_AMBERES_SCENES.scene4CajasLacaPelo.id}
          >
            <AtracoAmberesStage
              videoStartSec={ATRACO_AMBERES_SCENES.scene4CajasLacaPelo.videoStartSec}
              videoEndSec={ATRACO_AMBERES_SCENES.scene4CajasLacaPelo.videoEndSec}
              durationInFrames={ATRACO_AMBERES_SCENES.scene4CajasLacaPelo.durationInFrames}
              subtitles={ATRACO_AMBERES_SUBTITLES.scene4CajasLacaPelo}
              transitionIn="zoomOut"
              badge={{
                text: "+100 CAJAS · SIN ALARMAS",
                accentColor: ATRACO_AMBERES_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={ATRACO_AMBERES_SCENES.scene5BasuraSandwich.from}
            durationInFrames={ATRACO_AMBERES_SCENES.scene5BasuraSandwich.durationInFrames}
            name={ATRACO_AMBERES_SCENES.scene5BasuraSandwich.id}
          >
            <AtracoAmberesStage
              videoStartSec={ATRACO_AMBERES_SCENES.scene5BasuraSandwich.videoStartSec}
              videoEndSec={ATRACO_AMBERES_SCENES.scene5BasuraSandwich.videoEndSec}
              durationInFrames={ATRACO_AMBERES_SCENES.scene5BasuraSandwich.durationInFrames}
              subtitles={ATRACO_AMBERES_SUBTITLES.scene5BasuraSandwich}
              transitionIn="zoom"
              badge={{
                text: "LA PISTA · UN SÁNDWICH DE SALAME",
                accentColor: ATRACO_AMBERES_PALETTE.goldSun,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={ATRACO_AMBERES_SCENES.scene6AdnCondena.from}
            durationInFrames={ATRACO_AMBERES_SCENES.scene6AdnCondena.durationInFrames}
            name={ATRACO_AMBERES_SCENES.scene6AdnCondena.id}
          >
            <AtracoAmberesStage
              videoStartSec={ATRACO_AMBERES_SCENES.scene6AdnCondena.videoStartSec}
              videoEndSec={ATRACO_AMBERES_SCENES.scene6AdnCondena.videoEndSec}
              durationInFrames={ATRACO_AMBERES_SCENES.scene6AdnCondena.durationInFrames}
              subtitles={ATRACO_AMBERES_SUBTITLES.scene6AdnCondena}
              transitionIn="slideLeft"
              badge={{
                text: "ADN MATCH · 10 AÑOS DE PRISIÓN",
                accentColor: ATRACO_AMBERES_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={ATRACO_AMBERES_SCENES.scene7DiamantesCierre.from}
            durationInFrames={ATRACO_AMBERES_SCENES.scene7DiamantesCierre.durationInFrames}
            name={ATRACO_AMBERES_SCENES.scene7DiamantesCierre.id}
          >
            <Scene7Cierre />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
