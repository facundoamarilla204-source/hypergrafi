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
import { DEMO_FILE, SQUOOSH_URL, SquooshFormat } from "../data";
import {
  SquooshCompressPanel,
  SquooshSplitViewport,
  SquooshTopToolbar,
} from "../components/SquooshUI";

/**
 * Escena 03 — Elegimos el formato WebP (0:16 – 0:26 | frames 480–780)
 */
export const Scene03SelectWebP: React.FC = () => {
  const frame = useCurrentFrame();

  // Zoom controlado hacia el panel inferior derecho Compress
  const zoomScale = interpolate(frame, [6, 32, 195, 228], [1, 1.24, 1.24, 1.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  const zoomX = interpolate(frame, [6, 32, 195, 228], [0, -108, -108, -82], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  const zoomY = interpolate(frame, [6, 32, 195, 228], [0, -110, -110, -84], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  // Secuencia sincronizada con "elegí el formato WebP..." (local 33..87):
  // 1) Clic en desplegable (frame 38) -> abre lista (38..78)
  // 2) Hover sobre WebP (58..78) -> clic en WebP (78)
  // 3) Ajuste del slider de Quality de 85 -> 75 (115..165)
  const dropdownOpen = frame >= 38 && frame < 78;
  const hoveredFormat: SquooshFormat | undefined =
    frame >= 58 && frame < 78 ? "WebP" : undefined;
  const selectedFormat: SquooshFormat = frame >= 78 ? "WebP" : "MozJPEG";

  const quality = interpolate(frame, [115, 165], [85, DEMO_FILE.optimizedQuality], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  // Tamaño estimado en tiempo real mientras cambia formato y calidad
  const currentSizeKb =
    selectedFormat === "MozJPEG"
      ? 890
      : Math.round(
          interpolate(frame, [78, 115, 165], [220, 220, DEMO_FILE.optimizedSizeKb], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: MOTION_EASE.out,
          })
        );

  const currentDelta =
    selectedFormat === "MozJPEG"
      ? "-72%"
      : `-${Math.round((1 - currentSizeKb / (DEMO_FILE.originalSizeMb * 1024)) * 100)}%`;

  // Posición X del cursor siguiendo el thumb del slider (de 85% a 75%)
  const sliderThumbX = interpolate(quality, [75, 85], [768, 800], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
      <StepIndicator step="02" label="Elegí el formato WebP" />

      <TutorialTitle
        align="left"
        fontSize={52}
        delayFrames={4}
        title={
          <>
            Seleccioná{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>WebP</span> y calidad 75
          </>
        }
        subtitle="El formato ideal para la web: pesa mucho menos y mantiene la nitidez."
      />

      {/* Zoomable Squoosh Stage */}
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
          <BrowserFrame url={SQUOOSH_URL} variant="desktop" width="100%" height={790} animateEnter={false}>
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
              <SquooshTopToolbar zoomLabel="100%" fileName={DEMO_FILE.originalName} />

              <div style={{ flex: 1, position: "relative" }}>
                <SquooshSplitViewport
                  splitRatio={0.46}
                  showLabels={false}
                  imagePadding={22}
                />

                {/* Highlighted Compress Panel bottom-right */}
                <div
                  style={{
                    position: "absolute",
                    right: 22,
                    bottom: 24,
                    zIndex: 25,
                  }}
                >
                  <HighlightBox
                    visible={frame >= 24}
                    delayFrames={24}
                    label={
                      frame >= 112
                        ? "Calidad 75 · equilibrio perfecto"
                        : "Elegí WebP en Compress"
                    }
                    labelPosition="top"
                    borderRadius={20}
                    style={{ padding: 6 }}
                  >
                    <SquooshCompressPanel
                      format={selectedFormat}
                      dropdownOpen={dropdownOpen}
                      hoveredFormat={hoveredFormat}
                      quality={quality}
                      sizeLabel={`${currentSizeKb} KB`}
                      deltaLabel={currentDelta}
                    />
                  </HighlightBox>
                </div>
              </div>
            </div>

            {/* Cursor clicking dropdown -> picking WebP -> adjusting Quality to 75 */}
            <CursorAnimation
              size={40}
              waypoints={[
                { frame: 18, x: 520, y: 420 },
                { frame: 38, x: 710, y: 515, click: true },
                { frame: 60, x: 710, y: 604 },
                { frame: 78, x: 710, y: 604, click: true },
                { frame: 115, x: 800, y: 608, click: true },
                { frame: 165, x: sliderThumbX, y: 608 },
                { frame: 226, x: sliderThumbX, y: 608 },
              ]}
            />
          </BrowserFrame>
        </div>
      </div>
    </AbsoluteFill>
  );
};
