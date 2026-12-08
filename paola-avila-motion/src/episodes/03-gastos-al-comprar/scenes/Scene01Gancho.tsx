import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS, FONT_BODY } from "../../../theme/brand";
import { CONTINUITY_EASE, fadeSlideUp } from "../../../animations/motion";
import { Episode03Frame } from "../components/Episode03Frame";
import { IsometricModernHouse3D } from "../illustrations/Isometric3DObjects";
import { ISO_PALETTE } from "../illustrations/palette3d";

interface Scene01GanchoProps {
  durationInFrames: number;
}

/**
 * ESCENA 1 — EL GANCHO (0–6s)
 * - Casa moderna 3D isométrica que se construye progresivamente por piezas geométricas.
 * - Etiqueta gráfica con el precio publicado de la propiedad.
 * - Acercamiento suave de cámara.
 * - Texto destacado: "¿PENSÁS COMPRAR UNA PROPIEDAD?" con tratamiento tipográfico rojo en COMPRAR.
 */
export const Scene01Gancho: React.FC<Scene01GanchoProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Acercamiento suave de cámara progresivo sobre la escena
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.055], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CONTINUITY_EASE,
  });

  const comprarBadge = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 18, stiffness: 170, mass: 0.8 },
  });

  const underlineScaleX = interpolate(frame, [14, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pillOpacity = interpolate(frame, [95, 114], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Episode03Frame
      sceneNumber="Educación Inmobiliaria"
      category="Guía de compra"
      tone="ivory"
      durationInFrames={durationInFrames}
      isFirst
      watermarkOpacity={0.05}
    >
      {/* Bloque tipográfico principal */}
      <div
        style={{
          ...fadeSlideUp(frame, fps, 2, 24),
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 70,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
            color: BRAND_COLORS.graphite,
          }}
        >
          ¿PENSÁS{" "}
          <span
            style={{
              position: "relative",
              display: "inline-block",
              color: BRAND_COLORS.white,
              backgroundColor: BRAND_COLORS.red,
              padding: "4px 20px 8px 20px",
              borderRadius: 16,
              transform: `scale(${interpolate(comprarBadge, [0, 1], [0.88, 1])})`,
              boxShadow: "0 12px 28px rgba(226, 35, 26, 0.24)",
            }}
          >
            COMPRAR
          </span>
          <br />
          UNA PROPIEDAD?
        </div>

        {/* Línea arquitectónica de acento */}
        <div
          style={{
            width: 240,
            height: 4,
            borderRadius: 2,
            backgroundColor: BRAND_COLORS.red,
            transform: `scaleX(${underlineScaleX})`,
            transformOrigin: "left",
          }}
        />
      </div>

      {/* Escenario 3D isométrico con acercamiento suave de cámara */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${cameraScale})`,
          transformOrigin: "center 52%",
        }}
      >
        <div
          style={{
            width: "100%",
            borderRadius: 30,
            backgroundColor: BRAND_COLORS.white,
            border: `1.5px solid ${BRAND_COLORS.hairline}`,
            boxShadow: ISO_PALETTE.shadowCard,
            padding: "24px 20px 18px 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
          }}
        >
          <IsometricModernHouse3D
            startFrame={4}
            width={760}
            height={560}
            showPriceTag
            priceTagStartFrame={54}
          />

          {/* Nota discreta al pie del escenario cuando el narrador dice "antes de dar el paso" */}
          <div
            style={{
              opacity: pillOpacity,
              marginTop: 6,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: ISO_PALETTE.redTint,
              border: `1.5px solid rgba(226, 35, 26, 0.25)`,
              fontFamily: FONT_BODY,
              fontSize: 22,
              fontWeight: 700,
              color: BRAND_COLORS.red,
              letterSpacing: "0.02em",
            }}
          >
            Antes de dar el paso, mirá qué más contemplar →
          </div>
        </div>
      </div>
    </Episode03Frame>
  );
};
