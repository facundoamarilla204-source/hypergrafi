import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import {
  CAMISETAS_MUNDIAL_PALETTE,
  CamisetasMundialStage,
} from "./components/CamisetasMundialStage";
import { Scene7Cierre } from "./scenes/Scene7Cierre";
import {
  CAMISETAS_MUNDIAL_CONFIG,
  CAMISETAS_MUNDIAL_SCENES,
  CAMISETAS_MUNDIAL_SUBTITLES,
} from "./script";

export type CamisetasMundialVideoProps = {
  /** Portada embebida al inicio del video para Reels/TikTok (default: 2 frames) */
  coverFrames?: number;
};

export const CamisetasMundialVideo: React.FC<CamisetasMundialVideoProps> = ({
  coverFrames = CAMISETAS_MUNDIAL_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s2 = CAMISETAS_MUNDIAL_SCENES.scene2OrdenFifa.from;
  const s3 = CAMISETAS_MUNDIAL_SCENES.scene3AlgodonBilardo.from;
  const s4 = CAMISETAS_MUNDIAL_SCENES.scene4Crisis48Horas.from;
  const s5 = CAMISETAS_MUNDIAL_SCENES.scene5TiendaBrillosa.from;
  const s6 = CAMISETAS_MUNDIAL_SCENES.scene6TallerMadrugada.from;

  return (
    <AbsoluteFill style={{ backgroundColor: CAMISETAS_MUNDIAL_PALETTE.bgNight }}>
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={CAMISETAS_MUNDIAL_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: CAMISETAS_MUNDIAL_PALETTE.bgNight }}>
          {CAMISETAS_MUNDIAL_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(CAMISETAS_MUNDIAL_CONFIG.voiceover.src)}
              volume={CAMISETAS_MUNDIAL_CONFIG.voiceover.volume}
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
            from={CAMISETAS_MUNDIAL_SCENES.scene1GanchoAzteca.from}
            durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene1GanchoAzteca.durationInFrames}
            name={CAMISETAS_MUNDIAL_SCENES.scene1GanchoAzteca.id}
          >
            <CamisetasMundialStage
              videoStartSec={CAMISETAS_MUNDIAL_SCENES.scene1GanchoAzteca.videoStartSec}
              videoEndSec={CAMISETAS_MUNDIAL_SCENES.scene1GanchoAzteca.videoEndSec}
              durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene1GanchoAzteca.durationInFrames}
              subtitles={CAMISETAS_MUNDIAL_SUBTITLES.scene1GanchoAzteca}
              transitionIn="cut"
            />
          </Sequence>

          <Sequence
            from={CAMISETAS_MUNDIAL_SCENES.scene2OrdenFifa.from}
            durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene2OrdenFifa.durationInFrames}
            name={CAMISETAS_MUNDIAL_SCENES.scene2OrdenFifa.id}
          >
            <CamisetasMundialStage
              videoStartSec={CAMISETAS_MUNDIAL_SCENES.scene2OrdenFifa.videoStartSec}
              videoEndSec={CAMISETAS_MUNDIAL_SCENES.scene2OrdenFifa.videoEndSec}
              durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene2OrdenFifa.durationInFrames}
              subtitles={CAMISETAS_MUNDIAL_SUBTITLES.scene2OrdenFifa}
              transitionIn="zoom"
              badge={{
                text: "JUNIO 1986 · ESTADIO AZTECA",
                accentColor: CAMISETAS_MUNDIAL_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CAMISETAS_MUNDIAL_SCENES.scene3AlgodonBilardo.from}
            durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene3AlgodonBilardo.durationInFrames}
            name={CAMISETAS_MUNDIAL_SCENES.scene3AlgodonBilardo.id}
          >
            <CamisetasMundialStage
              videoStartSec={CAMISETAS_MUNDIAL_SCENES.scene3AlgodonBilardo.videoStartSec}
              videoEndSec={CAMISETAS_MUNDIAL_SCENES.scene3AlgodonBilardo.videoEndSec}
              durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene3AlgodonBilardo.durationInFrames}
              subtitles={CAMISETAS_MUNDIAL_SUBTITLES.scene3AlgodonBilardo}
              transitionIn="slideLeft"
              badge={{
                text: "ALGODÓN GRUESO · BILARDO DIJO NO",
                accentColor: CAMISETAS_MUNDIAL_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CAMISETAS_MUNDIAL_SCENES.scene4Crisis48Horas.from}
            durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene4Crisis48Horas.durationInFrames}
            name={CAMISETAS_MUNDIAL_SCENES.scene4Crisis48Horas.id}
          >
            <CamisetasMundialStage
              videoStartSec={CAMISETAS_MUNDIAL_SCENES.scene4Crisis48Horas.videoStartSec}
              videoEndSec={CAMISETAS_MUNDIAL_SCENES.scene4Crisis48Horas.videoEndSec}
              durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene4Crisis48Horas.durationInFrames}
              subtitles={CAMISETAS_MUNDIAL_SUBTITLES.scene4Crisis48Horas}
              transitionIn="zoomOut"
              badge={{
                text: "MENOS DE 48 HS · SIN CAMISETAS",
                accentColor: CAMISETAS_MUNDIAL_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CAMISETAS_MUNDIAL_SCENES.scene5TiendaBrillosa.from}
            durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene5TiendaBrillosa.durationInFrames}
            name={CAMISETAS_MUNDIAL_SCENES.scene5TiendaBrillosa.id}
          >
            <CamisetasMundialStage
              videoStartSec={CAMISETAS_MUNDIAL_SCENES.scene5TiendaBrillosa.videoStartSec}
              videoEndSec={CAMISETAS_MUNDIAL_SCENES.scene5TiendaBrillosa.videoEndSec}
              durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene5TiendaBrillosa.durationInFrames}
              subtitles={CAMISETAS_MUNDIAL_SUBTITLES.scene5TiendaBrillosa}
              transitionIn="zoom"
              badge={{
                text: "«QUÉ LINDA ESA BRILLOSA»",
                accentColor: CAMISETAS_MUNDIAL_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CAMISETAS_MUNDIAL_SCENES.scene6TallerMadrugada.from}
            durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene6TallerMadrugada.durationInFrames}
            name={CAMISETAS_MUNDIAL_SCENES.scene6TallerMadrugada.id}
          >
            <CamisetasMundialStage
              videoStartSec={CAMISETAS_MUNDIAL_SCENES.scene6TallerMadrugada.videoStartSec}
              videoEndSec={CAMISETAS_MUNDIAL_SCENES.scene6TallerMadrugada.videoEndSec}
              durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene6TallerMadrugada.durationInFrames}
              subtitles={CAMISETAS_MUNDIAL_SUBTITLES.scene6TallerMadrugada}
              transitionIn="slideLeft"
              badge={{
                text: "NÚMEROS PLATEADOS · COSIDAS A MANO",
                accentColor: CAMISETAS_MUNDIAL_PALETTE.slate,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CAMISETAS_MUNDIAL_SCENES.scene7ReliquiaCierre.from}
            durationInFrames={CAMISETAS_MUNDIAL_SCENES.scene7ReliquiaCierre.durationInFrames}
            name={CAMISETAS_MUNDIAL_SCENES.scene7ReliquiaCierre.id}
          >
            <Scene7Cierre />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
