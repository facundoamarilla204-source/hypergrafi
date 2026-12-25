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
  REEL_COLORS,
  REEL_FONTS,
  REEL_SAFE_ZONE,
  REEL_SPRING,
  SERVICES_LIST,
} from "../tokens";

/**
 * Fondo claro editorial limpio (#FFFFFF con velo sutil #F5F3FF).
 * Minimalista y respirado para destacar tipografía y mockups sin ruido visual.
 */
export const EditorialLightBackdrop: React.FC<{ variant?: "default" | "accent" }> = ({
  variant = "default",
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: REEL_COLORS.bg,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            variant === "accent"
              ? "radial-gradient(circle at 85% 14%, rgba(245, 243, 255, 0.95) 0%, rgba(255, 255, 255, 0) 50%), radial-gradient(circle at 12% 86%, rgba(245, 243, 255, 0.7) 0%, rgba(255, 255, 255, 0) 46%)"
              : "radial-gradient(circle at 86% 12%, rgba(245, 243, 255, 0.75) 0%, rgba(255, 255, 255, 0) 46%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Emblema oficial plano 2D de Playcomun en esquina superior izquierda, sin caja rígida.
 * Nunca se redibuja, recolorea, deforma ni anima como personaje.
 */
export const CornerBrandMark: React.FC<{
  rightLabel?: string;
}> = ({ rightLabel }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: REEL_SAFE_ZONE.top,
        left: REEL_SAFE_ZONE.left,
        right: REEL_SAFE_ZONE.right,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Img
        src={staticFile("logos/logo.png")}
        style={{
          height: 38,
          width: "auto",
          display: "block",
          objectFit: "contain",
        }}
      />

      {rightLabel ? (
        <span
          style={{
            fontFamily: REEL_FONTS.body,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: "0.04em",
            color: REEL_COLORS.inkSoft,
          }}
        >
          {rightLabel}
        </span>
      ) : null}
    </div>
  );
};

/**
 * Columna izquierda con las 3 tarjetas apiladas de servicios reales de Playcomun.
 * Diseño editorial limpio: todas las tarjetas muestran su número, título y subtítulo;
 * la tarjeta activa toma superficie lavanda #F5F3FF y realce sutil sin bordes pesados.
 */
export const StackedServiceRail: React.FC<{
  activeIndex: 0 | 1 | 2;
}> = ({ activeIndex }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        width: 410,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        gap: 22,
      }}
    >
      {SERVICES_LIST.map((service, idx) => {
        const isActive = idx === activeIndex;
        const enter = spring({
          frame: Math.max(0, frame - idx * 3),
          fps,
          config: REEL_SPRING.crisp,
        });

        const lift = isActive ? interpolate(enter, [0, 1], [10, 0]) : 0;

        return (
          <div
            key={service.number}
            style={{
              padding: "28px 30px",
              borderRadius: 28,
              backgroundColor: isActive ? REEL_COLORS.surface : REEL_COLORS.bg,
              border: isActive
                ? `1.5px solid ${REEL_COLORS.borderActive}`
                : `1px solid ${REEL_COLORS.border}`,
              boxShadow: isActive
                ? "0 18px 40px rgba(124, 58, 237, 0.10)"
                : "0 10px 28px rgba(17, 17, 17, 0.04)",
              opacity: isActive ? 1 : 0.86,
              translate: `0px ${lift}px`,
            }}
          >
            <div
              style={{
                fontFamily: REEL_FONTS.body,
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: "0.06em",
                color: isActive ? REEL_COLORS.primary : REEL_COLORS.inkSoft,
                marginBottom: 14,
              }}
            >
              {service.number}
            </div>

            <div
              style={{
                fontFamily: REEL_FONTS.display,
                fontSize: 34,
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: REEL_COLORS.ink,
                marginBottom: 10,
              }}
            >
              {service.title}
            </div>

            <div
              style={{
                fontFamily: REEL_FONTS.body,
                fontSize: 20,
                fontWeight: 500,
                lineHeight: 1.32,
                color: REEL_COLORS.inkMuted,
              }}
            >
              {service.short}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/**
 * Marco limpio de dispositivo móvil vertical para mostrar pantallas reales/ilustrativas
 * en la columna derecha de las escenas de servicio.
 */
export const PhoneDeviceFrame: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  return (
    <div
      style={{
        width: "100%",
        borderRadius: 52,
        padding: 14,
        backgroundColor: "#141418",
        boxShadow:
          "0 34px 70px rgba(17, 17, 17, 0.14), 0 8px 22px rgba(124, 58, 237, 0.08)",
      }}
    >
      <div
        style={{
          borderRadius: 40,
          backgroundColor: REEL_COLORS.bg,
          overflow: "hidden",
          minHeight: 740,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Dynamic Island minimalista */}
        <div
          style={{
            paddingTop: 14,
            paddingBottom: 10,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 112,
              height: 26,
              borderRadius: 999,
              backgroundColor: "#141418",
            }}
          />
        </div>

        {/* Contenido de pantalla */}
        <div style={{ flex: 1, padding: "14px 24px 26px" }}>{children}</div>
      </div>
    </div>
  );
};
