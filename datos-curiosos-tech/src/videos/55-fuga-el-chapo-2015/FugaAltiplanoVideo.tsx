import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import {
  FUGA_ALTIPLANO_PALETTE,
  FugaAltiplanoStage,
} from "./components/FugaAltiplanoStage";
import { Scene7Cierre } from "./scenes/Scene7Cierre";
import {
  FUGA_ALTIPLANO_CONFIG,
  FUGA_ALTIPLANO_SCENES,
  FUGA_ALTIPLANO_SUBTITLES,
} from "./script";

export type FugaAltiplanoVideoProps = {
  /** Portada embebida al inicio del video para Reels/TikTok (default: 2 frames) */
  coverFrames?: number;
};

export const FugaAltiplanoVideo: React.FC<FugaAltiplanoVideoProps> = ({
  coverFrames = FUGA_ALTIPLANO_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s2 = FUGA_ALTIPLANO_SCENES.scene2CeldaAltiplano.from;
  const s3 = FUGA_ALTIPLANO_SCENES.scene3DuchaHueco.from;
  const s4 = FUGA_ALTIPLANO_SCENES.scene4MotoRieles.from;
  const s5 = FUGA_ALTIPLANO_SCENES.scene5CasaPlanos.from;
  const s6 = FUGA_ALTIPLANO_SCENES.scene6AlertaComplicidad.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FUGA_ALTIPLANO_PALETTE.bgNight }}>
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={FUGA_ALTIPLANO_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: FUGA_ALTIPLANO_PALETTE.bgNight }}>
          {FUGA_ALTIPLANO_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(FUGA_ALTIPLANO_CONFIG.voiceover.src)}
              volume={FUGA_ALTIPLANO_CONFIG.voiceover.volume}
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
            from={FUGA_ALTIPLANO_SCENES.scene1GanchoTunel.from}
            durationInFrames={FUGA_ALTIPLANO_SCENES.scene1GanchoTunel.durationInFrames}
            name={FUGA_ALTIPLANO_SCENES.scene1GanchoTunel.id}
          >
            <FugaAltiplanoStage
              videoStartSec={FUGA_ALTIPLANO_SCENES.scene1GanchoTunel.videoStartSec}
              videoEndSec={FUGA_ALTIPLANO_SCENES.scene1GanchoTunel.videoEndSec}
              durationInFrames={FUGA_ALTIPLANO_SCENES.scene1GanchoTunel.durationInFrames}
              subtitles={FUGA_ALTIPLANO_SUBTITLES.scene1GanchoTunel}
              transitionIn="cut"
            />
          </Sequence>

          <Sequence
            from={FUGA_ALTIPLANO_SCENES.scene2CeldaAltiplano.from}
            durationInFrames={FUGA_ALTIPLANO_SCENES.scene2CeldaAltiplano.durationInFrames}
            name={FUGA_ALTIPLANO_SCENES.scene2CeldaAltiplano.id}
          >
            <FugaAltiplanoStage
              videoStartSec={FUGA_ALTIPLANO_SCENES.scene2CeldaAltiplano.videoStartSec}
              videoEndSec={FUGA_ALTIPLANO_SCENES.scene2CeldaAltiplano.videoEndSec}
              durationInFrames={FUGA_ALTIPLANO_SCENES.scene2CeldaAltiplano.durationInFrames}
              subtitles={FUGA_ALTIPLANO_SUBTITLES.scene2CeldaAltiplano}
              transitionIn="zoom"
              badge={{
                text: "11 JUL 2015 · 20:52 · ALTIPLANO",
                accentColor: FUGA_ALTIPLANO_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={FUGA_ALTIPLANO_SCENES.scene3DuchaHueco.from}
            durationInFrames={FUGA_ALTIPLANO_SCENES.scene3DuchaHueco.durationInFrames}
            name={FUGA_ALTIPLANO_SCENES.scene3DuchaHueco.id}
          >
            <FugaAltiplanoStage
              videoStartSec={FUGA_ALTIPLANO_SCENES.scene3DuchaHueco.videoStartSec}
              videoEndSec={FUGA_ALTIPLANO_SCENES.scene3DuchaHueco.videoEndSec}
              durationInFrames={FUGA_ALTIPLANO_SCENES.scene3DuchaHueco.durationInFrames}
              subtitles={FUGA_ALTIPLANO_SUBTITLES.scene3DuchaHueco}
              transitionIn="slideLeft"
              badge={{
                text: "PUNTO CIEGO · 50×50 CM",
                accentColor: FUGA_ALTIPLANO_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={FUGA_ALTIPLANO_SCENES.scene4MotoRieles.from}
            durationInFrames={FUGA_ALTIPLANO_SCENES.scene4MotoRieles.durationInFrames}
            name={FUGA_ALTIPLANO_SCENES.scene4MotoRieles.id}
          >
            <FugaAltiplanoStage
              videoStartSec={FUGA_ALTIPLANO_SCENES.scene4MotoRieles.videoStartSec}
              videoEndSec={FUGA_ALTIPLANO_SCENES.scene4MotoRieles.videoEndSec}
              durationInFrames={FUGA_ALTIPLANO_SCENES.scene4MotoRieles.durationInFrames}
              subtitles={FUGA_ALTIPLANO_SUBTITLES.scene4MotoRieles}
              transitionIn="zoomOut"
              badge={{
                text: "1,5 KM · MOTO SOBRE RIELES",
                accentColor: FUGA_ALTIPLANO_PALETTE.goldSun,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={FUGA_ALTIPLANO_SCENES.scene5CasaPlanos.from}
            durationInFrames={FUGA_ALTIPLANO_SCENES.scene5CasaPlanos.durationInFrames}
            name={FUGA_ALTIPLANO_SCENES.scene5CasaPlanos.id}
          >
            <FugaAltiplanoStage
              videoStartSec={FUGA_ALTIPLANO_SCENES.scene5CasaPlanos.videoStartSec}
              videoEndSec={FUGA_ALTIPLANO_SCENES.scene5CasaPlanos.videoEndSec}
              durationInFrames={FUGA_ALTIPLANO_SCENES.scene5CasaPlanos.durationInFrames}
              subtitles={FUGA_ALTIPLANO_SUBTITLES.scene5CasaPlanos}
              transitionIn="zoom"
              badge={{
                text: "PLANOS EXACTOS · CASA EN OBRA",
                accentColor: FUGA_ALTIPLANO_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={FUGA_ALTIPLANO_SCENES.scene6AlertaComplicidad.from}
            durationInFrames={FUGA_ALTIPLANO_SCENES.scene6AlertaComplicidad.durationInFrames}
            name={FUGA_ALTIPLANO_SCENES.scene6AlertaComplicidad.id}
          >
            <FugaAltiplanoStage
              videoStartSec={FUGA_ALTIPLANO_SCENES.scene6AlertaComplicidad.videoStartSec}
              videoEndSec={FUGA_ALTIPLANO_SCENES.scene6AlertaComplicidad.videoEndSec}
              durationInFrames={FUGA_ALTIPLANO_SCENES.scene6AlertaComplicidad.durationInFrames}
              subtitles={FUGA_ALTIPLANO_SUBTITLES.scene6AlertaComplicidad}
              transitionIn="slideLeft"
              badge={{
                text: "ALERTA ROJA · CASI 30 MIN TARDE",
                accentColor: FUGA_ALTIPLANO_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={FUGA_ALTIPLANO_SCENES.scene7RecapturaCierre.from}
            durationInFrames={FUGA_ALTIPLANO_SCENES.scene7RecapturaCierre.durationInFrames}
            name={FUGA_ALTIPLANO_SCENES.scene7RecapturaCierre.id}
          >
            <Scene7Cierre />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
