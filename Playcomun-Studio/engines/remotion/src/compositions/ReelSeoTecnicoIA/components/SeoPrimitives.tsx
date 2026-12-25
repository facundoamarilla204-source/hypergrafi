import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { SEO_COLORS, SEO_FONTS, SEO_SAFE_ZONE } from "../tokens";

/**
 * Fondo claro editorial #FFFFFF con grilla sutil #E9E5F5.
 */
export const SeoEditorialBackdrop: React.FC<{ showGrid?: boolean }> = ({
  showGrid = true,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: SEO_COLORS.bg,
        overflow: "hidden",
      }}
    >
      {showGrid ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `linear-gradient(to right, ${SEO_COLORS.border} 1px, transparent 1px), linear-gradient(to bottom, ${SEO_COLORS.border} 1px, transparent 1px)`,
            backgroundSize: "72px 72px",
            opacity: 0.55,
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 84% 12%, rgba(245, 243, 255, 0.85) 0%, rgba(255, 255, 255, 0) 48%), radial-gradient(circle at 14% 84%, rgba(245, 243, 255, 0.65) 0%, rgba(255, 255, 255, 0) 44%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Emblema oficial plano 2D de la nutria de Playcomun en esquina superior izquierda
 * con margen de seguridad. Nunca redibujado, recoloreado, deformado ni animado como personaje.
 */
export const SeoCornerBrand: React.FC<{ stepLabel?: string }> = ({
  stepLabel,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: SEO_SAFE_ZONE.top,
        left: SEO_SAFE_ZONE.left,
        right: SEO_SAFE_ZONE.right,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Img
        src={staticFile("logos/logo.png")}
        style={{
          height: 36,
          width: "auto",
          display: "block",
          objectFit: "contain",
        }}
      />

      {stepLabel ? (
        <span
          style={{
            fontFamily: SEO_FONTS.body,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: "0.06em",
            color: SEO_COLORS.inkSoft,
          }}
        >
          {stepLabel}
        </span>
      ) : null}
    </div>
  );
};

/**
 * Encabezado numerado limpio para las escenas de desarrollo (01–04).
 */
export const SeoSectionHeader: React.FC<{
  index: string;
  title: string;
  subtitle?: string;
}> = ({ index, title, subtitle }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 14,
        }}
      >
        <span
          style={{
            fontFamily: SEO_FONTS.display,
            fontSize: 28,
            fontWeight: 800,
            color: SEO_COLORS.primary,
            letterSpacing: "0.02em",
          }}
        >
          {index}
        </span>
        <h2
          style={{
            margin: 0,
            fontFamily: SEO_FONTS.display,
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            color: SEO_COLORS.ink,
          }}
        >
          {title}
          <span style={{ color: SEO_COLORS.primary }}>.</span>
        </h2>
      </div>

      {subtitle ? (
        <div
          style={{
            fontFamily: SEO_FONTS.body,
            fontSize: 26,
            fontWeight: 500,
            lineHeight: 1.34,
            color: SEO_COLORS.inkMuted,
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
};
