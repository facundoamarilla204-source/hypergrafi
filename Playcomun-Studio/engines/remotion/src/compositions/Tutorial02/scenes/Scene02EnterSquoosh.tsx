import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrowserFrame,
  CursorAnimation,
  HighlightBox,
  MOTION_EASE,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  StepIndicator,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
  TutorialTitle,
} from "../../../shared";
import { DEMO_FILE, DEMO_PHOTO_SRC, SQUOOSH_URL } from "../data";
import {
  SQUOOSH_CHECKERBOARD_STYLE,
  SQUOOSH_UI,
  SquooshCompressPanel,
  SquooshSplitViewport,
  SquooshTopToolbar,
} from "../components/SquooshUI";

/**
 * Escena 02 — Entramos a Squoosh y subimos la foto (0:06 – 0:16 | frames 180–480)
 */
export const Scene02EnterSquoosh: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Arrastramos el archivo entre frames 210 y 275 ("Arrastrá la imagen... subir a tu web");
  // al soltar en 278 se carga la imagen en el editor y en 296 se resalta "3.2 MB" ("pesa 3.2 megas")
  const isDropped = frame >= 278;
  const isHoveringDropzone = frame >= 245 && frame < 278;

  const dragProgress = interpolate(frame, [210, 275], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  const dragX = interpolate(dragProgress, [0, 1], [590, 290]);
  const dragY = interpolate(dragProgress, [0, 1], [560, 275]);
  const dragCardOpacity = interpolate(frame, [190, 206, 274, 282], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const editorReveal = spring({
    frame: Math.max(0, frame - 278),
    fps,
    config: MOTION_SPRING.smooth,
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
        gap: 26,
      }}
    >
      <StepIndicator step="01" label="Entrá a Squoosh.app" />

      <TutorialTitle
        align="left"
        fontSize={52}
        delayFrames={4}
        title={
          <>
            Arrastrá tu foto al{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>navegador</span>
          </>
        }
        subtitle="Herramienta gratuita de Google, sin instalar nada."
      />

      {/* Squoosh Browser Stage */}
      <div style={{ position: "relative", width: "100%", marginTop: 8 }}>
        <BrowserFrame url={SQUOOSH_URL} variant="desktop" width="100%" height={790}>
          {!isDropped ? (
            /* Squoosh Home / Dropzone view */
            <div
              style={{
                width: "100%",
                height: "100%",
                padding: 36,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 28,
                ...SQUOOSH_CHECKERBOARD_STYLE,
              }}
            >
              {/* Squoosh Logo Lockup */}
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: `linear-gradient(135deg, ${SQUOOSH_UI.pink} 0%, ${TUTORIAL_COLORS.primary} 100%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: TUTORIAL_COLORS.white,
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 28,
                    fontWeight: 800,
                    boxShadow: "0 12px 26px rgba(124, 58, 237, 0.25)",
                  }}
                >
                  S
                </div>
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 42,
                    fontWeight: 800,
                    color: "#1F2937",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Squoosh
                </span>
              </div>

              {/* Drop Zone Card */}
              <div
                style={{
                  width: 560,
                  height: 360,
                  borderRadius: 28,
                  backgroundColor: isHoveringDropzone
                    ? "rgba(124, 58, 237, 0.08)"
                    : "rgba(255, 255, 255, 0.96)",
                  border: `3px dashed ${
                    isHoveringDropzone ? TUTORIAL_COLORS.primary : "#C4B5FD"
                  }`,
                  boxShadow: "0 20px 50px rgba(17, 17, 17, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 18,
                  transform: isHoveringDropzone ? "scale(1.03)" : "scale(1)",
                }}
              >
                <div
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: 999,
                    backgroundColor: TUTORIAL_COLORS.lavender,
                    border: `2px solid ${TUTORIAL_COLORS.primaryLight}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 16V4m0 0l-4 4m4-4l4 4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"
                      stroke={TUTORIAL_COLORS.primary}
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div
                  style={{
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 28,
                    fontWeight: 800,
                    color: TUTORIAL_COLORS.text,
                  }}
                >
                  {isHoveringDropzone ? "Soltá tu imagen acá" : "Drop OR paste"}
                </div>

                <div
                  style={{
                    padding: "10px 22px",
                    borderRadius: 99,
                    backgroundColor: SQUOOSH_UI.pink,
                    color: TUTORIAL_COLORS.white,
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  Select an image
                </div>
              </div>

              <div
                style={{
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 17,
                  fontWeight: 500,
                  color: TUTORIAL_COLORS.textMuted,
                }}
              >
                Procesa todo en tu navegador · 100% gratis
              </div>
            </div>
          ) : (
            /* Squoosh Editor Loaded View */
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                opacity: editorReveal,
              }}
            >
              <SquooshTopToolbar zoomLabel="100%" fileName={DEMO_FILE.originalName} />

              <div style={{ flex: 1, position: "relative" }}>
                <SquooshSplitViewport
                  splitRatio={0.5}
                  showLabels={false}
                  imagePadding={22}
                />

                {/* Bottom-Left Original Weight Pill with Violet HighlightBox */}
                <div
                  style={{
                    position: "absolute",
                    left: 22,
                    bottom: 24,
                    zIndex: 25,
                  }}
                >
                  <HighlightBox
                    visible={frame >= 296}
                    delayFrames={296}
                    label="Peso original"
                    labelPosition="top"
                    borderRadius={16}
                    style={{ padding: 5 }}
                  >
                    <div
                      style={{
                        padding: "14px 20px",
                        borderRadius: 12,
                        backgroundColor: SQUOOSH_UI.panelBg,
                        border: `1.5px solid ${SQUOOSH_UI.panelBorder}`,
                        color: TUTORIAL_COLORS.white,
                        display: "flex",
                        flexDirection: "column",
                        gap: 4,
                        minWidth: 230,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TUTORIAL_FONTS.body,
                          fontSize: 14,
                          fontWeight: 600,
                          color: SQUOOSH_UI.panelMuted,
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        Original image
                      </span>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                        <span
                          style={{
                            fontFamily: TUTORIAL_FONTS.display,
                            fontSize: 28,
                            fontWeight: 800,
                            color: TUTORIAL_COLORS.white,
                          }}
                        >
                          {DEMO_FILE.originalSizeLabel}
                        </span>
                        <span
                          style={{
                            fontFamily: TUTORIAL_FONTS.mono,
                            fontSize: 14,
                            color: "#FCA5A5",
                            fontWeight: 600,
                          }}
                        >
                          {DEMO_FILE.originalName}
                        </span>
                      </div>
                    </div>
                  </HighlightBox>
                </div>

                {/* Bottom-Right Compress Panel (default MozJPEG before Scene 03) */}
                <div
                  style={{
                    position: "absolute",
                    right: 20,
                    bottom: 20,
                    zIndex: 20,
                  }}
                >
                  <SquooshCompressPanel
                    format="MozJPEG"
                    quality={85}
                    sizeLabel="890 KB"
                    deltaLabel="-72%"
                    compact
                  />
                </div>
              </div>
            </div>
          )}

          {/* Dragged file card following the cursor */}
          {dragCardOpacity > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: dragX,
                top: dragY,
                zIndex: 50,
                opacity: dragCardOpacity,
                transform: `rotate(${interpolate(dragProgress, [0, 0.5, 1], [4, -3, 0])}deg)`,
                padding: "12px 16px",
                borderRadius: 16,
                backgroundColor: TUTORIAL_COLORS.white,
                border: `2px solid ${TUTORIAL_COLORS.primary}`,
                boxShadow: "0 18px 40px rgba(124, 58, 237, 0.24)",
                display: "flex",
                alignItems: "center",
                gap: 12,
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 10,
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <Img
                  src={staticFile(DEMO_PHOTO_SRC)}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: TUTORIAL_COLORS.text,
                  }}
                >
                  {DEMO_FILE.originalName}
                </span>
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TUTORIAL_COLORS.scorePoor,
                  }}
                >
                  {DEMO_FILE.originalSizeLabel}
                </span>
              </div>
            </div>
          ) : null}

          {/* Animated Cursor dragging the file into Squoosh */}
          <CursorAnimation
            size={42}
            waypoints={[
              { frame: 180, x: 740, y: 620 },
              { frame: 210, x: 650, y: 585, click: true },
              { frame: 275, x: 430, y: 315, click: true },
              { frame: 310, x: 180, y: 635 },
              { frame: 375, x: 180, y: 635 },
            ]}
          />
        </BrowserFrame>
      </div>
    </AbsoluteFill>
  );
};
