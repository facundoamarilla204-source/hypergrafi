import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { BRAND_COLORS } from "../../theme/brand";
import { ContinuityWipe } from "../../transitions/ContinuityWipe";
import {
  EPISODE_03_AUDIO,
  EPISODE_03_SUBTITLES,
  SCENE_03_CARD_FRAMES,
  getEpisode03Scenes,
  getEpisode03TotalFrames,
} from "./config";
import { SyncedSubtitles } from "./components/SyncedSubtitles";
import { Scene01Gancho } from "./scenes/Scene01Gancho";
import { Scene02PrecioNoEsTodo } from "./scenes/Scene02PrecioNoEsTodo";
import { Scene03Escrituracion } from "./scenes/Scene03Escrituracion";
import { Scene04Honorarios } from "./scenes/Scene04Honorarios";
import { Scene05QuienPaga } from "./scenes/Scene05QuienPaga";
import { Scene06Planificar } from "./scenes/Scene06Planificar";
import { Scene07Pregunta } from "./scenes/Scene07Pregunta";
import { Scene08Cierre } from "./scenes/Scene08Cierre";

/**
 * PAOLA AVILA PROPIEDADES — VIDEO 03
 * "¿Qué gastos adicionales tenés al comprar una propiedad?"
 * Formato vertical 1080×1920 @ 30fps · 8 escenas modulares · Audio + SFX + Subtítulos sincronizados.
 */
export const GastosAlComprarReel: React.FC = () => {
  const { fps } = useVideoConfig();
  const scenes = getEpisode03Scenes();
  const totalFrames = getEpisode03TotalFrames();
  const [s1, s2, s3, s4, s5, s6, s7, s8] = scenes;

  const sfxVol = EPISODE_03_AUDIO.sfx.volume;

  const houseBuildFrames = [
    s1.from + 4,
    s1.from + 14,
    s1.from + 24,
    s1.from + 34,
    s1.from + 44,
  ];

  const paperSlideFrames = [
    s2.from + 38,
    s3.from + 8,
    s4.from + 28,
    s6.from + 12,
  ];

  const coinClinkFrames = [s2.from + 22, s6.from + 22];

  const cardPopFrames = [
    s1.from + 58,
    s2.from + 54,
    s2.from + 70,
    s3.from + SCENE_03_CARD_FRAMES.escribano,
    s3.from + SCENE_03_CARD_FRAMES.certificados,
    s3.from + SCENE_03_CARD_FRAMES.tasas,
    s3.from + SCENE_03_CARD_FRAMES.impuestos,
    s4.from + 66,
    s5.from + 122,
    s5.from + 156,
    s5.from + 188,
    s6.from + 44,
    s6.from + 66,
  ];

  const whooshFrames = [
    s2.from - 3,
    s3.from - 3,
    s4.from - 3,
    s5.from - 3,
    s6.from - 3,
    s7.from - 3,
    s8.from - 3,
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.ivory }}>
      {/* VOZ EN OFF PRINCIPAL (se activa automáticamente al cargar el archivo de ElevenLabs en config.ts) */}
      {EPISODE_03_AUDIO.voiceoverSrc ? (
        <Audio src={staticFile(EPISODE_03_AUDIO.voiceoverSrc)} volume={1.0} />
      ) : null}

      {/* MÚSICA INSTRUMENTAL MODERNA Y DISCRETA CON FADE-OUT FINAL */}
      <Audio
        src={staticFile(EPISODE_03_AUDIO.musicSrc)}
        loop
        volume={(f) =>
          interpolate(
            f,
            [0, 15, totalFrames - Math.round(1.4 * fps), totalFrames],
            [0, EPISODE_03_AUDIO.musicVolume, EPISODE_03_AUDIO.musicVolume, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          )
        }
      />

      {/* SFX: CONSTRUCCIÓN DE LA CASA 3D */}
      {houseBuildFrames.map((f) => (
        <Sequence
          key={`ep03-build-${f}`}
          from={f}
          durationInFrames={10}
          name="SFX Encastre Casa 3D"
        >
          <Audio
            src={staticFile(EPISODE_03_AUDIO.sfx.houseBuild)}
            volume={sfxVol * 0.72}
          />
        </Sequence>
      ))}

      {/* SFX: ENTRADA Y DESPLIEGUE DE DOCUMENTOS / CARPETA */}
      {paperSlideFrames.map((f) => (
        <Sequence
          key={`ep03-paper-${f}`}
          from={f}
          durationInFrames={16}
          name="SFX Documento"
        >
          <Audio
            src={staticFile(EPISODE_03_AUDIO.sfx.paperSlide)}
            volume={sfxVol * 0.9}
          />
        </Sequence>
      ))}

      {/* SFX: MOVIMIENTO DE MONEDAS 3D */}
      {coinClinkFrames.map((f) => (
        <Sequence
          key={`ep03-coin-${f}`}
          from={f}
          durationInFrames={14}
          name="SFX Monedas"
        >
          <Audio
            src={staticFile(EPISODE_03_AUDIO.sfx.coinClink)}
            volume={sfxVol * 0.65}
          />
        </Sequence>
      ))}

      {/* SFX: APARICIÓN DE TARJETAS Y ETIQUETAS */}
      {cardPopFrames.map((f) => (
        <Sequence
          key={`ep03-pop-${f}`}
          from={f}
          durationInFrames={10}
          name="SFX Tarjeta"
        >
          <Audio
            src={staticFile(EPISODE_03_AUDIO.sfx.cardPop)}
            volume={sfxVol * 0.78}
          />
        </Sequence>
      ))}

      {/* SFX: TRANSICIONES ENTRE ESCENAS */}
      {whooshFrames.map((f) => (
        <Sequence
          key={`ep03-whoosh-${f}`}
          from={f}
          durationInFrames={16}
          name="SFX Transición"
        >
          <Audio
            src={staticFile(EPISODE_03_AUDIO.sfx.whoosh)}
            volume={sfxVol * 0.85}
          />
        </Sequence>
      ))}

      {/* SFX: APARICIÓN DEL LOGOTIPO EN EL CIERRE */}
      <Sequence
        from={s8.from + 6}
        durationInFrames={26}
        name="SFX Logotipo Paola Avila"
      >
        <Audio
          src={staticFile(EPISODE_03_AUDIO.sfx.brandChime)}
          volume={sfxVol * 1.05}
        />
      </Sequence>

      {/* ESCENA 1 — EL GANCHO */}
      <Sequence
        from={s1.from}
        durationInFrames={s1.durationInFrames}
        name="Escena 1 — El Gancho"
      >
        <Scene01Gancho durationInFrames={s1.durationInFrames} />
      </Sequence>

      {/* ESCENA 2 — EL PRECIO NO ES TODO */}
      <Sequence
        from={s2.from}
        durationInFrames={s2.durationInFrames}
        name="Escena 2 — El Precio No Es Todo"
      >
        <Scene02PrecioNoEsTodo durationInFrames={s2.durationInFrames} />
      </Sequence>

      <ContinuityWipe startFrame={s3.from - 4} durationFrames={14} />

      {/* ESCENA 3 — GASTOS DE ESCRITURACIÓN */}
      <Sequence
        from={s3.from}
        durationInFrames={s3.durationInFrames}
        name="Escena 3 — Gastos de Escrituración"
      >
        <Scene03Escrituracion durationInFrames={s3.durationInFrames} />
      </Sequence>

      {/* ESCENA 4 — HONORARIOS INMOBILIARIOS */}
      <Sequence
        from={s4.from}
        durationInFrames={s4.durationInFrames}
        name="Escena 4 — Honorarios Inmobiliarios"
      >
        <Scene04Honorarios durationInFrames={s4.durationInFrames} />
      </Sequence>

      <ContinuityWipe startFrame={s5.from - 4} durationFrames={14} />

      {/* ESCENA 5 — ¿QUIÉN PAGA CADA GASTO? */}
      <Sequence
        from={s5.from}
        durationInFrames={s5.durationInFrames}
        name="Escena 5 — ¿Quién Paga Cada Gasto?"
      >
        <Scene05QuienPaga durationInFrames={s5.durationInFrames} />
      </Sequence>

      {/* ESCENA 6 — PLANIFICAR ANTES DE COMPRAR */}
      <Sequence
        from={s6.from}
        durationInFrames={s6.durationInFrames}
        name="Escena 6 — Planificar Antes de Comprar"
      >
        <Scene06Planificar durationInFrames={s6.durationInFrames} />
      </Sequence>

      {/* ESCENA 7 — PREGUNTA AL ESPECTADOR */}
      <Sequence
        from={s7.from}
        durationInFrames={s7.durationInFrames}
        name="Escena 7 — Pregunta al Espectador"
      >
        <Scene07Pregunta durationInFrames={s7.durationInFrames} />
      </Sequence>

      <ContinuityWipe startFrame={s8.from - 4} durationFrames={14} />

      {/* ESCENA 8 — CIERRE DE MARCA */}
      <Sequence
        from={s8.from}
        durationInFrames={s8.durationInFrames}
        name="Escena 8 — Cierre de Marca"
      >
        <Scene08Cierre durationInFrames={s8.durationInFrames} />
      </Sequence>

      {/* SUBTÍTULOS SINCRONIZADOS (Manrope Bold + palabras clave en rojo, zona segura Reels/TikTok) */}
      <SyncedSubtitles fragments={EPISODE_03_SUBTITLES} />
    </AbsoluteFill>
  );
};
