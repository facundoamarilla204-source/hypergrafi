import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import { MEMORIA_PALETTE, MemoriaStage } from "./components/MemoriaStage";
import { Scene8OutroCTA } from "./scenes/Scene8OutroCTA";
import {
  MEMORIA_VIEJA_CONFIG,
  MEMORIA_VIEJA_SCENES,
  MEMORIA_VIEJA_SUBTITLES,
} from "./script";

export type MemoriaViejaVideoProps = {
  coverFrames?: number;
};

/** Escena 2 overlay: Línea de tiempo "10–30 años" + etiquetas Primer trabajo, Viajes, Amistades */
const TimelineOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tags = [
    { label: "Primer trabajo", at: 155 },
    { label: "Viajes", at: 230 },
    { label: "Amistades", at: 305 },
  ];

  const barWidth = interpolate(frame, [20, 140], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 165,
        left: 60,
        right: 60,
        zIndex: 23,
        pointerEvents: "none",
      }}
    >
      {/* Etiquetas doradas de primeras veces */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 16,
          marginBottom: 24,
          flexWrap: "wrap",
        }}
      >
        {tags.map((t) => {
          const pop = spring({
            frame: Math.max(0, frame - t.at),
            fps,
            config: { damping: 13, stiffness: 250, mass: 0.6 },
          });
          if (frame < t.at) return null;
          return (
            <div
              key={t.label}
              style={{
                backgroundColor: "#FBBF24",
                color: "#0D0A12",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                padding: "10px 24px",
                borderRadius: 999,
                border: "4px solid #0D0A12",
                boxShadow: "0 6px 0 #0D0A12",
                transform: `scale(${interpolate(pop, [0, 1], [0.4, 1])})`,
                opacity: pop,
              }}
            >
              ✨ {t.label}
            </div>
          );
        })}
      </div>

      {/* Barra de línea de tiempo 0 — [10–30 años] — 70+ */}
      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: "5px solid #0D0A12",
          borderRadius: 24,
          padding: "20px 26px",
          boxShadow: "0 10px 0 #0D0A12",
        }}
      >
        <div
          style={{
            height: 22,
            borderRadius: 999,
            backgroundColor: "#334155",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "18%",
              width: `${barWidth * 0.44}%`,
              height: "100%",
              backgroundColor: "#FBBF24",
              boxShadow: "0 0 22px #FBBF24",
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 12,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 28,
            fontWeight: 900,
            color: "#CBD5E1",
          }}
        >
          <span>0</span>
          <span style={{ color: "#FBBF24", fontSize: 34 }}>10–30 AÑOS ★</span>
          <span>70+</span>
        </div>
      </div>
    </div>
  );
};

/** Escena 7 overlay: Etiquetas de la balanza Repetición + Atención vs Rutina distraída */
const BalanceLabelsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.65 },
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 185,
        left: 44,
        right: 44,
        display: "flex",
        justifyContent: "space-between",
        gap: 20,
        zIndex: 23,
        opacity: pop,
        transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          flex: 1,
          backgroundColor: "#FBBF24",
          color: "#0D0A12",
          border: "5px solid #0D0A12",
          borderRadius: 22,
          padding: "16px 20px",
          textAlign: "center",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 32,
          fontWeight: 900,
          boxShadow: "0 8px 0 #0D0A12",
        }}
      >
        Repetición + Atención
      </div>
      <div
        style={{
          flex: 1,
          backgroundColor: "#475569",
          color: "#E2E8F0",
          border: "5px solid #0D0A12",
          borderRadius: 22,
          padding: "16px 20px",
          textAlign: "center",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 32,
          fontWeight: 900,
          boxShadow: "0 8px 0 #0D0A12",
        }}
      >
        Rutina distraída
      </div>
    </div>
  );
};

export const MemoriaViejaVsRecienteVideo: React.FC<MemoriaViejaVideoProps> = ({
  coverFrames = MEMORIA_VIEJA_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, coverFrames);
  const s1 = MEMORIA_VIEJA_SCENES.scene1Hook1980.from;
  const s2 = MEMORIA_VIEJA_SCENES.scene2CurvaReminiscencia.from;
  const s3 = MEMORIA_VIEJA_SCENES.scene3AutopistaNeuronal.from;
  const s4 = MEMORIA_VIEJA_SCENES.scene4MemoriaReciente.from;
  const s5 = MEMORIA_VIEJA_SCENES.scene5ArchivoCerebral.from;
  const s6 = MEMORIA_VIEJA_SCENES.scene6Reconstruccion.from;
  const s7 = MEMORIA_VIEJA_SCENES.scene7BalanzaAtencion.from;
  const s8 = MEMORIA_VIEJA_SCENES.scene8OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: MEMORIA_PALETTE.bgWarm }}>
      {/* Portada embebida opcional al inicio (coverFrames={2}) */}
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="CoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      {/* Contenido principal desplazado exactamente por coverFrames */}
      <Sequence
        from={offset}
        durationInFrames={MEMORIA_VIEJA_CONFIG.totalFrames}
        name="MainVideo"
      >
        <AbsoluteFill>
          {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
          {MEMORIA_VIEJA_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(MEMORIA_VIEJA_CONFIG.voiceover.src)}
              volume={MEMORIA_VIEJA_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* DISEÑO SONORO (Campanilla suave, clic de archivo, zumbido notif, whooshes) */}
          <Sequence from={s1 + 18} durationInFrames={55} name="sfx-campanilla-s1">
            <Audio src={staticFile("sfx/memoria-vieja/campanilla-suave.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s2 - 8} durationInFrames={26} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/memoria-vieja/whoosh-limpio.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s2 + 155} durationInFrames={55} name="sfx-campanilla-s2">
            <Audio src={staticFile("sfx/memoria-vieja/campanilla-suave.wav")} volume={0.2} />
          </Sequence>
          <Sequence from={s3 - 8} durationInFrames={26} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/memoria-vieja/whoosh-limpio.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s4 - 8} durationInFrames={26} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/memoria-vieja/whoosh-limpio.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s4 + 140} durationInFrames={24} name="sfx-zumbido-s4">
            <Audio src={staticFile("sfx/memoria-vieja/zumbido-notif.wav")} volume={0.28} />
          </Sequence>
          <Sequence from={s5 - 8} durationInFrames={26} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/memoria-vieja/whoosh-limpio.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s5 + 30} durationInFrames={16} name="sfx-clic-s5">
            <Audio src={staticFile("sfx/memoria-vieja/clic-archivo.wav")} volume={0.28} />
          </Sequence>
          <Sequence from={s6 - 8} durationInFrames={26} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/memoria-vieja/whoosh-limpio.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s6 + 90} durationInFrames={16} name="sfx-clic-s6">
            <Audio src={staticFile("sfx/memoria-vieja/clic-archivo.wav")} volume={0.3} />
          </Sequence>
          <Sequence from={s7 - 8} durationInFrames={26} name="sfx-whoosh-s7">
            <Audio src={staticFile("sfx/memoria-vieja/whoosh-limpio.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s7 + 20} durationInFrames={55} name="sfx-campanilla-s7">
            <Audio src={staticFile("sfx/memoria-vieja/campanilla-suave.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="unlockChime" from={s8 + 212} volume={0.32} durationInFrames={60} />

          {/* ESCENAS (4110 frames = 68.50s @ 60fps) */}
          <Sequence
            from={MEMORIA_VIEJA_SCENES.scene1Hook1980.from}
            durationInFrames={MEMORIA_VIEJA_SCENES.scene1Hook1980.durationInFrames}
            name={MEMORIA_VIEJA_SCENES.scene1Hook1980.id}
          >
            <MemoriaStage
              videoStartSec={MEMORIA_VIEJA_SCENES.scene1Hook1980.videoStartSec}
              videoEndSec={MEMORIA_VIEJA_SCENES.scene1Hook1980.videoEndSec}
              durationInFrames={MEMORIA_VIEJA_SCENES.scene1Hook1980.durationInFrames}
              subtitles={MEMORIA_VIEJA_SUBTITLES.scene1Hook1980}
              transitionIn="zoom"
              badge={{
                text: "1980 ✨  vs  ¿Qué comí ayer?",
                accentColor: "#FBBF24",
                textColor: "#0D0A12",
                top: 430,
                appearAtFrame: 22,
              }}
            />
          </Sequence>

          <Sequence
            from={MEMORIA_VIEJA_SCENES.scene2CurvaReminiscencia.from}
            durationInFrames={MEMORIA_VIEJA_SCENES.scene2CurvaReminiscencia.durationInFrames}
            name={MEMORIA_VIEJA_SCENES.scene2CurvaReminiscencia.id}
          >
            <MemoriaStage
              videoStartSec={MEMORIA_VIEJA_SCENES.scene2CurvaReminiscencia.videoStartSec}
              videoEndSec={MEMORIA_VIEJA_SCENES.scene2CurvaReminiscencia.videoEndSec}
              durationInFrames={MEMORIA_VIEJA_SCENES.scene2CurvaReminiscencia.durationInFrames}
              subtitles={MEMORIA_VIEJA_SUBTITLES.scene2CurvaReminiscencia}
              transitionIn="slideLeft"
              overlay={<TimelineOverlay />}
            />
          </Sequence>

          <Sequence
            from={MEMORIA_VIEJA_SCENES.scene3AutopistaNeuronal.from}
            durationInFrames={MEMORIA_VIEJA_SCENES.scene3AutopistaNeuronal.durationInFrames}
            name={MEMORIA_VIEJA_SCENES.scene3AutopistaNeuronal.id}
          >
            <MemoriaStage
              videoStartSec={MEMORIA_VIEJA_SCENES.scene3AutopistaNeuronal.videoStartSec}
              videoEndSec={MEMORIA_VIEJA_SCENES.scene3AutopistaNeuronal.videoEndSec}
              durationInFrames={MEMORIA_VIEJA_SCENES.scene3AutopistaNeuronal.durationInFrames}
              subtitles={MEMORIA_VIEJA_SUBTITLES.scene3AutopistaNeuronal}
              transitionIn="zoom"
              badge={{
                text: "Autopistas neuronales ⚡",
                accentColor: "#B45309",
                textColor: "#FFF9F0",
                top: 1580,
                appearAtFrame: 40,
              }}
            />
          </Sequence>

          <Sequence
            from={MEMORIA_VIEJA_SCENES.scene4MemoriaReciente.from}
            durationInFrames={MEMORIA_VIEJA_SCENES.scene4MemoriaReciente.durationInFrames}
            name={MEMORIA_VIEJA_SCENES.scene4MemoriaReciente.id}
          >
            <MemoriaStage
              videoStartSec={MEMORIA_VIEJA_SCENES.scene4MemoriaReciente.videoStartSec}
              videoEndSec={MEMORIA_VIEJA_SCENES.scene4MemoriaReciente.videoEndSec}
              durationInFrames={MEMORIA_VIEJA_SCENES.scene4MemoriaReciente.durationInFrames}
              subtitles={MEMORIA_VIEJA_SUBTITLES.scene4MemoriaReciente}
              transitionIn="slideLeft"
              badge={{
                text: "Memoria reciente",
                accentColor: "#475569",
                textColor: "#F8FAFC",
                top: 430,
                appearAtFrame: 24,
              }}
            />
          </Sequence>

          <Sequence
            from={MEMORIA_VIEJA_SCENES.scene5ArchivoCerebral.from}
            durationInFrames={MEMORIA_VIEJA_SCENES.scene5ArchivoCerebral.durationInFrames}
            name={MEMORIA_VIEJA_SCENES.scene5ArchivoCerebral.id}
          >
            <MemoriaStage
              videoStartSec={MEMORIA_VIEJA_SCENES.scene5ArchivoCerebral.videoStartSec}
              videoEndSec={MEMORIA_VIEJA_SCENES.scene5ArchivoCerebral.videoEndSec}
              durationInFrames={MEMORIA_VIEJA_SCENES.scene5ArchivoCerebral.durationInFrames}
              subtitles={MEMORIA_VIEJA_SUBTITLES.scene5ArchivoCerebral}
              transitionIn="zoomOut"
              badge={{
                text: "Reciente falla primero",
                accentColor: "#991B1B",
                textColor: "#FFF9F0",
                top: 1580,
                appearAtFrame: 60,
              }}
            />
          </Sequence>

          <Sequence
            from={MEMORIA_VIEJA_SCENES.scene6Reconstruccion.from}
            durationInFrames={MEMORIA_VIEJA_SCENES.scene6Reconstruccion.durationInFrames}
            name={MEMORIA_VIEJA_SCENES.scene6Reconstruccion.id}
          >
            <MemoriaStage
              videoStartSec={MEMORIA_VIEJA_SCENES.scene6Reconstruccion.videoStartSec}
              videoEndSec={MEMORIA_VIEJA_SCENES.scene6Reconstruccion.videoEndSec}
              durationInFrames={MEMORIA_VIEJA_SCENES.scene6Reconstruccion.durationInFrames}
              subtitles={MEMORIA_VIEJA_SUBTITLES.scene6Reconstruccion}
              transitionIn="cut"
              badge={{
                text: "✂️ Reconstrucción",
                accentColor: "#D97706",
                textColor: "#FFF9F0",
                top: 1580,
                appearAtFrame: 50,
              }}
            />
          </Sequence>

          <Sequence
            from={MEMORIA_VIEJA_SCENES.scene7BalanzaAtencion.from}
            durationInFrames={MEMORIA_VIEJA_SCENES.scene7BalanzaAtencion.durationInFrames}
            name={MEMORIA_VIEJA_SCENES.scene7BalanzaAtencion.id}
          >
            <MemoriaStage
              videoStartSec={MEMORIA_VIEJA_SCENES.scene7BalanzaAtencion.videoStartSec}
              videoEndSec={MEMORIA_VIEJA_SCENES.scene7BalanzaAtencion.videoEndSec}
              durationInFrames={MEMORIA_VIEJA_SCENES.scene7BalanzaAtencion.durationInFrames}
              subtitles={MEMORIA_VIEJA_SUBTITLES.scene7BalanzaAtencion}
              transitionIn="slideLeft"
              overlay={<BalanceLabelsOverlay />}
            />
          </Sequence>

          <Sequence
            from={MEMORIA_VIEJA_SCENES.scene8OutroCTA.from}
            durationInFrames={MEMORIA_VIEJA_SCENES.scene8OutroCTA.durationInFrames}
            name={MEMORIA_VIEJA_SCENES.scene8OutroCTA.id}
          >
            <Scene8OutroCTA />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
