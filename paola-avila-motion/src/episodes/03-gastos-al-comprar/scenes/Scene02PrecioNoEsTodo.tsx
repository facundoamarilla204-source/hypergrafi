import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS, FONT_BODY } from "../../../theme/brand";
import { drawStroke, fadeSlideUp } from "../../../animations/motion";
import { Episode03Frame } from "../components/Episode03Frame";
import {
  IsometricCoinsCluster3D,
  IsometricKeys3D,
  IsometricModernHouse3D,
} from "../illustrations/Isometric3DObjects";
import { ReceiptVoucherIcon } from "../illustrations/EditorialCharactersAndIcons";
import { ISO_PALETTE } from "../illustrations/palette3d";

interface Scene02PrecioNoEsTodoProps {
  durationInFrames: number;
}

/**
 * ESCENA 2 — EL PRECIO NO ES TODO (6–12s)
 * - La casa 3D isométrica queda en el centro con continuidad desde Escena 1.
 * - Alrededor aparecen de forma organizada: monedas, documentos, llaves y comprobantes
 *   conectados por líneas animadas.
 * - Texto principal: "EL PRECIO PUBLICADO NO ES TODO".
 */
export const Scene02PrecioNoEsTodo: React.FC<Scene02PrecioNoEsTodoProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const houseSpring = spring({
    frame,
    fps,
    config: { damping: 22, stiffness: 120, mass: 0.9 },
  });

  const nodeSpring = (delay: number) =>
    spring({
      frame: Math.max(0, frame - delay),
      fps,
      config: { damping: 18, stiffness: 155, mass: 0.85 },
    });

  const nCoins = nodeSpring(22);
  const nDocs = nodeSpring(38);
  const nKeys = nodeSpring(54);
  const nReceipts = nodeSpring(70);

  const keyAngle = Math.sin(frame * 0.065) * 9;
  const floatPhase = frame * 0.08;

  const extraBadge = spring({
    frame: Math.max(0, frame - 94),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  return (
    <Episode03Frame
      sceneNumber="01 · Más allá del valor"
      category="Costos asociados"
      tone="warmWhite"
      durationInFrames={durationInFrames}
      watermarkOpacity={0.048}
    >
      {/* Titular principal */}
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
          EL PRECIO PUBLICADO{" "}
          <span style={{ color: BRAND_COLORS.red }}>NO ES TODO</span>
        </div>
      </div>

      {/* Infografía radial organizada alrededor de la casa central */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          width="908"
          height="880"
          viewBox="0 0 908 880"
          fill="none"
          style={{ overflow: "visible" }}
        >
          {/* Tarjeta base arquitectónica */}
          <rect
            x="4"
            y="8"
            width="900"
            height="864"
            rx="32"
            fill={BRAND_COLORS.white}
            stroke={BRAND_COLORS.hairline}
            strokeWidth="2"
          />

          {/* Anillo orbital arquitectónico */}
          <circle
            cx="454"
            cy="434"
            r="268"
            stroke={BRAND_COLORS.hairline}
            strokeWidth="2"
            strokeDasharray="8 10"
            opacity={houseSpring}
          />
          <circle
            cx="454"
            cy="434"
            r="158"
            fill={BRAND_COLORS.ivory}
            stroke={ISO_PALETTE.deepShade}
            strokeWidth="1.8"
            opacity={houseSpring}
          />

          {/* Líneas de conexión animadas desde la casa central hacia los 4 nodos */}
          {/* 1. Arriba-Izquierda (Monedas) */}
          <path
            d="M342 340 L214 214"
            stroke={BRAND_COLORS.red}
            strokeWidth="3"
            strokeLinecap="round"
            {...drawStroke(frame, 18, 18, 200)}
          />
          {/* 2. Arriba-Derecha (Documentos) */}
          <path
            d="M566 340 L694 214"
            stroke={BRAND_COLORS.graphite}
            strokeWidth="3"
            strokeLinecap="round"
            {...drawStroke(frame, 34, 18, 200)}
          />
          {/* 3. Abajo-Izquierda (Llaves) */}
          <path
            d="M342 528 L214 654"
            stroke={BRAND_COLORS.graphite}
            strokeWidth="3"
            strokeLinecap="round"
            {...drawStroke(frame, 50, 18, 200)}
          />
          {/* 4. Abajo-Derecha (Comprobantes) */}
          <path
            d="M566 528 L694 654"
            stroke={BRAND_COLORS.red}
            strokeWidth="3"
            strokeLinecap="round"
            {...drawStroke(frame, 66, 18, 200)}
          />

          {/* CASA 3D ISOMÉTRICA CENTRAL (continuidad desde Escena 1) */}
          <g
            transform={`translate(284, 294) scale(${interpolate(
              houseSpring,
              [0, 1],
              [0.92, 1]
            )})`}
            opacity={houseSpring}
          >
            <IsometricModernHouse3D
              width={340}
              height={270}
              instantBuild
            />
          </g>

          {/* NODO 1: MONEDAS 3D (Arriba Izquierda) */}
          <g
            transform={`translate(46, 52) scale(${interpolate(
              nCoins,
              [0, 1],
              [0.84, 1]
            )})`}
            opacity={nCoins}
          >
            <rect
              x="0"
              y="0"
              width="256"
              height="182"
              rx="24"
              fill={BRAND_COLORS.ivory}
              stroke={BRAND_COLORS.red}
              strokeWidth="2.4"
            />
            <g transform="translate(64, 12)">
              <IsometricCoinsCluster3D scale={0.92} floatPhase={floatPhase} />
            </g>
            <text
              x="128"
              y="156"
              textAnchor="middle"
              fill={BRAND_COLORS.graphite}
              fontFamily={FONT_BODY}
              fontSize="24"
              fontWeight="800"
            >
              Monedas y fondos
            </text>
          </g>

          {/* NODO 2: DOCUMENTOS (Arriba Derecha) */}
          <g
            transform={`translate(606, 52) scale(${interpolate(
              nDocs,
              [0, 1],
              [0.84, 1]
            )})`}
            opacity={nDocs}
          >
            <rect
              x="0"
              y="0"
              width="256"
              height="182"
              rx="24"
              fill={BRAND_COLORS.ivory}
              stroke={BRAND_COLORS.graphite}
              strokeWidth="2.4"
            />
            {/* Ilustración vectorial de escritura/documento */}
            <g transform="translate(90, 22)">
              <rect
                x="6"
                y="6"
                width="68"
                height="86"
                rx="10"
                fill={ISO_PALETTE.rightFace}
                stroke={BRAND_COLORS.graphite}
                strokeWidth="2.2"
              />
              <rect
                x="0"
                y="0"
                width="68"
                height="86"
                rx="10"
                fill={BRAND_COLORS.white}
                stroke={BRAND_COLORS.graphite}
                strokeWidth="2.2"
              />
              <rect x="12" y="16" width="32" height="6" rx="3" fill={BRAND_COLORS.red} />
              <rect x="12" y="30" width="44" height="5" rx="2.5" fill={ISO_PALETTE.deepShade} />
              <rect x="12" y="42" width="36" height="5" rx="2.5" fill={ISO_PALETTE.deepShade} />
              <circle cx="52" cy="68" r="11" fill={BRAND_COLORS.red} />
              <path
                d="M48 68 L51 71 L56 65"
                stroke={BRAND_COLORS.white}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
            <text
              x="128"
              y="156"
              textAnchor="middle"
              fill={BRAND_COLORS.graphite}
              fontFamily={FONT_BODY}
              fontSize="24"
              fontWeight="800"
            >
              Documentos
            </text>
          </g>

          {/* NODO 3: LLAVES 3D QUE ROTAN SUAVEMENTE (Abajo Izquierda) */}
          <g
            transform={`translate(46, 592) scale(${interpolate(
              nKeys,
              [0, 1],
              [0.84, 1]
            )})`}
            opacity={nKeys}
          >
            <rect
              x="0"
              y="0"
              width="256"
              height="182"
              rx="24"
              fill={BRAND_COLORS.ivory}
              stroke={BRAND_COLORS.graphite}
              strokeWidth="2.4"
            />
            <g transform="translate(56, 8)">
              <IsometricKeys3D angleDeg={keyAngle} scale={0.94} />
            </g>
            <text
              x="128"
              y="156"
              textAnchor="middle"
              fill={BRAND_COLORS.graphite}
              fontFamily={FONT_BODY}
              fontSize="24"
              fontWeight="800"
            >
              Llaves y operación
            </text>
          </g>

          {/* NODO 4: COMPROBANTES (Abajo Derecha) */}
          <g
            transform={`translate(606, 592) scale(${interpolate(
              nReceipts,
              [0, 1],
              [0.84, 1]
            )})`}
            opacity={nReceipts}
          >
            <rect
              x="0"
              y="0"
              width="256"
              height="182"
              rx="24"
              fill={BRAND_COLORS.ivory}
              stroke={BRAND_COLORS.red}
              strokeWidth="2.4"
            />
            <g transform="translate(88, 22)">
              <ReceiptVoucherIcon size={80} />
            </g>
            <text
              x="128"
              y="156"
              textAnchor="middle"
              fill={BRAND_COLORS.graphite}
              fontFamily={FONT_BODY}
              fontSize="24"
              fontWeight="800"
            >
              Comprobantes
            </text>
          </g>

          {/* Cápsula inferior resumen "+ Gastos propios de la operación" */}
          <g
            transform={`translate(216, 796) scale(${interpolate(
              extraBadge,
              [0, 1],
              [0.9, 1]
            )})`}
            opacity={extraBadge}
          >
            <rect
              x="0"
              y="0"
              width="476"
              height="54"
              rx="27"
              fill={BRAND_COLORS.graphite}
            />
            <circle cx="30" cy="27" r="7" fill={BRAND_COLORS.red} />
            <text
              x="250"
              y="34"
              textAnchor="middle"
              fill={BRAND_COLORS.ivory}
              fontFamily={FONT_BODY}
              fontSize="20"
              fontWeight="700"
              letterSpacing="0.04em"
            >
              + GASTOS PROPIOS DE LA OPERACIÓN
            </text>
          </g>
        </svg>
      </div>
    </Episode03Frame>
  );
};
