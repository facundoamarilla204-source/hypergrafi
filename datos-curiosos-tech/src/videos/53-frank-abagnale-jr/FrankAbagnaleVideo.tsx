import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import {
  FRANK_ABAGNALE_PALETTE,
  FrankAbagnaleStage,
} from "./components/FrankAbagnaleStage";
import { Scene7Cierre } from "./scenes/Scene7Cierre";
import {
  FRANK_ABAGNALE_CONFIG,
  FRANK_ABAGNALE_SCENES,
  FRANK_ABAGNALE_SUBTITLES,
} from "./script";

export type FrankAbagnaleVideoProps = {
  /** Portada embebida al inicio del video para Reels/TikTok (default: 2 frames) */
  coverFrames?: number;
};

export const FrankAbagnaleVideo: React.FC<FrankAbagnaleVideoProps> = ({
  coverFrames = FRANK_ABAGNALE_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s2 = FRANK_ABAGNALE_SCENES.scene2Memorias1980.from;
  const s3 = FRANK_ABAGNALE_SCENES.scene3DisfracesHollywood.from;
  const s4 = FRANK_ABAGNALE_SCENES.scene4ArchivosFechas.from;
  const s5 = FRANK_ABAGNALE_SCENES.scene5VerdadAlanLogan.from;
  const s6 = FRANK_ABAGNALE_SCENES.scene6MitoFbiEstafa.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRANK_ABAGNALE_PALETTE.bgNight }}>
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={FRANK_ABAGNALE_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: FRANK_ABAGNALE_PALETTE.bgNight }}>
          {FRANK_ABAGNALE_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(FRANK_ABAGNALE_CONFIG.voiceover.src)}
              volume={FRANK_ABAGNALE_CONFIG.voiceover.volume}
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
            from={FRANK_ABAGNALE_SCENES.scene1GanchoMito.from}
            durationInFrames={FRANK_ABAGNALE_SCENES.scene1GanchoMito.durationInFrames}
            name={FRANK_ABAGNALE_SCENES.scene1GanchoMito.id}
          >
            <FrankAbagnaleStage
              videoStartSec={FRANK_ABAGNALE_SCENES.scene1GanchoMito.videoStartSec}
              videoEndSec={FRANK_ABAGNALE_SCENES.scene1GanchoMito.videoEndSec}
              durationInFrames={FRANK_ABAGNALE_SCENES.scene1GanchoMito.durationInFrames}
              subtitles={FRANK_ABAGNALE_SUBTITLES.scene1GanchoMito}
              transitionIn="cut"
            />
          </Sequence>

          <Sequence
            from={FRANK_ABAGNALE_SCENES.scene2Memorias1980.from}
            durationInFrames={FRANK_ABAGNALE_SCENES.scene2Memorias1980.durationInFrames}
            name={FRANK_ABAGNALE_SCENES.scene2Memorias1980.id}
          >
            <FrankAbagnaleStage
              videoStartSec={FRANK_ABAGNALE_SCENES.scene2Memorias1980.videoStartSec}
              videoEndSec={FRANK_ABAGNALE_SCENES.scene2Memorias1980.videoEndSec}
              durationInFrames={FRANK_ABAGNALE_SCENES.scene2Memorias1980.durationInFrames}
              subtitles={FRANK_ABAGNALE_SUBTITLES.scene2Memorias1980}
              transitionIn="zoom"
              badge={{
                text: "1980 · US$ 2,5 MILLONES",
                accentColor: FRANK_ABAGNALE_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={FRANK_ABAGNALE_SCENES.scene3DisfracesHollywood.from}
            durationInFrames={FRANK_ABAGNALE_SCENES.scene3DisfracesHollywood.durationInFrames}
            name={FRANK_ABAGNALE_SCENES.scene3DisfracesHollywood.id}
          >
            <FrankAbagnaleStage
              videoStartSec={FRANK_ABAGNALE_SCENES.scene3DisfracesHollywood.videoStartSec}
              videoEndSec={FRANK_ABAGNALE_SCENES.scene3DisfracesHollywood.videoEndSec}
              durationInFrames={FRANK_ABAGNALE_SCENES.scene3DisfracesHollywood.durationInFrames}
              subtitles={FRANK_ABAGNALE_SUBTITLES.scene3DisfracesHollywood}
              transitionIn="slideLeft"
              badge={{
                text: "PILOTO · MÉDICO · ABOGADO",
                accentColor: FRANK_ABAGNALE_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={FRANK_ABAGNALE_SCENES.scene4ArchivosFechas.from}
            durationInFrames={FRANK_ABAGNALE_SCENES.scene4ArchivosFechas.durationInFrames}
            name={FRANK_ABAGNALE_SCENES.scene4ArchivosFechas.id}
          >
            <FrankAbagnaleStage
              videoStartSec={FRANK_ABAGNALE_SCENES.scene4ArchivosFechas.videoStartSec}
              videoEndSec={FRANK_ABAGNALE_SCENES.scene4ArchivosFechas.videoEndSec}
              durationInFrames={FRANK_ABAGNALE_SCENES.scene4ArchivosFechas.durationInFrames}
              subtitles={FRANK_ABAGNALE_SUBTITLES.scene4ArchivosFechas}
              transitionIn="zoomOut"
              badge={{
                text: "ARCHIVOS JUDICIALES · FOIA",
                accentColor: FRANK_ABAGNALE_PALETTE.slate,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={FRANK_ABAGNALE_SCENES.scene5VerdadAlanLogan.from}
            durationInFrames={FRANK_ABAGNALE_SCENES.scene5VerdadAlanLogan.durationInFrames}
            name={FRANK_ABAGNALE_SCENES.scene5VerdadAlanLogan.id}
          >
            <FrankAbagnaleStage
              videoStartSec={FRANK_ABAGNALE_SCENES.scene5VerdadAlanLogan.videoStartSec}
              videoEndSec={FRANK_ABAGNALE_SCENES.scene5VerdadAlanLogan.videoEndSec}
              durationInFrames={FRANK_ABAGNALE_SCENES.scene5VerdadAlanLogan.durationInFrames}
              subtitles={FRANK_ABAGNALE_SUBTITLES.scene5VerdadAlanLogan}
              transitionIn="zoom"
              badge={{
                text: "2020 · MENOS DE US$ 1.500",
                accentColor: FRANK_ABAGNALE_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={FRANK_ABAGNALE_SCENES.scene6MitoFbiEstafa.from}
            durationInFrames={FRANK_ABAGNALE_SCENES.scene6MitoFbiEstafa.durationInFrames}
            name={FRANK_ABAGNALE_SCENES.scene6MitoFbiEstafa.id}
          >
            <FrankAbagnaleStage
              videoStartSec={FRANK_ABAGNALE_SCENES.scene6MitoFbiEstafa.videoStartSec}
              videoEndSec={FRANK_ABAGNALE_SCENES.scene6MitoFbiEstafa.videoEndSec}
              durationInFrames={FRANK_ABAGNALE_SCENES.scene6MitoFbiEstafa.durationInFrames}
              subtitles={FRANK_ABAGNALE_SUBTITLES.scene6MitoFbiEstafa}
              transitionIn="slideLeft"
              badge={{
                text: "NUNCA TRABAJÓ PARA EL FBI",
                accentColor: FRANK_ABAGNALE_PALETTE.goldSun,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={FRANK_ABAGNALE_SCENES.scene7ConsultorCierre.from}
            durationInFrames={FRANK_ABAGNALE_SCENES.scene7ConsultorCierre.durationInFrames}
            name={FRANK_ABAGNALE_SCENES.scene7ConsultorCierre.id}
          >
            <Scene7Cierre />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
