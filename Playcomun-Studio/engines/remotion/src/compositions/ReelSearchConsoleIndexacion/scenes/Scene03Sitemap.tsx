import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CameraStage,
  CameraWaypoint,
  CursorWaypoint,
  getTypedText,
  GscCornerBrand,
  GscEditorialBackdrop,
  GscSectionHeader,
  RealGscWindow,
} from "../components/GscPrimitives";
import {
  GSC_CAPTURE_SLOTS,
  GSC_COLORS,
  GSC_FONTS,
  GSC_SAFE_ZONE,
  GSC_SPRING,
} from "../tokens";

const CAMERA_WAYPOINTS: CameraWaypoint[] = [
  { frame: 0, zoom: 1.0, focusX: 0.5, focusY: 0.5 },
  { frame: 32, zoom: 1.0, focusX: 0.5, focusY: 0.5 },
  // Zoom exacto en el input de sitemap.xml
  { frame: 66, zoom: 1.52, focusX: 0.55, focusY: 0.28 },
  { frame: 132, zoom: 1.52, focusX: 0.62, focusY: 0.28 },
  // Paneo siguiendo al cursor hasta el botón "Enviar"
  { frame: 162, zoom: 1.56, focusX: 0.88, focusY: 0.28 },
  // Baja hacia la tabla "Sitemaps enviados" con estado Correcto
  { frame: 210, zoom: 1.44, focusX: 0.64, focusY: 0.58 },
  { frame: 274, zoom: 1.44, focusX: 0.64, focusY: 0.58 },
  // Vuelve a plano general
  { frame: 318, zoom: 1.0, focusX: 0.5, focusY: 0.5 },
];

const CURSOR_WAYPOINTS: CursorWaypoint[] = [
  { frame: 18, x: 320, y: 410 },
  { frame: 64, x: 510, y: 160, click: true },
  { frame: 128, x: 575, y: 160 },
  { frame: 164, x: 834, y: 160, click: true },
  { frame: 218, x: 610, y: 332 },
  { frame: 300, x: 625, y: 340 },
];

/**
 * Escena 03 — Sitemaps (12–19 s | frames 360–570, duración 210)
 * UI fiel en Sitemaps con cursor + zoom dinámico: tipea sitemap.xml,
 * hace click en Enviar y confirma el estado Correcto en la tabla.
 */
export const Scene03Sitemap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerEnter = spring({
    frame,
    fps,
    config: GSC_SPRING.crisp,
  });

  const windowEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: GSC_SPRING.smooth,
  });

  const typedPath = getTypedText("sitemap.xml", frame, 70, 126);
  const isSubmitted = frame >= 168;
  const btnPress =
    frame >= 162 && frame <= 170
      ? interpolate(frame, [162, 165, 170], [1, 0.94, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const noteEnter = spring({
    frame: Math.max(0, frame - 180),
    fps,
    config: GSC_SPRING.smooth,
  });

  const slot = GSC_CAPTURE_SLOTS.sitemaps;

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <GscEditorialBackdrop showGrid />
      <GscCornerBrand sectionTag="Sitemaps" />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          paddingTop: 204,
          paddingBottom: 380,
          paddingLeft: GSC_SAFE_ZONE.left,
          paddingRight: GSC_SAFE_ZONE.right,
          gap: 26,
        }}
      >
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [16, 0])}px`,
          }}
        >
          <GscSectionHeader
            title="Enviá tu sitemap.xml"
            subtitle="Dejale el mapa ordenado de las rutas principales desde Sitemaps."
          />
        </div>

        <div
          style={{
            opacity: windowEnter,
            translate: `0px ${interpolate(windowEnter, [0, 1], [18, 0])}px`,
          }}
        >
          <CameraStage
            cameraWaypoints={CAMERA_WAYPOINTS}
            cursorWaypoints={CURSOR_WAYPOINTS}
          >
            <RealGscWindow
              slotId={slot.slotId}
              assetPath={slot.assetPath}
              available={slot.available}
              activeNav="Sitemaps"
              propertyLabel="tunegocio.com"
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {/* Tarjeta "Añadir un sitemap nuevo" */}
                <div
                  style={{
                    padding: "18px 18px",
                    borderRadius: 10,
                    backgroundColor: GSC_COLORS.gscBg,
                    border: `1px solid ${GSC_COLORS.gscBorder}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      fontFamily: GSC_FONTS.body,
                      fontSize: 17,
                      fontWeight: 600,
                      color: GSC_COLORS.gscInk,
                    }}
                  >
                    Añadir un sitemap nuevo
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div
                      style={{
                        flex: 1,
                        padding: "10px 12px",
                        borderRadius: 6,
                        borderBottom: `2px solid ${GSC_COLORS.gscBlue}`,
                        backgroundColor: GSC_COLORS.gscChrome,
                        fontFamily: GSC_FONTS.mono,
                        fontSize: 15,
                        color: GSC_COLORS.gscInk,
                      }}
                    >
                      <span style={{ color: GSC_COLORS.gscMuted }}>
                        https://tunegocio.com/
                      </span>
                      <span>{typedPath}</span>
                      {frame >= 64 && frame < 130 ? (
                        <span style={{ color: GSC_COLORS.gscBlue }}>|</span>
                      ) : null}
                    </div>
                    <div
                      style={{
                        padding: "10px 18px",
                        borderRadius: 6,
                        backgroundColor: GSC_COLORS.gscBlue,
                        fontFamily: GSC_FONTS.body,
                        fontSize: 14,
                        fontWeight: 600,
                        color: GSC_COLORS.gscBg,
                        transform: `scale(${btnPress})`,
                      }}
                    >
                      Enviar
                    </div>
                  </div>
                </div>

                {/* Tabla "Sitemaps enviados" */}
                <div
                  style={{
                    borderRadius: 10,
                    backgroundColor: GSC_COLORS.gscBg,
                    border: isSubmitted
                      ? `1.5px solid ${GSC_COLORS.gscGreen}`
                      : `1px solid ${GSC_COLORS.gscBorder}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      padding: "12px 16px",
                      borderBottom: `1px solid ${GSC_COLORS.gscBorder}`,
                      fontFamily: GSC_FONTS.body,
                      fontSize: 15,
                      fontWeight: 600,
                      color: GSC_COLORS.gscInk,
                    }}
                  >
                    Sitemaps enviados
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1.6fr 1fr 0.9fr",
                      padding: "10px 16px",
                      borderBottom: `1px solid ${GSC_COLORS.gscBorder}`,
                      fontFamily: GSC_FONTS.body,
                      fontSize: 13,
                      fontWeight: 600,
                      color: GSC_COLORS.gscMuted,
                    }}
                  >
                    <span>Sitemap</span>
                    <span>Estado</span>
                    <span>URLs</span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1.6fr 1fr 0.9fr",
                      padding: "14px 16px",
                      alignItems: "center",
                      fontFamily: GSC_FONTS.body,
                      fontSize: 14,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: GSC_FONTS.mono,
                        color: GSC_COLORS.gscInk,
                      }}
                    >
                      /sitemap.xml
                    </span>
                    <span
                      style={{
                        fontWeight: 600,
                        color: isSubmitted
                          ? GSC_COLORS.gscGreen
                          : GSC_COLORS.gscMuted,
                      }}
                    >
                      {isSubmitted ? "Correcto" : "Pendiente"}
                    </span>
                    <span style={{ color: GSC_COLORS.gscInk }}>
                      {isSubmitted ? "14" : "—"}
                    </span>
                  </div>
                </div>
              </div>
            </RealGscWindow>
          </CameraStage>
        </div>

        {/* Nota corta Playcomun sobre rutas clave */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 20px",
            borderRadius: 16,
            backgroundColor: GSC_COLORS.surface,
            border: `1.5px solid ${GSC_COLORS.border}`,
            opacity: noteEnter,
            translate: `0px ${interpolate(noteEnter, [0, 1], [10, 0])}px`,
          }}
        >
          <span
            style={{
              fontFamily: GSC_FONTS.body,
              fontSize: 20,
              fontWeight: 600,
              color: GSC_COLORS.ink,
            }}
          >
            Rutas principales en el mapa:
          </span>
          <span
            style={{
              fontFamily: GSC_FONTS.mono,
              fontSize: 19,
              fontWeight: 600,
              color: GSC_COLORS.primary,
            }}
          >
            /  ·  /servicios  ·  /casos
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
