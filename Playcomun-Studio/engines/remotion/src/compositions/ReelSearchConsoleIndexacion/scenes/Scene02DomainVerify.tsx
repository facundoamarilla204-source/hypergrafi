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
  { frame: 48, zoom: 1.0, focusX: 0.5, focusY: 0.5 },
  // Zoom exacto sobre la tarjeta "Dominio" + input tunegocio.com
  { frame: 88, zoom: 1.5, focusX: 0.43, focusY: 0.42 },
  { frame: 196, zoom: 1.5, focusX: 0.43, focusY: 0.42 },
  // Paneo siguiendo al cursor hacia el botón "Verificar DNS" y bloque TXT
  { frame: 238, zoom: 1.52, focusX: 0.78, focusY: 0.62 },
  { frame: 350, zoom: 1.52, focusX: 0.78, focusY: 0.62 },
  // Vuelve suave a vista completa
  { frame: 405, zoom: 1.0, focusX: 0.5, focusY: 0.5 },
];

const CURSOR_WAYPOINTS: CursorWaypoint[] = [
  { frame: 24, x: 740, y: 440 },
  { frame: 84, x: 395, y: 250, click: true },
  { frame: 185, x: 430, y: 250 },
  { frame: 242, x: 815, y: 332, click: true },
  { frame: 380, x: 825, y: 340 },
];

/**
 * Escena 02 — Propiedad y DNS (5–12 s | frames 150–360, duración 210)
 * UI fiel de Search Console con cursor animado y cámara que hace zoom
 * siguiendo la selección de Dominio, escritura y verificación TXT DNS.
 */
export const Scene02DomainVerify: React.FC = () => {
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

  const isDomainSelected = frame >= 84;
  const typedDomain = getTypedText("tunegocio.com", frame, 94, 152);
  const isVerified = frame >= 246;
  const slot = GSC_CAPTURE_SLOTS.domainVerify;

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <GscEditorialBackdrop showGrid />
      <GscCornerBrand sectionTag="Search Console" />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          paddingTop: 204,
          paddingBottom: 380,
          paddingLeft: GSC_SAFE_ZONE.left,
          paddingRight: GSC_SAFE_ZONE.right,
          gap: 28,
        }}
      >
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [16, 0])}px`,
          }}
        >
          <GscSectionHeader
            title="Propiedad y verificación DNS"
            subtitle="Registro TXT para dominio completo, o prefijo de URL para subdominios."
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
              activeNav="Descripción general"
              propertyLabel={typedDomain || "Seleccionar propiedad"}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div
                  style={{
                    fontFamily: GSC_FONTS.body,
                    fontSize: 19,
                    fontWeight: 600,
                    color: GSC_COLORS.gscInk,
                  }}
                >
                  Seleccionar tipo de propiedad
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                  }}
                >
                  {/* Dominio (TXT DNS) */}
                  <div
                    style={{
                      padding: "16px 16px",
                      borderRadius: 10,
                      backgroundColor: GSC_COLORS.gscBg,
                      border: isDomainSelected
                        ? `2px solid ${GSC_COLORS.gscBlue}`
                        : `1px solid ${GSC_COLORS.gscBorder}`,
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: GSC_FONTS.body,
                        fontSize: 16,
                        fontWeight: 600,
                        color: GSC_COLORS.gscInk,
                      }}
                    >
                      Dominio
                    </div>
                    <div
                      style={{
                        fontFamily: GSC_FONTS.body,
                        fontSize: 13,
                        color: GSC_COLORS.gscMuted,
                        lineHeight: 1.35,
                      }}
                    >
                      Cubre todas las URLs y subdominios. Requiere verificación por DNS.
                    </div>
                    <div
                      style={{
                        padding: "8px 10px",
                        borderRadius: 6,
                        backgroundColor: GSC_COLORS.gscChrome,
                        border: isDomainSelected
                          ? `1.5px solid ${GSC_COLORS.gscBlue}`
                          : `1px solid ${GSC_COLORS.gscBorder}`,
                        fontFamily: GSC_FONTS.mono,
                        fontSize: 14,
                        color: typedDomain
                          ? GSC_COLORS.gscInk
                          : GSC_COLORS.gscMuted,
                        minHeight: 36,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {typedDomain || "ejemplo.com"}
                      {frame >= 94 && frame < 156 ? (
                        <span style={{ color: GSC_COLORS.gscBlue }}>|</span>
                      ) : null}
                    </div>
                  </div>

                  {/* Prefijo de URL */}
                  <div
                    style={{
                      padding: "16px 16px",
                      borderRadius: 10,
                      backgroundColor: GSC_COLORS.gscBg,
                      border: `1px solid ${GSC_COLORS.gscBorder}`,
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                      opacity: isDomainSelected ? 0.72 : 1,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: GSC_FONTS.body,
                        fontSize: 16,
                        fontWeight: 600,
                        color: GSC_COLORS.gscInk,
                      }}
                    >
                      Prefijo de la URL
                    </div>
                    <div
                      style={{
                        fontFamily: GSC_FONTS.body,
                        fontSize: 13,
                        color: GSC_COLORS.gscMuted,
                        lineHeight: 1.35,
                      }}
                    >
                      Solo una ruta o subdominio puntual (archivo HTML o meta tag).
                    </div>
                    <div
                      style={{
                        padding: "8px 10px",
                        borderRadius: 6,
                        backgroundColor: GSC_COLORS.gscChrome,
                        border: `1px solid ${GSC_COLORS.gscBorder}`,
                        fontFamily: GSC_FONTS.mono,
                        fontSize: 13,
                        color: GSC_COLORS.gscMuted,
                      }}
                    >
                      https://app.tunegocio.com/
                    </div>
                  </div>
                </div>

                {/* Bloque TXT DNS + botón/estado de verificación */}
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: 10,
                    backgroundColor: GSC_COLORS.gscBg,
                    border: isVerified
                      ? `1.5px solid ${GSC_COLORS.gscGreen}`
                      : `1px solid ${GSC_COLORS.gscBorder}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: GSC_FONTS.body,
                        fontSize: 14,
                        fontWeight: 600,
                        color: GSC_COLORS.gscInk,
                      }}
                    >
                      Verificación por registro TXT en DNS
                    </span>
                    <span
                      style={{
                        padding: "5px 12px",
                        borderRadius: 999,
                        backgroundColor: isVerified
                          ? GSC_COLORS.gscGreenSoft
                          : GSC_COLORS.gscBlueSoft,
                        fontFamily: GSC_FONTS.body,
                        fontSize: 13,
                        fontWeight: 600,
                        color: isVerified
                          ? GSC_COLORS.gscGreen
                          : GSC_COLORS.gscBlue,
                      }}
                    >
                      {isVerified ? "Propiedad verificada" : "Verificar DNS"}
                    </span>
                  </div>

                  <div
                    style={{
                      padding: "9px 12px",
                      borderRadius: 6,
                      backgroundColor: GSC_COLORS.gscChrome,
                      border: `1px solid ${GSC_COLORS.gscBorder}`,
                      fontFamily: GSC_FONTS.mono,
                      fontSize: 14,
                      color: GSC_COLORS.gscInk,
                    }}
                  >
                    google-site-verification=8f92a7b4...c41e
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
