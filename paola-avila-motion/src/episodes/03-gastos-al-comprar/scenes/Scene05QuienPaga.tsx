import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS, FONT_BODY } from "../../../theme/brand";
import { drawStroke, fadeSlideUp } from "../../../animations/motion";
import { Episode03Frame } from "../components/Episode03Frame";
import { EditorialPersonAvatar } from "../illustrations/EditorialCharactersAndIcons";
import { ISO_PALETTE } from "../illustrations/palette3d";

interface Scene05QuienPagaProps {
  durationInFrames: number;
}

/**
 * ESCENA 5 — ¿QUIÉN PAGA CADA GASTO? (27–34s)
 * - Infografía animada dividida visualmente en dos sectores: COMPRADOR | VENDEDOR.
 * - Personajes ilustrados, tarjetas, documentos y conexiones gráficas que basculan suavemente
 *   mostrando distribución flexible sin asignar porcentajes ni responsabilidades universales.
 * - Texto destacado: "NO TODOS LOS GASTOS LOS PAGA LA MISMA PARTE".
 */
export const Scene05QuienPaga: React.FC<Scene05QuienPagaProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftColIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 20, stiffness: 145 },
  });

  const rightColIn = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 20, stiffness: 145 },
  });

  const hubIn = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 18, stiffness: 155 },
  });

  // Oscilación sutil de las fichas conceptuales entre comprador y vendedor
  // para ilustrar que la distribución varía según cada operación (sin reglas fijas)
  const shift1 = Math.sin(frame * 0.055) * 26;
  const shift2 = Math.sin(frame * 0.055 + 2.1) * 26;
  const shift3 = Math.sin(frame * 0.055 + 4.2) * 26;

  // Pilares inferiores sincronizados con "Depende del tipo de operación, la normativa y los acuerdos correspondientes"
  const p1 = spring({
    frame: Math.max(0, frame - 122),
    fps,
    config: { damping: 18, stiffness: 160 },
  });
  const p2 = spring({
    frame: Math.max(0, frame - 156),
    fps,
    config: { damping: 18, stiffness: 160 },
  });
  const p3 = spring({
    frame: Math.max(0, frame - 188),
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  const pillars = [
    { label: "Tipo de operación", anim: p1 },
    { label: "Normativa vigente", anim: p2 },
    { label: "Acuerdos entre partes", anim: p3 },
  ];

  return (
    <Episode03Frame
      sceneNumber="04 · Distribución"
      category="Partes de la operación"
      tone="ivory"
      durationInFrames={durationInFrames}
      maskReveal="wipe-right"
      watermarkOpacity={0.05}
    >
      {/* Titular destacado */}
      <div style={{ ...fadeSlideUp(frame, fps, 2, 20) }}>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
            color: BRAND_COLORS.graphite,
          }}
        >
          NO TODOS LOS GASTOS LOS PAGA{" "}
          <span style={{ color: BRAND_COLORS.red }}>LA MISMA PARTE</span>
        </div>
      </div>

      {/* Infografía dividida en dos sectores + flujo central dinámico */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 22,
          marginTop: 12,
        }}
      >
        <svg
          width="908"
          height="620"
          viewBox="0 0 908 620"
          fill="none"
          style={{ overflow: "visible" }}
        >
          {/* SECTOR IZQUIERDO: COMPRADOR */}
          <g
            transform={`translate(${interpolate(leftColIn, [0, 1], [-24, 0])}, 0)`}
            opacity={leftColIn}
          >
            <rect
              x="4"
              y="8"
              width="430"
              height="604"
              rx="28"
              fill={BRAND_COLORS.white}
              stroke={BRAND_COLORS.red}
              strokeWidth="2.4"
            />
            <rect
              x="28"
              y="28"
              width="196"
              height="40"
              rx="20"
              fill={ISO_PALETTE.redTint}
            />
            <text
              x="126"
              y="55"
              textAnchor="middle"
              fill={BRAND_COLORS.red}
              fontFamily={FONT_BODY}
              fontSize="20"
              fontWeight="800"
              letterSpacing="0.08em"
            >
              COMPRADOR
            </text>
            <g transform="translate(154, 96)">
              <EditorialPersonAvatar role="buyer" scale={0.95} facing="right" />
            </g>
          </g>

          {/* SECTOR DERECHO: VENDEDOR */}
          <g
            transform={`translate(${interpolate(rightColIn, [0, 1], [24, 0])}, 0)`}
            opacity={rightColIn}
          >
            <rect
              x="474"
              y="8"
              width="430"
              height="604"
              rx="28"
              fill={BRAND_COLORS.white}
              stroke={BRAND_COLORS.graphite}
              strokeWidth="2.4"
            />
            <rect
              x="684"
              y="28"
              width="196"
              height="40"
              rx="20"
              fill={BRAND_COLORS.graphite}
            />
            <text
              x="782"
              y="55"
              textAnchor="middle"
              fill={BRAND_COLORS.ivory}
              fontFamily={FONT_BODY}
              fontSize="20"
              fontWeight="800"
              letterSpacing="0.08em"
            >
              VENDEDOR
            </text>
            <g transform="translate(754, 96)">
              <EditorialPersonAvatar role="seller" scale={0.95} facing="left" />
            </g>
          </g>

          {/* EJE DIVISORIO CENTRAL CON NODO DE DISTRIBUCIÓN */}
          <line
            x1="454"
            y1="44"
            x2="454"
            y2="584"
            stroke={BRAND_COLORS.hairline}
            strokeWidth="2.4"
            strokeDasharray="8 8"
          />

          {/* Fichas de conceptos económicos en puente entre ambos sectores (distribución variable, sin porcentajes) */}
          <g opacity={hubIn}>
            {/* Ficha 1: Escrituración y trámites */}
            <g transform={`translate(${288 + shift1}, 322)`}>
              <line
                x1="-52"
                y1="34"
                x2="384"
                y2="34"
                stroke={BRAND_COLORS.red}
                strokeWidth="2.2"
                {...drawStroke(frame, 26, 20, 440)}
              />
              <rect
                x="0"
                y="0"
                width="332"
                height="68"
                rx="18"
                fill={BRAND_COLORS.ivory}
                stroke={BRAND_COLORS.graphite}
                strokeWidth="2.2"
              />
              <circle cx="28" cy="34" r="8" fill={BRAND_COLORS.red} />
              <text
                x="50"
                y="42"
                fill={BRAND_COLORS.graphite}
                fontFamily={FONT_BODY}
                fontSize="22"
                fontWeight="800"
              >
                Escrituración y trámites
              </text>
            </g>

            {/* Ficha 2: Impuestos y certificados */}
            <g transform={`translate(${288 + shift2}, 414)`}>
              <line
                x1="-52"
                y1="34"
                x2="384"
                y2="34"
                stroke={BRAND_COLORS.graphite}
                strokeWidth="2.2"
                {...drawStroke(frame, 36, 20, 440)}
              />
              <rect
                x="0"
                y="0"
                width="332"
                height="68"
                rx="18"
                fill={BRAND_COLORS.ivory}
                stroke={BRAND_COLORS.graphite}
                strokeWidth="2.2"
              />
              <circle cx="28" cy="34" r="8" fill={BRAND_COLORS.graphite} />
              <text
                x="50"
                y="42"
                fill={BRAND_COLORS.graphite}
                fontFamily={FONT_BODY}
                fontSize="22"
                fontWeight="800"
              >
                Impuestos y certificados
              </text>
            </g>

            {/* Ficha 3: Honorarios profesionales */}
            <g transform={`translate(${288 + shift3}, 506)`}>
              <line
                x1="-52"
                y1="34"
                x2="384"
                y2="34"
                stroke={BRAND_COLORS.red}
                strokeWidth="2.2"
                {...drawStroke(frame, 46, 20, 440)}
              />
              <rect
                x="0"
                y="0"
                width="332"
                height="68"
                rx="18"
                fill={BRAND_COLORS.ivory}
                stroke={BRAND_COLORS.graphite}
                strokeWidth="2.2"
              />
              <circle cx="28" cy="34" r="8" fill={BRAND_COLORS.red} />
              <text
                x="50"
                y="42"
                fill={BRAND_COLORS.graphite}
                fontFamily={FONT_BODY}
                fontSize="22"
                fontWeight="800"
              >
                Honorarios profesionales
              </text>
            </g>
          </g>
        </svg>

        {/* Tres criterios determinantes (sin reglas universales) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 19,
              fontWeight: 800,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              color: BRAND_COLORS.graphiteMuted,
              textAlign: "center",
            }}
          >
            La distribución depende de cada caso
          </span>
          <div style={{ display: "flex", gap: 14 }}>
            {pillars.map((item) => (
              <div
                key={item.label}
                style={{
                  flex: 1,
                  padding: "18px 16px",
                  borderRadius: 18,
                  backgroundColor: BRAND_COLORS.white,
                  border: `2px solid ${BRAND_COLORS.hairline}`,
                  boxShadow: ISO_PALETTE.shadowCard,
                  textAlign: "center",
                  opacity: item.anim,
                  transform: `translateY(${interpolate(
                    item.anim,
                    [0, 1],
                    [18, 0]
                  )}px)`,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: BRAND_COLORS.red,
                    margin: "0 auto 10px auto",
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 22,
                    fontWeight: 800,
                    color: BRAND_COLORS.graphite,
                    lineHeight: 1.2,
                  }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Episode03Frame>
  );
};
