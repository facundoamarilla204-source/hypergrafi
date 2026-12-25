import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { GSC_COLORS, GSC_EASE, GSC_FONTS, GSC_SAFE_ZONE } from "../tokens";

export type GscNavItem =
  | "Descripción general"
  | "Inspección de URLs"
  | "Páginas"
  | "Sitemaps";

const GSC_NAV_ITEMS: readonly GscNavItem[] = [
  "Descripción general",
  "Inspección de URLs",
  "Páginas",
  "Sitemaps",
];

/**
 * Fondo claro editorial #FFFFFF con grilla sutil #E9E5F5.
 */
export const GscEditorialBackdrop: React.FC<{ showGrid?: boolean }> = ({
  showGrid = true,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: GSC_COLORS.bg,
        overflow: "hidden",
      }}
    >
      {showGrid ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `linear-gradient(to right, ${GSC_COLORS.border} 1px, transparent 1px), linear-gradient(to bottom, ${GSC_COLORS.border} 1px, transparent 1px)`,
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
            "radial-gradient(circle at 84% 12%, rgba(245, 243, 255, 0.72) 0%, rgba(255, 255, 255, 0) 48%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Emblema oficial plano 2D de la nutria de Playcomun en esquina superior izquierda
 * con margen de seguridad. Nunca redibujado, recoloreado, deformado ni animado como personaje.
 */
export const GscCornerBrand: React.FC<{ sectionTag?: string }> = ({
  sectionTag,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: GSC_SAFE_ZONE.top,
        left: GSC_SAFE_ZONE.left,
        right: GSC_SAFE_ZONE.right,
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

      {sectionTag ? (
        <span
          style={{
            fontFamily: GSC_FONTS.body,
            fontSize: 21,
            fontWeight: 600,
            letterSpacing: "0.04em",
            color: GSC_COLORS.inkSoft,
          }}
        >
          {sectionTag}
        </span>
      ) : null}
    </div>
  );
};

/**
 * Encabezado limpio sin numeración tipo "Paso 1/2/3".
 */
export const GscSectionHeader: React.FC<{
  title: string;
  subtitle?: string;
}> = ({ title, subtitle }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <h2
        style={{
          margin: 0,
          fontFamily: GSC_FONTS.display,
          fontSize: 52,
          fontWeight: 800,
          lineHeight: 1.06,
          letterSpacing: "-0.03em",
          color: GSC_COLORS.ink,
        }}
      >
        {title}
        <span style={{ color: GSC_COLORS.primary }}>.</span>
      </h2>

      {subtitle ? (
        <div
          style={{
            fontFamily: GSC_FONTS.body,
            fontSize: 25,
            fontWeight: 500,
            lineHeight: 1.34,
            color: GSC_COLORS.inkMuted,
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
};

/**
 * Contenedor neutro y fiel a la interfaz real de Google Search Console:
 * - Si `available === true`, renderiza la captura PNG real sin taparla ni alterarla.
 * - Si falta la captura en el repo, muestra un marco neutro fiel (barra superior,
 *   selector de propiedad y menú lateral real) con el slot explícito `TODO_REAL_GSC_CAPTURE`.
 */
export const RealGscWindow: React.FC<{
  slotId: string;
  assetPath: string;
  available: boolean;
  activeNav: GscNavItem;
  searchBarValue?: string;
  propertyLabel?: string;
  children: React.ReactNode;
}> = ({
  slotId,
  assetPath,
  available,
  activeNav,
  searchBarValue = "Inspeccionar cualquier URL en \"tunegocio.com\"",
  propertyLabel = "tunegocio.com",
  children,
}) => {
  if (available) {
    return (
      <div
        style={{
          width: "100%",
          borderRadius: 20,
          backgroundColor: GSC_COLORS.gscBg,
          border: `1.5px solid ${GSC_COLORS.gscBorder}`,
          boxShadow: GSC_COLORS.shadowNeutral,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile(assetPath)}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            objectFit: "contain",
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        borderRadius: 20,
        backgroundColor: GSC_COLORS.gscBg,
        border: `1.5px solid ${GSC_COLORS.gscBorder}`,
        boxShadow: GSC_COLORS.shadowNeutral,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Barra superior fiel de Google Search Console (neutra, sin cajas violetas) */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "14px 20px",
          backgroundColor: GSC_COLORS.gscBg,
          borderBottom: `1px solid ${GSC_COLORS.gscBorder}`,
        }}
      >
        {/* Título de consola neutro */}
        <div
          style={{
            fontFamily: GSC_FONTS.body,
            fontSize: 18,
            fontWeight: 600,
            color: GSC_COLORS.gscInk,
            whiteSpace: "nowrap",
          }}
        >
          Search Console
        </div>

        {/* Barra de inspección superior */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "9px 14px",
            borderRadius: 8,
            backgroundColor: GSC_COLORS.gscChrome,
            border: `1px solid ${GSC_COLORS.gscBorder}`,
            overflow: "hidden",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke={GSC_COLORS.gscMuted}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ flexShrink: 0 }}
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span
            style={{
              fontFamily: GSC_FONTS.body,
              fontSize: 15,
              fontWeight: 500,
              color: GSC_COLORS.gscMuted,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {searchBarValue}
          </span>
        </div>
      </div>

      {/* Cuerpo dividido: Menú lateral real + Área principal */}
      <div style={{ display: "flex", minHeight: 500 }}>
        {/* Menú lateral fiel */}
        <div
          style={{
            width: 224,
            flexShrink: 0,
            backgroundColor: GSC_COLORS.gscBg,
            borderRight: `1px solid ${GSC_COLORS.gscBorder}`,
            padding: "16px 12px",
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          {/* Selector de propiedad */}
          <div
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              border: `1px solid ${GSC_COLORS.gscBorder}`,
              backgroundColor: GSC_COLORS.gscChrome,
              marginBottom: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: GSC_FONTS.body,
                fontSize: 15,
                fontWeight: 600,
                color: GSC_COLORS.gscInk,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {propertyLabel}
            </span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke={GSC_COLORS.gscMuted}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>

          {GSC_NAV_ITEMS.map((item) => {
            const isActive = item === activeNav;
            return (
              <div
                key={item}
                style={{
                  padding: "10px 12px",
                  borderRadius: "0 999px 999px 0",
                  marginLeft: -12,
                  paddingLeft: 20,
                  backgroundColor: isActive
                    ? GSC_COLORS.gscBlueSoft
                    : "transparent",
                  fontFamily: GSC_FONTS.body,
                  fontSize: 15,
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? GSC_COLORS.gscBlue : GSC_COLORS.gscInk,
                }}
              >
                {item}
              </div>
            );
          })}
        </div>

        {/* Panel de contenido fiel + marcador de slot explícito */}
        <div
          style={{
            flex: 1,
            backgroundColor: GSC_COLORS.gscChrome,
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div>{children}</div>

          {/* Slot explícito neutro para reemplazo por captura real */}
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 8,
              backgroundColor: GSC_COLORS.gscBg,
              border: `1px dashed ${GSC_COLORS.gscBorder}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <span
              style={{
                fontFamily: GSC_FONTS.mono,
                fontSize: 13,
                fontWeight: 700,
                color: GSC_COLORS.gscMuted,
              }}
            >
              {slotId}
            </span>
            <span
              style={{
                fontFamily: GSC_FONTS.mono,
                fontSize: 12,
                color: GSC_COLORS.gscMuted,
              }}
            >
              assets/{assetPath}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// CameraStage + AnimatedCursor — Estilo demo interactivo (zoom que sigue al mouse)
// ============================================================================

export interface CameraWaypoint {
  frame: number;
  zoom: number;
  /** Punto focal horizontal normalizado (0 = izquierda, 0.5 = centro, 1 = derecha) */
  focusX: number;
  /** Punto focal vertical normalizado (0 = arriba, 0.5 = centro, 1 = abajo) */
  focusY: number;
}

export interface CursorWaypoint {
  frame: number;
  /** Posición X en px relativa al contenedor CameraStage (ancho ~920px) */
  x: number;
  /** Posición Y en px relativa al contenedor CameraStage */
  y: number;
  click?: boolean;
}

const interpolateTimeline = (
  frame: number,
  frames: number[],
  values: number[]
): number => {
  if (frames.length === 0) return 0;
  if (frames.length === 1) return values[0];
  if (frame <= frames[0]) return values[0];
  if (frame >= frames[frames.length - 1]) return values[values.length - 1];

  for (let i = 0; i < frames.length - 1; i++) {
    const f0 = frames[i];
    const f1 = frames[i + 1];
    if (frame >= f0 && frame <= f1) {
      return interpolate(frame, [f0, f1], [values[i], values[i + 1]], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: GSC_EASE.smooth,
      });
    }
  }
  return values[values.length - 1];
};

/**
 * Escenario con cámara virtual: hace zoom y paneo suave siguiendo los waypoints
 * sin recortar los bordes del marco ni perder nitidez. El cursor vive adentro
 * para quedar 100% anclado al elemento exacto durante el zoom.
 */
export const CameraStage: React.FC<{
  cameraWaypoints: CameraWaypoint[];
  cursorWaypoints: CursorWaypoint[];
  children: React.ReactNode;
}> = ({ cameraWaypoints, cursorWaypoints, children }) => {
  const frame = useCurrentFrame();

  const camFrames = cameraWaypoints.map((k) => k.frame);
  const zoom = interpolateTimeline(
    frame,
    camFrames,
    cameraWaypoints.map((k) => k.zoom)
  );
  const focusX = interpolateTimeline(
    frame,
    camFrames,
    cameraWaypoints.map((k) => k.focusX)
  );
  const focusY = interpolateTimeline(
    frame,
    camFrames,
    cameraWaypoints.map((k) => k.focusY)
  );

  // Matemática exacta de cámara: centra focusX/focusY y limita el paneo a (zoom - 1) / 2
  // para que el zoom apunte exactamente al objetivo sin exponer jamás bordes vacíos.
  const maxPan = Math.max(0, (zoom - 1) / 2);
  const desiredTx = (0.5 - focusX) * zoom;
  const desiredTy = (0.5 - focusY) * zoom;
  const txPct = Math.max(-maxPan, Math.min(maxPan, desiredTx)) * 100;
  const tyPct = Math.max(-maxPan, Math.min(maxPan, desiredTy)) * 100;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: GSC_COLORS.shadowNeutral,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          transformOrigin: "50% 50%",
          transform: `translate(${txPct}%, ${tyPct}%) scale(${zoom})`,
        }}
      >
        {children}
        <AnimatedCursor waypoints={cursorWaypoints} />
      </div>
    </div>
  );
};

/**
 * Cursor de mouse editorial con trayectoria suave, presión en click y onda violeta sutil.
 */
export const AnimatedCursor: React.FC<{
  waypoints: CursorWaypoint[];
}> = ({ waypoints }) => {
  const frame = useCurrentFrame();
  if (waypoints.length === 0) return null;

  const firstFrame = waypoints[0].frame;
  const lastFrame = waypoints[waypoints.length - 1].frame;

  const opacity = interpolate(
    frame,
    [firstFrame - 6, firstFrame + 6, lastFrame - 6, lastFrame + 6],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const cFrames = waypoints.map((w) => w.frame);
  const x = interpolateTimeline(
    frame,
    cFrames,
    waypoints.map((w) => w.x)
  );
  const y = interpolateTimeline(
    frame,
    cFrames,
    waypoints.map((w) => w.y)
  );

  // Detectar click más cercano para micro-presión + ripple
  const activeClick = waypoints.find(
    (w) => w.click && frame >= w.frame - 2 && frame <= w.frame + 18
  );

  const clickScale = activeClick
    ? interpolate(
        frame,
        [activeClick.frame - 2, activeClick.frame + 2, activeClick.frame + 8],
        [1, 0.84, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 1;

  const rippleProgress = activeClick
    ? interpolate(
        frame,
        [activeClick.frame, activeClick.frame + 16],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: GSC_EASE.editorial,
        }
      )
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        transform: `translate(${x}px, ${y}px)`,
        opacity,
        zIndex: 80,
        pointerEvents: "none",
      }}
    >
      {/* Onda sutil al hacer click */}
      {activeClick && rippleProgress > 0 && rippleProgress < 1 ? (
        <div
          style={{
            position: "absolute",
            left: -18,
            top: -18,
            width: 36,
            height: 36,
            borderRadius: 999,
            border: `2.5px solid ${GSC_COLORS.primary}`,
            opacity: 1 - rippleProgress,
            transform: `scale(${0.4 + rippleProgress * 1.35})`,
          }}
        />
      ) : null}

      {/* Puntero SVG limpio estilo escritorio */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 28 28"
        fill="none"
        style={{
          transformOrigin: "4px 4px",
          transform: `scale(${clickScale})`,
          filter: "drop-shadow(0 4px 8px rgba(17, 17, 17, 0.28))",
        }}
      >
        <path
          d="M4.5 3.5L22.5 14.5L14.5 16.5L11.5 24.5L4.5 3.5Z"
          fill="#111111"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/**
 * Helper determinista para tipeo progresivo dentro de inputs reales.
 */
export const getTypedText = (
  fullText: string,
  frame: number,
  startFrame: number,
  endFrame: number
): string => {
  if (frame <= startFrame) return "";
  if (frame >= endFrame) return fullText;
  const progress = (frame - startFrame) / Math.max(1, endFrame - startFrame);
  const chars = Math.floor(progress * fullText.length);
  return fullText.slice(0, chars);
};
