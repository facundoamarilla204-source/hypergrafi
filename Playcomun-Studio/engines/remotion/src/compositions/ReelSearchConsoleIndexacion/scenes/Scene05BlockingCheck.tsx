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
  // Zoom exacto sobre la fila robots.txt
  { frame: 70, zoom: 1.5, focusX: 0.6, focusY: 0.28 },
  { frame: 146, zoom: 1.5, focusX: 0.6, focusY: 0.28 },
  // Paneo suave hacia la fila noindex y tarjetas de confirmación
  { frame: 184, zoom: 1.5, focusX: 0.62, focusY: 0.48 },
  { frame: 256, zoom: 1.5, focusX: 0.62, focusY: 0.48 },
  // Vuelve a plano completo
  { frame: 304, zoom: 1.0, focusX: 0.5, focusY: 0.5 },
];

const CURSOR_WAYPOINTS: CursorWaypoint[] = [
  { frame: 20, x: 340, y: 400 },
  { frame: 74, x: 540, y: 156, click: true },
  { frame: 142, x: 560, y: 162 },
  { frame: 188, x: 540, y: 226, click: true },
  { frame: 252, x: 640, y: 316 },
  { frame: 308, x: 655, y: 324 },
];

/**
 * Escena 05 — Bloqueos ocultos (27–35 s | frames 810–1050, duración 240)
 * Vista fiel de diagnóstico (Páginas / Inspección) con cursor y zoom-follow
 * revisando robots.txt y etiquetas noindex.
 */
export const Scene05BlockingCheck: React.FC = () => {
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

  const robotsChecked = frame >= 76;
  const noindexChecked = frame >= 190;

  const slot = GSC_CAPTURE_SLOTS.blockingCheck;

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <GscEditorialBackdrop showGrid />
      <GscCornerBrand sectionTag="Páginas · Diagnóstico" />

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
            title="Chequeá bloqueos ocultos"
            subtitle="Verificá robots.txt y etiquetas noindex en Páginas e Inspección."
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
              activeNav="Páginas"
              propertyLabel="tunegocio.com"
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div
                  style={{
                    fontFamily: GSC_FONTS.body,
                    fontSize: 16,
                    fontWeight: 600,
                    color: GSC_COLORS.gscInk,
                  }}
                >
                  Por qué no se indexan páginas
                </div>

                {/* Lista de motivos reales de GSC con highlight al pasar el cursor */}
                <div
                  style={{
                    borderRadius: 10,
                    backgroundColor: GSC_COLORS.gscBg,
                    border: `1px solid ${GSC_COLORS.gscBorder}`,
                    overflow: "hidden",
                  }}
                >
                  {[
                    {
                      reason: "Bloqueada por el archivo robots.txt",
                      code: "Disallow: /",
                      active: robotsChecked && !noindexChecked,
                      verified: robotsChecked,
                    },
                    {
                      reason: 'Excluida por una etiqueta "noindex"',
                      code: "meta noindex",
                      active: noindexChecked,
                      verified: noindexChecked,
                    },
                  ].map((row, idx) => (
                    <div
                      key={row.reason}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "14px 16px",
                        backgroundColor: row.active
                          ? GSC_COLORS.gscBlueSoft
                          : GSC_COLORS.gscBg,
                        borderTop:
                          idx > 0 ? `1px solid ${GSC_COLORS.gscBorder}` : "none",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: GSC_FONTS.body,
                            fontSize: 14,
                            fontWeight: 600,
                            color: GSC_COLORS.gscInk,
                          }}
                        >
                          {row.reason}
                        </div>
                        <div
                          style={{
                            fontFamily: GSC_FONTS.mono,
                            fontSize: 12,
                            color: row.verified
                              ? GSC_COLORS.gscGreen
                              : GSC_COLORS.gscRed,
                            marginTop: 3,
                          }}
                        >
                          {row.verified ? `Sin bloqueo (${row.code})` : `Revisar: ${row.code}`}
                        </div>
                      </div>

                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: 999,
                          backgroundColor: row.verified
                            ? GSC_COLORS.gscGreenSoft
                            : GSC_COLORS.gscChrome,
                          fontFamily: GSC_FONTS.mono,
                          fontSize: 13,
                          fontWeight: 700,
                          color: row.verified
                            ? GSC_COLORS.gscGreen
                            : GSC_COLORS.gscMuted,
                        }}
                      >
                        {row.verified ? "0 errores" : "Revisando"}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Confirmaciones de rastreo e indexación */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      padding: "12px 14px",
                      borderRadius: 10,
                      backgroundColor: robotsChecked
                        ? GSC_COLORS.gscGreenSoft
                        : GSC_COLORS.gscBg,
                      border: `1px solid ${
                        robotsChecked ? GSC_COLORS.gscGreen : GSC_COLORS.gscBorder
                      }`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: GSC_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: robotsChecked
                          ? GSC_COLORS.gscGreen
                          : GSC_COLORS.gscMuted,
                        marginBottom: 4,
                      }}
                    >
                      robots.txt
                    </div>
                    <div
                      style={{
                        fontFamily: GSC_FONTS.body,
                        fontSize: 13,
                        color: GSC_COLORS.gscInk,
                      }}
                    >
                      ¿Se permite el rastreo? {robotsChecked ? "Sí" : "..."}
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "12px 14px",
                      borderRadius: 10,
                      backgroundColor: noindexChecked
                        ? GSC_COLORS.gscGreenSoft
                        : GSC_COLORS.gscBg,
                      border: `1px solid ${
                        noindexChecked ? GSC_COLORS.gscGreen : GSC_COLORS.gscBorder
                      }`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: GSC_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: noindexChecked
                          ? GSC_COLORS.gscGreen
                          : GSC_COLORS.gscMuted,
                        marginBottom: 4,
                      }}
                    >
                      Indexación
                    </div>
                    <div
                      style={{
                        fontFamily: GSC_FONTS.body,
                        fontSize: 13,
                        color: GSC_COLORS.gscInk,
                      }}
                    >
                      ¿Se permite indexar? {noindexChecked ? "Sí" : "..."}
                    </div>
                  </div>
                </div>
              </div>
            </RealGscWindow>
          </CameraStage>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
