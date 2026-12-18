import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { BrowserFrame, TUTORIAL_COLORS, TUTORIAL_FONTS } from "../../shared";
import { DEMO_METRICS, DEMO_URL, PAGESPEED_URL } from "./data";
import { PageSpeedMiniGauge, PageSpeedTopBar, PageSpeedUrlSummary } from "./components/PageSpeedUI";

/**
 * Portada independiente 4:5 (1080 × 1350) para Playcomun Tutorials — Video 01
 */
export const CoverTutorial01: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${TUTORIAL_COLORS.white} 0%, ${TUTORIAL_COLORS.lavender} 100%)`,
        padding: "64px 68px 60px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 32
      }}
    >
      {/* Top Bar: Official Playcomun Logo + TUTORIAL pill */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Img
          src={staticFile("logos/logo.png")}
          style={{ width: 250, height: "auto", objectFit: "contain" }}
        />
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 24px",
            borderRadius: 999,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `2px solid ${TUTORIAL_COLORS.border}`,
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: TUTORIAL_COLORS.primary,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 99,
              backgroundColor: TUTORIAL_COLORS.primary,
            }}
          />
          <span>TUTORIAL</span>
        </div>
      </div>

      {/* Main Title */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <h1
          style={{
            margin: 0,
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.03em",
            color: TUTORIAL_COLORS.text,
          }}
        >
          ¿TU WEB{" "}
          <span style={{ color: TUTORIAL_COLORS.primary }}>ES RÁPIDA</span>?
        </h1>
        <p
          style={{
            margin: 0,
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 30,
            fontWeight: 500,
            color: TUTORIAL_COLORS.textMuted,
          }}
        >
          Aprendé a comprobarlo gratis con Google PageSpeed Insights.
        </p>
      </div>

      {/* Stylized BrowserFrame with circular performance gauge in focus */}
      <BrowserFrame
        url={PAGESPEED_URL}
        variant="desktop"
        width="100%"
        height={720}
        animateEnter={false}
        style={{
          boxShadow: "0 30px 80px rgba(124, 58, 237, 0.14)",
          border: `2.5px solid ${TUTORIAL_COLORS.border}`,
        }}
      >
        <PageSpeedTopBar />
        <PageSpeedUrlSummary url={DEMO_URL} />

        <div
          style={{
            flex: 1,
            height: "100%",
            padding: "36px 36px 40px",
            backgroundColor: TUTORIAL_COLORS.white,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Focused Performance Dial */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
              padding: "24px 20px",
              borderRadius: 24,
              backgroundColor: TUTORIAL_COLORS.lavender,
              border: `2px solid ${TUTORIAL_COLORS.primaryLight}`,
            }}
          >
            <PageSpeedMiniGauge
              score={DEMO_METRICS.desktop.score}
              label="Computadora"
              size={200}
              progress={1}
            />

            <div
              style={{
                width: 2,
                height: 170,
                backgroundColor: TUTORIAL_COLORS.border,
              }}
            />

            <PageSpeedMiniGauge
              score={DEMO_METRICS.mobile.score}
              label="Celular"
              size={200}
              progress={1}
            />
          </div>

          {/* Core Web Vitals Preview Row */}
          <div style={{ display: "flex", gap: 18 }}>
            {[
              { code: "LCP", desc: "Carga principal", val: DEMO_METRICS.desktop.lcp },
              { code: "INP", desc: "Respuesta", val: DEMO_METRICS.desktop.inp },
              { code: "CLS", desc: "Estabilidad", val: DEMO_METRICS.desktop.cls },
            ].map((item) => (
              <div
                key={item.code}
                style={{
                  flex: 1,
                  padding: "20px 22px",
                  borderRadius: 20,
                  backgroundColor: TUTORIAL_COLORS.white,
                  border: `1.5px solid ${TUTORIAL_COLORS.border}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 22,
                    fontWeight: 800,
                    color: TUTORIAL_COLORS.primary,
                  }}
                >
                  {item.code}
                </span>
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 34,
                    fontWeight: 800,
                    color: TUTORIAL_COLORS.text,
                  }}
                >
                  {item.val}
                </span>
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 17,
                    fontWeight: 500,
                    color: TUTORIAL_COLORS.textMuted,
                  }}
                >
                  {item.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </BrowserFrame>
    </AbsoluteFill>
  );
};
