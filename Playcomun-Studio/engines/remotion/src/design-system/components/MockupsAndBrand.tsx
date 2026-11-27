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
import { COLORS, EASE_CONTINUITY, EASE_EDITORIAL, FONT_BODY, FONT_DISPLAY, TOKENS } from "../tokens";
import { AnimatedIcon, IconName } from "./LayoutAndCards";

// ============================================================================
// 7. BrowserMockup
// ============================================================================
export interface BrowserMockupProps {
  imageSrc: string;
  url?: string;
  delayFrames?: number;
  zoomTo?: number;
  showCursor?: boolean;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  imageSrc,
  url = "playcomun.com",
  delayFrames = 0,
  zoomTo = 1.06,
  showCursor = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delayFrames);

  const enter = spring({ frame: local, fps, config: TOKENS.motion.spring.smooth });
  const innerScale = interpolate(local, [12, 85], [1, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CONTINUITY,
  });
  const cursorX = interpolate(local, [18, 52], [140, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });
  const cursorY = interpolate(local, [18, 52], [320, 190], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  return (
    <div
      style={{
        width: 880,
        borderRadius: TOKENS.radii.lg,
        overflow: "hidden",
        backgroundColor: COLORS.background,
        border: `2px solid ${COLORS.border}`,
        boxShadow: TOKENS.shadows.mockup,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [36, 0])}px) scale(${interpolate(
          enter,
          [0, 1],
          [TOKENS.motion.scaleFrom, 1]
        )})`,
      }}
    >
      {/* Barra superior discreta */}
      <div
        style={{
          height: 54,
          padding: "0 22px",
          backgroundColor: COLORS.surface,
          borderBottom: `1.5px solid ${COLORS.border}`,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: "#E5E7EB" }} />
        <span style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: "#E5E7EB" }} />
        <span style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: COLORS.secondary }} />
        <div
          style={{
            marginLeft: 16,
            padding: "6px 18px",
            borderRadius: 99,
            backgroundColor: COLORS.background,
            fontFamily: FONT_BODY,
            fontSize: 28,
            fontWeight: 500,
            color: COLORS.textMuted,
          }}
        >
          {url}
        </div>
      </div>

      {/* Viewport con zoom controlado */}
      <div style={{ position: "relative", width: "100%", height: 495, overflow: "hidden" }}>
        <Img
          src={staticFile(imageSrc)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${innerScale})`,
            transformOrigin: "center center",
          }}
        />
        {showCursor && (
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              transform: `translate(${cursorX}px, ${cursorY}px)`,
              opacity: interpolate(local, [14, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            <path
              d="M6 4L30 16L18 20L14 32L6 4Z"
              fill={COLORS.primary}
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 8. PhoneMockup
// ============================================================================
export interface PhoneMockupProps {
  imageSrc: string;
  delayFrames?: number;
  tiltDeg?: number;
  zoomTo?: number;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  imageSrc,
  delayFrames = 0,
  tiltDeg = -2.5,
  zoomTo = 1.05,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delayFrames);

  const enter = spring({ frame: local, fps, config: TOKENS.motion.spring.smooth });
  const tilt = interpolate(local, [0, 40], [tiltDeg, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });
  const innerZoom = interpolate(local, [10, 75], [1, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 440,
        height: 760,
        padding: 16,
        borderRadius: 52,
        backgroundColor: COLORS.text,
        boxShadow: TOKENS.shadows.mockup,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [44, 0])}px) rotate(${tilt}deg) scale(${interpolate(
          enter,
          [0, 1],
          [TOKENS.motion.scaleFrom, 1]
        )})`,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 38,
          overflow: "hidden",
          backgroundColor: COLORS.background,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 12,
            left: "50%",
            transform: "translateX(-50%)",
            width: 110,
            height: 22,
            borderRadius: 99,
            backgroundColor: COLORS.text,
            zIndex: 2,
          }}
        />
        <Img
          src={staticFile(imageSrc)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${innerZoom})`,
          }}
        />
      </div>
    </div>
  );
};

// ============================================================================
// 10. SceneTransition (cut, slide, mask, zoom)
// ============================================================================
export interface SceneTransitionProps {
  variant: "cut" | "slide" | "mask" | "zoom";
  durationFrames?: number;
  children: React.ReactNode;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({
  variant,
  durationFrames = 14,
  children,
}) => {
  const frame = useCurrentFrame();

  if (variant === "cut") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  const p = interpolate(frame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  if (variant === "slide") {
    return (
      <AbsoluteFill style={{ transform: `translateY(${interpolate(p, [0, 1], [60, 0])}px)`, opacity: p }}>
        {children}
      </AbsoluteFill>
    );
  }

  if (variant === "zoom") {
    return (
      <AbsoluteFill style={{ transform: `scale(${interpolate(p, [0, 1], [0.95, 1])})`, opacity: p }}>
        {children}
      </AbsoluteFill>
    );
  }

  // mask reveal
  const insetPct = interpolate(p, [0, 1], [100, 0]);
  return <AbsoluteFill style={{ clipPath: `inset(0 ${insetPct}% 0 0)` }}>{children}</AbsoluteFill>;
};

// ============================================================================
// 11. BrandSignature (logo.png y otter.png oficiales)
// ============================================================================
export interface BrandSignatureProps {
  variant?: "logo" | "otter" | "combined";
  scale?: number;
  delayFrames?: number;
  opacity?: number;
}

export const BrandSignature: React.FC<BrandSignatureProps> = ({
  variant = "logo",
  scale = 1,
  delayFrames = 0,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: TOKENS.motion.spring.smooth,
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 24,
        opacity: p * opacity,
        transform: `scale(${interpolate(p, [0, 1], [TOKENS.motion.scaleFrom, 1]) * scale})`,
      }}
    >
      {(variant === "otter" || variant === "combined") && (
        <Img
          src={staticFile("mascot/otter.png")}
          style={{ width: variant === "combined" ? 320 : 420, height: "auto" }}
        />
      )}
      {(variant === "logo" || variant === "combined") && (
        <Img
          src={staticFile("logos/logo.png")}
          style={{ width: 380, height: "auto" }}
        />
      )}
    </div>
  );
};

// ============================================================================
// 12. InteractionCTA (guardar, compartir, comentar, seguir)
// ============================================================================
export type CTAVariant = "save" | "share" | "comment" | "follow";

const CTA_DEFAULTS: Record<CTAVariant, { icon: IconName; label: string }> = {
  save: { icon: "bookmark", label: "Guardá este video" },
  share: { icon: "share", label: "Compartilo con un emprendedor" },
  comment: { icon: "comment", label: "Contanos en comentarios" },
  follow: { icon: "follow", label: "Seguí a Playcomun" },
};

export interface InteractionCTAProps {
  variant?: CTAVariant;
  text?: string;
  subtext?: string;
  showBrand?: boolean;
  delayFrames?: number;
}

export const InteractionCTA: React.FC<InteractionCTAProps> = ({
  variant = "save",
  text,
  subtext = "Contenido diario para digitalizar tu negocio",
  showBrand = true,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const preset = CTA_DEFAULTS[variant];
  const p = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: TOKENS.motion.spring.snappy,
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 36,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)`,
      }}
    >
      {showBrand && <BrandSignature variant="combined" scale={0.92} delayFrames={delayFrames} />}

      <div
        style={{
          padding: "28px 46px",
          borderRadius: TOKENS.radii.pill,
          backgroundColor: COLORS.primary,
          display: "flex",
          alignItems: "center",
          gap: 24,
          boxShadow: TOKENS.shadows.mockup,
        }}
      >
        <AnimatedIcon
          name={preset.icon}
          size={34}
          color={COLORS.primary}
          background={COLORS.onPrimary}
          delayFrames={delayFrames + 4}
        />
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 40,
            fontWeight: 800,
            color: COLORS.onPrimary,
          }}
        >
          {text ?? preset.label}
        </span>
      </div>

      <div
        style={{
          fontFamily: FONT_BODY,
          fontSize: 32,
          fontWeight: 600,
          color: COLORS.textMuted,
          textAlign: "center",
          maxWidth: 760,
        }}
      >
        {subtext}
      </div>
    </div>
  );
};
