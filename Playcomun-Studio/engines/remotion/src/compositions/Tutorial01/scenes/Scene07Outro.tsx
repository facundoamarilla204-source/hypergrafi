import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrandOutro,
  BrowserFrame,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
  TutorialTitle,
} from "../../../shared";
import { DEMO_URL } from "../data";
import { PageSpeedMiniGauge } from "../components/PageSpeedUI";

/**
 * Escena 07 — Cierre (1:02 – 1:12 | 300 frames)
 */
export const Scene07Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const gaugeProgress = interpolate(frame, [10, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const mobileEnter = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: MOTION_SPRING.smooth,
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${TUTORIAL_COLORS.white} 0%, ${TUTORIAL_COLORS.lavender} 100%)`,
        paddingTop: REELS_SAFE_ZONES.top,
        paddingBottom: REELS_SAFE_ZONES.bottom,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 28,
      }}
    >
      {/* Closing CTA Headline */}
      <TutorialTitle
        fontSize={52}
        delayFrames={4}
        eyebrow="GRATIS · SIN INSTALAR NADA"
        title={
          <>
            PROBÁ TU PÁGINA Y DESCUBRÍ{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>QUÉ PODÉS MEJORAR.</span>
          </>
        }
      />

      {/* Fast & Stable Desktop + Mobile Mockup */}
      <div style={{ position: "relative", width: "100%", height: 470 }}>
        <BrowserFrame
          url={DEMO_URL}
          variant="desktop"
          width={720}
          height={420}
          delayFrames={8}
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          <div
            style={{
              padding: 28,
              height: "100%",
              backgroundColor: TUTORIAL_COLORS.white,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div
                  style={{
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 28,
                    fontWeight: 800,
                    color: TUTORIAL_COLORS.text,
                  }}
                >
                  Sitio rápido y estable
                </div>
                <div
                  style={{
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 18,
                    color: TUTORIAL_COLORS.textMuted,
                    marginTop: 4,
                  }}
                >
                  Carga instantánea en escritorio y celular
                </div>
              </div>
              <PageSpeedMiniGauge score={96} label="Rendimiento" size={102} progress={gaugeProgress} />
            </div>

            <div style={{ display: "flex", gap: 14 }}>
              {[
                { label: "LCP", val: "1.1 s" },
                { label: "INP", val: "80 ms" },
                { label: "CLS", val: "0.02" },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{
                    flex: 1,
                    padding: "14px 16px",
                    borderRadius: 14,
                    backgroundColor: TUTORIAL_COLORS.lavender,
                    border: `1.5px solid ${TUTORIAL_COLORS.border}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.body,
                      fontSize: 15,
                      fontWeight: 600,
                      color: TUTORIAL_COLORS.textMuted,
                    }}
                  >
                    {m.label}
                  </span>
                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.display,
                      fontSize: 24,
                      fontWeight: 800,
                      color: "#067A40",
                    }}
                  >
                    {m.val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </BrowserFrame>

        {/* Fast Mobile Mockup */}
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            opacity: mobileEnter,
            transform: `translateY(${interpolate(mobileEnter, [0, 1], [28, 0])}px)`,
          }}
        >
          <BrowserFrame
            url={DEMO_URL}
            variant="mobile"
            width={240}
            height={360}
            animateEnter={false}
          >
            <div
              style={{
                padding: 18,
                height: "100%",
                backgroundColor: TUTORIAL_COLORS.white,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
              }}
            >
              <PageSpeedMiniGauge score={94} label="Móvil OK" size={88} progress={gaugeProgress} />
              <div
                style={{
                  padding: "6px 12px",
                  borderRadius: 99,
                  backgroundColor: TUTORIAL_COLORS.scoreGoodBg,
                  color: "#067A40",
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                Carga fluida ✓
              </div>
            </div>
          </BrowserFrame>
        </div>
      </div>

      {/* Reusable Brand Outro */}
      <BrandOutro
        delayFrames={24}
        services="Desarrollo · Diseño · Soluciones digitales"
        tagline="Tecnología que podés aplicar."
      />
    </AbsoluteFill>
  );
};
