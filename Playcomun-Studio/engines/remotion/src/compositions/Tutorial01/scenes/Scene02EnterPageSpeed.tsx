import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  BrowserFrame,
  CursorAnimation,
  HighlightBox,
  MOTION_EASE,
  REELS_SAFE_ZONES,
  StepIndicator,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
  TutorialTitle,
} from "../../../shared";
import { DEMO_URL, PAGESPEED_URL } from "../data";
import { PageSpeedSearchRow, PageSpeedTopBar } from "../components/PageSpeedUI";

/**
 * Escena 02 — Entramos a PageSpeed Insights (0:06 – 0:16 | 300 frames)
 */
export const Scene02EnterPageSpeed: React.FC = () => {
  const frame = useCurrentFrame();

  // Typing de https://playcomun.com entre frames 82 y 165
  const typedChars = Math.floor(
    interpolate(frame, [82, 165], [0, DEMO_URL.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedUrl = DEMO_URL.slice(0, typedChars);

  const inputFocused = frame >= 68 && frame < 215;
  const showCaret = inputFocused && Math.floor(frame / 10) % 2 === 0;
  const buttonPressed = frame >= 224 && frame <= 236;

  // Destacado secuencial: primero input (55..195), luego botón Analizar (198..285)
  const highlightInput = frame >= 55 && frame < 196;
  const highlightButton = frame >= 198 && frame < 288;

  // Zoom suave sobre la barra de búsqueda y luego hacia el botón Analizar
  const zoomScale = interpolate(frame, [35, 78, 195, 232], [1, 1.08, 1.08, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  const zoomX = interpolate(frame, [35, 78, 195, 232], [0, 32, 32, -52], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TUTORIAL_COLORS.white,
        paddingTop: REELS_SAFE_ZONES.top,
        paddingBottom: REELS_SAFE_ZONES.bottom,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 28,
      }}
    >
      {/* Header */}
      <StepIndicator step="01" label="Entrá a Google PageSpeed Insights" />

      <TutorialTitle
        align="left"
        fontSize={52}
        delayFrames={4}
        title={
          <>
            Pegá tu web y tocá{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>Analizar</span>
          </>
        }
      />

      {/* Browser Mockup with subtle camera zoom */}
      <div
        style={{
          position: "relative",
          width: "100%",
          marginTop: 12,
          transform: `scale(${zoomScale}) translateX(${zoomX}px)`,
          transformOrigin: "center 35%",
        }}
      >
        <BrowserFrame url={PAGESPEED_URL} variant="desktop" width="100%" height={780}>
          <PageSpeedTopBar />

          <div
            style={{
              padding: "46px 32px",
              height: "100%",
              backgroundColor: TUTORIAL_COLORS.white,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 34,
            }}
          >
            {/* Hero title inside PageSpeed */}
            <div style={{ textAlign: "center", maxWidth: 680 }}>
              <div
                style={{
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 32,
                  fontWeight: 600,
                  color: TUTORIAL_COLORS.googleText,
                  lineHeight: 1.25,
                }}
              >
                Lográ que tus páginas web sean rápidas en todos los dispositivos
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 18,
                  color: TUTORIAL_COLORS.googleMuted,
                }}
              >
                Herramienta gratuita oficial de Google Developers
              </div>
            </div>

            {/* Search bar with HighlightBox overlays */}
            <div style={{ position: "relative", width: "100%", marginTop: 12 }}>
              <PageSpeedSearchRow
                inputValue={typedUrl}
                inputFocused={inputFocused}
                buttonPressed={buttonPressed}
                showCaret={showCaret}
              />

              {/* Violet HighlightBox around URL input */}
              {highlightInput ? (
                <HighlightBox
                  delayFrames={55}
                  label="1. Pegá la dirección de tu web"
                  labelPosition="top"
                  borderRadius={12}
                  style={{
                    position: "absolute",
                    left: -8,
                    top: -8,
                    width: "calc(100% - 144px)",
                    height: 70,
                    pointerEvents: "none",
                  }}
                />
              ) : null}

              {/* Violet HighlightBox around Analizar button */}
              {highlightButton ? (
                <HighlightBox
                  delayFrames={198}
                  label="2. Hacé clic en Analizar"
                  labelPosition="bottom"
                  borderRadius={12}
                  style={{
                    position: "absolute",
                    right: -8,
                    top: -8,
                    width: 146,
                    height: 70,
                    pointerEvents: "none",
                  }}
                />
              ) : null}
            </div>

            {/* Subtle explanatory footer inside PageSpeed */}
            <div
              style={{
                width: "100%",
                marginTop: 28,
                padding: "22px 24px",
                borderRadius: 16,
                backgroundColor: TUTORIAL_COLORS.googleGrayBg,
                border: `1px solid ${TUTORIAL_COLORS.googleBorder}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 18,
                    fontWeight: 600,
                    color: TUTORIAL_COLORS.googleText,
                  }}
                >
                  Diagnóstico real + laboratorio
                </div>
                <div
                  style={{
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 15,
                    color: TUTORIAL_COLORS.googleMuted,
                    marginTop: 4,
                  }}
                >
                  Evalúa experiencia móvil, escritorio y Core Web Vitals.
                </div>
              </div>
              <div
                style={{
                  padding: "8px 14px",
                  borderRadius: 999,
                  backgroundColor: TUTORIAL_COLORS.lavender,
                  color: TUTORIAL_COLORS.primary,
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                100% gratis
              </div>
            </div>
          </div>

          {/* Animated Cursor moving to input -> typing -> clicking Analizar */}
          <CursorAnimation
            size={42}
            waypoints={[
              { frame: 24, x: 640, y: 520 },
              { frame: 68, x: 290, y: 274, click: true },
              { frame: 175, x: 290, y: 274 },
              { frame: 224, x: 808, y: 274, click: true },
              { frame: 290, x: 808, y: 274 },
            ]}
          />
        </BrowserFrame>
      </div>
    </AbsoluteFill>
  );
};
