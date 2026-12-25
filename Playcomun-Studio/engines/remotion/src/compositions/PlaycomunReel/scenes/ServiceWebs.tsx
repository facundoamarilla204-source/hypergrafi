import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CornerBrandMark,
  EditorialLightBackdrop,
  PhoneDeviceFrame,
  StackedServiceRail,
} from "../components/PlaycomunPrimitives";
import {
  REEL_COLORS,
  REEL_EASE,
  REEL_FONTS,
  REEL_SAFE_ZONE,
  REEL_SPRING,
} from "../tokens";

/**
 * Escena 2 — ServiceWebs (03–07 s | 120 frames @ 30 fps)
 * 01 Páginas web y tiendas: tarjetas apiladas a la izquierda +
 * mockup móvil responsive de sitio institucional / tienda a la derecha.
 */
export const ServiceWebs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({
    frame,
    fps,
    config: REEL_SPRING.crisp,
  });

  const phoneEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: REEL_SPRING.smooth,
  });

  const ctaHighlight = interpolate(frame, [44, 60, 82, 96], [0, 1, 1, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: REEL_EASE.editorial,
  });

  const fadeOut = interpolate(frame, [112, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <EditorialLightBackdrop />
      <CornerBrandMark rightLabel="01 / 03" />

      <AbsoluteFill
        style={{
          paddingTop: 226,
          paddingBottom: 380,
          paddingLeft: REEL_SAFE_ZONE.left,
          paddingRight: REEL_SAFE_ZONE.right,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 44,
        }}
      >
        {/* Encabezado editorial limpio */}
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [18, 0])}px`,
          }}
        >
          <div
            style={{
              fontFamily: REEL_FONTS.body,
              fontSize: 22,
              fontWeight: 600,
              color: REEL_COLORS.inkSoft,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Servicios
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: REEL_FONTS.display,
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              color: REEL_COLORS.ink,
            }}
          >
            Lo que hacemos
            <span style={{ color: REEL_COLORS.primary }}>.</span>
          </h2>
        </div>

        {/* Layout 2 columnas: tarjetas apiladas + mockup responsive */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 34,
          }}
        >
          <StackedServiceRail activeIndex={0} />

          <div
            style={{
              flex: 1,
              opacity: phoneEnter,
              translate: `0px ${interpolate(phoneEnter, [0, 1], [24, 0])}px`,
            }}
          >
            <PhoneDeviceFrame>
              {/* Navbar dentro del teléfono */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 28,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 999,
                      backgroundColor: REEL_COLORS.primary,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: REEL_FONTS.display,
                      fontSize: 18,
                      fontWeight: 800,
                      color: REEL_COLORS.ink,
                    }}
                  >
                    tu marca
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  <div
                    style={{
                      width: 24,
                      height: 3,
                      borderRadius: 999,
                      backgroundColor: REEL_COLORS.ink,
                    }}
                  />
                  <div
                    style={{
                      width: 24,
                      height: 3,
                      borderRadius: 999,
                      backgroundColor: REEL_COLORS.ink,
                    }}
                  />
                </div>
              </div>

              {/* Hero del sitio responsive */}
              <div
                style={{
                  fontFamily: REEL_FONTS.display,
                  fontSize: 40,
                  fontWeight: 800,
                  lineHeight: 1.06,
                  letterSpacing: "-0.03em",
                  color: REEL_COLORS.ink,
                  marginBottom: 14,
                }}
              >
                Tu negocio,
                <br />
                online
                <span style={{ color: REEL_COLORS.primary }}>.</span>
              </div>

              <div
                style={{
                  fontFamily: REEL_FONTS.body,
                  fontSize: 18,
                  fontWeight: 500,
                  lineHeight: 1.4,
                  color: REEL_COLORS.inkMuted,
                  marginBottom: 24,
                }}
              >
                Sitio institucional, landing o catálogo claro para recibir consultas.
              </div>

              {/* Botón CTA del mockup */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "13px 26px",
                  borderRadius: 999,
                  backgroundColor: REEL_COLORS.primary,
                  fontFamily: REEL_FONTS.body,
                  fontSize: 17,
                  fontWeight: 600,
                  color: REEL_COLORS.bg,
                  marginBottom: 28,
                  scale: `${1 + ctaHighlight * 0.04}`,
                  boxShadow: `0 10px 24px rgba(124, 58, 237, ${0.18 + ctaHighlight * 0.16})`,
                }}
              >
                <span>Ver catálogo</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={REEL_COLORS.bg}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </div>

              {/* Bloque de catálogo responsive */}
              <div
                style={{
                  padding: 18,
                  borderRadius: 22,
                  backgroundColor: REEL_COLORS.surface,
                  border: `1px solid ${REEL_COLORS.border}`,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 14,
                }}
              >
                {[
                  { title: "Pack Inicial", price: "$ 48.000", tag: "Tienda" },
                  { title: "Línea Pro", price: "$ 84.500", tag: "Destacado" },
                ].map((item, idx) => {
                  const cardPop = spring({
                    frame: Math.max(0, frame - (18 + idx * 8)),
                    fps,
                    config: REEL_SPRING.crisp,
                  });
                  return (
                    <div
                      key={item.title}
                      style={{
                        padding: 16,
                        borderRadius: 16,
                        backgroundColor: REEL_COLORS.bg,
                        border: `1px solid ${REEL_COLORS.border}`,
                        opacity: cardPop,
                        translate: `0px ${interpolate(cardPop, [0, 1], [12, 0])}px`,
                      }}
                    >
                      <div
                        style={{
                          height: 62,
                          borderRadius: 10,
                          backgroundColor: REEL_COLORS.surface,
                          marginBottom: 12,
                        }}
                      />
                      <div
                        style={{
                          fontFamily: REEL_FONTS.body,
                          fontSize: 13,
                          fontWeight: 600,
                          color: REEL_COLORS.primary,
                          marginBottom: 4,
                        }}
                      >
                        {item.tag}
                      </div>
                      <div
                        style={{
                          fontFamily: REEL_FONTS.display,
                          fontSize: 17,
                          fontWeight: 700,
                          color: REEL_COLORS.ink,
                          marginBottom: 4,
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontFamily: REEL_FONTS.body,
                          fontSize: 16,
                          fontWeight: 600,
                          color: REEL_COLORS.inkMuted,
                        }}
                      >
                        {item.price}
                      </div>
                    </div>
                  );
                })}
              </div>
            </PhoneDeviceFrame>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
