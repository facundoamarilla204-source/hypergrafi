import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { TREGUA_PALETTE, TreguaStage } from "./components/TreguaStage";
import { Scene8OutroCTA } from "./scenes/Scene8OutroCTA";
import {
  TREGUA_P1_CONFIG,
  TREGUA_P1_SCENES,
  TREGUA_P1_SUBTITLES,
} from "./script";

export const TreguaNavidadP1Video: React.FC = () => {
  const s1 = TREGUA_P1_SCENES.scene1Trincheras1914.from;
  const s2 = TREGUA_P1_SCENES.scene2SilencioTotal.from;
  const s3 = TREGUA_P1_SCENES.scene3ArbolitosVelas.from;
  const s4 = TREGUA_P1_SCENES.scene4StilleNacht.from;
  const s5 = TREGUA_P1_SCENES.scene5SilentNight.from;
  const s6 = TREGUA_P1_SCENES.scene6DejaElArma.from;
  const s7 = TREGUA_P1_SCENES.scene7SinArmas.from;
  const s8 = TREGUA_P1_SCENES.scene8CaraACaraCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: TREGUA_PALETTE.bgNight }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {TREGUA_P1_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(TREGUA_P1_CONFIG.voiceover.src)}
          volume={TREGUA_P1_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (Viento invernal, silencio, Noche de Paz, pasos nieve) */}
      {/* =================================================================== */}
      {/* Escena 1–2: Viento suave de invierno que cae en el silencio total */}
      <Sequence from={s1} durationInFrames={720} name="sfx-viento-s1">
        <Audio src={staticFile("sfx/tregua-1914/viento-invierno.wav")} volume={0.22} />
      </Sequence>

      {/* Transición 2 -> 3: Whoosh suave + brillo de las velitas */}
      <Sequence from={s3 - 10} durationInFrames={30} name="sfx-whoosh-s3">
        <Audio src={staticFile("sfx/tregua-1914/whoosh-suave.wav")} volume={0.24} />
      </Sequence>

      {/* Escenas 4 y 5: Melodía instrumental suave de Noche de Paz (Stille Nacht / Silent Night) */}
      <Sequence from={s4 + 10} durationInFrames={820} name="sfx-noche-de-paz">
        <Audio src={staticFile("sfx/tregua-1914/noche-de-paz-suave.wav")} volume={0.2} />
      </Sequence>

      {/* Transición 4 -> 5 */}
      <Sequence from={s5 - 10} durationInFrames={30} name="sfx-whoosh-s5">
        <Audio src={staticFile("sfx/tregua-1914/whoosh-suave.wav")} volume={0.22} />
      </Sequence>

      {/* Escenas 6 y 7: Pasos en la nieve + viento suave de tensión */}
      <Sequence from={s6 - 10} durationInFrames={30} name="sfx-whoosh-s6">
        <Audio src={staticFile("sfx/tregua-1914/whoosh-suave.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={s6 + 150} durationInFrames={280} name="sfx-pasos-s6">
        <Audio src={staticFile("sfx/tregua-1914/pasos-nieve.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={s7 - 10} durationInFrames={30} name="sfx-whoosh-s7">
        <Audio src={staticFile("sfx/tregua-1914/whoosh-suave.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={s7 + 120} durationInFrames={280} name="sfx-pasos-s7">
        <Audio src={staticFile("sfx/tregua-1914/pasos-nieve.wav")} volume={0.24} />
      </Sequence>

      {/* Escena 8: Viento suave bajo la luna + chime del cierre Parte 2 */}
      <Sequence from={s8} durationInFrames={405} name="sfx-viento-s8">
        <Audio src={staticFile("sfx/tregua-1914/viento-invierno.wav")} volume={0.16} />
      </Sequence>
      <SfxCue sound="unlockChime" from={s8 + 410} volume={0.32} durationInFrames={60} />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (3920 frames = 65.33s @ 60fps, 8 escenas)        */}
      {/* =================================================================== */}
      <Sequence
        from={TREGUA_P1_SCENES.scene1Trincheras1914.from}
        durationInFrames={TREGUA_P1_SCENES.scene1Trincheras1914.durationInFrames}
        name={TREGUA_P1_SCENES.scene1Trincheras1914.id}
      >
        <TreguaStage
          previewImageSrc={TREGUA_P1_SCENES.scene1Trincheras1914.previewImageSrc}
          videoStartSec={TREGUA_P1_SCENES.scene1Trincheras1914.videoStartSec}
          videoEndSec={TREGUA_P1_SCENES.scene1Trincheras1914.videoEndSec}
          durationInFrames={TREGUA_P1_SCENES.scene1Trincheras1914.durationInFrames}
          subtitles={TREGUA_P1_SUBTITLES.scene1Trincheras1914}
          transitionIn="zoomOut"
          kenBurns="in"
          badge={{
            text: "1914 • Nochebuena",
            accentColor: "#1E293B",
            top: 430,
            appearAtFrame: 20,
          }}
        />
      </Sequence>

      <Sequence
        from={TREGUA_P1_SCENES.scene2SilencioTotal.from}
        durationInFrames={TREGUA_P1_SCENES.scene2SilencioTotal.durationInFrames}
        name={TREGUA_P1_SCENES.scene2SilencioTotal.id}
      >
        <TreguaStage
          previewImageSrc={TREGUA_P1_SCENES.scene2SilencioTotal.previewImageSrc}
          videoStartSec={TREGUA_P1_SCENES.scene2SilencioTotal.videoStartSec}
          videoEndSec={TREGUA_P1_SCENES.scene2SilencioTotal.videoEndSec}
          durationInFrames={TREGUA_P1_SCENES.scene2SilencioTotal.durationInFrames}
          subtitles={TREGUA_P1_SUBTITLES.scene2SilencioTotal}
          transitionIn="cut"
          kenBurns="in"
          badge={{
            text: "Silencio total...",
            accentColor: "#334155",
            top: 1580,
            appearAtFrame: 340,
          }}
        />
      </Sequence>

      <Sequence
        from={TREGUA_P1_SCENES.scene3ArbolitosVelas.from}
        durationInFrames={TREGUA_P1_SCENES.scene3ArbolitosVelas.durationInFrames}
        name={TREGUA_P1_SCENES.scene3ArbolitosVelas.id}
      >
        <TreguaStage
          previewImageSrc={TREGUA_P1_SCENES.scene3ArbolitosVelas.previewImageSrc}
          videoStartSec={TREGUA_P1_SCENES.scene3ArbolitosVelas.videoStartSec}
          videoEndSec={TREGUA_P1_SCENES.scene3ArbolitosVelas.videoEndSec}
          durationInFrames={TREGUA_P1_SCENES.scene3ArbolitosVelas.durationInFrames}
          subtitles={TREGUA_P1_SUBTITLES.scene3ArbolitosVelas}
          transitionIn="slideLeft"
          kenBurns="panRight"
        />
      </Sequence>

      <Sequence
        from={TREGUA_P1_SCENES.scene4StilleNacht.from}
        durationInFrames={TREGUA_P1_SCENES.scene4StilleNacht.durationInFrames}
        name={TREGUA_P1_SCENES.scene4StilleNacht.id}
      >
        <TreguaStage
          previewImageSrc={TREGUA_P1_SCENES.scene4StilleNacht.previewImageSrc}
          videoStartSec={TREGUA_P1_SCENES.scene4StilleNacht.videoStartSec}
          videoEndSec={TREGUA_P1_SCENES.scene4StilleNacht.videoEndSec}
          durationInFrames={TREGUA_P1_SCENES.scene4StilleNacht.durationInFrames}
          subtitles={TREGUA_P1_SUBTITLES.scene4StilleNacht}
          transitionIn="zoom"
          kenBurns="in"
          showNotes
          badge={{
            text: "Stille Nacht... ♪",
            accentColor: "#B45309",
            top: 1580,
            appearAtFrame: 150,
          }}
        />
      </Sequence>

      <Sequence
        from={TREGUA_P1_SCENES.scene5SilentNight.from}
        durationInFrames={TREGUA_P1_SCENES.scene5SilentNight.durationInFrames}
        name={TREGUA_P1_SCENES.scene5SilentNight.id}
      >
        <TreguaStage
          previewImageSrc={TREGUA_P1_SCENES.scene5SilentNight.previewImageSrc}
          videoStartSec={TREGUA_P1_SCENES.scene5SilentNight.videoStartSec}
          videoEndSec={TREGUA_P1_SCENES.scene5SilentNight.videoEndSec}
          durationInFrames={TREGUA_P1_SCENES.scene5SilentNight.durationInFrames}
          subtitles={TREGUA_P1_SUBTITLES.scene5SilentNight}
          transitionIn="slideLeft"
          kenBurns="panLeft"
          showNotes
          badge={{
            text: "Silent Night... ♪",
            accentColor: "#92400E",
            top: 1580,
            appearAtFrame: 150,
          }}
        />
      </Sequence>

      <Sequence
        from={TREGUA_P1_SCENES.scene6DejaElArma.from}
        durationInFrames={TREGUA_P1_SCENES.scene6DejaElArma.durationInFrames}
        name={TREGUA_P1_SCENES.scene6DejaElArma.id}
      >
        <TreguaStage
          previewImageSrc={TREGUA_P1_SCENES.scene6DejaElArma.previewImageSrc}
          videoStartSec={TREGUA_P1_SCENES.scene6DejaElArma.videoStartSec}
          videoEndSec={TREGUA_P1_SCENES.scene6DejaElArma.videoEndSec}
          durationInFrames={TREGUA_P1_SCENES.scene6DejaElArma.durationInFrames}
          subtitles={TREGUA_P1_SUBTITLES.scene6DejaElArma}
          transitionIn="zoom"
          kenBurns="in"
        />
      </Sequence>

      <Sequence
        from={TREGUA_P1_SCENES.scene7SinArmas.from}
        durationInFrames={TREGUA_P1_SCENES.scene7SinArmas.durationInFrames}
        name={TREGUA_P1_SCENES.scene7SinArmas.id}
      >
        <TreguaStage
          previewImageSrc={TREGUA_P1_SCENES.scene7SinArmas.previewImageSrc}
          videoStartSec={TREGUA_P1_SCENES.scene7SinArmas.videoStartSec}
          videoEndSec={TREGUA_P1_SCENES.scene7SinArmas.videoEndSec}
          durationInFrames={TREGUA_P1_SCENES.scene7SinArmas.durationInFrames}
          subtitles={TREGUA_P1_SUBTITLES.scene7SinArmas}
          transitionIn="zoomOut"
          kenBurns="in"
          badge={{
            text: "Sin armas",
            accentColor: "#1E3A8A",
            top: 430,
            appearAtFrame: 260,
          }}
        />
      </Sequence>

      <Sequence
        from={TREGUA_P1_SCENES.scene8CaraACaraCTA.from}
        durationInFrames={TREGUA_P1_SCENES.scene8CaraACaraCTA.durationInFrames}
        name={TREGUA_P1_SCENES.scene8CaraACaraCTA.id}
      >
        <Scene8OutroCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
