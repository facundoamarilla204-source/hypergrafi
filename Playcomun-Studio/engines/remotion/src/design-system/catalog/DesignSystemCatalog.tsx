import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import {
  AnimatedChart,
  AnimatedCounter,
  AnimatedIcon,
  BrandSignature,
  BrowserMockup,
  COLORS,
  ComparisonCard,
  FONT_BODY,
  FeatureCard,
  InteractionCTA,
  KaraokeCaptions,
  KineticTitle,
  PhoneMockup,
  SAFE_ZONES,
  SafeAreaGuide,
  SceneTransition,
  useLocalBrandFonts,
} from "../components";
import sampleCaptions from "./captions-sample.json";

const SceneShell: React.FC<{
  bg?: string;
  tag?: string;
  darkTag?: boolean;
  children: React.ReactNode;
}> = ({ bg = COLORS.background, tag, darkTag = false, children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: bg,
      paddingTop: SAFE_ZONES.top,
      paddingBottom: SAFE_ZONES.bottom,
      paddingLeft: SAFE_ZONES.left,
      paddingRight: SAFE_ZONES.right,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      alignItems: "center",
    }}
  >
    {tag ? (
      <div
        style={{
          alignSelf: "flex-start",
          padding: "10px 24px",
          borderRadius: 999,
          backgroundColor: darkTag ? "rgba(255,255,255,0.16)" : COLORS.surface,
          color: darkTag ? COLORS.onPrimary : COLORS.primary,
          fontFamily: FONT_BODY,
          fontSize: 28,
          fontWeight: 600,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        {tag}
      </div>
    ) : (
      <div />
    )}
    <div
      style={{
        width: "100%",
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 36,
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

/**
 * Catálogo Audiovisual del Motion Design System de Playcomun Studio (38s = 1140 frames @ 30 FPS).
 * Presenta de forma continua los 12 componentes con tokens, fuentes WOFF2 locales y assets oficiales.
 */
export const DesignSystemCatalog: React.FC<{ showSafeArea?: boolean }> = ({
  showSafeArea = false,
}) => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      <SafeAreaGuide visible={showSafeArea} />

      {/* Música base original (48 kHz) */}
      <Audio src={staticFile("music/tech-editorial-bed-40s.wav")} volume={0.22} />

      {/* SFX en transiciones y énfasis */}
      {[120, 270, 420, 570, 720, 870, 1020].map((f) => (
        <Sequence key={`whoosh-${f}`} from={f} durationInFrames={16}>
          <Audio src={staticFile("sfx/whoosh.wav")} volume={0.24} />
        </Sequence>
      ))}
      <Sequence from={1032} durationInFrames={20}>
        <Audio src={staticFile("sfx/chime.wav")} volume={0.28} />
      </Sequence>

      {/* ESCENA 1 (0 - 4s / 0 - 120f): KineticTitle + BrandSignature */}
      <Sequence from={0} durationInFrames={120}>
        <SceneTransition variant="cut">
          <SceneShell tag="Motion Design System · v1.0">
            <KineticTitle
              text="¿Cómo escala un estudio audiovisual moderno?"
              highlightWords={["escala", "moderno"]}
              level="hook"
              variant="words"
              align="left"
              delayFrames={4}
            />
            <div style={{ alignSelf: "flex-start", marginTop: 12 }}>
              <BrandSignature variant="logo" scale={0.78} delayFrames={24} />
            </div>
          </SceneShell>
        </SceneTransition>
      </Sequence>

      {/* ESCENA 2 (4 - 9s / 120 - 270f): FeatureCard + KaraokeCaptions */}
      <Sequence from={120} durationInFrames={150}>
        <SceneTransition variant="slide">
          <SceneShell tag="01 · Tarjetas + Karaoke">
            <KineticTitle
              text="Componentes con intención"
              highlightWords={["intención"]}
              variant="mask"
              delayFrames={2}
            />
            <FeatureCard
              items={[
                {
                  icon: "design",
                  title: "Light Mode claro",
                  description: "Contraste alto y lectura inmediata en móvil.",
                  metric: "9:16",
                },
                {
                  icon: "spark",
                  title: "Tipografía local",
                  description: "Plus Jakarta Sans + Work Sans en WOFF2.",
                  metric: "OFL",
                },
              ]}
              delayFrames={12}
            />
            <KaraokeCaptions phrases={sampleCaptions} />
          </SceneShell>
        </SceneTransition>
      </Sequence>

      {/* ESCENA 3 (9 - 14s / 270 - 420f): AnimatedCounter + AnimatedChart (barras) */}
      <Sequence from={270} durationInFrames={150}>
        <SceneTransition variant="mask">
          <SceneShell tag="02 · Datos y métricas (ejemplo ficticio)">
            <AnimatedCounter
              from={0}
              to={125000}
              prefix="$ "
              label="Ejemplo de formato monetario regional (dato ficticio)"
              fontSize={126}
              delayFrames={4}
            />
            <AnimatedChart
              type="bar"
              title="Adopción por semana (ejemplo)"
              unit="%"
              maxValue={100}
              data={[
                { label: "S1", value: 28 },
                { label: "S2", value: 46 },
                { label: "S3", value: 71 },
                { label: "S4", value: 92, highlight: true },
              ]}
              delayFrames={18}
            />
          </SceneShell>
        </SceneTransition>
      </Sequence>

      {/* ESCENA 4 (14 - 19s / 420 - 570f): AnimatedChart (línea) + AnimatedIcon */}
      <Sequence from={420} durationInFrames={150}>
        <SceneTransition variant="zoom">
          <SceneShell tag="03 · Tendencias e iconografía">
            <AnimatedChart
              type="line"
              title="Retención promedio (ejemplo ficticio)"
              unit="%"
              maxValue={100}
              data={[
                { label: "0s", value: 95 },
                { label: "10s", value: 82 },
                { label: "20s", value: 76 },
                { label: "30s", value: 88, highlight: true },
              ]}
              delayFrames={6}
            />
            <div style={{ display: "flex", gap: 28, marginTop: 12 }}>
              <AnimatedIcon name="design" size={44} variant="draw" delayFrames={20} />
              <AnimatedIcon name="code" size={44} variant="draw" delayFrames={26} />
              <AnimatedIcon name="automation" size={44} variant="scale" delayFrames={32} />
              <AnimatedIcon name="bolt" size={44} variant="draw" delayFrames={38} />
            </div>
          </SceneShell>
        </SceneTransition>
      </Sequence>

      {/* ESCENA 5 (19 - 24s / 570 - 720f): ComparisonCard */}
      <Sequence from={570} durationInFrames={150}>
        <SceneTransition variant="slide">
          <SceneShell tag="04 · Comparativas">
            <KineticTitle
              text="Compará sin fricción"
              highlightWords={["fricción"]}
              variant="stagger"
              delayFrames={2}
            />
            <ComparisonCard
              layout="horizontal"
              left={{
                tag: "Antes",
                title: "Proceso manual",
                description: "Plantillas rígidas y tiempos largos de edición.",
                icon: "code",
              }}
              right={{
                tag: "Con Studio",
                title: "Sistema modular",
                description: "Tokens compartidos, ritmo ágil y QA técnico.",
                icon: "check",
                highlighted: true,
              }}
              delayFrames={14}
            />
          </SceneShell>
        </SceneTransition>
      </Sequence>

      {/* ESCENA 6 (24 - 29s / 720 - 870f): BrowserMockup */}
      <Sequence from={720} durationInFrames={150}>
        <SceneTransition variant="mask">
          <SceneShell tag="05 · UI Motion · Web">
            <KineticTitle
              text="Demostraciones reales"
              highlightWords={["reales"]}
              variant="words"
              delayFrames={2}
            />
            <BrowserMockup
              imageSrc="images/hero-landing.png"
              url="playcomun.com"
              delayFrames={10}
              zoomTo={1.08}
            />
          </SceneShell>
        </SceneTransition>
      </Sequence>

      {/* ESCENA 7 (29 - 34s / 870 - 1020f): PhoneMockup + BrandSignature (nutria) */}
      <Sequence from={870} durationInFrames={150}>
        <SceneTransition variant="zoom">
          <SceneShell tag="06 · Experiencia móvil + Mascota">
            <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
              <PhoneMockup imageSrc="images/tool-precios.png" delayFrames={6} />
              <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 400 }}>
                <BrandSignature variant="otter" scale={0.78} delayFrames={18} />
                <div
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 32,
                    fontWeight: 600,
                    color: COLORS.text,
                    lineHeight: 1.32,
                    textAlign: "center",
                  }}
                >
                  Personalidad propia con la nutria original de Playcomun.
                </div>
              </div>
            </div>
          </SceneShell>
        </SceneTransition>
      </Sequence>

      {/* ESCENA 8 (34 - 38s / 1020 - 1140f): InteractionCTA + BrandSignature (4s hold) */}
      <Sequence from={1020} durationInFrames={120}>
        <SceneTransition variant="slide">
          <SceneShell bg={COLORS.surface}>
            <InteractionCTA
              variant="save"
              text="Guardá este catálogo"
              subtext="Playcomun Studio · Fase 5.3 · Motion Design System"
              delayFrames={4}
            />
          </SceneShell>
        </SceneTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
