import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { TREGUA_PALETTE } from "../38-tregua-navidad-1914-p1/components/TreguaStage";
import { TreguaP2Stage } from "./components/TreguaP2Stage";
import { Scene8OutroCTA } from "./scenes/Scene8OutroCTA";
import {
  TREGUA_P2_CONFIG,
  TREGUA_P2_SCENES,
  TREGUA_P2_SUBTITLES,
} from "./script";

export const TreguaNavidadP2Video: React.FC = () => {
  const s1 = TREGUA_P2_SCENES.scene1ElEncuentro.from;
  const s2 = TREGUA_P2_SCENES.scene2SinBandos.from;
  const s3 = TREGUA_P2_SCENES.scene3IntercambioFotos.from;
  const s4 = TREGUA_P2_SCENES.scene4PelotaArcos.from;
  const s5 = TREGUA_P2_SCENES.scene5PartidoNieve.from;
  const s6 = TREGUA_P2_SCENES.scene6FinDeLaTregua.from;
  const s7 = TREGUA_P2_SCENES.scene7PelotaYVela.from;
  const s8 = TREGUA_P2_SCENES.scene8OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: TREGUA_PALETTE.bgNight }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {TREGUA_P2_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(TREGUA_P2_CONFIG.voiceover.src)}
          volume={TREGUA_P2_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (Viento, pasos, pelota, festejo, piano emocional)     */}
      {/* =================================================================== */}
      {/* Escena 1: Viento invernal suave + brillo cálido del apretón de manos */}
      <Sequence from={s1} durationInFrames={640} name="sfx-viento-s1">
        <Audio src={staticFile("sfx/tregua-1914/viento-invierno.wav")} volume={0.18} />
      </Sequence>
      <SfxCue sound="unlockChime" from={s1 + 360} volume={0.24} durationInFrames={55} />

      {/* Escena 2: Whoosh + pasos en la nieve + murmullo cálido */}
      <Sequence from={s2 - 10} durationInFrames={30} name="sfx-whoosh-s2">
        <Audio src={staticFile("sfx/tregua-1914/whoosh-suave.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={s2 + 40} durationInFrames={280} name="sfx-pasos-s2">
        <Audio src={staticFile("sfx/tregua-1914/pasos-nieve.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={s2 + 120} durationInFrames={144} name="sfx-festejo-s2">
        <Audio src={staticFile("sfx/tregua-1914-p2/festejo-suave.wav")} volume={0.2} />
      </Sequence>

      {/* Escena 3: Whoosh suave + Noche de Paz muy bajita de fondo */}
      <Sequence from={s3 - 10} durationInFrames={30} name="sfx-whoosh-s3">
        <Audio src={staticFile("sfx/tregua-1914/whoosh-suave.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={s3 + 10} durationInFrames={460} name="sfx-melodia-s3">
        <Audio src={staticFile("sfx/tregua-1914/noche-de-paz-suave.wav")} volume={0.14} />
      </Sequence>

      {/* Escena 4: Whoosh + patada de pelota de cuero + festejo */}
      <Sequence from={s4 - 10} durationInFrames={30} name="sfx-whoosh-s4">
        <Audio src={staticFile("sfx/tregua-1914/whoosh-suave.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={s4 + 210} durationInFrames={25} name="sfx-patada-s4">
        <Audio src={staticFile("sfx/tregua-1914-p2/patada-pelota.wav")} volume={0.34} />
      </Sequence>

      {/* Escena 5: Whoosh + patada + festejo de gol en la nieve */}
      <Sequence from={s5 - 10} durationInFrames={30} name="sfx-whoosh-s5">
        <Audio src={staticFile("sfx/tregua-1914/whoosh-suave.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={s5 + 140} durationInFrames={25} name="sfx-patada-s5">
        <Audio src={staticFile("sfx/tregua-1914-p2/patada-pelota.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={s5 + 185} durationInFrames={144} name="sfx-festejo-s5">
        <Audio src={staticFile("sfx/tregua-1914-p2/festejo-suave.wav")} volume={0.26} />
      </Sequence>

      {/* Escenas 6 y 7: Piano emocional suave + pasos de regreso en la nieve */}
      <Sequence from={s6} durationInFrames={1060} name="sfx-piano-emocional">
        <Audio src={staticFile("sfx/tregua-1914-p2/piano-emocional.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={s6 + 90} durationInFrames={260} name="sfx-pasos-regreso">
        <Audio src={staticFile("sfx/tregua-1914/pasos-nieve.wav")} volume={0.2} />
      </Sequence>

      {/* Escena 8: Viento suave + chime del cierre CTA */}
      <Sequence from={s8} durationInFrames={360} name="sfx-viento-s8">
        <Audio src={staticFile("sfx/tregua-1914/viento-invierno.wav")} volume={0.14} />
      </Sequence>
      <SfxCue sound="unlockChime" from={s8 + 150} volume={0.32} durationInFrames={60} />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (4080 frames = 68.00s @ 60fps, 8 escenas)        */}
      {/* =================================================================== */}
      <Sequence
        from={TREGUA_P2_SCENES.scene1ElEncuentro.from}
        durationInFrames={TREGUA_P2_SCENES.scene1ElEncuentro.durationInFrames}
        name={TREGUA_P2_SCENES.scene1ElEncuentro.id}
      >
        <TreguaP2Stage
          previewImageSrc={TREGUA_P2_SCENES.scene1ElEncuentro.previewImageSrc}
          videoStartSec={TREGUA_P2_SCENES.scene1ElEncuentro.videoStartSec}
          videoEndSec={TREGUA_P2_SCENES.scene1ElEncuentro.videoEndSec}
          durationInFrames={TREGUA_P2_SCENES.scene1ElEncuentro.durationInFrames}
          subtitles={TREGUA_P2_SUBTITLES.scene1ElEncuentro}
          transitionIn="cut"
          kenBurns="in"
          badge={{
            text: "Parte 2 • El encuentro",
            accentColor: "#B45309",
            top: 430,
            appearAtFrame: 18,
          }}
        />
      </Sequence>

      <Sequence
        from={TREGUA_P2_SCENES.scene2SinBandos.from}
        durationInFrames={TREGUA_P2_SCENES.scene2SinBandos.durationInFrames}
        name={TREGUA_P2_SCENES.scene2SinBandos.id}
      >
        <TreguaP2Stage
          previewImageSrc={TREGUA_P2_SCENES.scene2SinBandos.previewImageSrc}
          videoStartSec={TREGUA_P2_SCENES.scene2SinBandos.videoStartSec}
          videoEndSec={TREGUA_P2_SCENES.scene2SinBandos.videoEndSec}
          durationInFrames={TREGUA_P2_SCENES.scene2SinBandos.durationInFrames}
          subtitles={TREGUA_P2_SUBTITLES.scene2SinBandos}
          transitionIn="slideLeft"
          kenBurns="panRight"
          badge={{
            text: "Sin bandos por una noche",
            accentColor: "#1E3A8A",
            top: 1580,
            appearAtFrame: 150,
          }}
        />
      </Sequence>

      <Sequence
        from={TREGUA_P2_SCENES.scene3IntercambioFotos.from}
        durationInFrames={TREGUA_P2_SCENES.scene3IntercambioFotos.durationInFrames}
        name={TREGUA_P2_SCENES.scene3IntercambioFotos.id}
      >
        <TreguaP2Stage
          previewImageSrc={TREGUA_P2_SCENES.scene3IntercambioFotos.previewImageSrc}
          videoStartSec={TREGUA_P2_SCENES.scene3IntercambioFotos.videoStartSec}
          videoEndSec={TREGUA_P2_SCENES.scene3IntercambioFotos.videoEndSec}
          durationInFrames={TREGUA_P2_SCENES.scene3IntercambioFotos.durationInFrames}
          subtitles={TREGUA_P2_SUBTITLES.scene3IntercambioFotos}
          transitionIn="zoom"
          kenBurns="in"
          badge={{
            text: "Humanos antes que enemigos",
            accentColor: "#9A3412",
            top: 1580,
            appearAtFrame: 180,
          }}
        />
      </Sequence>

      <Sequence
        from={TREGUA_P2_SCENES.scene4PelotaArcos.from}
        durationInFrames={TREGUA_P2_SCENES.scene4PelotaArcos.durationInFrames}
        name={TREGUA_P2_SCENES.scene4PelotaArcos.id}
      >
        <TreguaP2Stage
          previewImageSrc={TREGUA_P2_SCENES.scene4PelotaArcos.previewImageSrc}
          videoStartSec={TREGUA_P2_SCENES.scene4PelotaArcos.videoStartSec}
          videoEndSec={TREGUA_P2_SCENES.scene4PelotaArcos.videoEndSec}
          durationInFrames={TREGUA_P2_SCENES.scene4PelotaArcos.durationInFrames}
          subtitles={TREGUA_P2_SUBTITLES.scene4PelotaArcos}
          transitionIn="zoom"
          kenBurns="in"
          badge={{
            text: "¡Picadito en la nieve! ⚽",
            accentColor: "#15803D",
            top: 430,
            appearAtFrame: 160,
          }}
        />
      </Sequence>

      <Sequence
        from={TREGUA_P2_SCENES.scene5PartidoNieve.from}
        durationInFrames={TREGUA_P2_SCENES.scene5PartidoNieve.durationInFrames}
        name={TREGUA_P2_SCENES.scene5PartidoNieve.id}
      >
        <TreguaP2Stage
          previewImageSrc={TREGUA_P2_SCENES.scene5PartidoNieve.previewImageSrc}
          videoStartSec={TREGUA_P2_SCENES.scene5PartidoNieve.videoStartSec}
          videoEndSec={TREGUA_P2_SCENES.scene5PartidoNieve.videoEndSec}
          durationInFrames={TREGUA_P2_SCENES.scene5PartidoNieve.durationInFrames}
          subtitles={TREGUA_P2_SUBTITLES.scene5PartidoNieve}
          transitionIn="slideLeft"
          kenBurns="out"
        />
      </Sequence>

      <Sequence
        from={TREGUA_P2_SCENES.scene6FinDeLaTregua.from}
        durationInFrames={TREGUA_P2_SCENES.scene6FinDeLaTregua.durationInFrames}
        name={TREGUA_P2_SCENES.scene6FinDeLaTregua.id}
      >
        <TreguaP2Stage
          previewImageSrc={TREGUA_P2_SCENES.scene6FinDeLaTregua.previewImageSrc}
          videoStartSec={TREGUA_P2_SCENES.scene6FinDeLaTregua.videoStartSec}
          videoEndSec={TREGUA_P2_SCENES.scene6FinDeLaTregua.videoEndSec}
          durationInFrames={TREGUA_P2_SCENES.scene6FinDeLaTregua.durationInFrames}
          subtitles={TREGUA_P2_SUBTITLES.scene6FinDeLaTregua}
          transitionIn="zoomOut"
          kenBurns="out"
          snowDensity={18}
          badge={{
            text: "Fin de la tregua...",
            accentColor: "#334155",
            top: 1580,
            appearAtFrame: 170,
          }}
        />
      </Sequence>

      <Sequence
        from={TREGUA_P2_SCENES.scene7PelotaYVela.from}
        durationInFrames={TREGUA_P2_SCENES.scene7PelotaYVela.durationInFrames}
        name={TREGUA_P2_SCENES.scene7PelotaYVela.id}
      >
        <TreguaP2Stage
          previewImageSrc={TREGUA_P2_SCENES.scene7PelotaYVela.previewImageSrc}
          videoStartSec={TREGUA_P2_SCENES.scene7PelotaYVela.videoStartSec}
          videoEndSec={TREGUA_P2_SCENES.scene7PelotaYVela.videoEndSec}
          durationInFrames={TREGUA_P2_SCENES.scene7PelotaYVela.durationInFrames}
          subtitles={TREGUA_P2_SUBTITLES.scene7PelotaYVela}
          transitionIn="cut"
          kenBurns="in"
          snowDensity={22}
        />
      </Sequence>

      <Sequence
        from={TREGUA_P2_SCENES.scene8OutroCTA.from}
        durationInFrames={TREGUA_P2_SCENES.scene8OutroCTA.durationInFrames}
        name={TREGUA_P2_SCENES.scene8OutroCTA.id}
      >
        <Scene8OutroCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
