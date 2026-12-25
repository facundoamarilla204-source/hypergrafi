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
  // Zoom exacto arriba en la barra de inspección mientras escribe la URL
  { frame: 66, zoom: 1.5, focusX: 0.56, focusY: 0.08 },
  { frame: 132, zoom: 1.5, focusX: 0.56, focusY: 0.08 },
  // Baja siguiendo al cursor directo al botón "Solicitar indexación"
  { frame: 170, zoom: 1.58, focusX: 0.84, focusY: 0.42 },
  { frame: 256, zoom: 1.58, focusX: 0.84, focusY: 0.42 },
  // Zoom-out suave para leer el estado completo y la aclaración
  { frame: 316, zoom: 1.0, focusX: 0.5, focusY: 0.5 },
];

const CURSOR_WAYPOINTS: CursorWaypoint[] = [
  { frame: 18, x: 400, y: 400 },
  { frame: 64, x: 520, y: 32, click: true },
  { frame: 126, x: 575, y: 32 },
  { frame: 176, x: 790, y: 236, click: true },
  { frame: 295, x: 802, y: 244 },
];

/**
 * Escena 04 — Inspección de URLs (19–27 s | frames 570–810, duración 240)
 * Cursor + zoom dinámico sobre la barra de inspección y el botón "Solicitar indexación".
 */
export const Scene04UrlInspect: React.FC = () => {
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

  const typedUrl = getTypedText(
    "https://tunegocio.com/servicios",
    frame,
    68,
    126
  );
  const isRequested = frame >= 180;
  const btnPress =
    frame >= 174 && frame <= 182
      ? interpolate(frame, [174, 177, 182], [1, 0.93, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const noteEnter = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: GSC_SPRING.smooth,
  });

  const slot = GSC_CAPTURE_SLOTS.urlInspect;

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <GscEditorialBackdrop showGrid />
      <GscCornerBrand sectionTag="Inspección de URLs" />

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
            title="Inspección de URLs"
            subtitle="Pedí la primera pasada en tu inicio y tus páginas clave."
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
              activeNav="Inspección de URLs"
              searchBarValue={
                typedUrl || 'Inspeccionar cualquier URL en "tunegocio.com"'
              }
              propertyLabel="tunegocio.com"
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* Ficha de estado real de URL en GSC */}
                <div
                  style={{
                    padding: "18px 18px",
                    borderRadius: 10,
                    backgroundColor: GSC_COLORS.gscBg,
                    border: isRequested
                      ? `1.5px solid ${GSC_COLORS.primary}`
                      : `1px solid ${GSC_COLORS.gscBorder}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: GSC_FONTS.body,
                        fontSize: 17,
                        fontWeight: 600,
                        color: GSC_COLORS.gscInk,
                      }}
                    >
                      {isRequested
                        ? "Indexación solicitada"
                        : "La URL no está en Google"}
                    </div>
                    <div
                      style={{
                        fontFamily: GSC_FONTS.body,
                        fontSize: 13,
                        color: GSC_COLORS.gscMuted,
                        marginTop: 4,
                        lineHeight: 1.35,
                      }}
                    >
                      {isRequested
                        ? "Se añadió la URL a una cola de rastreo prioritaria."
                        : "Puede aparecer en los resultados una vez rastreada."}
                    </div>
                  </div>

                  {/* Botón "Solicitar indexación" resaltado con #7C3AED */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingTop: 12,
                      borderTop: `1px solid ${GSC_COLORS.gscBorder}`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: GSC_FONTS.mono,
                        fontSize: 14,
                        color: GSC_COLORS.gscMuted,
                      }}
                    >
                      /  ·  /servicios
                    </span>

                    <div
                      style={{
                        padding: "10px 18px",
                        borderRadius: 8,
                        backgroundColor: isRequested
                          ? GSC_COLORS.surface
                          : GSC_COLORS.primary,
                        border: `1.5px solid ${GSC_COLORS.primary}`,
                        fontFamily: GSC_FONTS.body,
                        fontSize: 14,
                        fontWeight: 600,
                        color: isRequested
                          ? GSC_COLORS.primary
                          : GSC_COLORS.bg,
                        transform: `scale(${btnPress})`,
                      }}
                    >
                      {isRequested
                        ? "Indexación solicitada"
                        : "Solicitar indexación"}
                    </div>
                  </div>
                </div>

                {/* Detalles técnicos de rastreo */}
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: 10,
                    backgroundColor: GSC_COLORS.gscBg,
                    border: `1px solid ${GSC_COLORS.gscBorder}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    fontFamily: GSC_FONTS.body,
                    fontSize: 14,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      color: GSC_COLORS.gscInk,
                    }}
                  >
                    <span>Indexación de páginas</span>
                    <span style={{ color: GSC_COLORS.gscGreen, fontWeight: 600 }}>
                      Disponible para rastreo
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      color: GSC_COLORS.gscMuted,
                    }}
                  >
                    <span>URL canónica declarada</span>
                    <span style={{ fontFamily: GSC_FONTS.mono, fontSize: 13 }}>
                      https://tunegocio.com/servicios
                    </span>
                  </div>
                </div>
              </div>
            </RealGscWindow>
          </CameraStage>
        </div>

        {/* Aclaración editorial clave */}
        <div
          style={{
            padding: "16px 22px",
            borderRadius: 16,
            backgroundColor: GSC_COLORS.surface,
            border: `1.5px solid ${GSC_COLORS.border}`,
            fontFamily: GSC_FONTS.body,
            fontSize: 21,
            fontWeight: 600,
            color: GSC_COLORS.ink,
            textAlign: "center",
            opacity: noteEnter,
            translate: `0px ${interpolate(noteEnter, [0, 1], [10, 0])}px`,
          }}
        >
          Acelera la primera pasada, pero{" "}
          <span style={{ color: GSC_COLORS.primary }}>
            no reemplaza una buena estructura
          </span>
          .
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
