import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  COLORS,
  EASE_EDITORIAL,
  FONT_BODY,
  FONT_DISPLAY,
  SAFE_ZONES,
  SafeAreaGuide,
  TOKENS,
  useLocalBrandFonts,
} from "../../design-system/tokens";
import {
  KaraokeCaptions,
  KineticTitle,
} from "../../design-system/components/TypographyAndCaptions";
import {
  BrandSignature,
  SceneTransition,
} from "../../design-system/components/MockupsAndBrand";
import {
  VIDEO_03_AUDIO,
  VIDEO_03_CAPTIONS,
  getVideo03Timing,
  getVideo03TotalFrames,
} from "./config";
import {
  ConversionJourneyFlow,
  HookLaptopShowcase,
  ProblemDiagnosticLaptop,
  ResponsiveShowcaseCluster,
  WebsiteTransformationLaptop,
} from "./components/WebsiteMockups";

/**
 * Fondo Light Mode limpio de Playcomun con textura sutil de puntos y brillo lavanda.
 */
const PlaycomunBackdrop: React.FC<{ tone?: "white" | "lavender" }> = ({
  tone = "white",
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: tone === "lavender" ? COLORS.surface : COLORS.background,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -120,
          width: 760,
          height: 760,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(167,139,250,0.17) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -140,
          left: -140,
          width: 740,
          height: 740,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(124,58,237,0.12) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.34 }}
      >
        <defs>
          <pattern id="pc-v3-dots" width="44" height="44" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill={COLORS.border} />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#pc-v3-dots)" />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Encabezado superior discreto dentro de la zona segura con logo oficial de Playcomun y etiqueta de escena.
 */
const SceneHeader: React.FC<{ step: string; label: string }> = ({ step, label }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        opacity,
      }}
    >
      <Img
        src={staticFile("logos/logo.png")}
        style={{ height: 50, width: "auto" }}
      />
      <div
        style={{
          padding: "9px 22px",
          borderRadius: 999,
          backgroundColor: COLORS.surface,
          border: `1.5px solid ${COLORS.border}`,
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 22,
            fontWeight: 800,
            color: COLORS.primary,
          }}
        >
          {step}
        </span>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 22,
            fontWeight: 600,
            color: COLORS.text,
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};

/**
 * Escena 6 — Cierre de Marca (34s – 44s, 300 frames)
 * Dos tiempos narrativos limpios con protagonismo del violeta institucional #7C3AED:
 * - Fase 1 (frames 0..135): "No se trata solamente de tener una web bonita" + "Se trata de tener una web que trabaje para tu negocio"
 * - Fase 2 (frames 130..300): Logo oficial Playcomun + "En Playcomun combinamos diseño y desarrollo para crear experiencias digitales que generan resultados"
 */
const BrandOutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sincronizado con voiceover.mp3 (escena 6: 27.00s – 41.20s, 426 frames):
  // Fase 1 ("Porque no se trata..." + "Se trata de tener una web que trabaje..."): frames 0..195 (27.0s – 33.5s)
  // Fase 2 ("En Playcomun combinamos diseño y desarrollo..."): desde frame 192 (33.4s) hasta el cierre
  const phase1Opacity = interpolate(frame, [186, 200], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phase2Opacity = interpolate(frame, [194, 212], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  const secondarySpring = spring({
    frame: Math.max(0, frame - 98),
    fps,
    config: TOKENS.motion.spring.snappy,
  });

  const lineScale = interpolate(frame, [206, 230], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  const taglineSpring = spring({
    frame: Math.max(0, frame - 216),
    fps,
    config: TOKENS.motion.spring.smooth,
  });

  const ctaSpring = spring({
    frame: Math.max(0, frame - 310),
    fps,
    config: TOKENS.motion.spring.pop,
  });

  return (
    <AbsoluteFill>
      <PlaycomunBackdrop tone="white" />

      {/* FASE 1: Contraste final de mensaje */}
      {frame < 204 && (
        <AbsoluteFill
          style={{
            paddingTop: SAFE_ZONES.top,
            paddingBottom: SAFE_ZONES.bottom,
            paddingLeft: SAFE_ZONES.left,
            paddingRight: SAFE_ZONES.right,
            justifyContent: "center",
            alignItems: "center",
            gap: 38,
            opacity: phase1Opacity,
          }}
        >
          <div
            style={{
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.border}`,
              fontFamily: FONT_BODY,
              fontSize: 25,
              fontWeight: 600,
              color: COLORS.primary,
            }}
          >
            Diseño + Desarrollo con criterio
          </div>

          <KineticTitle
            text="No se trata solamente de tener una web bonita"
            highlightWords={["solamente"]}
            level="title"
            align="center"
            fontSize={66}
            maxWidth={860}
            delayFrames={4}
            color="#4B5563"
            highlightColor={COLORS.text}
          />

          <div
            style={{
              width: 120,
              height: 5,
              borderRadius: 99,
              backgroundColor: COLORS.primary,
              opacity: secondarySpring,
            }}
          />

          <div
            style={{
              opacity: secondarySpring,
              transform: `translateY(${interpolate(secondarySpring, [0, 1], [28, 0])}px)`,
              textAlign: "center",
              maxWidth: 880,
              fontFamily: FONT_DISPLAY,
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.08,
              color: COLORS.text,
            }}
          >
            Se trata de tener una web que{" "}
            <span style={{ color: COLORS.primary }}>trabaje para tu negocio</span>
          </div>
        </AbsoluteFill>
      )}

      {/* FASE 2: Cierre institucional Playcomun con violeta protagonista */}
      {frame >= 190 && (
        <AbsoluteFill
          style={{
            paddingTop: SAFE_ZONES.top,
            paddingBottom: SAFE_ZONES.bottom,
            paddingLeft: SAFE_ZONES.left,
            paddingRight: SAFE_ZONES.right,
            justifyContent: "center",
            alignItems: "center",
            gap: 36,
            opacity: phase2Opacity,
          }}
        >
          {/* Halo violeta institucional */}
          <div
            style={{
              position: "absolute",
              width: 780,
              height: 780,
              borderRadius: 999,
              background:
                "radial-gradient(circle, rgba(124,58,237,0.16) 0%, rgba(245,243,255,0.6) 45%, rgba(255,255,255,0) 72%)",
              pointerEvents: "none",
            }}
          />

          {/* Logo oficial de Playcomun */}
          <BrandSignature variant="logo" scale={1.12} delayFrames={196} />

          {/* Barra divisoria violeta */}
          <div
            style={{
              width: 160,
              height: 6,
              borderRadius: 99,
              backgroundColor: COLORS.primary,
              transform: `scaleX(${lineScale})`,
            }}
          />

          {/* Mensaje de cierre */}
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 40,
              fontWeight: 600,
              lineHeight: 1.34,
              color: COLORS.text,
              textAlign: "center",
              maxWidth: 840,
              opacity: taglineSpring,
              transform: `translateY(${interpolate(taglineSpring, [0, 1], [22, 0])}px)`,
            }}
          >
            En <span style={{ color: COLORS.primary, fontWeight: 700 }}>Playcomun</span>{" "}
            combinamos diseño y desarrollo para crear experiencias digitales que{" "}
            <span style={{ color: COLORS.primary, fontWeight: 700 }}>generan resultados</span>.
          </div>

          {/* Pastilla violeta institucional de cierre */}
          <div
            style={{
              marginTop: 10,
              padding: "20px 44px",
              borderRadius: 999,
              backgroundColor: COLORS.primary,
              color: "#FFFFFF",
              fontFamily: FONT_DISPLAY,
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: "0.01em",
              boxShadow: "0 18px 40px rgba(124, 58, 237, 0.34)",
              opacity: ctaSpring,
              transform: `scale(${interpolate(ctaSpring, [0, 1], [0.88, 1])})`,
            }}
          >
            playcomun.com
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/**
 * Capa de musica de fondo con fade-in y fade-out suaves (y bucle continuo si la pieza supera 40s).
 */
const BackgroundMusicTrack: React.FC<{ totalFrames: number }> = ({ totalFrames }) => {
  const frame = useCurrentFrame();
  const baseVol = VIDEO_03_AUDIO.musicVolume;
  const vol = interpolate(
    frame,
    [0, 24, totalFrames - 45, totalFrames],
    [0, baseVol, baseVol, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <Audio
      src={staticFile(VIDEO_03_AUDIO.musicSrc)}
      volume={vol}
      loop
    />
  );
};

// ============================================================================
// COMPOSICION PRINCIPAL: PC-20261130-DAILY-003
// "Tu página web no debería ser solamente bonita" (1080x1920 @ 30 FPS)
// ============================================================================
export const TuWebNoDeberiaSerBonitaReel: React.FC = () => {
  useLocalBrandFonts();
  const timings = getVideo03Timing();
  const totalFrames = getVideo03TotalFrames();
  const [s1, s2, s3, s4, s5, s6] = timings;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      {/* MUSICA DE FONDO EDITORIAL */}
      <BackgroundMusicTrack totalFrames={totalFrames} />

      {/* VOZ EN OFF MANUAL DE ELEVENLABS (se activa al configurar VIDEO_03_AUDIO.voiceoverSrc) */}
      {VIDEO_03_AUDIO.voiceoverSrc && (
        <Audio src={staticFile(VIDEO_03_AUDIO.voiceoverSrc)} volume={1} />
      )}

      {/* SFX DE TRANSICIONES Y MICROINTERACCIONES */}
      <Sequence from={s1.from + 4} durationInFrames={30}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.impact)} volume={VIDEO_03_AUDIO.sfx.volume} />
      </Sequence>
      <Sequence from={s2.from} durationInFrames={30}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.whoosh)} volume={VIDEO_03_AUDIO.sfx.volume} />
      </Sequence>
      <Sequence from={s2.from + 28} durationInFrames={20}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.pop)} volume={0.1} />
      </Sequence>
      <Sequence from={s2.from + 86} durationInFrames={20}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.pop)} volume={0.1} />
      </Sequence>
      <Sequence from={s3.from} durationInFrames={30}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.whoosh)} volume={VIDEO_03_AUDIO.sfx.volume} />
      </Sequence>
      <Sequence from={s3.from + 28} durationInFrames={35}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.chime)} volume={0.12} />
      </Sequence>
      <Sequence from={s4.from} durationInFrames={30}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.whoosh)} volume={VIDEO_03_AUDIO.sfx.volume} />
      </Sequence>
      <Sequence from={s4.from + 54} durationInFrames={18}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.click)} volume={0.14} />
      </Sequence>
      <Sequence from={s5.from} durationInFrames={30}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.whoosh)} volume={VIDEO_03_AUDIO.sfx.volume} />
      </Sequence>
      <Sequence from={s5.from + 16} durationInFrames={18}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.click)} volume={0.14} />
      </Sequence>
      <Sequence from={s5.from + 44} durationInFrames={18}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.click)} volume={0.16} />
      </Sequence>
      <Sequence from={s5.from + 76} durationInFrames={30}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.notification)} volume={0.14} />
      </Sequence>
      <Sequence from={s6.from} durationInFrames={30}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.whoosh)} volume={VIDEO_03_AUDIO.sfx.volume} />
      </Sequence>
      <Sequence from={s6.from + 196} durationInFrames={40}>
        <Audio src={staticFile(VIDEO_03_AUDIO.sfx.chime)} volume={0.14} />
      </Sequence>

      {/* ==================================================================== */}
      {/* ESCENA 1 — HOOK (0–5 segundos)                                       */}
      {/* ==================================================================== */}
      <Sequence from={s1.from} durationInFrames={s1.durationInFrames}>
        <PlaycomunBackdrop tone="white" />
        <AbsoluteFill
          style={{
            paddingTop: SAFE_ZONES.top,
            paddingBottom: SAFE_ZONES.bottom,
            paddingLeft: SAFE_ZONES.left,
            paddingRight: SAFE_ZONES.right,
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <SceneHeader step="01" label="Diseño Web" />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              marginTop: 8,
            }}
          >
            <KineticTitle
              text="TU PÁGINA WEB NO DEBERÍA SER SOLAMENTE BONITA"
              highlightWords={["SOLAMENTE", "BONITA"]}
              level="hook"
              align="center"
              fontSize={78}
              maxWidth={890}
              staggerFrames={2}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
            <HookLaptopShowcase delayFrames={14} />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ==================================================================== */}
      {/* ESCENA 2 — EL PROBLEMA (5–11 segundos)                               */}
      {/* ==================================================================== */}
      <Sequence from={s2.from} durationInFrames={s2.durationInFrames}>
        <SceneTransition variant="slide" durationFrames={14}>
          <PlaycomunBackdrop tone="lavender" />
          <AbsoluteFill
            style={{
              paddingTop: SAFE_ZONES.top,
              paddingBottom: SAFE_ZONES.bottom,
              paddingLeft: SAFE_ZONES.left,
              paddingRight: SAFE_ZONES.right,
              justifyContent: "space-between",
            }}
          >
            <SceneHeader step="02" label="El Problema" />

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <KineticTitle
                text="Puede verse increíble, pero... ¿consigue resultados?"
                highlightWords={["¿consigue", "resultados?"]}
                level="title"
                fontSize={68}
                maxWidth={880}
                delayFrames={4}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <ProblemDiagnosticLaptop />
            </div>
          </AbsoluteFill>
        </SceneTransition>
      </Sequence>

      {/* ==================================================================== */}
      {/* ESCENA 3 — COMUNICACIÓN Y CONFIANZA (11–18 segundos)                 */}
      {/* ==================================================================== */}
      <Sequence from={s3.from} durationInFrames={s3.durationInFrames}>
        <SceneTransition variant="zoom" durationFrames={14}>
          <PlaycomunBackdrop tone="white" />
          <AbsoluteFill
            style={{
              paddingTop: SAFE_ZONES.top,
              paddingBottom: SAFE_ZONES.bottom,
              paddingLeft: SAFE_ZONES.left,
              paddingRight: SAFE_ZONES.right,
              justifyContent: "space-between",
            }}
          >
            <SceneHeader step="03" label="Comunicación & Confianza" />

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <KineticTitle
                text="Tiene que comunicar y transmitir confianza"
                highlightWords={["comunicar", "confianza"]}
                level="title"
                fontSize={68}
                maxWidth={880}
                delayFrames={4}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <WebsiteTransformationLaptop />
            </div>
          </AbsoluteFill>
        </SceneTransition>
      </Sequence>

      {/* ==================================================================== */}
      {/* ESCENA 4 — EXPERIENCIA DE USUARIO (18–26 segundos)                   */}
      {/* ==================================================================== */}
      <Sequence from={s4.from} durationInFrames={s4.durationInFrames}>
        <SceneTransition variant="slide" durationFrames={14}>
          <PlaycomunBackdrop tone="lavender" />
          <AbsoluteFill
            style={{
              paddingTop: SAFE_ZONES.top,
              paddingBottom: SAFE_ZONES.bottom,
              paddingLeft: SAFE_ZONES.left,
              paddingRight: SAFE_ZONES.right,
              justifyContent: "space-between",
            }}
          >
            <SceneHeader step="04" label="Experiencia de Usuario" />

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <KineticTitle
                text="Tiene que ser fácil de usar"
                highlightWords={["fácil", "de", "usar"]}
                level="title"
                fontSize={72}
                maxWidth={880}
                delayFrames={4}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <ResponsiveShowcaseCluster />
            </div>
          </AbsoluteFill>
        </SceneTransition>
      </Sequence>

      {/* ==================================================================== */}
      {/* ESCENA 5 — CONVERSIÓN (26–34 segundos)                               */}
      {/* ==================================================================== */}
      <Sequence from={s5.from} durationInFrames={s5.durationInFrames}>
        <SceneTransition variant="zoom" durationFrames={14}>
          <PlaycomunBackdrop tone="white" />
          <AbsoluteFill
            style={{
              paddingTop: SAFE_ZONES.top,
              paddingBottom: SAFE_ZONES.bottom,
              paddingLeft: SAFE_ZONES.left,
              paddingRight: SAFE_ZONES.right,
              justifyContent: "space-between",
            }}
          >
            <SceneHeader step="05" label="Conversión" />

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <KineticTitle
                text="Tiene que ayudar a conseguir resultados"
                highlightWords={["conseguir", "resultados"]}
                level="title"
                fontSize={68}
                maxWidth={880}
                delayFrames={4}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <ConversionJourneyFlow />
            </div>
          </AbsoluteFill>
        </SceneTransition>
      </Sequence>

      {/* ==================================================================== */}
      {/* ESCENA 6 — CIERRE DE MARCA (34–44 segundos)                          */}
      {/* ==================================================================== */}
      <Sequence from={s6.from} durationInFrames={s6.durationInFrames}>
        <SceneTransition variant="mask" durationFrames={14}>
          <BrandOutroScene />
        </SceneTransition>
      </Sequence>

      {/* ==================================================================== */}
      {/* SUBTITULOS KARAOKE (listos para activar con ElevenLabs en config.ts) */}
      {/* ==================================================================== */}
      {VIDEO_03_CAPTIONS.length > 0 && (
        <AbsoluteFill
          style={{
            justifyContent: "flex-end",
            alignItems: "center",
            paddingBottom: 215,
            paddingLeft: SAFE_ZONES.left,
            paddingRight: SAFE_ZONES.right,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.94)",
              backdropFilter: "blur(10px)",
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 24,
              padding: "14px 28px",
              boxShadow: "0 10px 28px rgba(17, 17, 17, 0.08)",
              maxWidth: 880,
            }}
          >
            <KaraokeCaptions phrases={VIDEO_03_CAPTIONS} fontSize={40} maxWidth={820} />
          </div>
        </AbsoluteFill>
      )}

      <SafeAreaGuide visible={false} />
    </AbsoluteFill>
  );
};
