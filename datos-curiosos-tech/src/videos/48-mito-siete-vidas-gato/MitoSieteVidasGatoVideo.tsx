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
import { GATO_PALETTE, GatoStage } from "./components/GatoStage";
import { Scene8OutroCTA } from "./scenes/Scene8OutroCTA";
import {
  GATO_VIDAS_CONFIG,
  GATO_VIDAS_SCENES,
  GATO_VIDAS_SUBTITLES,
} from "./script";

export type MitoSieteVidasGatoProps = {
  coverFrames?: number;
};

/** Escena 1 overlay: 7 corazones + sello rojo MITO */
const SevenHeartsMythOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampPop = spring({
    frame: Math.max(0, frame - 190),
    fps,
    config: { damping: 11, stiffness: 280, mass: 0.6 },
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 185,
        left: 50,
        right: 50,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 18,
        zIndex: 23,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 14,
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: "5px solid #0D0A12",
          borderRadius: 999,
          padding: "14px 30px",
          boxShadow: "0 8px 0 #0D0A12",
        }}
      >
        {Array.from({ length: 7 }, (_, i) => {
          const appear = spring({
            frame: Math.max(0, frame - (20 + i * 12)),
            fps,
            config: { damping: 12, stiffness: 260, mass: 0.5 },
          });
          return (
            <span
              key={i}
              style={{
                fontSize: 46,
                transform: `scale(${appear})`,
                display: "inline-block",
              }}
            >
              ❤️
            </span>
          );
        })}
      </div>

      {frame >= 190 ? (
        <div
          style={{
            backgroundColor: "#DC2626",
            color: "#FFF9F0",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 54,
            fontWeight: 900,
            padding: "10px 44px",
            borderRadius: 18,
            border: "6px solid #0D0A12",
            boxShadow: "0 9px 0 #0D0A12",
            transform: `scale(${interpolate(stampPop, [0, 1], [1.9, 1])}) rotate(-6deg)`,
            opacity: stampPop,
            letterSpacing: "0.08em",
          }}
        >
          MITO
        </div>
      ) : null}
    </div>
  );
};

/** Escena 5 overlay: Cartel sobrio "Riesgos reales" (Tránsito, Salud, Altura) */
const RealRisksOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = [
    { icon: "🚗", label: "Tránsito", at: 150 },
    { icon: "🩺", label: "Salud", at: 215 },
    { icon: "🏢", label: "Alturas", at: 280 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        bottom: 180,
        left: 52,
        right: 52,
        zIndex: 23,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: "5px solid #DC2626",
          borderRadius: 26,
          padding: "22px 26px",
          boxShadow: "0 12px 28px rgba(0,0,0,0.55)",
        }}
      >
        <div
          style={{
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 36,
            fontWeight: 900,
            color: "#FCA5A5",
            textAlign: "center",
            marginBottom: 18,
            letterSpacing: "0.04em",
          }}
        >
          ⚠️ RIESGOS REALES
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", gap: 14 }}>
          {items.map((it) => {
            const pop = spring({
              frame: Math.max(0, frame - it.at),
              fps,
              config: { damping: 14, stiffness: 240, mass: 0.6 },
            });
            return (
              <div
                key={it.label}
                style={{
                  flex: 1,
                  backgroundColor: "#1E293B",
                  border: "4px solid #0D0A12",
                  borderRadius: 18,
                  padding: "14px 10px",
                  textAlign: "center",
                  transform: `scale(${frame >= it.at ? pop : 0.7})`,
                  opacity: frame >= it.at ? pop : 0.25,
                }}
              >
                <div style={{ fontSize: 44 }}>{it.icon}</div>
                <div
                  style={{
                    fontFamily: BLUEPRINT_FONTS.sans,
                    fontSize: 28,
                    fontWeight: 900,
                    color: "#F8FAFC",
                    marginTop: 6,
                  }}
                >
                  {it.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/** Escena 7 overlay: Contador "1/1" en verde menta */
const OneOfOneOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 12, stiffness: 230, mass: 0.65 },
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 200,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 23,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "#34D399",
          color: "#0D0A12",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 64,
          fontWeight: 900,
          padding: "16px 48px",
          borderRadius: 999,
          border: "6px solid #0D0A12",
          boxShadow: "0 10px 0 #0D0A12, 0 0 36px rgba(52, 211, 153, 0.55)",
          transform: `scale(${interpolate(pop, [0, 1], [0.45, 1])})`,
          opacity: pop,
        }}
      >
        ❤️ 1 / 1 VIDA
      </div>
    </div>
  );
};

export const MitoSieteVidasGatoVideo: React.FC<MitoSieteVidasGatoProps> = ({
  coverFrames = GATO_VIDAS_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, coverFrames);
  const s1 = GATO_VIDAS_SCENES.scene1HookMito.from;
  const s2 = GATO_VIDAS_SCENES.scene2ReflejoAereo.from;
  const s3 = GATO_VIDAS_SCENES.scene3SieteVsNueve.from;
  const s4 = GATO_VIDAS_SCENES.scene4CalleNoche.from;
  const s5 = GATO_VIDAS_SCENES.scene5RiesgosReales.from;
  const s6 = GATO_VIDAS_SCENES.scene6BalconAlto.from;
  const s7 = GATO_VIDAS_SCENES.scene7UnaSolaVida.from;
  const s8 = GATO_VIDAS_SCENES.scene8OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: GATO_PALETTE.bgWarm }}>
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="CoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={GATO_VIDAS_CONFIG.totalFrames}
        name="MainVideo"
      >
        <AbsoluteFill>
          {GATO_VIDAS_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(GATO_VIDAS_CONFIG.voiceover.src)}
              volume={GATO_VIDAS_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* DISEÑO SONORO (Maullido suave, whooshes, campanilla mito, rebote patas) */}
          <Sequence from={s1 + 10} durationInFrames={38} name="sfx-maullido-s1">
            <Audio src={staticFile("sfx/siete-vidas-gato/maullido-suave.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s1 + 190} durationInFrames={42} name="sfx-campanilla-mito">
            <Audio src={staticFile("sfx/siete-vidas-gato/campanilla-mito.wav")} volume={0.28} />
          </Sequence>

          <Sequence from={s2 - 8} durationInFrames={24} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/siete-vidas-gato/whoosh-giro.wav")} volume={0.28} />
          </Sequence>
          <Sequence from={s2 + 295} durationInFrames={18} name="sfx-rebote-s2">
            <Audio src={staticFile("sfx/siete-vidas-gato/rebote-patas.wav")} volume={0.3} />
          </Sequence>

          <Sequence from={s3 - 8} durationInFrames={24} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/siete-vidas-gato/whoosh-giro.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s3 + 30} durationInFrames={42} name="sfx-campanilla-s3">
            <Audio src={staticFile("sfx/siete-vidas-gato/campanilla-mito.wav")} volume={0.2} />
          </Sequence>

          <Sequence from={s4 - 8} durationInFrames={24} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/siete-vidas-gato/whoosh-giro.wav")} volume={0.28} />
          </Sequence>
          <Sequence from={s4 + 260} durationInFrames={18} name="sfx-rebote-s4">
            <Audio src={staticFile("sfx/siete-vidas-gato/rebote-patas.wav")} volume={0.26} />
          </Sequence>

          <Sequence from={s5 - 8} durationInFrames={24} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/siete-vidas-gato/whoosh-giro.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s6 - 8} durationInFrames={24} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/siete-vidas-gato/whoosh-giro.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s7 - 8} durationInFrames={24} name="sfx-whoosh-s7">
            <Audio src={staticFile("sfx/siete-vidas-gato/whoosh-giro.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s7 + 26} durationInFrames={42} name="sfx-campanilla-s7">
            <Audio src={staticFile("sfx/siete-vidas-gato/campanilla-mito.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="unlockChime" from={s8 + 195} volume={0.32} durationInFrames={60} />

          {/* ESCENAS (3710 frames = 61.83s @ 60fps) */}
          <Sequence
            from={GATO_VIDAS_SCENES.scene1HookMito.from}
            durationInFrames={GATO_VIDAS_SCENES.scene1HookMito.durationInFrames}
            name={GATO_VIDAS_SCENES.scene1HookMito.id}
          >
            <GatoStage
              videoStartSec={GATO_VIDAS_SCENES.scene1HookMito.videoStartSec}
              videoEndSec={GATO_VIDAS_SCENES.scene1HookMito.videoEndSec}
              durationInFrames={GATO_VIDAS_SCENES.scene1HookMito.durationInFrames}
              subtitles={GATO_VIDAS_SUBTITLES.scene1HookMito}
              transitionIn="zoom"
              overlay={<SevenHeartsMythOverlay />}
            />
          </Sequence>

          <Sequence
            from={GATO_VIDAS_SCENES.scene2ReflejoAereo.from}
            durationInFrames={GATO_VIDAS_SCENES.scene2ReflejoAereo.durationInFrames}
            name={GATO_VIDAS_SCENES.scene2ReflejoAereo.id}
          >
            <GatoStage
              videoStartSec={GATO_VIDAS_SCENES.scene2ReflejoAereo.videoStartSec}
              videoEndSec={GATO_VIDAS_SCENES.scene2ReflejoAereo.videoEndSec}
              durationInFrames={GATO_VIDAS_SCENES.scene2ReflejoAereo.durationInFrames}
              subtitles={GATO_VIDAS_SUBTITLES.scene2ReflejoAereo}
              transitionIn="slideLeft"
              badge={{
                text: "Reflejo de enderezamiento",
                accentColor: "#FBBF24",
                textColor: "#0D0A12",
                top: 1580,
                appearAtFrame: 60,
              }}
            />
          </Sequence>

          <Sequence
            from={GATO_VIDAS_SCENES.scene3SieteVsNueve.from}
            durationInFrames={GATO_VIDAS_SCENES.scene3SieteVsNueve.durationInFrames}
            name={GATO_VIDAS_SCENES.scene3SieteVsNueve.id}
          >
            <GatoStage
              videoStartSec={GATO_VIDAS_SCENES.scene3SieteVsNueve.videoStartSec}
              videoEndSec={GATO_VIDAS_SCENES.scene3SieteVsNueve.videoEndSec}
              durationInFrames={GATO_VIDAS_SCENES.scene3SieteVsNueve.durationInFrames}
              subtitles={GATO_VIDAS_SUBTITLES.scene3SieteVsNueve}
              transitionIn="zoom"
              badge={{
                text: "7 vidas (ES)  vs  9 vidas (EN)",
                accentColor: "#1E3A8A",
                textColor: "#FFF9F0",
                top: 1580,
                appearAtFrame: 50,
              }}
            />
          </Sequence>

          <Sequence
            from={GATO_VIDAS_SCENES.scene4CalleNoche.from}
            durationInFrames={GATO_VIDAS_SCENES.scene4CalleNoche.durationInFrames}
            name={GATO_VIDAS_SCENES.scene4CalleNoche.id}
          >
            <GatoStage
              videoStartSec={GATO_VIDAS_SCENES.scene4CalleNoche.videoStartSec}
              videoEndSec={GATO_VIDAS_SCENES.scene4CalleNoche.videoEndSec}
              durationInFrames={GATO_VIDAS_SCENES.scene4CalleNoche.durationInFrames}
              subtitles={GATO_VIDAS_SUBTITLES.scene4CalleNoche}
              transitionIn="slideLeft"
            />
          </Sequence>

          <Sequence
            from={GATO_VIDAS_SCENES.scene5RiesgosReales.from}
            durationInFrames={GATO_VIDAS_SCENES.scene5RiesgosReales.durationInFrames}
            name={GATO_VIDAS_SCENES.scene5RiesgosReales.id}
          >
            <GatoStage
              videoStartSec={GATO_VIDAS_SCENES.scene5RiesgosReales.videoStartSec}
              videoEndSec={GATO_VIDAS_SCENES.scene5RiesgosReales.videoEndSec}
              durationInFrames={GATO_VIDAS_SCENES.scene5RiesgosReales.durationInFrames}
              subtitles={GATO_VIDAS_SUBTITLES.scene5RiesgosReales}
              transitionIn="cut"
              overlay={<RealRisksOverlay />}
            />
          </Sequence>

          <Sequence
            from={GATO_VIDAS_SCENES.scene6BalconAlto.from}
            durationInFrames={GATO_VIDAS_SCENES.scene6BalconAlto.durationInFrames}
            name={GATO_VIDAS_SCENES.scene6BalconAlto.id}
          >
            <GatoStage
              videoStartSec={GATO_VIDAS_SCENES.scene6BalconAlto.videoStartSec}
              videoEndSec={GATO_VIDAS_SCENES.scene6BalconAlto.videoEndSec}
              durationInFrames={GATO_VIDAS_SCENES.scene6BalconAlto.durationInFrames}
              subtitles={GATO_VIDAS_SUBTITLES.scene6BalconAlto}
              transitionIn="zoomOut"
              badge={{
                text: "⚠️ No es invencible",
                accentColor: "#B91C1C",
                textColor: "#FFF9F0",
                top: 1580,
                appearAtFrame: 45,
              }}
            />
          </Sequence>

          <Sequence
            from={GATO_VIDAS_SCENES.scene7UnaSolaVida.from}
            durationInFrames={GATO_VIDAS_SCENES.scene7UnaSolaVida.durationInFrames}
            name={GATO_VIDAS_SCENES.scene7UnaSolaVida.id}
          >
            <GatoStage
              videoStartSec={GATO_VIDAS_SCENES.scene7UnaSolaVida.videoStartSec}
              videoEndSec={GATO_VIDAS_SCENES.scene7UnaSolaVida.videoEndSec}
              durationInFrames={GATO_VIDAS_SCENES.scene7UnaSolaVida.durationInFrames}
              subtitles={GATO_VIDAS_SUBTITLES.scene7UnaSolaVida}
              transitionIn="zoom"
              overlay={<OneOfOneOverlay />}
            />
          </Sequence>

          <Sequence
            from={GATO_VIDAS_SCENES.scene8OutroCTA.from}
            durationInFrames={GATO_VIDAS_SCENES.scene8OutroCTA.durationInFrames}
            name={GATO_VIDAS_SCENES.scene8OutroCTA.id}
          >
            <Scene8OutroCTA />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
