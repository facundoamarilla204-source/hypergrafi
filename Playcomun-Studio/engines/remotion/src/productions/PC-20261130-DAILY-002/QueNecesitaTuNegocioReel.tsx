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
  VIDEO_02_AUDIO,
  VIDEO_02_CAPTIONS,
  getVideo02Timing,
  getVideo02TotalFrames,
} from "./config";
import {
  CustomDashboardMockup,
  EcommerceStoreMockup,
  MobileBookingAppMockup,
  TriDevicePreviewCluster,
  WebLaptopMockup,
} from "./components/ProductMockups";

/**
 * Fondo Light Mode limpio de Playcomun con textura sutil de puntos y brillo lavanda.
 */
const PlaycomunCanvasBackdrop: React.FC<{ tone?: "white" | "lavender" }> = ({
  tone = "white",
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: tone === "lavender" ? COLORS.surface : COLORS.background,
      }}
    >
      {/* Brillo radial lavanda sutil */}
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -120,
          width: 760,
          height: 760,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(167,139,250,0.16) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -140,
          left: -140,
          width: 720,
          height: 720,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(124,58,237,0.11) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
      {/* Grilla de puntos tecnologica muy sutil */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.35 }}
      >
        <defs>
          <pattern id="pc-dot-grid" width="44" height="44" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill={COLORS.border} />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#pc-dot-grid)" />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Encabezado superior discreto dentro de la zona segura con logo oficial de Playcomun y etiqueta de escena.
 */
const SceneTopHeader: React.FC<{ step: string; label: string }> = ({ step, label }) => {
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
        style={{ height: 52, width: "auto" }}
      />
      <div
        style={{
          padding: "10px 22px",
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
 * Texto secundario de apoyo (Work Sans 600) con entrada limpia.
 */
const SceneSubtitleText: React.FC<{ text: string; delayFrames?: number }> = ({
  text,
  delayFrames = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: TOKENS.motion.spring.snappy,
  });

  return (
    <div
      style={{
        fontFamily: FONT_BODY,
        fontSize: 38,
        fontWeight: 500,
        lineHeight: 1.32,
        color: COLORS.textMuted,
        maxWidth: 860,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
      }}
    >
      {text}
    </div>
  );
};

/**
 * Escena 6 — Cierre de Marca (34s – 43s)
 * Dos tiempos narrativos:
 * 1) "Cada negocio necesita algo diferente" + "Encontrá la solución tecnológica adecuada para vos"
 * 2) "En Playcomun desarrollamos soluciones digitales pensadas para hacer crecer tu negocio." + Logo + "¿Vos cuál necesitás?"
 */
const BrandOutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sincronizado con voiceover.mp3:
  // Fase 1 ("Cada negocio tiene necesidades diferentes..."): frames 0..165 (32.9s - 38.4s)
  // Fase 2 ("En Playcomun desarrollamos..."): desde frame 162 (38.3s)
  // CTA ("¿Vos cuál necesitás?"): aparece justo en frame 330 (43.9s)
  const phase1Opacity = interpolate(frame, [154, 168], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phase2Opacity = interpolate(frame, [162, 178], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  const ctaSpring = spring({
    frame: Math.max(0, frame - 330),
    fps,
    config: TOKENS.motion.spring.pop,
  });

  const lineScale = interpolate(frame, [172, 192], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  return (
    <AbsoluteFill>
      <PlaycomunCanvasBackdrop tone="white" />

      {/* FASE 1: Reflexion de valor */}
      {frame < 172 && (
        <AbsoluteFill
          style={{
            paddingTop: SAFE_ZONES.top,
            paddingBottom: SAFE_ZONES.bottom,
            paddingLeft: SAFE_ZONES.left,
            paddingRight: SAFE_ZONES.right,
            justifyContent: "center",
            alignItems: "center",
            gap: 32,
            opacity: phase1Opacity,
          }}
        >
          <div
            style={{
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: COLORS.background,
              border: `1.5px solid ${COLORS.border}`,
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 600,
              color: COLORS.primary,
            }}
          >
            Soluciones a medida
          </div>

          <KineticTitle
            text="Cada negocio necesita algo diferente"
            highlightWords={["diferente"]}
            level="hook"
            fontSize={86}
            align="center"
            maxWidth={860}
            delayFrames={4}
          />

          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 40,
              fontWeight: 500,
              lineHeight: 1.35,
              color: COLORS.textMuted,
              textAlign: "center",
              maxWidth: 780,
            }}
          >
            Encontrá la solución tecnológica adecuada para vos.
          </div>

          {/* 4 pildoras resumen */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14, marginTop: 12 }}>
            {["Página web", "Tienda online", "Aplicación", "Sistema a medida"].map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "12px 24px",
                  borderRadius: 999,
                  backgroundColor: COLORS.background,
                  border: `1.5px solid ${COLORS.border}`,
                  fontFamily: FONT_DISPLAY,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.text,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* FASE 2: Identidad Playcomun limpia (sin nutria) + Logo + Pregunta final */}
      {frame >= 160 && (
        <AbsoluteFill
          style={{
            paddingTop: SAFE_ZONES.top,
            paddingBottom: SAFE_ZONES.bottom,
            paddingLeft: SAFE_ZONES.left,
            paddingRight: SAFE_ZONES.right,
            justifyContent: "center",
            alignItems: "center",
            gap: 44,
            opacity: phase2Opacity,
          }}
        >
          {/* Logo oficial de Playcomun limpio sobre fondo blanco */}
          <BrandSignature variant="logo" scale={1.18} delayFrames={164} />

          {/* Linea divisoria minimalista violeta */}
          <div
            style={{
              width: 96,
              height: 4,
              borderRadius: 999,
              backgroundColor: COLORS.primary,
              transform: `scaleX(${lineScale})`,
            }}
          />

          {/* Propuesta de valor */}
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 38,
              fontWeight: 500,
              lineHeight: 1.4,
              color: COLORS.textMuted,
              textAlign: "center",
              maxWidth: 780,
            }}
          >
            En <span style={{ color: COLORS.text, fontWeight: 600 }}>Playcomun</span> desarrollamos soluciones
            digitales pensadas para hacer crecer tu negocio.
          </div>

          {/* Pregunta final destacada en violeta institucional */}
          <div
            style={{
              marginTop: 8,
              padding: "24px 54px",
              borderRadius: 999,
              backgroundColor: COLORS.primary,
              color: COLORS.onPrimary,
              fontFamily: FONT_DISPLAY,
              fontSize: 52,
              fontWeight: 800,
              boxShadow: "0 20px 44px rgba(124, 58, 237, 0.24)",
              opacity: ctaSpring,
              transform: `scale(${interpolate(ctaSpring, [0, 1], [0.9, 1])})`,
            }}
          >
            ¿Vos cuál necesitás?
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// COMPOSICION MAESTRA: PC-20261130-DAILY-002 (43.0 s / 1290 frames @ 30 FPS)
// ============================================================================
export const QueNecesitaTuNegocioReel: React.FC = () => {
  useLocalBrandFonts();

  const frame = useCurrentFrame();
  const totalFrames = getVideo02TotalFrames();
  const [s1, s2, s3, s4, s5, s6] = getVideo02Timing();

  // Musica instrumental suave con fade-in y fade-out limpios
  const musicVol = interpolate(
    frame,
    [0, 15, totalFrames - 28, totalFrames],
    [0, VIDEO_02_AUDIO.musicVolume, VIDEO_02_AUDIO.musicVolume, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      {/* PISTA DE VOZ FUTURA (ElevenLabs manual — separada de la base musical) */}
      {VIDEO_02_AUDIO.voiceoverSrc ? (
        <Audio src={staticFile(VIDEO_02_AUDIO.voiceoverSrc)} volume={1.0} />
      ) : null}

      {/* BASE MUSICAL INSTRUMENTAL */}
      <Audio
        src={staticFile(VIDEO_02_AUDIO.musicSrc)}
        volume={musicVol}
        loop
      />

      {/* MICRO-SFX SINCRONIZADOS CON TRANSICIONES E INTERACCIONES DE UI */}
      {[s2.from, s3.from, s4.from, s5.from, s6.from].map((f) => (
        <Sequence key={`whoosh-${f}`} from={f} durationInFrames={20}>
          <Audio src={staticFile(VIDEO_02_AUDIO.sfx.whoosh)} volume={VIDEO_02_AUDIO.sfx.volume} />
        </Sequence>
      ))}

      {[s1.from + 24, s1.from + 34, s1.from + 44, s3.from + 10, s5.from + 20].map((f) => (
        <Sequence key={`pop-${f}`} from={f} durationInFrames={14}>
          <Audio src={staticFile(VIDEO_02_AUDIO.sfx.pop)} volume={0.18} />
        </Sequence>
      ))}

      {[s2.from + 130, s3.from + 84, s4.from + 60, s4.from + 102].map((f) => (
        <Sequence key={`click-${f}`} from={f} durationInFrames={12}>
          <Audio src={staticFile(VIDEO_02_AUDIO.sfx.click)} volume={0.2} />
        </Sequence>
      ))}

      <Sequence from={s6.from + 330} durationInFrames={36}>
        <Audio src={staticFile(VIDEO_02_AUDIO.sfx.chime)} volume={0.2} />
      </Sequence>

      {/* ==================================================================== */}
      {/* ESCENA 1 — HOOK (0s – 5s)                                            */}
      {/* ==================================================================== */}
      <Sequence from={s1.from} durationInFrames={s1.durationInFrames}>
        <PlaycomunCanvasBackdrop tone="white" />
        <AbsoluteFill
          style={{
            paddingTop: SAFE_ZONES.top,
            paddingBottom: SAFE_ZONES.bottom,
            paddingLeft: SAFE_ZONES.left,
            paddingRight: SAFE_ZONES.right,
            justifyContent: "space-between",
          }}
        >
          <SceneTopHeader step="PLAYCOMUN" label="Soluciones Digitales" />

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <KineticTitle
              text="¿Qué necesita tu negocio?"
              highlightWords={["tu", "negocio"]}
              level="hook"
              fontSize={92}
              variant="words"
              delayFrames={2}
              staggerFrames={3}
            />
            <SceneSubtitleText
              text="¿Una página web, una tienda online o una aplicación?"
              delayFrames={16}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <TriDevicePreviewCluster animated delayFrames={26} scale={0.96} />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ==================================================================== */}
      {/* ESCENA 2 — PÁGINA WEB (5s – 12s)                                     */}
      {/* ==================================================================== */}
      <Sequence from={s2.from} durationInFrames={s2.durationInFrames}>
        <SceneTransition variant="slide" durationFrames={14}>
          <PlaycomunCanvasBackdrop tone="white" />
          <AbsoluteFill
            style={{
              paddingTop: SAFE_ZONES.top,
              paddingBottom: SAFE_ZONES.bottom,
              paddingLeft: SAFE_ZONES.left,
              paddingRight: SAFE_ZONES.right,
              justifyContent: "space-between",
            }}
          >
            <SceneTopHeader step="01" label="Presencia Digital" />

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <KineticTitle
                text="Una página web"
                highlightWords={["página", "web"]}
                level="title"
                fontSize={80}
                delayFrames={4}
              />
              <SceneSubtitleText
                text="Mostrá tus servicios, presentá tu marca y recibí consultas."
                delayFrames={12}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <WebLaptopMockup />
            </div>
          </AbsoluteFill>
        </SceneTransition>
      </Sequence>

      {/* ==================================================================== */}
      {/* ESCENA 3 — TIENDA ONLINE (12s – 19s)                                 */}
      {/* ==================================================================== */}
      <Sequence from={s3.from} durationInFrames={s3.durationInFrames}>
        <SceneTransition variant="zoom" durationFrames={14}>
          <PlaycomunCanvasBackdrop tone="lavender" />
          <AbsoluteFill
            style={{
              paddingTop: SAFE_ZONES.top,
              paddingBottom: SAFE_ZONES.bottom,
              paddingLeft: SAFE_ZONES.left,
              paddingRight: SAFE_ZONES.right,
              justifyContent: "space-between",
            }}
          >
            <SceneTopHeader step="02" label="Comercio Electrónico" />

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <KineticTitle
                text="Una tienda online"
                highlightWords={["tienda", "online"]}
                level="title"
                fontSize={80}
                delayFrames={4}
              />
              <SceneSubtitleText
                text="Exhibí tus productos, recibí pedidos y vendé por Internet."
                delayFrames={12}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <EcommerceStoreMockup />
            </div>
          </AbsoluteFill>
        </SceneTransition>
      </Sequence>

      {/* ==================================================================== */}
      {/* ESCENA 4 — APLICACIÓN (19s – 26s)                                    */}
      {/* ==================================================================== */}
      <Sequence from={s4.from} durationInFrames={s4.durationInFrames}>
        <SceneTransition variant="slide" durationFrames={14}>
          <PlaycomunCanvasBackdrop tone="white" />
          <AbsoluteFill
            style={{
              paddingTop: SAFE_ZONES.top,
              paddingBottom: SAFE_ZONES.bottom,
              paddingLeft: SAFE_ZONES.left,
              paddingRight: SAFE_ZONES.right,
              justifyContent: "space-between",
            }}
          >
            <SceneTopHeader step="03" label="Experiencia Móvil" />

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <KineticTitle
                text="Una aplicación"
                highlightWords={["aplicación"]}
                level="title"
                fontSize={80}
                delayFrames={4}
              />
              <SceneSubtitleText
                text="Ofrecé funcionalidades digitales a tus clientes."
                delayFrames={12}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <MobileBookingAppMockup />
            </div>
          </AbsoluteFill>
        </SceneTransition>
      </Sequence>

      {/* ==================================================================== */}
      {/* ESCENA 5 — SISTEMA PERSONALIZADO (26s – 34s)                         */}
      {/* ==================================================================== */}
      <Sequence from={s5.from} durationInFrames={s5.durationInFrames}>
        <SceneTransition variant="zoom" durationFrames={14}>
          <PlaycomunCanvasBackdrop tone="lavender" />
          <AbsoluteFill
            style={{
              paddingTop: SAFE_ZONES.top,
              paddingBottom: SAFE_ZONES.bottom,
              paddingLeft: SAFE_ZONES.left,
              paddingRight: SAFE_ZONES.right,
              justifyContent: "space-between",
            }}
          >
            <SceneTopHeader step="04" label="Control & Gestión" />

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <KineticTitle
                text="Un sistema personalizado"
                highlightWords={["sistema", "personalizado"]}
                level="title"
                fontSize={74}
                delayFrames={4}
              />
              <SceneSubtitleText
                text="Gestioná clientes, ventas y operaciones desde un solo lugar."
                delayFrames={12}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <CustomDashboardMockup />
            </div>
          </AbsoluteFill>
        </SceneTransition>
      </Sequence>

      {/* ==================================================================== */}
      {/* ESCENA 6 — CIERRE DE MARCA (34s – 43s)                               */}
      {/* ==================================================================== */}
      <Sequence from={s6.from} durationInFrames={s6.durationInFrames}>
        <SceneTransition variant="mask" durationFrames={14}>
          <BrandOutroScene />
        </SceneTransition>
      </Sequence>

      {/* SUBTITULOS KARAOKE SINCRONIZADOS CON LA VOZ EN OFF (Work Sans 600 + #7C3AED) */}
      {VIDEO_02_CAPTIONS.length > 0 && (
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
              backgroundColor: "rgba(255, 255, 255, 0.92)",
              backdropFilter: "blur(10px)",
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 24,
              padding: "14px 28px",
              boxShadow: "0 10px 28px rgba(17, 17, 17, 0.08)",
              maxWidth: 880,
            }}
          >
            <KaraokeCaptions phrases={VIDEO_02_CAPTIONS} fontSize={40} maxWidth={820} />
          </div>
        </AbsoluteFill>
      )}

      <SafeAreaGuide visible={false} />
    </AbsoluteFill>
  );
};
