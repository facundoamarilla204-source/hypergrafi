import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import { DB_COOPER_PALETTE, DbCooperStage } from "./components/DbCooperStage";
import { Scene7Cierre } from "./scenes/Scene7Cierre";
import {
  DB_COOPER_CONFIG,
  DB_COOPER_SCENES,
  DB_COOPER_SUBTITLES,
} from "./script";

export type DbCooperVideoProps = {
  /** Portada embebida al inicio del video para Reels/TikTok (default: 2 frames) */
  coverFrames?: number;
};

export const DbCooperVideo: React.FC<DbCooperVideoProps> = ({
  coverFrames = DB_COOPER_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s2 = DB_COOPER_SCENES.scene2Portland1971.from;
  const s3 = DB_COOPER_SCENES.scene3NotaBomba.from;
  const s4 = DB_COOPER_SCENES.scene4SeattleRescate.from;
  const s5 = DB_COOPER_SCENES.scene5SaltoBosque.from;
  const s6 = DB_COOPER_SCENES.scene6RioColumbia1980.from;

  return (
    <AbsoluteFill style={{ backgroundColor: DB_COOPER_PALETTE.bgNight }}>
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={DB_COOPER_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: DB_COOPER_PALETTE.bgNight }}>
          {DB_COOPER_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(DB_COOPER_CONFIG.voiceover.src)}
              volume={DB_COOPER_CONFIG.voiceover.volume}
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
            from={DB_COOPER_SCENES.scene1GanchoTormenta.from}
            durationInFrames={DB_COOPER_SCENES.scene1GanchoTormenta.durationInFrames}
            name={DB_COOPER_SCENES.scene1GanchoTormenta.id}
          >
            <DbCooperStage
              videoStartSec={DB_COOPER_SCENES.scene1GanchoTormenta.videoStartSec}
              videoEndSec={DB_COOPER_SCENES.scene1GanchoTormenta.videoEndSec}
              durationInFrames={DB_COOPER_SCENES.scene1GanchoTormenta.durationInFrames}
              subtitles={DB_COOPER_SUBTITLES.scene1GanchoTormenta}
              transitionIn="cut"
            />
          </Sequence>

          <Sequence
            from={DB_COOPER_SCENES.scene2Portland1971.from}
            durationInFrames={DB_COOPER_SCENES.scene2Portland1971.durationInFrames}
            name={DB_COOPER_SCENES.scene2Portland1971.id}
          >
            <DbCooperStage
              videoStartSec={DB_COOPER_SCENES.scene2Portland1971.videoStartSec}
              videoEndSec={DB_COOPER_SCENES.scene2Portland1971.videoEndSec}
              durationInFrames={DB_COOPER_SCENES.scene2Portland1971.durationInFrames}
              subtitles={DB_COOPER_SUBTITLES.scene2Portland1971}
              transitionIn="zoom"
              badge={{
                text: "24 NOV 1971 · VUELO 305",
                accentColor: DB_COOPER_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={DB_COOPER_SCENES.scene3NotaBomba.from}
            durationInFrames={DB_COOPER_SCENES.scene3NotaBomba.durationInFrames}
            name={DB_COOPER_SCENES.scene3NotaBomba.id}
          >
            <DbCooperStage
              videoStartSec={DB_COOPER_SCENES.scene3NotaBomba.videoStartSec}
              videoEndSec={DB_COOPER_SCENES.scene3NotaBomba.videoEndSec}
              durationInFrames={DB_COOPER_SCENES.scene3NotaBomba.durationInFrames}
              subtitles={DB_COOPER_SUBTITLES.scene3NotaBomba}
              transitionIn="slideLeft"
              badge={{
                text: "US$ 200.000 · 4 PARACAÍDAS",
                accentColor: DB_COOPER_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={DB_COOPER_SCENES.scene4SeattleRescate.from}
            durationInFrames={DB_COOPER_SCENES.scene4SeattleRescate.durationInFrames}
            name={DB_COOPER_SCENES.scene4SeattleRescate.id}
          >
            <DbCooperStage
              videoStartSec={DB_COOPER_SCENES.scene4SeattleRescate.videoStartSec}
              videoEndSec={DB_COOPER_SCENES.scene4SeattleRescate.videoEndSec}
              durationInFrames={DB_COOPER_SCENES.scene4SeattleRescate.durationInFrames}
              subtitles={DB_COOPER_SUBTITLES.scene4SeattleRescate}
              transitionIn="zoomOut"
              badge={{
                text: "SEATTLE · 36 PASAJEROS LIBRES",
                accentColor: DB_COOPER_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={DB_COOPER_SCENES.scene5SaltoBosque.from}
            durationInFrames={DB_COOPER_SCENES.scene5SaltoBosque.durationInFrames}
            name={DB_COOPER_SCENES.scene5SaltoBosque.id}
          >
            <DbCooperStage
              videoStartSec={DB_COOPER_SCENES.scene5SaltoBosque.videoStartSec}
              videoEndSec={DB_COOPER_SCENES.scene5SaltoBosque.videoEndSec}
              durationInFrames={DB_COOPER_SCENES.scene5SaltoBosque.durationInFrames}
              subtitles={DB_COOPER_SUBTITLES.scene5SaltoBosque}
              transitionIn="zoom"
              badge={{
                text: "BOEING 727 · SALTO EN TORMENTA",
                accentColor: DB_COOPER_PALETTE.slate,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={DB_COOPER_SCENES.scene6RioColumbia1980.from}
            durationInFrames={DB_COOPER_SCENES.scene6RioColumbia1980.durationInFrames}
            name={DB_COOPER_SCENES.scene6RioColumbia1980.id}
          >
            <DbCooperStage
              videoStartSec={DB_COOPER_SCENES.scene6RioColumbia1980.videoStartSec}
              videoEndSec={DB_COOPER_SCENES.scene6RioColumbia1980.videoEndSec}
              durationInFrames={DB_COOPER_SCENES.scene6RioColumbia1980.durationInFrames}
              subtitles={DB_COOPER_SUBTITLES.scene6RioColumbia1980}
              transitionIn="slideLeft"
              badge={{
                text: "1980 · RÍO COLUMBIA · US$ 5.800",
                accentColor: DB_COOPER_PALETTE.goldSun,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={DB_COOPER_SCENES.scene7CasoNorjakCierre.from}
            durationInFrames={DB_COOPER_SCENES.scene7CasoNorjakCierre.durationInFrames}
            name={DB_COOPER_SCENES.scene7CasoNorjakCierre.id}
          >
            <Scene7Cierre />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
