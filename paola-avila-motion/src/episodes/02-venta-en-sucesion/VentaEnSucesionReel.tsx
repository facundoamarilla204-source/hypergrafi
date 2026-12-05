import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_COLORS, FONT_BODY } from "../../theme/brand";
import {
  CONTINUITY_EASE,
  EDITORIAL_EASE,
  cameraDrift,
  fadeSlideUp,
} from "../../animations/motion";
import { ArchitecturalFrame } from "../../components/ArchitecturalFrame";
import { EditorialHeader } from "../../components/EditorialTypography";
import { IntegratedSubtitle } from "../../components/IntegratedSubtitle";
import { BrandOutro } from "../../components/BrandOutro";
import { ContinuityWipe } from "../../transitions/ContinuityWipe";
import {
  EPISODE_02_AUDIO,
  EPISODE_02_OVERLAP_FRAMES,
  getEpisode02SegmentTiming,
} from "./config";
import {
  DeclaratoriaDocumentGraphic,
  DocumentationAuditGraphic,
  InheritedHouseHeroGraphic,
  InheritedPropertyRoadmapGraphic,
  MythTimelineMorphGraphic,
  SuccessionDeskKeysGraphic,
  TractoAbreviadoFlowGraphic,
} from "./illustrations";

const useSceneTransition = (
  from: number,
  duration: number,
  isFirst = false,
  isLast = false
) => {
  const frame = useCurrentFrame();
  const local = frame - from;

  const enterOpacity = isFirst
    ? 1
    : interpolate(local, [0, EPISODE_02_OVERLAP_FRAMES], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EDITORIAL_EASE,
      });

  const exitOpacity = isLast
    ? 1
    : interpolate(
        local,
        [duration - EPISODE_02_OVERLAP_FRAMES, duration],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: CONTINUITY_EASE,
        }
      );

  const translateY = isFirst
    ? 0
    : interpolate(local, [0, 14], [26, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EDITORIAL_EASE,
      });

  return {
    opacity: Math.min(enterOpacity, exitOpacity),
    translateY,
  };
};

export const VentaEnSucesionReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const segments = getEpisode02SegmentTiming();

  const [s1, s2, s3, s4, s5, s6, s7, s8] = segments;

  const t1 = useSceneTransition(s1.from, s1.durationInFrames, true, false);
  const t2 = useSceneTransition(s2.from, s2.durationInFrames);
  const t3 = useSceneTransition(s3.from, s3.durationInFrames);
  const t4 = useSceneTransition(s4.from, s4.durationInFrames);
  const t5 = useSceneTransition(s5.from, s5.durationInFrames);
  const t6 = useSceneTransition(s6.from, s6.durationInFrames);
  const t7 = useSceneTransition(s7.from, s7.durationInFrames);
  const t8 = useSceneTransition(s8.from, s8.durationInFrames, false, true);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.ivory }}>
      {/* VOZ EN OFF (ElevenLabs - se activa automaticamente cuando voiceoverSrc tiene ruta) */}
      {EPISODE_02_AUDIO.voiceoverSrc ? (
        <Audio src={staticFile(EPISODE_02_AUDIO.voiceoverSrc)} />
      ) : null}

      {/* MUSICA INSTRUMENTAL DE FONDO (-26 dB) */}
      {EPISODE_02_AUDIO.musicSrc && (
        <Audio
          src={staticFile(EPISODE_02_AUDIO.musicSrc)}
          volume={EPISODE_02_AUDIO.musicVolume}
          loop
        />
      )}

      {/* MICRO-SFX SINCRONIZADOS CON HITOS VISUALES */}
      {[
        s1.from + 14,
        s1.from + 38,
        s2.from + 12,
        s2.from + 24,
        s3.from + 12,
        s3.from + 28,
        s4.from + 40,
        s4.from + 74,
        s5.from + 14,
        s6.from + 16,
        s6.from + 34,
        s6.from + 52,
        s7.from + 14,
        s7.from + 26,
        s7.from + 38,
      ].map((tickFrame) => (
        <Sequence
          key={`ep02-tick-${tickFrame}`}
          from={tickFrame}
          durationInFrames={12}
        >
          <Audio
            src={staticFile(EPISODE_02_AUDIO.sfx.tick)}
            volume={EPISODE_02_AUDIO.sfx.volume}
          />
        </Sequence>
      ))}

      {[
        s2.from,
        s3.from,
        s3.from + 50,
        s4.from - 4,
        s5.from - 4,
        s5.from + 42,
        s6.from,
        s7.from,
        s8.from - 4,
      ].map((wFrame) => (
        <Sequence
          key={`ep02-whoosh-${wFrame}`}
          from={wFrame}
          durationInFrames={16}
        >
          <Audio
            src={staticFile(EPISODE_02_AUDIO.sfx.whoosh)}
            volume={EPISODE_02_AUDIO.sfx.volume}
          />
        </Sequence>
      ))}

      {[s4.from + 64, s5.from + 96, s8.from + 4].map((sealFrame) => (
        <Sequence
          key={`ep02-seal-${sealFrame}`}
          from={sealFrame}
          durationInFrames={20}
        >
          <Audio
            src={staticFile(EPISODE_02_AUDIO.sfx.seal)}
            volume={EPISODE_02_AUDIO.sfx.volume}
          />
        </Sequence>
      ))}

      {/* ESCENA 01: GANCHO INICIAL (0.0s - 5.0s) - Fondo limpio Marfil */}
      <Sequence from={s1.from} durationInFrames={s1.durationInFrames}>
        <ArchitecturalFrame
          tone="ivory"
          watermark="bottom-right"
          watermarkOpacity={0.05}
          watermarkTransform={cameraDrift(
            frame - s1.from,
            s1.durationInFrames
          )}
          opacity={t1.opacity}
          translateY={t1.translateY}
        >
          <EditorialHeader
            tag="Educación Inmobiliaria"
            category="Sucesiones"
          />

          <div
            style={{
              ...fadeSlideUp(frame - s1.from, fps, 4, 24),
              fontFamily: FONT_BODY,
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              color: BRAND_COLORS.graphite,
            }}
          >
            ¿HEREDASTE UNA{" "}
            <span style={{ color: BRAND_COLORS.red }}>CASA</span>?
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <InheritedHouseHeroGraphic startFrame={4} />
          </div>

          <IntegratedSubtitle delayFrames={12} showConnector={false}>
            ¿Heredaste una{" "}
            <span style={{ color: BRAND_COLORS.red }}>casa</span> y querés{" "}
            <span style={{ color: BRAND_COLORS.red }}>venderla</span>?
          </IntegratedSubtitle>
        </ArchitecturalFrame>
      </Sequence>

      {/* ESCENA 02: EL PROBLEMA (5.0s - 9.0s) - Fondo limpio Blanco */}
      <Sequence from={s2.from} durationInFrames={s2.durationInFrames}>
        <ArchitecturalFrame
          tone="white"
          watermark="bottom-right"
          watermarkOpacity={0.05}
          watermarkTransform={cameraDrift(
            frame - s2.from,
            s2.durationInFrames
          )}
          opacity={t2.opacity}
          translateY={t2.translateY}
        >
          <EditorialHeader tag="01 · El problema" category="Expediente" />

          <div
            style={{
              ...fadeSlideUp(frame - s2.from, fps, 4, 22),
              fontFamily: FONT_BODY,
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: BRAND_COLORS.graphite,
            }}
          >
            Todavía está en{" "}
            <span style={{ color: BRAND_COLORS.red }}>sucesión</span>: ¿se
            puede vender?
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <SuccessionDeskKeysGraphic startFrame={4} />
          </div>

          <IntegratedSubtitle delayFrames={10} showConnector={false}>
            ...pero <span style={{ color: BRAND_COLORS.red }}>todavía</span>{" "}
            está en <span style={{ color: BRAND_COLORS.red }}>sucesión</span>?
          </IntegratedSubtitle>
        </ArchitecturalFrame>
      </Sequence>

      {/* ESCENA 03: ROMPER EL MITO (9.0s - 13.5s) - Fondo limpio Marfil */}
      <Sequence from={s3.from} durationInFrames={s3.durationInFrames}>
        <ArchitecturalFrame
          tone="ivory"
          watermark="bottom-right"
          watermarkOpacity={0.05}
          watermarkTransform={cameraDrift(
            frame - s3.from,
            s3.durationInFrames
          )}
          opacity={t3.opacity}
          translateY={t3.translateY}
        >
          <EditorialHeader tag="02 · Romper el mito" category="Sucesiones" />

          <div
            style={{
              ...fadeSlideUp(frame - s3.from, fps, 4, 22),
              fontFamily: FONT_BODY,
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: BRAND_COLORS.graphite,
            }}
          >
            ¿Hay que esperar a que{" "}
            <span style={{ color: BRAND_COLORS.red }}>termine todo</span>?
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <MythTimelineMorphGraphic startFrame={4} />
          </div>

          <IntegratedSubtitle delayFrames={10} showConnector={false}>
            Muchos creen que hay que{" "}
            <span style={{ color: BRAND_COLORS.red }}>esperar</span>, pero{" "}
            <span style={{ color: BRAND_COLORS.red }}>no siempre es así</span>
          </IntegratedSubtitle>
        </ArchitecturalFrame>
      </Sequence>

      <ContinuityWipe startFrame={s4.from - 4} durationFrames={14} />

      {/* ESCENA 04: DECLARATORIA DE HEREDEROS (13.5s - 19.5s) - Fondo limpio Blanco */}
      <Sequence from={s4.from} durationInFrames={s4.durationInFrames}>
        <ArchitecturalFrame
          tone="white"
          watermark="bottom-right"
          watermarkOpacity={0.05}
          watermarkTransform={cameraDrift(
            frame - s4.from,
            s4.durationInFrames
          )}
          opacity={t4.opacity}
          translateY={t4.translateY}
        >
          <EditorialHeader tag="03 · El hito legal" category="Declaratoria" />

          <div
            style={{
              ...fadeSlideUp(frame - s4.from, fps, 4, 22),
              fontFamily: FONT_BODY,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: BRAND_COLORS.graphite,
            }}
          >
            El paso que habilita la{" "}
            <span style={{ color: BRAND_COLORS.red }}>venta</span>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <DeclaratoriaDocumentGraphic startFrame={6} />
          </div>

          <IntegratedSubtitle delayFrames={12} showConnector={false}>
            Con la{" "}
            <span style={{ color: BRAND_COLORS.red }}>
              declaratoria de herederos
            </span>{" "}
            y requisitos legales, podés{" "}
            <span style={{ color: BRAND_COLORS.red }}>avanzar</span>
          </IntegratedSubtitle>
        </ArchitecturalFrame>
      </Sequence>

      <ContinuityWipe startFrame={s5.from - 4} durationFrames={14} />

      {/* ESCENA 05: TRACTO ABREVIADO (19.5s - 26.5s) - Fondo limpio Marfil */}
      <Sequence from={s5.from} durationInFrames={s5.durationInFrames}>
        <ArchitecturalFrame
          tone="ivory"
          watermark="bottom-right"
          watermarkOpacity={0.05}
          watermarkTransform={cameraDrift(
            frame - s5.from,
            s5.durationInFrames
          )}
          opacity={t5.opacity}
          translateY={t5.translateY}
        >
          <EditorialHeader
            tag="04 · Procedimiento ágil"
            category="Transferencia"
          />

          <div style={{ display: "flex", justifyContent: "center" }}>
            <TractoAbreviadoFlowGraphic startFrame={6} />
          </div>

          <IntegratedSubtitle delayFrames={12} showConnector={false}>
            Por{" "}
            <span style={{ color: BRAND_COLORS.red }}>tracto abreviado</span>{" "}
            pasa directo al{" "}
            <span style={{ color: BRAND_COLORS.red }}>comprador</span>, sin
            inscribirla antes
          </IntegratedSubtitle>
        </ArchitecturalFrame>
      </Sequence>

      {/* ESCENA 06: REVISION DE DOCUMENTACION (26.5s - 31.5s) - Fondo limpio Blanco */}
      <Sequence from={s6.from} durationInFrames={s6.durationInFrames}>
        <ArchitecturalFrame
          tone="white"
          watermark="bottom-right"
          watermarkOpacity={0.05}
          watermarkTransform={cameraDrift(
            frame - s6.from,
            s6.durationInFrames
          )}
          opacity={t6.opacity}
          translateY={t6.translateY}
        >
          <EditorialHeader
            tag="05 · Antes de avanzar"
            category="Verificación"
          />

          <div
            style={{
              ...fadeSlideUp(frame - s6.from, fps, 4, 22),
              fontFamily: FONT_BODY,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: BRAND_COLORS.graphite,
            }}
          >
            Revisar la{" "}
            <span style={{ color: BRAND_COLORS.red }}>documentación</span> y el
            expediente
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <DocumentationAuditGraphic startFrame={4} />
          </div>

          <IntegratedSubtitle delayFrames={10} showConnector={false}>
            Es clave revisar la{" "}
            <span style={{ color: BRAND_COLORS.red }}>documentación</span> y el{" "}
            <span style={{ color: BRAND_COLORS.red }}>
              estado de la sucesión
            </span>
          </IntegratedSubtitle>
        </ArchitecturalFrame>
      </Sequence>

      {/* ESCENA 07: PREGUNTA AL ESPECTADOR (31.5s - 35.0s) - Fondo limpio Marfil */}
      <Sequence from={s7.from} durationInFrames={s7.durationInFrames}>
        <ArchitecturalFrame
          tone="ivory"
          watermark="bottom-right"
          watermarkOpacity={0.055}
          watermarkTransform={cameraDrift(
            frame - s7.from,
            s7.durationInFrames
          )}
          opacity={t7.opacity}
          translateY={t7.translateY}
        >
          <EditorialHeader tag="06 · Asesoramiento" category="Consulta" />

          <div
            style={{
              ...fadeSlideUp(frame - s7.from, fps, 4, 22),
              fontFamily: FONT_BODY,
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              color: BRAND_COLORS.graphite,
            }}
          >
            ¿TENÉS UNA{" "}
            <span style={{ color: BRAND_COLORS.red }}>
              PROPIEDAD HEREDADA
            </span>
            ?
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <InheritedPropertyRoadmapGraphic startFrame={4} />
          </div>

          <IntegratedSubtitle delayFrames={8} showConnector={false}>
            ¿Tenés una{" "}
            <span style={{ color: BRAND_COLORS.red }}>propiedad heredada</span>{" "}
            y no sabés por dónde{" "}
            <span style={{ color: BRAND_COLORS.red }}>empezar</span>?
          </IntegratedSubtitle>
        </ArchitecturalFrame>
      </Sequence>

      <ContinuityWipe startFrame={s8.from - 4} durationFrames={14} />

      {/* ESCENA 08: CIERRE DE MARCA (35.0s - 39.0s) */}
      <Sequence from={s8.from} durationInFrames={s8.durationInFrames}>
        <AbsoluteFill style={{ opacity: t8.opacity }}>
          <BrandOutro
            headline="¿TENÉS DUDAS? CONSULTANOS."
            tagline="Dejanos tu consulta. En Paola Ávila Propiedades te orientamos."
            subTagline="Asesoramiento Inmobiliario Integral"
          />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
