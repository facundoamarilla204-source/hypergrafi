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
export const AnimatedCursor: React.FC<{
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
        transform: `translate(${x}px, ${y}px) scale(${clicking ? 0.85 : 1})`,
        opacity,
        pointerEvents: "none",
        zIndex: 50,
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
            backgroundColor: "rgba(124, 58, 237, 0.24)",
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
// Ilustracion arquitectonica vectorial editorial para "Estudio Brava"
// ============================================================================
const ArchitecturalPreviewArt: React.FC<{
  variant?: "aesthetic" | "professional";
  height?: number;
  showBadge?: boolean;
}> = ({ variant = "aesthetic", height = 210, showBadge = true }) => {
  const isPro = variant === "professional";
  return (
    <div
      style={{
        width: "100%",
        height,
        borderRadius: 16,
        overflow: "hidden",
        position: "relative",
        background: isPro
          ? "linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 55%, #DDD6FE 100%)"
          : "linear-gradient(135deg, #F8F5F2 0%, #EFE9E3 55%, #E6DDD4 100%)",
        border: `1px solid ${isPro ? "#DDD6FE" : "#E5DFD7"}`,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 420 220"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Fondo arquitectonico minimalista */}
        <circle
          cx="340"
          cy="48"
          r="56"
          fill={isPro ? "rgba(124,58,237,0.14)" : "rgba(180,156,132,0.18)"}
        />
        {/* Volumen principal del local/estudio */}
        <rect
          x="36"
          y="58"
          width="210"
          height="136"
          rx="10"
          fill="#FFFFFF"
          stroke={isPro ? "#C4B5FD" : "#D6CCC2"}
          strokeWidth="2"
        />
        {/* Ventanal grande */}
        <rect
          x="54"
          y="78"
          width="112"
          height="84"
          rx="6"
          fill={isPro ? "#F5F3FF" : "#F3EFEA"}
        />
        <line
          x1="110"
          y1="78"
          x2="110"
          y2="162"
          stroke={isPro ? "#C4B5FD" : "#D6CCC2"}
          strokeWidth="2"
        />
        <line
          x1="54"
          y1="120"
          x2="166"
          y2="120"
          stroke={isPro ? "#C4B5FD" : "#D6CCC2"}
          strokeWidth="2"
        />
        {/* Puerta lateral */}
        <rect
          x="182"
          y="96"
          width="46"
          height="98"
          rx="4"
          fill={isPro ? "#7C3AED" : "#3F3A36"}
          opacity={isPro ? 0.92 : 0.78}
        />
        <circle cx="218" cy="146" r="3" fill="#FFFFFF" />
        {/* Volumen derecho moderno */}
        <rect
          x="262"
          y="86"
          width="124"
          height="108"
          rx="10"
          fill={isPro ? "#FFFFFF" : "#FAF8F5"}
          stroke={isPro ? "#C4B5FD" : "#D6CCC2"}
          strokeWidth="2"
        />
        <rect
          x="280"
          y="104"
          width="88"
          height="32"
          rx="6"
          fill={isPro ? "#EDE9FE" : "#EAE2D9"}
        />
        <rect
          x="280"
          y="148"
          width="52"
          height="12"
          rx="6"
          fill={isPro ? "#A78BFA" : "#C9BEB3"}
        />
        <rect
          x="280"
          y="168"
          width="74"
          height="10"
          rx="5"
          fill={isPro ? "#DDD6FE" : "#DDD3C9"}
        />
        {/* Linea de piso */}
        <line
          x1="18"
          y1="194"
          x2="402"
          y2="194"
          stroke={isPro ? "#A78BFA" : "#C7BCB0"}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {isPro && showBadge && (
        <div
          style={{
            position: "absolute",
            left: 12,
            bottom: 12,
            padding: "6px 12px",
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.95)",
            border: `1px solid ${COLORS.border}`,
            display: "flex",
            alignItems: "center",
            gap: 6,
            boxShadow: "0 4px 12px rgba(17,17,17,0.08)",
          }}
        >
          <span style={{ color: "#F59E0B", fontSize: 15 }}>★</span>
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 14,
              fontWeight: 800,
              color: COLORS.text,
            }}
          >
            4.9
          </span>
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 13,
              fontWeight: 600,
              color: COLORS.textMuted,
            }}
          >
            · +85 obras entregadas
          </span>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// Marco de Notebook editorial reutilizable
// ============================================================================
export const EditorialLaptopFrame: React.FC<{
  url?: string;
  width?: number;
  viewportHeight?: number;
  children: React.ReactNode;
}> = ({
  url = "estudiobrava.com.ar",
  width = 880,
  viewportHeight = 520,
  children,
}) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* Tapa superior / Pantalla */}
      <div
        style={{
          width,
          borderRadius: "24px 24px 10px 10px",
          backgroundColor: "#141417",
          padding: "14px 14px 12px 14px",
          boxShadow: "0 28px 64px rgba(17, 17, 17, 0.14)",
          border: "1.5px solid #2A2A32",
        }}
      >
        <div
          style={{
            width: "100%",
            borderRadius: 14,
            overflow: "hidden",
            backgroundColor: "#FFFFFF",
            border: "1px solid #E5E7EB",
          }}
        >
          {/* Barra navegador */}
          <div
            style={{
              height: 40,
              padding: "0 16px",
              backgroundColor: "#F9FAFB",
              borderBottom: "1px solid #E5E7EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", gap: 7 }}>
              <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#E5E7EB" }} />
              <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#E5E7EB" }} />
              <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: COLORS.secondary }} />
            </div>
            <div
              style={{
                padding: "4px 18px",
                borderRadius: 999,
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5E7EB",
                fontFamily: FONT_BODY,
                fontSize: 15,
                fontWeight: 500,
                color: COLORS.textMuted,
              }}
            >
              {url}
            </div>
            <div style={{ width: 42 }} />
          </div>

          {/* Viewport */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: viewportHeight,
              overflow: "hidden",
              backgroundColor: "#FFFFFF",
            }}
          >
            {children}
          </div>
        </div>
      </div>

      {/* Base de aluminio de la notebook */}
      <div
        style={{
          width: width + 44,
          height: 18,
          borderRadius: "2px 2px 16px 16px",
          background: "linear-gradient(180deg, #E5E7EB 0%, #D1D5DB 100%)",
          boxShadow: "0 10px 24px rgba(17, 17, 17, 0.12)",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 110,
            height: 6,
            borderRadius: "0 0 8px 8px",
            backgroundColor: "#9CA3AF",
          }}
        />
      </div>
    </div>
  );
};

// ============================================================================
// VERSION A: Web visualmente atractiva, pero con problemas de comunicacion/UX
// (Escena 1 Hook, Escena 2 Problema, inicio de Escena 3 Transformacion)
// ============================================================================
export const PrettyOnlyWebsiteContent: React.FC<{
  dimmed?: boolean;
}> = ({ dimmed = false }) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: "24px 34px",
        backgroundColor: "#FAF8F5",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: dimmed ? 0.45 : 1,
      }}
    >
      {/* Nav ambigua y poco orientadora */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #EAE4DC",
          paddingBottom: 14,
        }}
      >
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: "#3F3A36",
          }}
        >
          BRAVA
        </span>
        <div
          style={{
            display: "flex",
            gap: 24,
            fontFamily: FONT_BODY,
            fontSize: 15,
            fontWeight: 500,
            color: "#9A9086",
          }}
        >
          <span>Manifiesto</span>
          <span>Bitácora</span>
          <span>Archivo</span>
          <span>Otros</span>
        </div>
      </div>

      {/* Hero bonito pero vago y sin jerarquia */}
      <div
        style={{
          display: "flex",
          gap: 28,
          alignItems: "center",
          flex: 1,
          paddingTop: 18,
          paddingBottom: 14,
        }}
      >
        <div style={{ flex: 1.05, display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 13,
              letterSpacing: "0.18em",
              color: "#A89F95",
              textTransform: "uppercase",
            }}
          >
            Bienvenidos
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 32,
              fontWeight: 700,
              lineHeight: 1.18,
              color: "#4A443F",
            }}
          >
            Espacios que respiran emociones y luz
          </div>
          {/* Parrafos planos con poco contraste y sin jerarquia */}
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 15,
              lineHeight: 1.5,
              color: "#8E857C",
            }}
          >
            Desde 2018 exploramos la materia, la armonía y nuevas formas de habitar
            cada momento. Creemos en los detalles sutiles que transforman lo cotidiano.
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 15,
              lineHeight: 1.5,
              color: "#9C938A",
            }}
          >
            Conocé más sobre nuestra visión creativa, ideas en proceso y notas del estudio.
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <ArchitecturalPreviewArt variant="aesthetic" height={240} />
        </div>
      </div>

      {/* Pie con CTA casi invisible */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #EAE4DC",
          paddingTop: 12,
        }}
      >
        <span style={{ fontFamily: FONT_BODY, fontSize: 13, color: "#B0A79E" }}>
          © Estudio Brava · Buenos Aires
        </span>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 13,
            fontWeight: 500,
            color: "#A3998F",
            textDecoration: "underline",
          }}
        >
          escribir mensaje
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// VERSION B: Web profesional orientada a comunicacion, confianza y resultados
// ============================================================================
export const ProfessionalWebsiteContent: React.FC<{
  animated?: boolean;
  startFrame?: number;
  highlightCta?: boolean;
}> = ({ animated = false, startFrame = 0, highlightCta = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const local = animated ? Math.max(0, frame - startFrame) : 60;
  const pNav = animated
    ? spring({ frame: local, fps, config: TOKENS.motion.spring.snappy })
    : 1;
  const pHero = animated
    ? spring({ frame: Math.max(0, local - 6), fps, config: TOKENS.motion.spring.snappy })
    : 1;
  const pCards = animated
    ? spring({ frame: Math.max(0, local - 14), fps, config: TOKENS.motion.spring.snappy })
    : 1;
  const pTrust = animated
    ? spring({ frame: Math.max(0, local - 20), fps, config: TOKENS.motion.spring.snappy })
    : 1;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: "20px 30px",
        backgroundColor: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Nav clara y orientada a la accion */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `1px solid ${COLORS.border}`,
          paddingBottom: 12,
          opacity: pNav,
          transform: `translateY(${interpolate(pNav, [0, 1], [-12, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 7,
              backgroundColor: COLORS.primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontFamily: FONT_DISPLAY,
              fontSize: 13,
              fontWeight: 800,
            }}
          >
            B
          </div>
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 18,
              fontWeight: 800,
              color: COLORS.text,
            }}
          >
            Estudio Brava
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontFamily: FONT_BODY,
            fontSize: 14,
            fontWeight: 600,
            color: COLORS.textMuted,
          }}
        >
          <span style={{ color: COLORS.text }}>Servicios</span>
          <span>Proyectos</span>
          <span>Proceso</span>
          <span
            style={{
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: COLORS.surface,
              color: COLORS.primary,
              fontWeight: 700,
              border: `1px solid ${COLORS.border}`,
            }}
          >
            Contacto
          </span>
        </div>
      </div>

      {/* Hero con propuesta de valor concreta + CTA visible + Visual de calidad */}
      <div
        style={{
          display: "flex",
          gap: 22,
          alignItems: "center",
          paddingTop: 12,
          paddingBottom: 10,
          opacity: pHero,
          transform: `translateY(${interpolate(pHero, [0, 1], [18, 0])}px)`,
        }}
      >
        <div style={{ flex: 1.15, display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              alignSelf: "flex-start",
              padding: "4px 12px",
              borderRadius: 999,
              backgroundColor: COLORS.surface,
              fontFamily: FONT_BODY,
              fontSize: 12,
              fontWeight: 600,
              color: COLORS.primary,
            }}
          >
            Arquitectura comercial · Buenos Aires
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 800,
              lineHeight: 1.12,
              color: COLORS.text,
            }}
          >
            Diseño y obra para locales y oficinas
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 14,
              fontWeight: 500,
              lineHeight: 1.4,
              color: COLORS.textMuted,
            }}
          >
            Proyectos llave en mano con presupuesto cerrado y plazo garantizado.
          </div>

          {/* CTA principal visible */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
            <div
              style={{
                padding: "11px 20px",
                borderRadius: 12,
                backgroundColor: COLORS.primary,
                color: "#FFFFFF",
                fontFamily: FONT_DISPLAY,
                fontSize: 15,
                fontWeight: 700,
                boxShadow: highlightCta
                  ? "0 0 0 6px rgba(124, 58, 237, 0.25), 0 10px 22px rgba(124, 58, 237, 0.35)"
                  : "0 8px 18px rgba(124, 58, 237, 0.28)",
              }}
            >
              Pedir presupuesto →
            </div>
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 13,
                fontWeight: 600,
                color: COLORS.textMuted,
              }}
            >
              Ver obras
            </span>
          </div>
        </div>

        <div style={{ flex: 0.95 }}>
          <ArchitecturalPreviewArt variant="professional" height={190} />
        </div>
      </div>

      {/* Servicios bien organizados */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 12,
          opacity: pCards,
          transform: `translateY(${interpolate(pCards, [0, 1], [16, 0])}px)`,
        }}
      >
        {[
          { title: "Locales Comerciales", desc: "Diseño que atrae clientes" },
          { title: "Oficinas Modernas", desc: "Espacios funcionales" },
          { title: "Reformas Integrales", desc: "Dirección de obra total" },
        ].map((item) => (
          <div
            key={item.title}
            style={{
              padding: "11px 13px",
              borderRadius: 12,
              backgroundColor: COLORS.surface,
              border: `1px solid ${COLORS.border}`,
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 14,
                fontWeight: 700,
                color: COLORS.text,
              }}
            >
              {item.title}
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 12,
                fontWeight: 500,
                color: COLORS.textMuted,
              }}
            >
              {item.desc}
            </div>
          </div>
        ))}
      </div>

      {/* Barra de confianza */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `1px solid ${COLORS.border}`,
          paddingTop: 10,
          opacity: pTrust,
        }}
      >
        {["✓ Presupuesto en 48 hs", "✓ Garantía escrita", "✓ +85 proyectos"].map((badge) => (
          <span
            key={badge}
            style={{
              fontFamily: FONT_BODY,
              fontSize: 13,
              fontWeight: 600,
              color: COLORS.primary,
            }}
          >
            {badge}
          </span>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// ESCENA 1: Notebook flotante en segundo plano del Hook
// ============================================================================
export const HookLaptopShowcase: React.FC<{ delayFrames?: number }> = ({
  delayFrames = 14,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: TOKENS.motion.spring.smooth,
  });
  const floatY = Math.sin(frame * 0.07) * 6;
  const subtleZoom = interpolate(frame, [0, 150], [0.97, 1.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CONTINUITY,
  });

  return (
    <div
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [60, 0]) + floatY}px) scale(${
          interpolate(enter, [0, 1], [0.92, 1]) * subtleZoom
        })`,
      }}
    >
      <EditorialLaptopFrame width={860} viewportHeight={470}>
        <PrettyOnlyWebsiteContent />
      </EditorialLaptopFrame>
    </div>
  );
};

// ============================================================================
// ESCENA 2: Diagnostico interactivo de problemas de UX sobre la web bonita
// ============================================================================
const DiagnosticPin: React.FC<{
  label: string;
  detail: string;
  x: number;
  y: number;
  delayFrames: number;
  alignRight?: boolean;
}> = ({ label, detail, x, y, delayFrames, alignRight = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: TOKENS.motion.spring.pop,
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 30,
        opacity: p,
        transform: `translate(${alignRight ? "-100%" : "0"}, 0) scale(${interpolate(
          p,
          [0, 1],
          [0.84, 1]
        )})`,
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      <div
        style={{
          padding: "10px 16px",
          borderRadius: 14,
          backgroundColor: "#FFFFFF",
          border: "2px solid #EF4444",
          boxShadow: "0 12px 28px rgba(239, 68, 68, 0.18)",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 24,
            height: 24,
            borderRadius: 999,
            backgroundColor: "#FEE2E2",
            color: "#DC2626",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 15,
            fontWeight: 800,
            flexShrink: 0,
          }}
        >
          !
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 16,
              fontWeight: 800,
              color: "#111111",
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </span>
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 13,
              fontWeight: 500,
              color: "#6B7280",
              whiteSpace: "nowrap",
            }}
          >
            {detail}
          </span>
        </div>
      </div>
    </div>
  );
};

export const ProblemDiagnosticLaptop: React.FC = () => {
  const frame = useCurrentFrame();

  // Movimiento de camara suave recorriendo los problemas de la web (sincronizado a 9.75s / 293 frames)
  const zoom = interpolate(frame, [0, 60, 145, 225, 293], [1, 1.028, 1.032, 1.028, 1.01], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CONTINUITY,
  });
  const panX = interpolate(frame, [0, 65, 150, 225, 293], [0, -8, 8, -6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CONTINUITY,
  });
  const panY = interpolate(frame, [0, 65, 150, 225, 293], [0, 4, -2, -6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CONTINUITY,
  });

  // Recuadros punteados que señalan los 4 fallos concretos
  const box1Opacity = interpolate(frame, [24, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const box2Opacity = interpolate(frame, [82, 96], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const box3Opacity = interpolate(frame, [140, 154], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const box4Opacity = interpolate(frame, [198, 212], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
      <div style={{ position: "relative" }}>
        <EditorialLaptopFrame width={860} viewportHeight={470}>
          <div
            style={{
              width: "100%",
              height: "100%",
              position: "relative",
              transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
              transformOrigin: "center center",
            }}
          >
            <PrettyOnlyWebsiteContent />

            {/* 1. Resaltado de navegacion confusa */}
            <div
              style={{
                position: "absolute",
                top: 14,
                right: 24,
                width: 340,
                height: 40,
                borderRadius: 10,
                border: "2.5px dashed #EF4444",
                backgroundColor: "rgba(239, 68, 68, 0.08)",
                opacity: box1Opacity,
              }}
            />
            <DiagnosticPin
              label="Navegación confusa"
              detail="No orienta al visitante"
              x={812}
              y={60}
              delayFrames={28}
              alignRight
            />

            {/* 2. Resaltado de propuesta vaga */}
            <div
              style={{
                position: "absolute",
                top: 120,
                left: 24,
                width: 390,
                height: 112,
                borderRadius: 12,
                border: "2.5px dashed #EF4444",
                backgroundColor: "rgba(239, 68, 68, 0.08)",
                opacity: box2Opacity,
              }}
            />
            <DiagnosticPin
              label="¿Qué ofrece el negocio?"
              detail="Titular vago y poco claro"
              x={34}
              y={192}
              delayFrames={86}
            />

            {/* 3. Resaltado de falta de jerarquia */}
            <div
              style={{
                position: "absolute",
                top: 248,
                left: 24,
                width: 390,
                height: 126,
                borderRadius: 12,
                border: "2.5px dashed #F59E0B",
                backgroundColor: "rgba(245, 158, 11, 0.08)",
                opacity: box3Opacity,
              }}
            />
            <DiagnosticPin
              label="Textos sin jerarquía"
              detail="Todo pesa visualmente igual"
              x={34}
              y={324}
              delayFrames={144}
            />

            {/* 4. Resaltado de CTA invisible */}
            <div
              style={{
                position: "absolute",
                bottom: 14,
                right: 22,
                width: 146,
                height: 36,
                borderRadius: 10,
                border: "2.5px dashed #EF4444",
                backgroundColor: "rgba(239, 68, 68, 0.12)",
                opacity: box4Opacity,
              }}
            />
            <DiagnosticPin
              label="CTA pasa desapercibido"
              detail="El contacto casi no se ve"
              x={812}
              y={372}
              delayFrames={202}
              alignRight
            />
          </div>
        </EditorialLaptopFrame>
      </div>

      {/* Resumen limpio de sintomas (4 micro-etiquetas) */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 14,
          maxWidth: 860,
        }}
      >
        {[
          { text: "Propuesta poco clara", delay: 24 },
          { text: "Sin jerarquía", delay: 54 },
          { text: "Navegación ambigua", delay: 86 },
          { text: "Contacto invisible", delay: 118 },
        ].map((chip) => {
          const op = interpolate(frame, [chip.delay, chip.delay + 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={chip.text}
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: "#FEF2F2",
                border: "1.5px solid #FECACA",
                fontFamily: FONT_BODY,
                fontSize: 22,
                fontWeight: 600,
                color: "#B91C1C",
                opacity: op,
              }}
            >
              ✕ {chip.text}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// ESCENA 3: Transformacion en vivo (Web Bonita -> Web Profesional)
// ============================================================================
export const WebsiteTransformationLaptop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Barrido de transformacion entre frame 24 y 64
  const sweepProgress = interpolate(frame, [24, 64], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  const revealRightInset = interpolate(sweepProgress, [0, 1], [100, 0]);
  const beamOpacity = interpolate(frame, [22, 30, 58, 68], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beamLeftPct = sweepProgress * 100;

  // Etiqueta de estado sobre la notebook ("Antes" -> "Después · Profesional")
  const isTransformed = frame >= 44;

  const badgeP = spring({
    frame: Math.max(0, frame - 44),
    fps,
    config: TOKENS.motion.spring.pop,
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
      {/* Indicador de estado Antes / Despues */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "8px 22px",
          borderRadius: 999,
          backgroundColor: isTransformed ? COLORS.primary : "#F3F4F6",
          color: isTransformed ? "#FFFFFF" : COLORS.textMuted,
          fontFamily: FONT_DISPLAY,
          fontSize: 22,
          fontWeight: 700,
          transform: `scale(${isTransformed ? interpolate(badgeP, [0, 1], [0.92, 1]) : 1})`,
          boxShadow: isTransformed ? "0 10px 24px rgba(124, 58, 237, 0.28)" : "none",
        }}
      >
        <span>{isTransformed ? "✦" : "○"}</span>
        <span>
          {isTransformed
            ? "Web diseñada para comunicar y convertir"
            : "Web enfocada solo en estética"}
        </span>
      </div>

      {/* Notebook con transformacion por barrido + reorganizacion */}
      <EditorialLaptopFrame width={860} viewportHeight={480}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Capa base: Version A */}
          <div style={{ position: "absolute", inset: 0 }}>
            <PrettyOnlyWebsiteContent dimmed={frame > 48} />
          </div>

          {/* Capa revelada: Version B profesional */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              clipPath: `inset(0 ${revealRightInset}% 0 0)`,
            }}
          >
            <ProfessionalWebsiteContent
              animated={true}
              startFrame={18}
              highlightCta={frame >= 115}
            />
          </div>

          {/* Haz violeta de escaneo / reorganizacion */}
          {beamOpacity > 0.01 && (
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: `${beamLeftPct}%`,
                width: 6,
                backgroundColor: COLORS.primary,
                boxShadow: "0 0 28px 8px rgba(124, 58, 237, 0.45)",
                opacity: beamOpacity,
                zIndex: 40,
              }}
            />
          )}
        </div>
      </EditorialLaptopFrame>

      {/* 4 mejoras clave que aparecen escalonadas tras la transformacion */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 14,
          width: 860,
        }}
      >
        {[
          { title: "Titular y propuesta claros", delay: 68 },
          { title: "Servicios bien organizados", delay: 84 },
          { title: "Prueba social y confianza", delay: 100 },
          { title: "Botón de contacto visible", delay: 116 },
        ].map((item) => {
          const p = spring({
            frame: Math.max(0, frame - item.delay),
            fps,
            config: TOKENS.motion.spring.snappy,
          });
          return (
            <div
              key={item.title}
              style={{
                padding: "14px 20px",
                borderRadius: 16,
                backgroundColor: "#FFFFFF",
                border: `1.5px solid ${COLORS.border}`,
                boxShadow: TOKENS.shadows.subtle,
                display: "flex",
                alignItems: "center",
                gap: 12,
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 999,
                  backgroundColor: COLORS.primary,
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_DISPLAY,
                  fontSize: 16,
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
              <span
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 23,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                {item.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// ESCENA 4: Experiencia de usuario & Responsive (Notebook + Tablet + Celular)
// ============================================================================
export const ResponsiveShowcaseCluster: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const laptopEnter = spring({
    frame,
    fps,
    config: TOKENS.motion.spring.smooth,
  });
  const tabletEnter = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: TOKENS.motion.spring.snappy,
  });
  const phoneEnter = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: TOKENS.motion.spring.pop,
  });

  // Interaccion en el smartphone (sincronizada a 3.8s / 114 frames): tap -> scroll suave -> seleccion clara
  const tapProgress = interpolate(frame, [52, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isTapping = frame >= 54 && frame <= 62;
  const mobileScrollY = interpolate(frame, [62, 92], [0, -128], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });
  const serviceHighlighted = frame >= 92;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
      <div
        style={{
          position: "relative",
          width: 880,
          height: 760,
        }}
      >
        {/* 1. NOTEBOOK (Desktop 1440px) arriba al fondo */}
        <div
          style={{
            position: "absolute",
            left: 10,
            top: 0,
            opacity: laptopEnter,
            transform: `scale(0.76) translateY(${interpolate(laptopEnter, [0, 1], [30, 0])}px)`,
            transformOrigin: "top left",
          }}
        >
          <div
            style={{
              marginBottom: 8,
              display: "inline-flex",
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.border}`,
              fontFamily: FONT_BODY,
              fontSize: 18,
              fontWeight: 600,
              color: COLORS.primary,
            }}
          >
            Desktop · 1440px
          </div>
          <EditorialLaptopFrame width={840} viewportHeight={430}>
            <ProfessionalWebsiteContent animated={false} />
          </EditorialLaptopFrame>
        </div>

        {/* 2. TABLET (768px) abajo a la izquierda */}
        <div
          style={{
            position: "absolute",
            left: 16,
            bottom: 14,
            width: 470,
            opacity: tabletEnter,
            transform: `translateY(${interpolate(tabletEnter, [0, 1], [46, 0])}px)`,
            zIndex: 15,
          }}
        >
          <div
            style={{
              marginBottom: 8,
              display: "inline-flex",
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              border: `1.5px solid ${COLORS.border}`,
              fontFamily: FONT_BODY,
              fontSize: 16,
              fontWeight: 600,
              color: COLORS.primary,
              boxShadow: TOKENS.shadows.subtle,
            }}
          >
            Tablet · 768px
          </div>
          <div
            style={{
              borderRadius: 26,
              backgroundColor: "#141417",
              padding: 12,
              boxShadow: "0 24px 54px rgba(17, 17, 17, 0.16)",
            }}
          >
            <div
              style={{
                borderRadius: 16,
                backgroundColor: "#FFFFFF",
                padding: 18,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {/* Header tablet */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 800, color: COLORS.text }}>
                  Estudio Brava
                </span>
                <div style={{ display: "flex", gap: 10, fontFamily: FONT_BODY, fontSize: 12, fontWeight: 600, color: COLORS.textMuted }}>
                  <span style={{ color: COLORS.primary }}>Servicios</span>
                  <span>Obras</span>
                  <span>Contacto</span>
                </div>
              </div>
              {/* Hero 2 columnas tablet */}
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ flex: 1.1, display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 800, lineHeight: 1.15, color: COLORS.text }}>
                    Diseño y obra para locales
                  </div>
                  <div
                    style={{
                      alignSelf: "flex-start",
                      padding: "6px 12px",
                      borderRadius: 8,
                      backgroundColor: COLORS.primary,
                      color: "#FFFFFF",
                      fontFamily: FONT_DISPLAY,
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    Pedir presupuesto
                  </div>
                </div>
                <div style={{ flex: 0.9 }}>
                  <ArchitecturalPreviewArt variant="professional" height={96} showBadge={false} />
                </div>
              </div>
              {/* Grid 2 cols tablet */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {["Locales Comerciales", "Oficinas Modernas"].map((s) => (
                  <div
                    key={s}
                    style={{
                      padding: "8px 10px",
                      borderRadius: 10,
                      backgroundColor: COLORS.surface,
                      border: `1px solid ${COLORS.border}`,
                      fontFamily: FONT_DISPLAY,
                      fontSize: 12,
                      fontWeight: 700,
                      color: COLORS.text,
                    }}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. SMARTPHONE (390px) abajo a la derecha con interaccion real */}
        <div
          style={{
            position: "absolute",
            right: 14,
            bottom: 0,
            width: 340,
            opacity: phoneEnter,
            transform: `translateY(${interpolate(phoneEnter, [0, 1], [60, 0])}px)`,
            zIndex: 25,
          }}
        >
          <div
            style={{
              marginBottom: 8,
              display: "inline-flex",
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: COLORS.primary,
              fontFamily: FONT_BODY,
              fontSize: 16,
              fontWeight: 600,
              color: "#FFFFFF",
              boxShadow: "0 8px 20px rgba(124, 58, 237, 0.25)",
            }}
          >
            Mobile · 390px
          </div>
          <div
            style={{
              width: 340,
              height: 550,
              borderRadius: 44,
              backgroundColor: "#141417",
              padding: 12,
              boxShadow: "0 28px 64px rgba(17, 17, 17, 0.22)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 34,
                backgroundColor: "#FFFFFF",
                overflow: "hidden",
                position: "relative",
              }}
            >
              {/* Barra superior fija bajo el notch para ocultar contenido scrolleado */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 38,
                  backgroundColor: "#FFFFFF",
                  zIndex: 25,
                }}
              />
              {/* Notch */}
              <div
                style={{
                  position: "absolute",
                  top: 10,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 96,
                  height: 18,
                  borderRadius: 99,
                  backgroundColor: "#141417",
                  zIndex: 30,
                }}
              />

              {/* Contenido scrolleable mobile */}
              <div
                style={{
                  padding: "40px 18px 20px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  transform: `translateY(${mobileScrollY}px)`,
                }}
              >
                {/* Header mobile */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800, color: COLORS.text }}>
                    Estudio Brava
                  </span>
                  <div
                    style={{
                      padding: "5px 12px",
                      borderRadius: 999,
                      backgroundColor: isTapping ? COLORS.primary : COLORS.surface,
                      color: isTapping ? "#FFFFFF" : COLORS.primary,
                      fontFamily: FONT_BODY,
                      fontSize: 13,
                      fontWeight: 700,
                      border: `1px solid ${COLORS.border}`,
                    }}
                  >
                    Servicios ↓
                  </div>
                </div>

                {/* Hero mobile */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800, lineHeight: 1.14, color: COLORS.text }}>
                    Diseño y obra para locales y oficinas
                  </div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: COLORS.textMuted, lineHeight: 1.4 }}>
                    Presupuesto cerrado y entrega llave en mano.
                  </div>
                  <div
                    style={{
                      padding: "11px 16px",
                      borderRadius: 12,
                      backgroundColor: COLORS.primary,
                      color: "#FFFFFF",
                      fontFamily: FONT_DISPLAY,
                      fontSize: 14,
                      fontWeight: 700,
                      textAlign: "center",
                    }}
                  >
                    Pedir presupuesto →
                  </div>
                </div>

                {/* Seccion servicios en mobile (aparece al scrollear) */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 15, fontWeight: 800, color: COLORS.primary }}>
                    NUESTROS SERVICIOS
                  </div>
                  <div
                    style={{
                      padding: 14,
                      borderRadius: 14,
                      backgroundColor: serviceHighlighted ? COLORS.surface : "#F9FAFB",
                      border: `2px solid ${serviceHighlighted ? COLORS.primary : COLORS.border}`,
                      display: "flex",
                      flexDirection: "column",
                      gap: 5,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: FONT_DISPLAY, fontSize: 15, fontWeight: 800, color: COLORS.text }}>
                        Locales Comerciales
                      </span>
                      <span style={{ fontFamily: FONT_BODY, fontSize: 12, fontWeight: 700, color: COLORS.primary }}>
                        4–6 sem.
                      </span>
                    </div>
                    <span style={{ fontFamily: FONT_BODY, fontSize: 12, color: COLORS.textMuted }}>
                      Layout, iluminación, mobiliario y habilitación.
                    </span>
                  </div>

                  <div
                    style={{
                      padding: 14,
                      borderRadius: 14,
                      backgroundColor: "#F9FAFB",
                      border: `1px solid ${COLORS.border}`,
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                    }}
                  >
                    <span style={{ fontFamily: FONT_DISPLAY, fontSize: 15, fontWeight: 800, color: COLORS.text }}>
                      Oficinas Modernas
                    </span>
                    <span style={{ fontFamily: FONT_BODY, fontSize: 12, color: COLORS.textMuted }}>
                      Acústica, puestos y salas de reunión.
                    </span>
                  </div>
                </div>
              </div>

              {/* Indicador de toque / tap del usuario */}
              {tapProgress > 0 && frame < 90 && (
                <div
                  style={{
                    position: "absolute",
                    right: 42,
                    top: interpolate(frame, [52, 62, 86], [56, 56, 200], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    width: isTapping ? 38 : 28,
                    height: isTapping ? 38 : 28,
                    borderRadius: 999,
                    border: `3px solid ${COLORS.primary}`,
                    backgroundColor: isTapping
                      ? "rgba(124, 58, 237, 0.3)"
                      : "rgba(124, 58, 237, 0.14)",
                    opacity: interpolate(frame, [52, 56, 80, 88], [0, 1, 1, 0], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    zIndex: 40,
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Barra de atributos UX */}
      <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
        {[
          "⚡ Carga rápida · 0.8s",
          "📱 100% Responsive",
          "🧭 Navegación intuitiva",
        ].map((pill, idx) => {
          const p = spring({
            frame: Math.max(0, frame - (70 + idx * 7)),
            fps,
            config: TOKENS.motion.spring.snappy,
          });
          return (
            <div
              key={pill}
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: COLORS.surface,
                border: `1.5px solid ${COLORS.border}`,
                fontFamily: FONT_BODY,
                fontSize: 22,
                fontWeight: 600,
                color: COLORS.text,
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)`,
              }}
            >
              {pill}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// ESCENA 5: Recorrido de Conversion (5 pasos conectados + Interfaz interactiva)
// ============================================================================
const CONVERSION_STEPS = [
  { num: "01", label: "Ingresa a la página", startFrame: 0 },
  { num: "02", label: "Encuentra el servicio", startFrame: 14 },
  { num: "03", label: "Comprende la propuesta", startFrame: 28 },
  { num: "04", label: "Presiona el botón de contacto", startFrame: 42 },
  { num: "05", label: "Completa la consulta", startFrame: 58 },
];

export const ConversionJourneyFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeStepIndex =
    frame >= 58 ? 4 : frame >= 42 ? 3 : frame >= 28 ? 2 : frame >= 14 ? 1 : 0;

  // Estados de la interfaz interactiva (sincronizados a 3.15s / 95 frames)
  const showForm = frame >= 52;
  const formSubmitted = frame >= 76;

  // Cursor moviendose entre servicio -> CTA -> Enviar
  const cursorX = interpolate(
    frame,
    [4, 16, 28, 44, 50, 66, 74],
    [120, 210, 210, 175, 175, 310, 310],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_EDITORIAL }
  );
  const cursorY = interpolate(
    frame,
    [4, 16, 28, 44, 50, 66, 74],
    [70, 195, 195, 292, 292, 318, 318],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_EDITORIAL }
  );
  const isClicking =
    (frame >= 16 && frame <= 22) ||
    (frame >= 44 && frame <= 50) ||
    (frame >= 72 && frame <= 76);

  // Texto tipeado progresivo en el formulario
  const nameFull = "Sofía Méndez";
  const projectFull = "Local comercial 120 m² · Palermo";
  const typedNameLen = Math.round(
    interpolate(frame, [54, 62], [0, nameFull.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedProjLen = Math.round(
    interpolate(frame, [60, 72], [0, projectFull.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const confirmSpring = spring({
    frame: Math.max(0, frame - 76),
    fps,
    config: TOKENS.motion.spring.pop,
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 880 }}>
      {/* Stepper visual de 5 pasos conectados */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          padding: "20px 24px",
          borderRadius: 22,
          backgroundColor: "#FFFFFF",
          border: `1.5px solid ${COLORS.border}`,
          boxShadow: TOKENS.shadows.subtle,
        }}
      >
        {CONVERSION_STEPS.map((step, idx) => {
          const isDone = idx < activeStepIndex;
          const isCurrent = idx === activeStepIndex;
          return (
            <div
              key={step.num}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "8px 14px",
                borderRadius: 14,
                backgroundColor: isCurrent ? COLORS.surface : "transparent",
                border: isCurrent ? `1.5px solid ${COLORS.primary}` : "1.5px solid transparent",
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 999,
                  backgroundColor: isDone || isCurrent ? COLORS.primary : "#F3F4F6",
                  color: isDone || isCurrent ? "#FFFFFF" : COLORS.textMuted,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_DISPLAY,
                  fontSize: 15,
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                {isDone ? "✓" : step.num}
              </div>
              <span
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 23,
                  fontWeight: isCurrent ? 700 : 500,
                  color: isCurrent ? COLORS.text : isDone ? COLORS.primary : COLORS.textMuted,
                }}
              >
                {step.label}
              </span>
              {isCurrent && (
                <span
                  style={{
                    marginLeft: "auto",
                    fontFamily: FONT_DISPLAY,
                    fontSize: 15,
                    fontWeight: 700,
                    color: COLORS.primary,
                  }}
                >
                  Activo ●
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Viewport interactivo de la web ejecutando el recorrido */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 390,
          borderRadius: 24,
          backgroundColor: "#FFFFFF",
          border: `2px solid ${COLORS.border}`,
          boxShadow: TOKENS.shadows.mockup,
          overflow: "hidden",
        }}
      >
        {/* Barra navegador */}
        <div
          style={{
            height: 42,
            padding: "0 18px",
            backgroundColor: COLORS.surface,
            borderBottom: `1px solid ${COLORS.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 7 }}>
            <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#E5E7EB" }} />
            <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#E5E7EB" }} />
            <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: COLORS.primary }} />
          </div>
          <span style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 600, color: COLORS.textMuted }}>
            {showForm ? "estudiobrava.com.ar/contacto" : "estudiobrava.com.ar/servicios"}
          </span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 700, color: COLORS.primary }}>
            Paso {activeStepIndex + 1}/5
          </span>
        </div>

        {/* Contenido de la vista */}
        <div style={{ position: "relative", padding: "22px 28px", height: 348 }}>
          {!showForm ? (
            /* VISTA A: Descubrimiento de servicio + Propuesta + CTA */
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 26, fontWeight: 800, color: COLORS.text }}>
                    Elegí el servicio para tu proyecto
                  </div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: COLORS.textMuted }}>
                    Alcance claro, tiempos definidos y acompañamiento integral.
                  </div>
                </div>
                <span
                  style={{
                    padding: "6px 14px",
                    borderRadius: 999,
                    backgroundColor: COLORS.surface,
                    fontFamily: FONT_BODY,
                    fontSize: 14,
                    fontWeight: 700,
                    color: COLORS.primary,
                  }}
                >
                  ★ 4.9 · +85 obras
                </span>
              </div>

              {/* Tarjetas de servicios */}
              <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 16 }}>
                <div
                  style={{
                    padding: 18,
                    borderRadius: 16,
                    backgroundColor: activeStepIndex >= 1 ? COLORS.surface : "#F9FAFB",
                    border: `2.5px solid ${activeStepIndex >= 1 ? COLORS.primary : COLORS.border}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 800, color: COLORS.text }}>
                      Locales Comerciales
                    </span>
                    {activeStepIndex >= 1 && (
                      <span
                        style={{
                          padding: "3px 10px",
                          borderRadius: 999,
                          backgroundColor: COLORS.primary,
                          color: "#FFFFFF",
                          fontFamily: FONT_BODY,
                          fontSize: 12,
                          fontWeight: 700,
                        }}
                      >
                        Seleccionado
                      </span>
                    )}
                  </div>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 15, color: COLORS.textMuted, lineHeight: 1.4 }}>
                    Diseño arquitectónico, iluminación, mobiliario y dirección de obra llave en mano.
                  </span>
                  {activeStepIndex >= 2 && (
                    <div
                      style={{
                        marginTop: 4,
                        padding: "8px 12px",
                        borderRadius: 10,
                        backgroundColor: "#FFFFFF",
                        border: `1px solid ${COLORS.border}`,
                        fontFamily: FONT_BODY,
                        fontSize: 14,
                        fontWeight: 600,
                        color: COLORS.primary,
                      }}
                    >
                      ✓ Presupuesto cerrado en 48 hs · Entrega garantizada
                    </div>
                  )}
                </div>

                <div
                  style={{
                    padding: 18,
                    borderRadius: 16,
                    backgroundColor: "#F9FAFB",
                    border: `1.5px solid ${COLORS.border}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    opacity: activeStepIndex >= 1 ? 0.55 : 1,
                  }}
                >
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 800, color: COLORS.text }}>
                    Oficinas Modernas
                  </span>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 15, color: COLORS.textMuted, lineHeight: 1.4 }}>
                    Espacios de trabajo funcionales, salas y acústica profesional.
                  </span>
                </div>
              </div>

              {/* Boton de accion principal */}
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 4 }}>
                <div
                  style={{
                    padding: "15px 30px",
                    borderRadius: 14,
                    backgroundColor: COLORS.primary,
                    color: "#FFFFFF",
                    fontFamily: FONT_DISPLAY,
                    fontSize: 20,
                    fontWeight: 800,
                    transform: `scale(${frame >= 118 && frame <= 128 ? 0.95 : 1})`,
                    boxShadow:
                      activeStepIndex >= 3
                        ? "0 0 0 6px rgba(124, 58, 237, 0.22), 0 12px 24px rgba(124, 58, 237, 0.35)"
                        : "0 8px 18px rgba(124, 58, 237, 0.25)",
                  }}
                >
                  Pedir presupuesto →
                </div>
                <span style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 600, color: COLORS.textMuted }}>
                  Respuesta en menos de 24 hs
                </span>
              </div>
            </div>
          ) : !formSubmitted ? (
            /* VISTA B: Formulario limpio completandose */
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 800, color: COLORS.text }}>
                Contanos sobre tu proyecto
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div
                  style={{
                    padding: "12px 16px",
                    borderRadius: 12,
                    backgroundColor: COLORS.surface,
                    border: `1.5px solid ${COLORS.primary}`,
                  }}
                >
                  <div style={{ fontFamily: FONT_BODY, fontSize: 12, fontWeight: 600, color: COLORS.primary }}>
                    Nombre
                  </div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 600, color: COLORS.text, marginTop: 4 }}>
                    {nameFull.slice(0, typedNameLen)}
                    {typedNameLen < nameFull.length && "|"}
                  </div>
                </div>
                <div
                  style={{
                    padding: "12px 16px",
                    borderRadius: 12,
                    backgroundColor: "#F9FAFB",
                    border: `1.5px solid ${COLORS.border}`,
                  }}
                >
                  <div style={{ fontFamily: FONT_BODY, fontSize: 12, fontWeight: 600, color: COLORS.textMuted }}>
                    Servicio
                  </div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 600, color: COLORS.text, marginTop: 4 }}>
                    Locales Comerciales
                  </div>
                </div>
              </div>
              <div
                style={{
                  padding: "12px 16px",
                  borderRadius: 12,
                  backgroundColor: COLORS.surface,
                  border: `1.5px solid ${COLORS.primary}`,
                }}
              >
                <div style={{ fontFamily: FONT_BODY, fontSize: 12, fontWeight: 600, color: COLORS.primary }}>
                  Detalle del espacio
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 600, color: COLORS.text, marginTop: 4 }}>
                  {projectFull.slice(0, typedProjLen)}
                  {typedProjLen < projectFull.length && typedNameLen === nameFull.length && "|"}
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 4 }}>
                <div
                  style={{
                    padding: "14px 32px",
                    borderRadius: 14,
                    backgroundColor: COLORS.primary,
                    color: "#FFFFFF",
                    fontFamily: FONT_DISPLAY,
                    fontSize: 19,
                    fontWeight: 800,
                    boxShadow: "0 10px 24px rgba(124, 58, 237, 0.3)",
                  }}
                >
                  Enviar consulta →
                </div>
              </div>
            </div>
          ) : (
            /* VISTA C: Confirmacion de conversion lograda */
            <div
              style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                opacity: confirmSpring,
                transform: `scale(${interpolate(confirmSpring, [0, 1], [0.9, 1])})`,
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 999,
                  backgroundColor: COLORS.primary,
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_DISPLAY,
                  fontSize: 36,
                  fontWeight: 800,
                  boxShadow: "0 14px 32px rgba(124, 58, 237, 0.32)",
                }}
              >
                ✓
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 800, color: COLORS.text }}>
                ¡Consulta recibida!
              </div>
              <div
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 18,
                  fontWeight: 500,
                  color: COLORS.textMuted,
                  textAlign: "center",
                }}
              >
                Sofía Méndez · Local Comercial 120 m² · Respuesta en 24 hs
              </div>
              <div
                style={{
                  padding: "8px 20px",
                  borderRadius: 999,
                  backgroundColor: COLORS.surface,
                  border: `1.5px solid ${COLORS.primary}`,
                  fontFamily: FONT_DISPLAY,
                  fontSize: 16,
                  fontWeight: 700,
                  color: COLORS.primary,
                }}
              >
                +1 Nuevo cliente potencial
              </div>
            </div>
          )}

          {/* Cursor animado */}
          {!formSubmitted && (
            <AnimatedCursor
              x={cursorX}
              y={cursorY}
              opacity={interpolate(frame, [8, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
              clicking={isClicking}
            />
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// COMPONENTE DE PORTADA (1080x1920 PNG): Notebook profesional + elementos UI
// ============================================================================
export const CoverLaptopShowcase: React.FC = () => {
  return (
    <div style={{ position: "relative", width: 920, height: 610, display: "flex", justifyContent: "center", alignItems: "center" }}>
      {/* Halo lavanda suave */}
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 520,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(124,58,237,0.18) 0%, rgba(245,243,255,0.55) 55%, rgba(255,255,255,0) 75%)",
        }}
      />

      {/* Notebook principal con web profesional */}
      <div style={{ transform: "scale(0.95)" }}>
        <EditorialLaptopFrame width={840} viewportHeight={470}>
          <ProfessionalWebsiteContent animated={false} highlightCta={true} />
        </EditorialLaptopFrame>
      </div>

      {/* Tarjeta flotante superior izquierda: Confianza */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 8,
          padding: "12px 20px",
          borderRadius: 18,
          backgroundColor: "#FFFFFF",
          border: `2px solid ${COLORS.border}`,
          boxShadow: "0 18px 40px rgba(17, 17, 17, 0.12)",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 999,
            backgroundColor: COLORS.surface,
            color: COLORS.primary,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 18,
            fontWeight: 800,
          }}
        >
          ✓
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800, color: COLORS.text }}>
            Jerarquía & UX
          </span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 13, fontWeight: 600, color: COLORS.textMuted }}>
            100% Responsive
          </span>
        </div>
      </div>

      {/* Tarjeta flotante inferior derecha: Conversion */}
      <div
        style={{
          position: "absolute",
          right: 4,
          bottom: 18,
          padding: "14px 22px",
          borderRadius: 18,
          backgroundColor: COLORS.primary,
          color: "#FFFFFF",
          boxShadow: "0 20px 44px rgba(124, 58, 237, 0.34)",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ fontSize: 22 }}>⚡</span>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 800 }}>
            + Consulta recibida
          </span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 13, opacity: 0.9 }}>
            Diseño orientado a resultados
          </span>
        </div>
      </div>
    </div>
  );
};
