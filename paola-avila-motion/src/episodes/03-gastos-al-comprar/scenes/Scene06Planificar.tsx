import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS, FONT_BODY } from "../../../theme/brand";
import { EDITORIAL_EASE, fadeSlideUp } from "../../../animations/motion";
import { Episode03Frame } from "../components/Episode03Frame";
import {
  IsometricCalculator3D,
  IsometricCoinsCluster3D,
  IsometricFolder3D,
} from "../illustrations/Isometric3DObjects";
import { ISO_PALETTE } from "../illustrations/palette3d";

interface Scene06PlanificarProps {
  durationInFrames: number;
}

/**
 * ESCENA 6 — PLANIFICAR ANTES DE COMPRAR (34–40s)
 * - Calculadora 3D ilustrada (sin importes ficticios) + Carpeta de documentación que se abre en 3D.
 * - Los conceptos económicos de escenas previas se organizan en una composición ordenada.
 * - Texto principal: "CONOCÉ EL COSTO TOTAL".
 */
export const Scene06Planificar: React.FC<Scene06PlanificarProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const folderOpen = interpolate(frame, [10, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });

  const calcIn = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 19, stiffness: 145 },
  });

  const calcProgress = interpolate(frame, [24, 130], [0.12, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });

  const items = [
    { label: "Valor acordado de la propiedad", delay: 22 },
    { label: "Gastos de escrituración y certificados", delay: 44 },
    { label: "Tasas, impuestos y honorarios aplicables", delay: 66 },
  ];

  const floatPhase = frame * 0.08;

  return (
    <Episode03Frame
      sceneNumber="05 · Previsión"
      category="Planificación financiera"
      tone="warmWhite"
      durationInFrames={durationInFrames}
      watermarkOpacity={0.048}
    >
      {/* Titular */}
      <div style={{ ...fadeSlideUp(frame, fps, 2, 20) }}>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 62,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.02em",
            color: BRAND_COLORS.graphite,
          }}
        >
          CONOCÉ EL{" "}
          <span style={{ color: BRAND_COLORS.red }}>COSTO TOTAL</span>
        </div>
      </div>

      {/* Escenario 3D: Carpeta abierta + Calculadora 3D + Monedas + Checklist ordenado */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {/* Bloque superior 3D: Carpeta que se abre + Calculadora 3D + Monedas */}
        <div
          style={{
            width: "100%",
            borderRadius: 30,
            backgroundColor: BRAND_COLORS.white,
            border: `1.5px solid ${BRAND_COLORS.hairline}`,
            boxShadow: ISO_PALETTE.shadowCard,
            padding: "26px 24px 20px 24px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <svg
            width="860"
            height="390"
            viewBox="0 0 860 390"
            fill="none"
            style={{ overflow: "visible" }}
          >
            {/* Monedas flotando alrededor de la calculadora */}
            <g transform="translate(698, 22)" opacity={calcIn}>
              <IsometricCoinsCluster3D scale={0.95} floatPhase={floatPhase} />
            </g>

            {/* Carpeta 3D que se abre mostrando solapas */}
            <g transform="translate(36, 98)">
              <IsometricFolder3D openProgress={folderOpen} />
            </g>

            {/* Flecha arquitectónica de integración Carpeta -> Calculadora */}
            <path
              d="M348 214 H422"
              stroke={BRAND_COLORS.red}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="6 6"
            />
            <path
              d="M412 204 L424 214 L412 224"
              stroke={BRAND_COLORS.red}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Calculadora 3D estilizada sin importes inventados */}
            <g
              transform={`translate(446, ${interpolate(
                calcIn,
                [0, 1],
                [46, 22]
              )}) scale(${interpolate(calcIn, [0, 1], [0.92, 1])})`}
              opacity={calcIn}
            >
              <IsometricCalculator3D
                activeStepFrame={frame}
                progressRatio={calcProgress}
              />
            </g>
          </svg>
        </div>

        {/* Lista organizada de conceptos convergentes */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {items.map((item, idx) => {
            const p = spring({
              frame: Math.max(0, frame - item.delay),
              fps,
              config: { damping: 19, stiffness: 155 },
            });
            return (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "20px 26px",
                  borderRadius: 20,
                  backgroundColor: BRAND_COLORS.white,
                  border: `1.8px solid ${
                    idx === 2 ? BRAND_COLORS.red : BRAND_COLORS.hairline
                  }`,
                  boxShadow: ISO_PALETTE.shadowCard,
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [-30, 0])}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 12,
                      backgroundColor:
                        idx === 2 ? BRAND_COLORS.red : ISO_PALETTE.redTint,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_BODY,
                      fontSize: 19,
                      fontWeight: 800,
                      color:
                        idx === 2 ? BRAND_COLORS.white : BRAND_COLORS.red,
                    }}
                  >
                    ✓
                  </div>
                  <span
                    style={{
                      fontFamily: FONT_BODY,
                      fontSize: 25,
                      fontWeight: 700,
                      color: BRAND_COLORS.graphite,
                    }}
                  >
                    {item.label}
                  </span>
                </div>

                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 17,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: BRAND_COLORS.red,
                  }}
                >
                  Incluido
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Episode03Frame>
  );
};
