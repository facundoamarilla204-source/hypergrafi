import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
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

const COVERAGE_CAMERA: CameraWaypoint[] = [
  { frame: 0, zoom: 1.0, focusX: 0.5, focusY: 0.5 },
  { frame: 36, zoom: 1.0, focusX: 0.5, focusY: 0.5 },
  // Zoom siguiendo al cursor en tarjetas Indexadas / Sin indexar
  { frame: 84, zoom: 1.48, focusX: 0.72, focusY: 0.25 },
  { frame: 156, zoom: 1.48, focusX: 0.72, focusY: 0.25 },
  // Baja hacia el botón "Validar corrección"
  { frame: 196, zoom: 1.56, focusX: 0.86, focusY: 0.44 },
  { frame: 274, zoom: 1.56, focusX: 0.86, focusY: 0.44 },
  { frame: 316, zoom: 1.04, focusX: 0.5, focusY: 0.5 },
];

const COVERAGE_CURSOR: CursorWaypoint[] = [
  { frame: 18, x: 406, y: 140 },
  { frame: 92, x: 738, y: 140 },
  { frame: 204, x: 800, y: 250, click: true },
  { frame: 300, x: 810, y: 256 },
];

/**
 * Escena 06 — Cobertura, errores y cierre (35–44 s | frames 1050–1320, duración 270)
 * Subfase A (frames 0–145): panel real de Páginas con cursor + zoom-follow en Validar corrección.
 * Subfase B (frames 145–270): cierre editorial Playcomun con emblema plano 2D y CTA.
 */
export const Scene06FollowUpOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isOutroPhase = frame >= 324;
  const isValidated = frame >= 208;
  const btnPress =
    frame >= 202 && frame <= 210
      ? interpolate(frame, [202, 205, 210], [1, 0.94, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const slot = GSC_CAPTURE_SLOTS.pagesCoverage;

  const coverageEnter = spring({
    frame,
    fps,
    config: GSC_SPRING.smooth,
  });

  const coverageFadeOut = interpolate(frame, [314, 324], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const outroLocal = Math.max(0, frame - 324);
  const brandEnter = spring({
    frame: outroLocal,
    fps,
    config: GSC_SPRING.smooth,
  });
  const ctaEnter = spring({
    frame: Math.max(0, outroLocal - 12),
    fps,
    config: GSC_SPRING.crisp,
  });
  const domainEnter = spring({
    frame: Math.max(0, outroLocal - 22),
    fps,
    config: GSC_SPRING.crisp,
  });

  return (
    <AbsoluteFill>
      <GscEditorialBackdrop showGrid={!isOutroPhase} />

      {/* Subfase A: Panel real de Páginas y cobertura (35–39.8 s) */}
      {!isOutroPhase ? (
        <>
          <GscCornerBrand sectionTag="Páginas · Cobertura" />
          <AbsoluteFill
            style={{
              justifyContent: "center",
              paddingTop: 204,
              paddingBottom: 380,
              paddingLeft: GSC_SAFE_ZONE.left,
              paddingRight: GSC_SAFE_ZONE.right,
              gap: 26,
              opacity: coverageFadeOut,
            }}
          >
            <GscSectionHeader
              title="Revisá Páginas y cobertura"
              subtitle="Volvé en unos días para detectar URLs sin indexar o redirecciones rotas."
            />

            <div
              style={{
                opacity: coverageEnter,
                translate: `0px ${interpolate(coverageEnter, [0, 1], [16, 0])}px`,
              }}
            >
              <CameraStage
                cameraWaypoints={COVERAGE_CAMERA}
                cursorWaypoints={COVERAGE_CURSOR}
              >
                <RealGscWindow
                  slotId={slot.slotId}
                  assetPath={slot.assetPath}
                  available={slot.available}
                  activeNav="Páginas"
                  propertyLabel="tunegocio.com"
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {/* Resumen Indexadas vs Sin indexar */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 12,
                      }}
                    >
                      <div
                        style={{
                          padding: "16px 16px",
                          borderRadius: 10,
                          backgroundColor: GSC_COLORS.gscBg,
                          border: `1px solid ${GSC_COLORS.gscBorder}`,
                          borderTop: `4px solid ${GSC_COLORS.gscGreen}`,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: GSC_FONTS.body,
                            fontSize: 13,
                            fontWeight: 600,
                            color: GSC_COLORS.gscMuted,
                          }}
                        >
                          Indexadas
                        </div>
                        <div
                          style={{
                            fontFamily: GSC_FONTS.display,
                            fontSize: 34,
                            fontWeight: 800,
                            color: GSC_COLORS.gscInk,
                            marginTop: 4,
                          }}
                        >
                          12
                        </div>
                      </div>

                      <div
                        style={{
                          padding: "16px 16px",
                          borderRadius: 10,
                          backgroundColor: GSC_COLORS.gscBg,
                          border: `1px solid ${GSC_COLORS.gscBorder}`,
                          borderTop: `4px solid ${GSC_COLORS.gscMuted}`,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: GSC_FONTS.body,
                            fontSize: 13,
                            fontWeight: 600,
                            color: GSC_COLORS.gscMuted,
                          }}
                        >
                          Sin indexar / con error
                        </div>
                        <div
                          style={{
                            fontFamily: GSC_FONTS.display,
                            fontSize: 34,
                            fontWeight: 800,
                            color: GSC_COLORS.gscInk,
                            marginTop: 4,
                          }}
                        >
                          2
                        </div>
                      </div>
                    </div>

                    {/* Acción de validación interactiva */}
                    <div
                      style={{
                        padding: "14px 16px",
                        borderRadius: 10,
                        backgroundColor: GSC_COLORS.gscBg,
                        border: isValidated
                          ? `1.5px solid ${GSC_COLORS.gscGreen}`
                          : `1px solid ${GSC_COLORS.gscBorder}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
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
                          Página con redirección / 404
                        </div>
                        <div
                          style={{
                            fontFamily: GSC_FONTS.body,
                            fontSize: 13,
                            color: GSC_COLORS.gscMuted,
                            marginTop: 2,
                          }}
                        >
                          {isValidated
                            ? "Revisión solicitada correctamente"
                            : "Corregís el fallo y pedís validación"}
                        </div>
                      </div>

                      <span
                        style={{
                          padding: "8px 14px",
                          borderRadius: 6,
                          backgroundColor: isValidated
                            ? GSC_COLORS.gscGreenSoft
                            : GSC_COLORS.gscBlue,
                          fontFamily: GSC_FONTS.body,
                          fontSize: 13,
                          fontWeight: 600,
                          color: isValidated
                            ? GSC_COLORS.gscGreen
                            : GSC_COLORS.gscBg,
                          transform: `scale(${btnPress})`,
                        }}
                      >
                        {isValidated ? "Validación iniciada" : "Validar corrección"}
                      </span>
                    </div>
                  </div>
                </RealGscWindow>
              </CameraStage>
            </div>
          </AbsoluteFill>
        </>
      ) : (
        /* Subfase B: Cierre Playcomun con emblema plano 2D y CTA (39.8–44 s) */
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingTop: 180,
            paddingBottom: 380,
            paddingLeft: GSC_SAFE_ZONE.left,
            paddingRight: GSC_SAFE_ZONE.right,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 820,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            {/* Emblema plano 2D oficial de Playcomun */}
            <div
              style={{
                opacity: brandEnter,
                translate: `0px ${interpolate(brandEnter, [0, 1], [14, 0])}px`,
                marginBottom: 46,
              }}
            >
              <Img
                src={staticFile("logos/logo.png")}
                style={{
                  height: 112,
                  width: "auto",
                  display: "block",
                  objectFit: "contain",
                }}
              />
            </div>

            {/* CTA directo */}
            <div
              style={{
                opacity: ctaEnter,
                translate: `0px ${interpolate(ctaEnter, [0, 1], [16, 0])}px`,
                marginBottom: 40,
              }}
            >
              <div
                style={{
                  fontFamily: GSC_FONTS.display,
                  fontSize: 54,
                  fontWeight: 800,
                  lineHeight: 1.12,
                  letterSpacing: "-0.03em",
                  color: GSC_COLORS.ink,
                  marginBottom: 16,
                }}
              >
                Guardalo y hacelo hoy
                <span style={{ color: GSC_COLORS.primary }}>.</span>
              </div>

              <div
                style={{
                  fontFamily: GSC_FONTS.body,
                  fontSize: 28,
                  fontWeight: 500,
                  lineHeight: 1.38,
                  color: GSC_COLORS.inkMuted,
                  maxWidth: 700,
                }}
              >
                Si querés que revisemos tu configuración, mandanos el enlace por mensaje privado.
              </div>
            </div>

            {/* Dominio sobrio playcomun.com */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "14px 30px",
                borderRadius: 999,
                backgroundColor: GSC_COLORS.surface,
                border: `1.5px solid ${GSC_COLORS.borderActive}`,
                opacity: domainEnter,
                translate: `0px ${interpolate(domainEnter, [0, 1], [10, 0])}px`,
              }}
            >
              <span
                style={{
                  fontFamily: GSC_FONTS.body,
                  fontSize: 26,
                  fontWeight: 600,
                  letterSpacing: "0.01em",
                  color: GSC_COLORS.primary,
                }}
              >
                playcomun.com
              </span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke={GSC_COLORS.primary}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
