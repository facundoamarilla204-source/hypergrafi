import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  COLORS,
  EASE_CONTINUITY,
  EASE_EDITORIAL,
  FONT_BODY,
  FONT_DISPLAY,
  TOKENS,
} from "../../../design-system/tokens";

// ============================================================================
// Cursor animado reutilizable para microinteracciones de UI
// ============================================================================
const AnimatedCursor: React.FC<{
  x: number;
  y: number;
  opacity?: number;
  clicking?: boolean;
}> = ({ x, y, opacity = 1, clicking = false }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        transform: `translate(${x}px, ${y}px) scale(${clicking ? 0.86 : 1})`,
        opacity,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      {clicking && (
        <div
          style={{
            position: "absolute",
            left: -14,
            top: -14,
            width: 36,
            height: 36,
            borderRadius: 999,
            border: `3px solid ${COLORS.primary}`,
            backgroundColor: "rgba(124, 58, 237, 0.22)",
          }}
        />
      )}
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        <path
          d="M6 4L30 16L18 20L14 32L6 4Z"
          fill={COLORS.primary}
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

// ============================================================================
// 1. TriDevicePreviewCluster (Escena 1 Hook & Portada 1080x1920)
// ============================================================================
export const TriDevicePreviewCluster: React.FC<{
  animated?: boolean;
  delayFrames?: number;
  scale?: number;
}> = ({ animated = true, delayFrames = 24, scale = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = animated
    ? spring({
        frame: Math.max(0, frame - delayFrames),
        fps,
        config: TOKENS.motion.spring.snappy,
      })
    : 1;
  const p2 = animated
    ? spring({
        frame: Math.max(0, frame - (delayFrames + 10)),
        fps,
        config: TOKENS.motion.spring.snappy,
      })
    : 1;
  const p3 = animated
    ? spring({
        frame: Math.max(0, frame - (delayFrames + 20)),
        fps,
        config: TOKENS.motion.spring.pop,
      })
    : 1;

  const floatA = animated ? Math.sin(frame * 0.08) * 6 : 0;
  const floatB = animated ? Math.cos(frame * 0.07) * 7 : 0;

  return (
    <div
      style={{
        position: "relative",
        width: 880,
        height: 620,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
      }}
    >
      {/* Halo lavanda ambiental */}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 60,
          width: 660,
          height: 480,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(124,58,237,0.16) 0%, rgba(245,243,255,0.6) 55%, rgba(255,255,255,0) 75%)",
        }}
      />

      {/* DISPOSITIVO 1 (Izquierda): NOTEBOOK / PÁGINA WEB */}
      <div
        style={{
          position: "absolute",
          left: 12,
          top: 52 + floatA,
          width: 470,
          borderRadius: 22,
          backgroundColor: COLORS.background,
          border: `2px solid ${COLORS.border}`,
          boxShadow: "0 22px 50px rgba(17, 17, 17, 0.1)",
          overflow: "hidden",
          opacity: p1,
          transform: `translateY(${interpolate(p1, [0, 1], [48, 0])}px) rotate(-2.5deg)`,
        }}
      >
        {/* Barra navegador */}
        <div
          style={{
            height: 36,
            padding: "0 14px",
            backgroundColor: COLORS.surface,
            borderBottom: `1px solid ${COLORS.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 6 }}>
            <span style={{ width: 9, height: 9, borderRadius: 99, backgroundColor: "#E5E7EB" }} />
            <span style={{ width: 9, height: 9, borderRadius: 99, backgroundColor: "#E5E7EB" }} />
            <span style={{ width: 9, height: 9, borderRadius: 99, backgroundColor: COLORS.primary }} />
          </div>
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 14,
              fontWeight: 600,
              color: COLORS.textMuted,
            }}
          >
            estudionorte.com.ar
          </span>
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 12,
              fontWeight: 700,
              color: COLORS.primary,
              backgroundColor: COLORS.background,
              padding: "3px 9px",
              borderRadius: 99,
            }}
          >
            WEB
          </span>
        </div>

        {/* Contenido web institucional realista */}
        <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800, color: COLORS.text }}>
              ESTUDIO NORTE
            </span>
            <div style={{ display: "flex", gap: 10, fontFamily: FONT_BODY, fontSize: 12, color: COLORS.textMuted }}>
              <span>Servicios</span>
              <span>Proyectos</span>
              <span style={{ color: COLORS.primary, fontWeight: 600 }}>Contacto</span>
            </div>
          </div>

          <div
            style={{
              padding: 18,
              borderRadius: 16,
              background: "linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 22,
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: COLORS.text,
                }}
              >
                Tu marca con presencia profesional
              </div>
              <div
                style={{
                  marginTop: 10,
                  display: "inline-block",
                  padding: "7px 14px",
                  borderRadius: 99,
                  backgroundColor: COLORS.primary,
                  color: COLORS.onPrimary,
                  fontFamily: FONT_BODY,
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                Solicitar consulta →
              </div>
            </div>
            <svg width="86" height="86" viewBox="0 0 86 86" fill="none">
              <rect width="86" height="86" rx="16" fill="#FFFFFF" />
              <path d="M18 62V36L43 18L68 36V62H18Z" stroke={COLORS.primary} strokeWidth="3.5" strokeLinejoin="round" />
              <rect x="35" y="42" width="16" height="20" rx="3" fill={COLORS.secondary} />
            </svg>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            {["Servicios", "Portfolio", "Consultas"].map((item) => (
              <div
                key={item}
                style={{
                  flex: 1,
                  padding: "10px 12px",
                  borderRadius: 12,
                  backgroundColor: "#FAFAFA",
                  border: `1px solid ${COLORS.borderSubtle}`,
                  fontFamily: FONT_BODY,
                  fontSize: 13,
                  fontWeight: 600,
                  color: COLORS.text,
                  textAlign: "center",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DISPOSITIVO 2 (Abajo-Izquierda/Centro): TIENDA ONLINE */}
      <div
        style={{
          position: "absolute",
          left: 118,
          top: 325 - floatA * 0.6,
          width: 440,
          borderRadius: 22,
          backgroundColor: COLORS.background,
          border: `2px solid ${COLORS.primary}`,
          boxShadow: "0 24px 56px rgba(124, 58, 237, 0.18)",
          overflow: "hidden",
          opacity: p2,
          transform: `translateY(${interpolate(p2, [0, 1], [54, 0])}px) rotate(1.5deg)`,
          zIndex: 5,
        }}
      >
        <div
          style={{
            padding: "12px 18px",
            backgroundColor: COLORS.surface,
            borderBottom: `1px solid ${COLORS.border}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 800, color: COLORS.text }}>
            KUMA STORE · Tienda Online
          </span>
          <span
            style={{
              padding: "4px 12px",
              borderRadius: 99,
              backgroundColor: COLORS.primary,
              color: "#FFFFFF",
              fontFamily: FONT_BODY,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            Carrito (2)
          </span>
        </div>

        <div style={{ padding: 16, display: "flex", gap: 14 }}>
          {[
            { name: "Set Barista", price: "$34.900", tag: "Nuevo" },
            { name: "Taza Cerámica", price: "$16.400", tag: "Top" },
          ].map((prod, idx) => (
            <div
              key={prod.name}
              style={{
                flex: 1,
                padding: 12,
                borderRadius: 14,
                backgroundColor: "#FAFAFA",
                border: `1px solid ${COLORS.borderSubtle}`,
              }}
            >
              <div
                style={{
                  height: 68,
                  borderRadius: 10,
                  background:
                    idx === 0
                      ? "linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)"
                      : "linear-gradient(135deg, #F5F3FF 0%, #DDD6FE 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 13,
                    fontWeight: 800,
                    color: idx === 0 ? "#FFFFFF" : COLORS.primary,
                  }}
                >
                  {prod.tag}
                </span>
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 15, fontWeight: 700, color: COLORS.text }}>
                {prod.name}
              </div>
              <div
                style={{
                  marginTop: 4,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 800, color: COLORS.primary }}>
                  {prod.price}
                </span>
                <span
                  style={{
                    padding: "3px 8px",
                    borderRadius: 8,
                    backgroundColor: COLORS.text,
                    color: "#FFFFFF",
                    fontFamily: FONT_BODY,
                    fontSize: 11,
                    fontWeight: 600,
                  }}
                >
                  + Sumar
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DISPOSITIVO 3 (Derecha): SMARTPHONE / APLICACIÓN */}
      <div
        style={{
          position: "absolute",
          right: 16,
          top: 26 + floatB,
          width: 280,
          height: 530,
          padding: 11,
          borderRadius: 42,
          backgroundColor: COLORS.text,
          boxShadow: "0 28px 64px rgba(17, 17, 17, 0.22)",
          opacity: p3,
          transform: `translateY(${interpolate(p3, [0, 1], [62, 0])}px) rotate(3deg)`,
          zIndex: 8,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 32,
            backgroundColor: COLORS.background,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "18px 16px 14px",
          }}
        >
          {/* Notch */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ width: 76, height: 14, borderRadius: 99, backgroundColor: COLORS.text }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800, color: COLORS.text }}>
                Aura App
              </span>
              <span
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 11,
                  fontWeight: 600,
                  color: COLORS.primary,
                  backgroundColor: COLORS.surface,
                  padding: "3px 8px",
                  borderRadius: 99,
                }}
              >
                APP MÓVIL
              </span>
            </div>

            <div
              style={{
                padding: 14,
                borderRadius: 16,
                backgroundColor: COLORS.primary,
                color: "#FFFFFF",
              }}
            >
              <div style={{ fontFamily: FONT_BODY, fontSize: 12, opacity: 0.85 }}>Próximo turno</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 19, fontWeight: 800, marginTop: 4 }}>
                Hoy · 16:30 hs
              </div>
              <div
                style={{
                  marginTop: 8,
                  display: "inline-block",
                  padding: "4px 10px",
                  borderRadius: 99,
                  backgroundColor: "rgba(255,255,255,0.2)",
                  fontFamily: FONT_BODY,
                  fontSize: 11,
                  fontWeight: 600,
                }}
              >
                ✓ Confirmado
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {["Reservar", "Beneficios", "Pagos", "Soporte"].map((act) => (
                <div
                  key={act}
                  style={{
                    padding: "12px 8px",
                    borderRadius: 12,
                    backgroundColor: COLORS.surface,
                    border: `1px solid ${COLORS.border}`,
                    textAlign: "center",
                    fontFamily: FONT_BODY,
                    fontSize: 12,
                    fontWeight: 600,
                    color: COLORS.text,
                  }}
                >
                  {act}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom nav */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              paddingTop: 10,
              borderTop: `1px solid ${COLORS.borderSubtle}`,
              fontFamily: FONT_BODY,
              fontSize: 11,
              fontWeight: 600,
              color: COLORS.textMuted,
            }}
          >
            <span style={{ color: COLORS.primary }}>Inicio</span>
            <span>Turnos</span>
            <span>Perfil</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. WebLaptopMockup (Escena 2 — Página Web con recorrido y contacto)
// ============================================================================
export const WebLaptopMockup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: TOKENS.motion.spring.smooth,
  });

  // Scroll fluido dentro de la web para descubrir Hero -> Servicios -> Contacto
  const scrollY = interpolate(frame, [34, 110], [0, -255], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CONTINUITY,
  });

  // Cursor hacia el boton de contacto
  const cursorOpacity = interpolate(frame, [96, 106], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorX = interpolate(frame, [98, 128], [220, 625], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });
  const cursorY = interpolate(frame, [98, 128], [210, 428], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });
  const isClicking = frame >= 130 && frame <= 141;
  const submitted = frame >= 134;

  const badgeSpring = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: TOKENS.motion.spring.pop,
  });

  return (
    <div
      style={{
        position: "relative",
        width: 880,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [44, 0])}px) scale(${interpolate(
          enter,
          [0, 1],
          [0.94, 1]
        )})`,
      }}
    >
      {/* Marco superior de Notebook */}
      <div
        style={{
          width: 840,
          borderRadius: "28px 28px 12px 12px",
          backgroundColor: "#18181B",
          padding: "16px 16px 12px",
          boxShadow: "0 28px 65px rgba(17, 17, 17, 0.16)",
        }}
      >
        {/* Pantalla interior */}
        <div
          style={{
            width: "100%",
            height: 550,
            borderRadius: 16,
            backgroundColor: COLORS.background,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Barra fija del navegador */}
          <div
            style={{
              height: 48,
              padding: "0 20px",
              backgroundColor: COLORS.surface,
              borderBottom: `1.5px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              position: "relative",
              zIndex: 10,
            }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#E5E7EB" }} />
              <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#E5E7EB" }} />
              <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: COLORS.primary }} />
            </div>
            <div
              style={{
                padding: "5px 22px",
                borderRadius: 99,
                backgroundColor: COLORS.background,
                border: `1px solid ${COLORS.border}`,
                fontFamily: FONT_BODY,
                fontSize: 18,
                fontWeight: 600,
                color: COLORS.textMuted,
              }}
            >
              🔒 estudionorte.com.ar
            </div>
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 15,
                fontWeight: 600,
                color: COLORS.primary,
              }}
            >
              Responsive
            </span>
          </div>

          {/* Contenido scrolleable de la pagina institucional */}
          <div
            style={{
              transform: `translateY(${scrollY}px)`,
              padding: "24px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 26,
            }}
          >
            {/* Navbar institucional */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    backgroundColor: COLORS.primary,
                  }}
                />
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 23, fontWeight: 800, color: COLORS.text }}>
                  Estudio Norte
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  fontFamily: FONT_BODY,
                  fontSize: 17,
                  fontWeight: 600,
                  color: COLORS.textMuted,
                }}
              >
                <span>Inicio</span>
                <span>Servicios</span>
                <span>Proyectos</span>
                <span
                  style={{
                    padding: "8px 18px",
                    borderRadius: 99,
                    backgroundColor: COLORS.primary,
                    color: "#FFFFFF",
                  }}
                >
                  Consultar
                </span>
              </div>
            </div>

            {/* Hero Section */}
            <div
              style={{
                padding: 28,
                borderRadius: 22,
                background: "linear-gradient(135deg, #F5F3FF 0%, #FFFFFF 100%)",
                border: `1.5px solid ${COLORS.border}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 24,
              }}
            >
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 14,
                    fontWeight: 600,
                    color: COLORS.primary,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  ARQUITECTURA & INTERIORISMO
                </span>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 34,
                    fontWeight: 800,
                    lineHeight: 1.12,
                    color: COLORS.text,
                  }}
                >
                  Diseñamos espacios que potencian tu marca
                </div>
                <div
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 18,
                    fontWeight: 500,
                    lineHeight: 1.38,
                    color: COLORS.textMuted,
                  }}
                >
                  Proyectos llave en mano para locales comerciales y oficinas modernas.
                </div>
              </div>

              {/* Recurso visual arquitectonico */}
              <div
                style={{
                  width: 210,
                  height: 195,
                  borderRadius: 18,
                  background: "linear-gradient(145deg, #7C3AED 0%, #4C1D95 100%)",
                  padding: 18,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  color: "#FFFFFF",
                  flexShrink: 0,
                }}
              >
                <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
                  <path d="M10 56V28L36 10L62 28V56H10Z" stroke="#FFFFFF" strokeWidth="3.5" strokeLinejoin="round" />
                  <rect x="28" y="34" width="16" height="22" rx="3" fill="#A78BFA" />
                </svg>
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 800 }}>+120</div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 14, opacity: 0.85 }}>Obras entregadas</div>
                </div>
              </div>
            </div>

            {/* Seccion de Servicios */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 800, color: COLORS.text }}>
                Nuestros Servicios
              </div>
              <div style={{ display: "flex", gap: 16 }}>
                {[
                  { title: "Diseño Integral", desc: "Planos 3D y renders de alta definición." },
                  { title: "Dirección de Obra", desc: "Seguimiento técnico y plazos claros." },
                  { title: "Remodelaciones", desc: "Renovación rápida para comercios." },
                ].map((srv) => (
                  <div
                    key={srv.title}
                    style={{
                      flex: 1,
                      padding: 18,
                      borderRadius: 16,
                      backgroundColor: "#FAFAFA",
                      border: `1.5px solid ${COLORS.borderSubtle}`,
                    }}
                  >
                    <div
                      style={{
                        width: 34,
                        height: 6,
                        borderRadius: 99,
                        backgroundColor: COLORS.primary,
                        marginBottom: 10,
                      }}
                    />
                    <div style={{ fontFamily: FONT_DISPLAY, fontSize: 19, fontWeight: 700, color: COLORS.text }}>
                      {srv.title}
                    </div>
                    <div
                      style={{
                        marginTop: 6,
                        fontFamily: FONT_BODY,
                        fontSize: 15,
                        color: COLORS.textMuted,
                        lineHeight: 1.35,
                      }}
                    >
                      {srv.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Barra de Contacto interactiva */}
            <div
              style={{
                padding: "22px 26px",
                borderRadius: 20,
                backgroundColor: COLORS.text,
                color: "#FFFFFF",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800 }}>
                  ¿Querés cotizar tu proyecto?
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 16, opacity: 0.78, marginTop: 4 }}>
                  Respuesta en menos de 24 hs por WhatsApp o mail.
                </div>
              </div>
              <div
                style={{
                  padding: "13px 24px",
                  borderRadius: 99,
                  backgroundColor: submitted ? COLORS.success : COLORS.primary,
                  color: "#FFFFFF",
                  fontFamily: FONT_DISPLAY,
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                {submitted ? "✓ Consulta enviada" : "Enviar consulta"}
              </div>
            </div>
          </div>

          {/* Cursor interactivo */}
          <AnimatedCursor x={cursorX} y={cursorY} opacity={cursorOpacity} clicking={isClicking} />
        </div>
      </div>

      {/* Base metalica de la notebook */}
      <div
        style={{
          width: 900,
          height: 22,
          borderRadius: "4px 4px 18px 18px",
          background: "linear-gradient(180deg, #D4D4D8 0%, #A1A1AA 100%)",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div style={{ width: 140, height: 7, borderRadius: "0 0 8px 8px", backgroundColor: "#71717A" }} />
      </div>

      {/* Insignia flotante Responsive */}
      <div
        style={{
          position: "absolute",
          right: -12,
          top: -24,
          padding: "12px 22px",
          borderRadius: 16,
          backgroundColor: COLORS.background,
          border: `2px solid ${COLORS.primary}`,
          boxShadow: TOKENS.shadows.card,
          display: "flex",
          alignItems: "center",
          gap: 10,
          opacity: badgeSpring,
          transform: `scale(${interpolate(badgeSpring, [0, 1], [0.85, 1])})`,
        }}
      >
        <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: COLORS.success }} />
        <span style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 700, color: COLORS.text }}>
          Online 24/7 · Mobile + Desktop
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// 3. EcommerceStoreMockup (Escena 3 — Tienda Online con carrito interactivo)
// ============================================================================
export const EcommerceStoreMockup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: TOKENS.motion.spring.smooth });

  // Interaccion de compra en el producto 4 ("Set Barista Kuma")
  const clickFrame = 84;
  const added = frame >= clickFrame;
  const isClicking = frame >= clickFrame - 4 && frame <= clickFrame + 6;

  const cursorOpacity = interpolate(frame, [46, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorX = interpolate(frame, [48, 78], [200, 680], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });
  const cursorY = interpolate(frame, [48, 78], [180, 492], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  const cartPop = spring({
    frame: Math.max(0, frame - clickFrame),
    fps,
    config: TOKENS.motion.spring.pop,
  });

  const products = [
    {
      name: "Café Blend Origen",
      cat: "Café",
      price: "$18.500",
      rating: "4.9",
      accent: "#EDE9FE",
      icon: "bag",
    },
    {
      name: "Taza Cerámica Mate",
      cat: "Tazas",
      price: "$16.400",
      rating: "4.8",
      accent: "#F3E8FF",
      icon: "mug",
    },
    {
      name: "Cafetera Dripper V60",
      cat: "Accesorios",
      price: "$29.900",
      rating: "5.0",
      accent: "#EEF2FF",
      icon: "drip",
    },
    {
      name: "Set Barista Kuma",
      cat: "Destacado",
      price: "$34.900",
      rating: "5.0",
      accent: "#DDD6FE",
      icon: "set",
      target: true,
    },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: 880,
        borderRadius: 28,
        backgroundColor: COLORS.background,
        border: `2px solid ${COLORS.border}`,
        boxShadow: TOKENS.shadows.mockup,
        overflow: "hidden",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [44, 0])}px) scale(${interpolate(
          enter,
          [0, 1],
          [0.94, 1]
        )})`,
      }}
    >
      {/* Header de Tienda Online */}
      <div
        style={{
          padding: "20px 28px",
          backgroundColor: COLORS.surface,
          borderBottom: `1.5px solid ${COLORS.border}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: COLORS.text }}>
            KUMA <span style={{ color: COLORS.primary }}>STORE</span>
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: COLORS.textMuted }}>
            tiendakuma.com.ar · Envíos a todo el país
          </div>
        </div>

        {/* Boton Carrito con contador vivo */}
        <div
          style={{
            padding: "10px 20px",
            borderRadius: 99,
            backgroundColor: added ? COLORS.primary : COLORS.text,
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            gap: 10,
            transform: `scale(${added ? 1 + (1 - cartPop) * 0.16 : 1})`,
          }}
        >
          <span style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 600 }}>Carrito</span>
          <span
            style={{
              minWidth: 28,
              height: 28,
              borderRadius: 99,
              backgroundColor: "#FFFFFF",
              color: added ? COLORS.primary : COLORS.text,
              fontFamily: FONT_DISPLAY,
              fontSize: 17,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {added ? 1 : 0}
          </span>
        </div>
      </div>

      {/* Categorias */}
      <div style={{ padding: "18px 28px 8px", display: "flex", gap: 12 }}>
        {["Todos", "Café de especialidad", "Cerámica", "Sets Regalo"].map((cat, idx) => (
          <div
            key={cat}
            style={{
              padding: "8px 18px",
              borderRadius: 99,
              backgroundColor: idx === 0 ? COLORS.primary : COLORS.surface,
              color: idx === 0 ? "#FFFFFF" : COLORS.textMuted,
              fontFamily: FONT_BODY,
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            {cat}
          </div>
        ))}
      </div>

      {/* Grilla 2x2 de productos */}
      <div
        style={{
          padding: "14px 28px 24px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        {products.map((prod, idx) => {
          const itemSpring = spring({
            frame: Math.max(0, frame - (10 + idx * 9)),
            fps,
            config: TOKENS.motion.spring.snappy,
          });
          const isSelected = Boolean(prod.target && added);

          return (
            <div
              key={prod.name}
              style={{
                padding: 18,
                borderRadius: 20,
                backgroundColor: COLORS.background,
                border: `2px solid ${isSelected ? COLORS.primary : COLORS.borderSubtle}`,
                boxShadow: isSelected ? "0 14px 32px rgba(124, 58, 237, 0.16)" : TOKENS.shadows.subtle,
                opacity: itemSpring,
                transform: `translateY(${interpolate(itemSpring, [0, 1], [24, 0])}px)`,
              }}
            >
              {/* Visual estilizado del producto */}
              <div
                style={{
                  height: 112,
                  borderRadius: 14,
                  backgroundColor: prod.accent,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    padding: "4px 10px",
                    borderRadius: 99,
                    backgroundColor: "#FFFFFF",
                    fontFamily: FONT_BODY,
                    fontSize: 13,
                    fontWeight: 600,
                    color: COLORS.primary,
                  }}
                >
                  {prod.cat}
                </span>
                <span
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    fontFamily: FONT_BODY,
                    fontSize: 13,
                    fontWeight: 600,
                    color: COLORS.text,
                  }}
                >
                  ★ {prod.rating}
                </span>

                {/* Ilustracion geometrica de producto */}
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  {prod.icon === "bag" && (
                    <>
                      <rect x="16" y="14" width="32" height="40" rx="6" fill={COLORS.primary} />
                      <rect x="22" y="24" width="20" height="14" rx="3" fill="#FFFFFF" />
                    </>
                  )}
                  {prod.icon === "mug" && (
                    <>
                      <rect x="14" y="18" width="28" height="32" rx="6" fill={COLORS.text} />
                      <path d="M42 24H48C51 24 53 26 53 29V35C53 38 51 40 48 40H42" stroke={COLORS.text} strokeWidth="4" />
                    </>
                  )}
                  {prod.icon === "drip" && (
                    <>
                      <path d="M16 16H48L38 40H26L16 16Z" fill={COLORS.primary} />
                      <rect x="20" y="42" width="24" height="8" rx="4" fill={COLORS.text} />
                    </>
                  )}
                  {prod.icon === "set" && (
                    <>
                      <rect x="12" y="16" width="22" height="34" rx="5" fill={COLORS.primary} />
                      <rect x="38" y="24" width="16" height="26" rx="5" fill={COLORS.text} />
                      <circle cx="46" cy="18" r="5" fill={COLORS.secondary} />
                    </>
                  )}
                </svg>
              </div>

              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 21, fontWeight: 700, color: COLORS.text }}>
                {prod.name}
              </div>

              <div
                style={{
                  marginTop: 10,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 800, color: COLORS.primary }}>
                  {prod.price}
                </span>
                <span
                  style={{
                    padding: "8px 16px",
                    borderRadius: 12,
                    backgroundColor: isSelected ? COLORS.success : COLORS.text,
                    color: "#FFFFFF",
                    fontFamily: FONT_BODY,
                    fontSize: 15,
                    fontWeight: 600,
                  }}
                >
                  {isSelected ? "✓ Agregado" : "+ Agregar"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Barra inferior de checkout que emerge al agregar al carrito */}
      <div
        style={{
          margin: "0 28px 22px",
          padding: "16px 24px",
          borderRadius: 18,
          backgroundColor: COLORS.text,
          color: "#FFFFFF",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: added ? cartPop : 0.35,
          transform: `translateY(${added ? interpolate(cartPop, [0, 1], [16, 0]) : 8}px)`,
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 14, opacity: 0.8 }}>
            {added ? "1 producto en tu carrito" : "Seleccioná productos para comprar"}
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 800 }}>
            {added ? "Total: $34.900 · Mercado Pago / Cuotas" : "Tienda lista 24/7"}
          </div>
        </div>
        <div
          style={{
            padding: "10px 22px",
            borderRadius: 99,
            backgroundColor: COLORS.primary,
            fontFamily: FONT_DISPLAY,
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          Finalizar pedido →
        </div>
      </div>

      <AnimatedCursor x={cursorX} y={cursorY} opacity={cursorOpacity} clicking={isClicking} />
    </div>
  );
};

// ============================================================================
// 4. MobileBookingAppMockup (Escena 4 — Smartphone con transición entre vistas)
// ============================================================================
export const MobileBookingAppMockup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: TOKENS.motion.spring.smooth });

  // Transicion entre Pantalla 1 (Home) y Pantalla 2 (Reserva de turno)
  const slideProgress = interpolate(frame, [60, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CONTINUITY,
  });

  const confirmed = frame >= 102;
  const confirmSpring = spring({
    frame: Math.max(0, frame - 102),
    fps,
    config: TOKENS.motion.spring.pop,
  });

  const leftBadge = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: TOKENS.motion.spring.snappy,
  });
  const rightBadge = spring({
    frame: Math.max(0, frame - 44),
    fps,
    config: TOKENS.motion.spring.snappy,
  });

  return (
    <div
      style={{
        position: "relative",
        width: 880,
        height: 750,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Tarjeta flotante izquierda */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 150,
          width: 210,
          padding: "18px 20px",
          borderRadius: 20,
          backgroundColor: COLORS.background,
          border: `1.5px solid ${COLORS.border}`,
          boxShadow: TOKENS.shadows.card,
          opacity: leftBadge,
          transform: `translateX(${interpolate(leftBadge, [0, 1], [-30, 0])}px)`,
          zIndex: 10,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 600, color: COLORS.primary }}>
          NOTIFICACIÓN PUSH
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 700, color: COLORS.text, marginTop: 6 }}>
          Recordatorio automático
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: COLORS.textMuted, marginTop: 4 }}>
          Reduce ausencias hasta un 60%
        </div>
      </div>

      {/* Tarjeta flotante derecha */}
      <div
        style={{
          position: "absolute",
          right: 0,
          bottom: 165,
          width: 215,
          padding: "18px 20px",
          borderRadius: 20,
          backgroundColor: COLORS.surface,
          border: `2px solid ${COLORS.primary}`,
          boxShadow: TOKENS.shadows.card,
          opacity: rightBadge,
          transform: `translateX(${interpolate(rightBadge, [0, 1], [30, 0])}px)`,
          zIndex: 10,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 600, color: COLORS.primary }}>
          EXPERIENCIA MÓVIL
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 700, color: COLORS.text, marginTop: 6 }}>
          Reservas en 2 clics
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: COLORS.textMuted, marginTop: 4 }}>
          iOS · Android · Web App
        </div>
      </div>

      {/* SMARTPHONE PROTAGONISTA */}
      <div
        style={{
          width: 430,
          height: 740,
          padding: 15,
          borderRadius: 56,
          backgroundColor: COLORS.text,
          boxShadow: "0 32px 72px rgba(17, 17, 17, 0.24)",
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [48, 0])}px) scale(${interpolate(
            enter,
            [0, 1],
            [0.93, 1]
          )})`,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 42,
            backgroundColor: COLORS.background,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
          {/* Status bar + Dynamic Island */}
          <div
            style={{
              padding: "14px 24px 10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: FONT_BODY,
              fontSize: 15,
              fontWeight: 600,
              color: COLORS.text,
            }}
          >
            <span>9:41</span>
            <div style={{ width: 104, height: 22, borderRadius: 99, backgroundColor: COLORS.text }} />
            <span>5G · 98%</span>
          </div>

          {/* Contenedor de 2 vistas con transicion horizontal fluida */}
          <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
            <div
              style={{
                display: "flex",
                width: "200%",
                height: "100%",
                transform: `translateX(${interpolate(slideProgress, [0, 1], [0, -50])}%)`,
              }}
            >
              {/* VISTA 1: PANTALLA PRINCIPAL */}
              <div
                style={{
                  width: "50%",
                  padding: "12px 22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: COLORS.textMuted }}>
                    Hola, Sofía
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 800, color: COLORS.text }}>
                    Aura Studio App
                  </div>
                </div>

                {/* Tarjeta destacada */}
                <div
                  style={{
                    padding: 20,
                    borderRadius: 22,
                    background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
                    color: "#FFFFFF",
                  }}
                >
                  <div style={{ fontFamily: FONT_BODY, fontSize: 14, opacity: 0.85 }}>
                    TURNO DISPONIBLE HOY
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 26, fontWeight: 800, marginTop: 6 }}>
                    Sesión Integral · 16:30 hs
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      display: "inline-block",
                      padding: "9px 18px",
                      borderRadius: 99,
                      backgroundColor: "#FFFFFF",
                      color: COLORS.primary,
                      fontFamily: FONT_DISPLAY,
                      fontSize: 16,
                      fontWeight: 800,
                    }}
                  >
                    Reservar turno →
                  </div>
                </div>

                {/* Acciones rapidas */}
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 700, color: COLORS.text, marginBottom: 10 }}>
                    Acciones rápidas
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    {[
                      { label: "Nuevo turno", active: true },
                      { label: "Mis reservas", active: false },
                      { label: "Beneficios", active: false },
                      { label: "Soporte", active: false },
                    ].map((a) => (
                      <div
                        key={a.label}
                        style={{
                          padding: "16px 14px",
                          borderRadius: 16,
                          backgroundColor: a.active ? COLORS.surface : "#FAFAFA",
                          border: `1.5px solid ${a.active ? COLORS.primary : COLORS.borderSubtle}`,
                          fontFamily: FONT_BODY,
                          fontSize: 16,
                          fontWeight: 600,
                          color: a.active ? COLORS.primary : COLORS.text,
                          textAlign: "center",
                        }}
                      >
                        {a.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tarjeta de historial */}
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: 16,
                    backgroundColor: "#FAFAFA",
                    border: `1px solid ${COLORS.borderSubtle}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 700, color: COLORS.text }}>
                      Puntos acumulados
                    </div>
                    <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: COLORS.textMuted }}>
                      Canjeables en tu próxima visita
                    </div>
                  </div>
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800, color: COLORS.primary }}>
                    450
                  </span>
                </div>
              </div>

              {/* VISTA 2: SELECCION Y CONFIRMACION DE TURNO */}
              <div
                style={{
                  width: "50%",
                  padding: "12px 22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800, color: COLORS.primary }}>
                    ←
                  </span>
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 800, color: COLORS.text }}>
                    Elegí tu horario
                  </span>
                </div>

                {/* Selector de dias */}
                <div style={{ display: "flex", gap: 10 }}>
                  {[
                    { day: "Lun", num: "30", sel: true },
                    { day: "Mar", num: "01", sel: false },
                    { day: "Mié", num: "02", sel: false },
                    { day: "Jue", num: "03", sel: false },
                  ].map((d) => (
                    <div
                      key={d.num}
                      style={{
                        flex: 1,
                        padding: "12px 8px",
                        borderRadius: 16,
                        backgroundColor: d.sel ? COLORS.primary : COLORS.surface,
                        color: d.sel ? "#FFFFFF" : COLORS.text,
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontFamily: FONT_BODY, fontSize: 13, opacity: 0.85 }}>{d.day}</div>
                      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800 }}>{d.num}</div>
                    </div>
                  ))}
                </div>

                {/* Horarios */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {["10:30 hs", "14:00 hs", "16:30 hs", "18:00 hs"].map((slot) => {
                    const active = slot === "16:30 hs";
                    return (
                      <div
                        key={slot}
                        style={{
                          padding: "15px 12px",
                          borderRadius: 14,
                          backgroundColor: active ? COLORS.surface : "#FAFAFA",
                          border: `2px solid ${active ? COLORS.primary : COLORS.borderSubtle}`,
                          fontFamily: FONT_DISPLAY,
                          fontSize: 18,
                          fontWeight: 700,
                          color: active ? COLORS.primary : COLORS.text,
                          textAlign: "center",
                        }}
                      >
                        {slot}
                      </div>
                    );
                  })}
                </div>

                {/* Confirmacion animada */}
                <div
                  style={{
                    marginTop: "auto",
                    padding: "20px 18px",
                    borderRadius: 20,
                    backgroundColor: confirmed ? COLORS.success : COLORS.primary,
                    color: "#FFFFFF",
                    textAlign: "center",
                    transform: `scale(${confirmed ? interpolate(confirmSpring, [0, 1], [0.92, 1]) : 1})`,
                  }}
                >
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800 }}>
                    {confirmed ? "✓ ¡Turno confirmado!" : "Confirmar 16:30 hs"}
                  </div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 14, opacity: 0.9, marginTop: 4 }}>
                    {confirmed ? "Te enviamos el comprobante al mail" : "Sin esperas · Confirmación inmediata"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navegacion inferior */}
          <div
            style={{
              height: 68,
              borderTop: `1.5px solid ${COLORS.borderSubtle}`,
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              backgroundColor: COLORS.background,
              fontFamily: FONT_BODY,
              fontSize: 15,
              fontWeight: 600,
              color: COLORS.textMuted,
            }}
          >
            <span style={{ color: slideProgress < 0.5 ? COLORS.primary : COLORS.textMuted }}>Inicio</span>
            <span style={{ color: slideProgress >= 0.5 ? COLORS.primary : COLORS.textMuted }}>Turnos</span>
            <span>Beneficios</span>
            <span>Perfil</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 5. CustomDashboardMockup (Escena 5 — Sistema Personalizado / Dashboard)
// ============================================================================
export const CustomDashboardMockup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: TOKENS.motion.spring.smooth });

  // Contadores animados
  const countP = interpolate(frame, [14, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  const salesVal = Math.round(4850000 * countP);
  const ordersVal = Math.round(128 * countP);
  const growthVal = Math.round(42 * countP);

  const formattedSales = new Intl.NumberFormat("es-AR").format(salesVal);

  const bars = [
    { label: "Jul", h: 52 },
    { label: "Ago", h: 66 },
    { label: "Sep", h: 61 },
    { label: "Oct", h: 82 },
    { label: "Nov", h: 100, hi: true },
  ];

  const rows = [
    { client: "Lucía Méndez", op: "Pedido #1042", amount: "$148.000", status: "Cobrado", color: COLORS.success },
    { client: "Martín Gómez", op: "Pedido #1043", amount: "$92.500", status: "En envío", color: COLORS.primary },
    { client: "Studio Sur SRL", op: "Factura #891", amount: "$310.000", status: "Aprobado", color: COLORS.success },
  ];

  return (
    <div
      style={{
        width: 900,
        height: 670,
        borderRadius: 28,
        backgroundColor: COLORS.background,
        border: `2px solid ${COLORS.border}`,
        boxShadow: TOKENS.shadows.mockup,
        overflow: "hidden",
        display: "flex",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [42, 0])}px) scale(${interpolate(
          enter,
          [0, 1],
          [0.94, 1]
        )})`,
      }}
    >
      {/* Navegacion lateral (Sidebar) */}
      <div
        style={{
          width: 205,
          backgroundColor: COLORS.text,
          color: "#FFFFFF",
          padding: "26px 18px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: 6 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: COLORS.primary }} />
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800 }}>PlayOps</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {["Resumen", "Ventas", "Clientes", "Operaciones", "Reportes"].map((item, idx) => (
              <div
                key={item}
                style={{
                  padding: "11px 14px",
                  borderRadius: 12,
                  backgroundColor: idx === 0 ? COLORS.primary : "transparent",
                  fontFamily: FONT_BODY,
                  fontSize: 17,
                  fontWeight: 600,
                  color: idx === 0 ? "#FFFFFF" : "rgba(255,255,255,0.68)",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            padding: 14,
            borderRadius: 14,
            backgroundColor: "rgba(255,255,255,0.08)",
            fontFamily: FONT_BODY,
            fontSize: 13,
            color: "rgba(255,255,255,0.78)",
          }}
        >
          Sistema a medida · 100% en la nube
        </div>
      </div>

      {/* Area principal del Dashboard */}
      <div
        style={{
          flex: 1,
          padding: "24px 26px",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          backgroundColor: "#FAFAFA",
        }}
      >
        {/* Cabecera */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: COLORS.text }}>
              Panel de Gestión
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: COLORS.textMuted }}>
              Datos ilustrativos · Actualización en tiempo real
            </div>
          </div>
          <span
            style={{
              padding: "8px 16px",
              borderRadius: 99,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.border}`,
              fontFamily: FONT_BODY,
              fontSize: 15,
              fontWeight: 600,
              color: COLORS.primary,
            }}
          >
            ● En vivo
          </span>
        </div>

        {/* 3 KPIs con numeros que cuentan */}
        <div style={{ display: "flex", gap: 14 }}>
          {[
            { label: "Ventas del mes", val: `$${formattedSales}`, hi: true },
            { label: "Pedidos activos", val: `${ordersVal}`, hi: false },
            { label: "Crecimiento", val: `+${growthVal}%`, hi: false },
          ].map((kpi) => (
            <div
              key={kpi.label}
              style={{
                flex: 1,
                padding: "16px 18px",
                borderRadius: 18,
                backgroundColor: kpi.hi ? COLORS.primary : COLORS.background,
                color: kpi.hi ? "#FFFFFF" : COLORS.text,
                border: `1.5px solid ${kpi.hi ? COLORS.primary : COLORS.borderSubtle}`,
              }}
            >
              <div style={{ fontFamily: FONT_BODY, fontSize: 14, opacity: kpi.hi ? 0.85 : 0.7 }}>
                {kpi.label}
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: kpi.hi ? 26 : 30,
                  fontWeight: 800,
                  marginTop: 6,
                  fontVariantNumeric: "tabular-nums",
                  color: kpi.hi ? "#FFFFFF" : COLORS.primary,
                }}
              >
                {kpi.val}
              </div>
            </div>
          ))}
        </div>

        {/* Grafico de barras animado */}
        <div
          style={{
            padding: "18px 22px",
            borderRadius: 20,
            backgroundColor: COLORS.background,
            border: `1.5px solid ${COLORS.borderSubtle}`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 700, color: COLORS.text }}>
              Evolución de facturación
            </span>
            <span style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 600, color: COLORS.success }}>
              ▲ +38% este trimestre
            </span>
          </div>
          <div style={{ height: 138, display: "flex", alignItems: "flex-end", gap: 24, paddingTop: 10 }}>
            {bars.map((bar, idx) => {
              const barP = spring({
                frame: Math.max(0, frame - (20 + idx * 7)),
                fps,
                config: TOKENS.motion.spring.smooth,
              });
              return (
                <div
                  key={bar.label}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                    height: "100%",
                    justifyContent: "flex-end",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: `${bar.h * barP}%`,
                      minHeight: 8,
                      borderRadius: "10px 10px 4px 4px",
                      backgroundColor: bar.hi ? COLORS.primary : COLORS.secondary,
                    }}
                  />
                  <span style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 600, color: COLORS.textMuted }}>
                    {bar.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Listado de operaciones y clientes */}
        <div
          style={{
            padding: "16px 20px",
            borderRadius: 20,
            backgroundColor: COLORS.background,
            border: `1.5px solid ${COLORS.borderSubtle}`,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 700, color: COLORS.text }}>
            Últimas operaciones
          </div>
          {rows.map((row, idx) => {
            const rowP = spring({
              frame: Math.max(0, frame - (48 + idx * 10)),
              fps,
              config: TOKENS.motion.spring.snappy,
            });
            return (
              <div
                key={row.op}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 14px",
                  borderRadius: 12,
                  backgroundColor: COLORS.surface,
                  opacity: rowP,
                  transform: `translateX(${interpolate(rowP, [0, 1], [-18, 0])}px)`,
                }}
              >
                <div>
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 700, color: COLORS.text }}>
                    {row.client}
                  </span>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 14, color: COLORS.textMuted, marginLeft: 10 }}>
                    {row.op}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800, color: COLORS.text }}>
                    {row.amount}
                  </span>
                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: 99,
                      backgroundColor: "#FFFFFF",
                      color: row.color,
                      fontFamily: FONT_BODY,
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    {row.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
