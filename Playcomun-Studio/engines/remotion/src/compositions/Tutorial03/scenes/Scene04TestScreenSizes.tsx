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
import { DEMO_URL, DevicePresetName } from "../data";
import {
  CHROME_DEVTOOLS_UI,
  DeviceToolbarBar,
  MockWebPageContent,
} from "../components/ChromeDevToolsUI";

/**
 * Escena 04 — Probamos distintos tamaños (0:21.6 – 0:28.6 | frames 648–858 | duration 210)
 */
export const Scene04TestScreenSizes: React.FC = () => {
  const frame = useCurrentFrame();

  // 1) Desplegable de dispositivos (frames 28..76): Responsive -> iPhone 14 Pro -> Pixel 7 -> Responsive
  const dropdownOpen = frame >= 28 && frame < 68;
  const hoveredDevice: DevicePresetName | undefined =
    frame >= 44 && frame < 68 ? "iPhone 14 Pro" : undefined;

  const currentDevice: DevicePresetName =
    frame < 68 ? "Responsive" : frame < 96 ? "iPhone 14 Pro" : "Responsive";

  // 2) Arrastre del borde derecho del viewport (frames 102..200)
  // Ancho real en píxeles mostrado en la barra superior: 390 -> 540 -> 360 -> 412
  const simulatedWidthPx = interpolate(
    frame,
    [0, 102, 144, 178, 202],
    [390, 390, 540, 360, 412],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: MOTION_EASE.inOut,
    }
  );

  // Ancho visual del viewport dentro del BrowserFrame (en px sobre 904px disponibles)
  const visualViewportPx = interpolate(simulatedWidthPx, [360, 540], [380, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Posición X del manejador derecho del viewport centrado dentro del BrowserFrame (ancho ~904)
  const handleX = Math.round(452 + visualViewportPx / 2 + 12);

  // Zoom sutil al selector superior durante la primera mitad, luego vuelve a 1.0 para el arrastre
  const zoomScale = interpolate(frame, [6, 26, 74, 98], [1, 1.16, 1.16, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  const zoomY = interpolate(frame, [6, 26, 74, 98], [0, 48, 48, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  const isWidePreview = simulatedWidthPx >= 480;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TUTORIAL_COLORS.lavender,
        paddingTop: REELS_SAFE_ZONES.top,
        paddingBottom: REELS_SAFE_ZONES.bottom,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 24,
      }}
    >
      <StepIndicator step="03" label="Probá distintos tamaños" />

      <TutorialTitle
        align="left"
        fontSize={52}
        delayFrames={4}
        title={
          <>
            Elegí modelos o{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>arrastrá los bordes</span>
          </>
        }
        subtitle="Comprobá cómo se adapta tu diseño en cada ancho de pantalla."
      />

      {/* Device Emulator Stage */}
      <div
        style={{
          position: "relative",
          width: "100%",
          marginTop: 6,
          overflow: "hidden",
          borderRadius: 24,
        }}
      >
        <div
          style={{
            transform: `translateY(${zoomY}px) scale(${zoomScale})`,
            transformOrigin: "center top",
          }}
        >
          <BrowserFrame url={DEMO_URL} variant="desktop" width="100%" height={750} animateEnter={false}>
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                backgroundColor: CHROME_DEVTOOLS_UI.canvasBg,
                position: "relative",
              }}
            >
              {/* Authentic Device Toolbar */}
              <div style={{ position: "relative" }}>
                <DeviceToolbarBar
                  deviceName={currentDevice}
                  widthPx={simulatedWidthPx}
                  heightPx={844}
                  zoomLabel="100%"
                  dropdownOpen={dropdownOpen}
                  hoveredDevice={hoveredDevice}
                />

                {frame >= 14 && frame < 92 ? (
                  <HighlightBox
                    delayFrames={14}
                    label="Selector de dispositivos"
                    labelPosition="bottom"
                    borderRadius={10}
                    style={{
                      position: "absolute",
                      left: 224,
                      top: 4,
                      width: 170,
                      height: 38,
                      pointerEvents: "none",
                    }}
                  />
                ) : null}
              </div>

              {/* Resizable Centered Viewport with Right Drag Handle */}
              <div
                style={{
                  flex: 1,
                  padding: "22px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "stretch",
                    height: "100%",
                  }}
                >
                  {/* Responsive Viewport Screen */}
                  <div
                    style={{
                      width: visualViewportPx,
                      height: "100%",
                      borderRadius: 16,
                      backgroundColor: TUTORIAL_COLORS.white,
                      border: `2px solid ${
                        frame >= 100 ? TUTORIAL_COLORS.primary : CHROME_DEVTOOLS_UI.border
                      }`,
                      boxShadow: "0 20px 48px rgba(17, 17, 17, 0.14)",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <MockWebPageContent mode="mobile-good" compact={!isWidePreview} />
                  </div>

                  {/* Right Resize Handle Bar */}
                  <div
                    style={{
                      width: 18,
                      marginLeft: 6,
                      borderRadius: 8,
                      backgroundColor: frame >= 100 ? "rgba(124, 58, 237, 0.16)" : "#D1D5DB",
                      border: `1.5px solid ${
                        frame >= 100 ? TUTORIAL_COLORS.primary : "#9CA3AF"
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        width: 4,
                        height: 44,
                        borderRadius: 99,
                        backgroundColor: frame >= 100 ? TUTORIAL_COLORS.primary : "#6B7280",
                      }}
                    />
                  </div>
                </div>

                {/* Live Width Floating Badge */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 18,
                    right: 22,
                    padding: "8px 16px",
                    borderRadius: 99,
                    backgroundColor: TUTORIAL_COLORS.primary,
                    color: TUTORIAL_COLORS.white,
                    fontFamily: TUTORIAL_FONTS.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    boxShadow: "0 10px 24px rgba(124, 58, 237, 0.28)",
                  }}
                >
                  {Math.round(simulatedWidthPx)} × 844 px
                </div>
              </div>

              {/* Animated Cursor: selects iPhone 14 Pro -> drags right resize handle */}
              <CursorAnimation
                size={40}
                waypoints={[
                  { frame: 14, x: 460, y: 180 },
                  { frame: 28, x: 300, y: 24, click: true },
                  { frame: 52, x: 300, y: 98 },
                  { frame: 66, x: 300, y: 98, click: true },
                  { frame: 102, x: handleX, y: 360, click: true },
                  { frame: 144, x: handleX, y: 360 },
                  { frame: 178, x: handleX, y: 360 },
                  { frame: 202, x: handleX, y: 360 },
                ]}
              />
            </div>
          </BrowserFrame>
        </div>
      </div>
    </AbsoluteFill>
  );
};
