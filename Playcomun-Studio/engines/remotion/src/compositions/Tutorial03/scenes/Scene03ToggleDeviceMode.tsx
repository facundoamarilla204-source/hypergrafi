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
  TutorialTitle,
} from "../../../shared";
import { DEMO_URL } from "../data";
import {
  CHROME_DEVTOOLS_UI,
  DeviceToolbarBar,
  DevToolsSidePanel,
  MockWebPageContent,
} from "../components/ChromeDevToolsUI";

/**
 * Escena 03 — Activamos el modo dispositivo (0:14.0 – 0:21.6 | frames 420–648 | duration 228)
 */
export const Scene03ToggleDeviceMode: React.FC = () => {
  const frame = useCurrentFrame();

  // Clic en el ícono "Toggle device toolbar" en frame 114 (justo antes de "Listo: tu navegador...")
  const isDeviceMode = frame >= 116;

  // Zoom controlado hacia la barra superior de DevTools (frames 12..42),
  // luego vuelve a escala 1.0 al activarse el modo dispositivo (frames 120..154)
  const zoomScale = interpolate(frame, [8, 38, 118, 152], [1, 1.48, 1.48, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  const zoomX = interpolate(frame, [8, 38, 118, 152], [0, -145, -145, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  const zoomY = interpolate(frame, [8, 38, 118, 152], [0, 185, 185, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  // Transición suave del viewport de escritorio -> celular 390×844
  const mobileMorph = interpolate(frame, [116, 156], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  const viewportWidthPct = interpolate(mobileMorph, [0, 1], [100, 62]);
  const viewportPadding = interpolate(mobileMorph, [0, 1], [0, 22]);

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
      <StepIndicator step="02" label="Activá el modo dispositivo" />

      <TutorialTitle
        align="left"
        fontSize={52}
        delayFrames={4}
        title={
          <>
            Tocá el ícono de{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>celular y tablet</span>
          </>
        }
        subtitle="Tu navegador se convierte en una pantalla de teléfono real."
      />

      {/* Zoomable Browser + Chrome DevTools Stage */}
      <div
        style={{
          position: "relative",
          width: "100%",
          marginTop: 8,
          overflow: "hidden",
          borderRadius: 24,
        }}
      >
        <div
          style={{
            transform: `translate(${zoomX}px, ${zoomY}px) scale(${zoomScale})`,
            transformOrigin: "center center",
          }}
        >
          <BrowserFrame url={DEMO_URL} variant="desktop" width="100%" height={760} animateEnter={false}>
            <div style={{ width: "100%", height: "100%", display: "flex", position: "relative" }}>
              {/* Left side: Webpage (morphs into Device Toolbar + 390×844 mobile viewport) */}
              <div
                style={{
                  flex: 1,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: isDeviceMode ? CHROME_DEVTOOLS_UI.canvasBg : "#FFFFFF",
                }}
              >
                {isDeviceMode ? (
                  <div style={{ opacity: mobileMorph }}>
                    <DeviceToolbarBar
                      deviceName="iPhone 14 Pro"
                      widthPx={390}
                      heightPx={844}
                      zoomLabel="100%"
                    />
                  </div>
                ) : null}

                <div
                  style={{
                    flex: 1,
                    padding: viewportPadding,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "stretch",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${viewportWidthPct}%`,
                      height: "100%",
                      borderRadius: isDeviceMode ? 14 : 0,
                      overflow: "hidden",
                      boxShadow: isDeviceMode ? "0 18px 42px rgba(17, 17, 17, 0.16)" : "none",
                      border: isDeviceMode ? `1.5px solid ${CHROME_DEVTOOLS_UI.border}` : "none",
                      backgroundColor: "#FFFFFF",
                    }}
                  >
                    <MockWebPageContent mode={isDeviceMode ? "mobile-good" : "desktop"} compact />
                  </div>
                </div>
              </div>

              {/* Right side: Chrome DevTools Panel */}
              <div style={{ position: "relative", width: 320, height: "100%", flexShrink: 0 }}>
                <DevToolsSidePanel width={320} deviceToolbarActive={isDeviceMode} compact />

                {/* Violet HighlightBox around Toggle Device Toolbar icon */}
                {frame >= 32 && frame < 138 ? (
                  <HighlightBox
                    delayFrames={32}
                    label="Toggle device toolbar"
                    labelPosition="bottom"
                    borderRadius={10}
                    style={{
                      position: "absolute",
                      left: 42,
                      top: 3,
                      width: 36,
                      height: 36,
                      pointerEvents: "none",
                    }}
                  />
                ) : null}
              </div>
            </div>

            {/* Animated Cursor moving to Toggle Device Toolbar icon and clicking */}
            <CursorAnimation
              size={38}
              waypoints={[
                { frame: 26, x: 460, y: 260 },
                { frame: 82, x: 642, y: 24 },
                { frame: 114, x: 642, y: 24, click: true },
                { frame: 170, x: 340, y: 320 },
                { frame: 220, x: 340, y: 320 },
              ]}
            />
          </BrowserFrame>
        </div>
      </div>
    </AbsoluteFill>
  );
};
