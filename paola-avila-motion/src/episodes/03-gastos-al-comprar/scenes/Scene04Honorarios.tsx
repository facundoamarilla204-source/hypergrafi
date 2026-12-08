import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS, FONT_BODY } from "../../../theme/brand";
import { drawStroke, fadeSlideUp } from "../../../animations/motion";
import { Episode03Frame } from "../components/Episode03Frame";
import { EditorialPersonAvatar } from "../illustrations/EditorialCharactersAndIcons";
import { IsometricModernHouse3D } from "../illustrations/Isometric3DObjects";
import { ISO_PALETTE } from "../illustrations/palette3d";

interface Scene04HonorariosProps {
  durationInFrames: number;
}

/**
 * ESCENA 4 — HONORARIOS INMOBILIARIOS (21–27s)
 * - Ilustración vectorial de un profesional inmobiliario acompañando a una persona compradora.
 * - Casa, dos personajes y documentación integrados con movimiento fluido.
 * - Texto destacado: "HONORARIOS INMOBILIARIOS" (sin porcentajes inventados).
 */
export const Scene04Honorarios: React.FC<Scene04HonorariosProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const advisorIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  const buyerIn = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  const docIn = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 18, stiffness: 155 },
  });

  const condCardIn = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  const subtleParallax = interpolate(frame, [0, durationInFrames], [-8, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Episode03Frame
      sceneNumber="03 · Gestión profesional"
      category="Intermediación"
      tone="warmWhite"
      durationInFrames={durationInFrames}
      watermarkOpacity={0.048}
    >
      {/* Titular */}
      <div style={{ ...fadeSlideUp(frame, fps, 2, 20) }}>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 60,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.02em",
            color: BRAND_COLORS.graphite,
          }}
        >
          HONORARIOS{" "}
          <span style={{ color: BRAND_COLORS.red }}>INMOBILIARIOS</span>
        </div>
      </div>

      {/* Ilustración editorial central: Profesional + Persona Compradora + Casa + Documentación */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
        }}
      >
        <svg
          width="908"
          height="660"
          viewBox="0 0 908 660"
          fill="none"
          style={{ overflow: "visible" }}
        >
          {/* Lámina contenedora limpia */}
          <rect
            x="4"
            y="8"
            width="900"
            height="644"
            rx="32"
            fill={BRAND_COLORS.white}
            stroke={BRAND_COLORS.hairline}
            strokeWidth="2"
          />

          {/* Plano de fondo con parallax suave: casa isométrica arquitectónica */}
          <g transform={`translate(${274 + subtleParallax}, 24)`} opacity="0.92">
            <IsometricModernHouse3D width={360} height={284} instantBuild />
          </g>

          {/* Arco de conexión entre profesional, operación y comprador */}
          <path
            d="M254 378 C355 292, 553 292, 654 378"
            stroke={BRAND_COLORS.red}
            strokeWidth="3"
            strokeLinecap="round"
            {...drawStroke(frame, 20, 26, 460)}
          />

          {/* Plataforma base */}
          <line
            x1="84"
            y1="576"
            x2="824"
            y2="576"
            stroke={BRAND_COLORS.graphite}
            strokeWidth="3"
            strokeLinecap="round"
            {...drawStroke(frame, 4, 20, 740)}
          />

          {/* PERSONAJE 1: PROFESIONAL INMOBILIARIA (Izquierda) */}
          <g
            transform={`translate(${interpolate(
              advisorIn,
              [0, 1],
              [170, 232]
            )}, 374)`}
            opacity={advisorIn}
          >
            <EditorialPersonAvatar role="advisor" scale={1.04} facing="right" />
            <rect
              x="-104"
              y="214"
              width="208"
              height="40"
              rx="20"
              fill={BRAND_COLORS.graphite}
            />
            <text
              x="0"
              y="240"
              textAnchor="middle"
              fill={BRAND_COLORS.ivory}
              fontFamily={FONT_BODY}
              fontSize="18"
              fontWeight="800"
              letterSpacing="0.06em"
            >
              PROFESIONAL
            </text>
          </g>

          {/* PERSONAJE 2: PERSONA COMPRADORA (Derecha) */}
          <g
            transform={`translate(${interpolate(
              buyerIn,
              [0, 1],
              [738, 676]
            )}, 374)`}
            opacity={buyerIn}
          >
            <EditorialPersonAvatar role="buyer" scale={1.04} facing="left" />
            <rect
              x="-104"
              y="214"
              width="208"
              height="40"
              rx="20"
              fill={ISO_PALETTE.redTint}
              stroke={BRAND_COLORS.red}
              strokeWidth="2"
            />
            <text
              x="0"
              y="240"
              textAnchor="middle"
              fill={BRAND_COLORS.red}
              fontFamily={FONT_BODY}
              fontSize="18"
              fontWeight="800"
              letterSpacing="0.06em"
            >
              COMPRADOR/A
            </text>
          </g>

          {/* DOCUMENTACIÓN CENTRAL DE LA OPERACIÓN */}
          <g
            transform={`translate(350, ${interpolate(
              docIn,
              [0, 1],
              [412, 378]
            )}) scale(${interpolate(docIn, [0, 1], [0.9, 1])})`}
            opacity={docIn}
          >
            <rect
              x="0"
              y="0"
              width="208"
              height="176"
              rx="20"
              fill={BRAND_COLORS.ivory}
              stroke={BRAND_COLORS.graphite}
              strokeWidth="2.4"
            />
            <rect x="20" y="22" width="64" height="7" rx="3.5" fill={BRAND_COLORS.red} />
            <text
              x="20"
              y="52"
              fill={BRAND_COLORS.graphite}
              fontFamily={FONT_BODY}
              fontSize="17"
              fontWeight="800"
            >
              OPERACIÓN
            </text>
            <rect x="20" y="68" width="164" height="7" rx="3.5" fill={ISO_PALETTE.deepShade} />
            <rect x="20" y="84" width="136" height="7" rx="3.5" fill={ISO_PALETTE.deepShade} />
            <rect x="20" y="100" width="148" height="7" rx="3.5" fill={ISO_PALETTE.deepShade} />
            <rect
              x="18"
              y="124"
              width="172"
              height="32"
              rx="10"
              fill={BRAND_COLORS.white}
              stroke={BRAND_COLORS.red}
              strokeWidth="1.8"
            />
            <text
              x="104"
              y="145"
              textAnchor="middle"
              fill={BRAND_COLORS.red}
              fontFamily={FONT_BODY}
              fontSize="13.5"
              fontWeight="800"
              letterSpacing="0.03em"
            >
              ACOMPAÑAMIENTO
            </text>
          </g>
        </svg>

        {/* Tarjeta conceptual inferior sincronizada con "según las condiciones de la operación" */}
        <div
          style={{
            width: "100%",
            padding: "24px 30px",
            borderRadius: 24,
            backgroundColor: BRAND_COLORS.white,
            border: `2px solid ${BRAND_COLORS.hairline}`,
            boxShadow: ISO_PALETTE.shadowCard,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: condCardIn,
            transform: `translateY(${interpolate(condCardIn, [0, 1], [20, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: BRAND_COLORS.red,
              }}
            >
              A tener en cuenta
            </span>
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 27,
                fontWeight: 700,
                color: BRAND_COLORS.graphite,
              }}
            >
              Pueden existir honorarios según las condiciones de cada operación
            </span>
          </div>
          <div
            style={{
              width: 14,
              height: 54,
              borderRadius: 7,
              backgroundColor: BRAND_COLORS.red,
              flexShrink: 0,
              marginLeft: 18,
            }}
          />
        </div>
      </div>
    </Episode03Frame>
  );
};
