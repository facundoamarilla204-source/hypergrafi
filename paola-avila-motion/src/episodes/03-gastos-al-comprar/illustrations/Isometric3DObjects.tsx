import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS, FONT_BODY } from "../../../theme/brand";
import { EDITORIAL_EASE } from "../../../animations/motion";
import { ISO_PALETTE } from "./palette3d";

/**
 * Helper matemático de proyección isométrica exacta (30°).
 * +x: frente-derecha | +y: frente-izquierda | +z: arriba
 */
const ISO_COS = 0.8660254;
const ISO_SIN = 0.5;
const HOUSE_OX = 365;
const HOUSE_OY = 412;

const isoPt = (x: number, y: number, z: number): [number, number] => [
  HOUSE_OX + (x - y) * ISO_COS,
  HOUSE_OY + (x + y) * ISO_SIN - z,
];

const polyPts = (pts: Array<[number, number, number]>): string =>
  pts
    .map(([x, y, z]) => {
      const [px, py] = isoPt(x, y, z);
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(" ");

interface IsoBoxProps {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  z0: number;
  z1: number;
  topFill: string;
  leftFill: string;
  rightFill: string;
  stroke?: string;
  strokeWidth?: number;
  showTop?: boolean;
}

const IsoBox: React.FC<IsoBoxProps> = ({
  x0,
  x1,
  y0,
  y1,
  z0,
  z1,
  topFill,
  leftFill,
  rightFill,
  stroke = ISO_PALETTE.graphiteStroke,
  strokeWidth = 2.2,
  showTop = true,
}) => (
  <g strokeLinejoin="round">
    {/* Cara frente-izquierda (y = y1, iluminada) */}
    <polygon
      points={polyPts([
        [x0, y1, z0],
        [x1, y1, z0],
        [x1, y1, z1],
        [x0, y1, z1],
      ])}
      fill={leftFill}
      stroke={stroke}
      strokeWidth={strokeWidth}
    />
    {/* Cara frente-derecha (x = x1, sombra suave) */}
    <polygon
      points={polyPts([
        [x1, y0, z0],
        [x1, y1, z0],
        [x1, y1, z1],
        [x1, y0, z1],
      ])}
      fill={rightFill}
      stroke={stroke}
      strokeWidth={strokeWidth}
    />
    {/* Cara superior (z = z1, máxima luz) */}
    {showTop && (
      <polygon
        points={polyPts([
          [x0, y0, z1],
          [x1, y0, z1],
          [x1, y1, z1],
          [x0, y1, z1],
        ])}
        fill={topFill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    )}
  </g>
);

/**
 * 1. CASA MODERNA 3D ISOMÉTRICA CON PROYECCIÓN MATEMÁTICA EXACTA (30°)
 * Construcción progresiva por 5 piezas geométricas que encajan sin fisuras.
 */
export const IsometricModernHouse3D: React.FC<{
  startFrame?: number;
  width?: number;
  height?: number;
  showPriceTag?: boolean;
  priceTagStartFrame?: number;
  instantBuild?: boolean;
}> = ({
  startFrame = 0,
  width = 760,
  height = 600,
  showPriceTag = false,
  priceTagStartFrame = 52,
  instantBuild = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const pieceSpring = (delay: number) =>
    instantBuild
      ? 1
      : spring({
          frame: Math.max(0, local - delay),
          fps,
          config: { damping: 19, stiffness: 135, mass: 0.9 },
        });

  const pBase = pieceSpring(0);
  const pWing = pieceSpring(10);
  const pGround = pieceSpring(18);
  const pUpper = pieceSpring(28);
  const pRoof = pieceSpring(38);

  const tagProgress = showPriceTag
    ? spring({
        frame: Math.max(0, local - priceTagStartFrame),
        fps,
        config: { damping: 17, stiffness: 150, mass: 0.85 },
      })
    : 0;

  const floatTagY = Math.sin(local * 0.08) * 3.5;

  const dropStyle = (p: number, dist = 42) => ({
    opacity: interpolate(p, [0, 0.35, 1], [0, 0.94, 1], {
      extrapolateRight: "clamp",
    }),
    transform: `translate(0, ${interpolate(p, [0, 1], [-dist, 0])})`,
  });

  // Coordenadas clave para el punto de anclaje de la etiqueta de precio
  const [pinX, pinY] = isoPt(18, -19, 232);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 760 600"
      fill="none"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id="ep03-glass-warm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF9F7" />
          <stop offset="100%" stopColor="#F5D7D3" />
        </linearGradient>
        <linearGradient id="ep03-roof-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={ISO_PALETTE.redTop} />
          <stop offset="100%" stopColor={ISO_PALETTE.redLeft} />
        </linearGradient>
        <linearGradient id="ep03-lawn-warm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F1ECE2" />
          <stop offset="100%" stopColor="#E4DDD0" />
        </linearGradient>
        <filter id="ep03-soft-shadow" x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="12"
            floodColor="#1E1E1E"
            floodOpacity="0.10"
          />
        </filter>
      </defs>

      {/* Sombra proyectada elíptica suave bajo la plataforma */}
      <ellipse
        cx="365"
        cy="452"
        rx={interpolate(pBase, [0, 1], [110, 275])}
        ry={interpolate(pBase, [0, 1], [36, 98])}
        fill={ISO_PALETTE.shadowSoft}
        opacity={pBase}
      />

      {/* PIEZA 1: PLATAFORMA ARQUITECTÓNICA, JARDÍN Y SENDERO DE ACCESO */}
      <g {...dropStyle(pBase, 24)}>
        <IsoBox
          x0={-158}
          x1={158}
          y0={-136}
          y1={142}
          z0={-18}
          z1={0}
          topFill={ISO_PALETTE.topLight}
          leftFill={ISO_PALETTE.plinthLeft}
          rightFill={ISO_PALETTE.plinthRight}
          strokeWidth={2.4}
        />

        {/* Superficie de jardín perimetral arquitectónico */}
        <polygon
          points={polyPts([
            [-144, -122, 0.5],
            [144, -122, 0.5],
            [144, 128, 0.5],
            [-144, 128, 0.5],
          ])}
          fill="url(#ep03-lawn-warm)"
          stroke={ISO_PALETTE.deepShade}
          strokeWidth="1.4"
        />

        {/* Terraza / vereda de piedra alrededor de la vivienda */}
        <polygon
          points={polyPts([
            [-116, -104, 1],
            [132, -104, 1],
            [132, 76, 1],
            [-116, 76, 1],
          ])}
          fill={ISO_PALETTE.topLight}
          stroke={ISO_PALETTE.deepShade}
          strokeWidth="1.4"
        />

        {/* Sendero geométrico de acceso hacia la puerta principal */}
        <polygon
          points={polyPts([
            [-20, 82, 1.2],
            [18, 82, 1.2],
            [18, 102, 1.2],
            [-20, 102, 1.2],
          ])}
          fill={ISO_PALETTE.topLight}
          stroke={ISO_PALETTE.graphiteMuted}
          strokeWidth="1.4"
        />
        <polygon
          points={polyPts([
            [-20, 110, 1.2],
            [18, 110, 1.2],
            [18, 128, 1.2],
            [-20, 128, 1.2],
          ])}
          fill={ISO_PALETTE.redTint}
          stroke={BRAND_COLORS.red}
          strokeWidth="1.5"
        />

        {/* Entrada vehicular alineada con el garage derecho */}
        <polygon
          points={polyPts([
            [52, 26, 1.2],
            [118, 26, 1.2],
            [118, 128, 1.2],
            [52, 128, 1.2],
          ])}
          fill={ISO_PALETTE.leftFace}
          stroke={ISO_PALETTE.deepShade}
          strokeWidth="1.4"
        />

        {/* Macetero arquitectónico minimalista izquierdo */}
        <IsoBox
          x0={-136}
          x1={-106}
          y0={86}
          y1={116}
          z0={0}
          z1={16}
          topFill={ISO_PALETTE.graphiteTop}
          leftFill={ISO_PALETTE.graphiteLeft}
          rightFill={ISO_PALETTE.graphiteRight}
          strokeWidth={1.8}
        />
        {/* Copa arbustiva estilizada */}
        <IsoBox
          x0={-132}
          x1={-110}
          y0={90}
          y1={112}
          z0={16}
          z1={40}
          topFill={ISO_PALETTE.redTop}
          leftFill={ISO_PALETTE.redLeft}
          rightFill={ISO_PALETTE.redRight}
          strokeWidth={1.8}
        />
      </g>

      {/* PIEZA 2: ALA LATERAL MODERNA (GARAGE / ESTUDIO) APOYADA AL 100% EN z=0 */}
      <g {...dropStyle(pWing, 46)}>
        <IsoBox
          x0={42}
          x1={124}
          y0={-92}
          y1={24}
          z0={0}
          z1={82}
          topFill={ISO_PALETTE.topLight}
          leftFill={ISO_PALETTE.leftFace}
          rightFill={ISO_PALETTE.rightFace}
          strokeWidth={2.3}
        />
        {/* Parapeto superior minimalista del ala lateral */}
        <IsoBox
          x0={42}
          x1={128}
          y0={-96}
          y1={28}
          z0={82}
          z1={90}
          topFill={ISO_PALETTE.topLight}
          leftFill={ISO_PALETTE.graphiteLeft}
          rightFill={ISO_PALETTE.graphiteRight}
          strokeWidth={2}
        />
        {/* Portón moderno horizontal en la cara frente-izquierda (y = 24) */}
        <polygon
          points={polyPts([
            [56, 24.4, 2],
            [112, 24.4, 2],
            [112, 24.4, 62],
            [56, 24.4, 62],
          ])}
          fill={ISO_PALETTE.graphiteLeft}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2"
        />
        {/* Listones horizontales del portón */}
        {[18, 32, 46].map((hz) => (
          <line
            key={hz}
            x1={isoPt(58, 24.6, hz)[0]}
            y1={isoPt(58, 24.6, hz)[1]}
            x2={isoPt(110, 24.6, hz)[0]}
            y2={isoPt(110, 24.6, hz)[1]}
            stroke="rgba(250, 247, 242, 0.32)"
            strokeWidth="1.6"
          />
        ))}
        {/* Ventana lateral derecha del estudio (x = 124) */}
        <polygon
          points={polyPts([
            [124.4, -66, 26],
            [124.4, -4, 26],
            [124.4, -4, 64],
            [124.4, -66, 64],
          ])}
          fill="url(#ep03-glass-warm)"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2"
        />
        <line
          x1={isoPt(124.6, -35, 26)[0]}
          y1={isoPt(124.6, -35, 26)[1]}
          x2={isoPt(124.6, -35, 64)[0]}
          y2={isoPt(124.6, -35, 64)[1]}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="1.6"
        />
      </g>

      {/* PIEZA 3: VOLUMEN PRINCIPAL PLANTA BAJA (APOYADO EN z=0) */}
      <g {...dropStyle(pGround, 52)}>
        <IsoBox
          x0={-106}
          x1={46}
          y0={-92}
          y1={68}
          z0={0}
          z1={96}
          topFill={ISO_PALETTE.topLight}
          leftFill={ISO_PALETTE.leftFace}
          rightFill={ISO_PALETTE.rightFace}
          strokeWidth={2.4}
        />

        {/* Ventanal panorámico planta baja (cara y = 68, izquierda) */}
        <polygon
          points={polyPts([
            [-90, 68.4, 14],
            [-32, 68.4, 14],
            [-32, 68.4, 78],
            [-90, 68.4, 78],
          ])}
          fill="url(#ep03-glass-warm)"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
        />
        <line
          x1={isoPt(-61, 68.6, 14)[0]}
          y1={isoPt(-61, 68.6, 14)[1]}
          x2={isoPt(-61, 68.6, 78)[0]}
          y2={isoPt(-61, 68.6, 78)[1]}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="1.8"
        />
        {/* Reflejo diagonal sutil en vidrio */}
        <polygon
          points={polyPts([
            [-84, 68.6, 22],
            [-68, 68.6, 22],
            [-54, 68.6, 72],
            [-70, 68.6, 72],
          ])}
          fill="#FFFFFF"
          opacity="0.48"
        />

        {/* Puerta principal grafito con manijón rojo (cara y = 68) */}
        <polygon
          points={polyPts([
            [-16, 68.4, 1],
            [20, 68.4, 1],
            [20, 68.4, 72],
            [-16, 68.4, 72],
          ])}
          fill={ISO_PALETTE.graphiteLeft}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
        />
        {/* Manijón vertical rojo institucional */}
        <line
          x1={isoPt(11, 68.8, 26)[0]}
          y1={isoPt(11, 68.8, 26)[1]}
          x2={isoPt(11, 68.8, 48)[0]}
          y2={isoPt(11, 68.8, 48)[1]}
          stroke={BRAND_COLORS.red}
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Abertura vertical en fachada derecha visible (x = 46, y entre 30 y 58) */}
        <polygon
          points={polyPts([
            [46.4, 32, 16],
            [46.4, 56, 16],
            [46.4, 56, 76],
            [46.4, 32, 76],
          ])}
          fill="url(#ep03-glass-warm)"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2"
        />
      </g>

      {/* PIEZA 4: PLANTA ALTA CON LOSA EN VOLADIZO Y BALCÓN DE VIDRIO */}
      <g {...dropStyle(pUpper, 62)}>
        {/* Losa de entrepiso arquitectónica en voladizo */}
        <IsoBox
          x0={-114}
          x1={54}
          y0={-98}
          y1={80}
          z0={96}
          z1={106}
          topFill={ISO_PALETTE.topLight}
          leftFill={ISO_PALETTE.plinthLeft}
          rightFill={ISO_PALETTE.plinthRight}
          strokeWidth={2.2}
        />

        {/* Volumen planta alta retranqueado para dejar balcón frontal */}
        <IsoBox
          x0={-104}
          x1={46}
          y0={-92}
          y1={50}
          z0={106}
          z1={182}
          topFill={ISO_PALETTE.topLight}
          leftFill={ISO_PALETTE.topLight}
          rightFill={ISO_PALETTE.rightFace}
          strokeWidth={2.3}
          showTop={false}
        />

        {/* Ventanal panorámico planta alta con marco rojo sutil (y = 50) */}
        <polygon
          points={polyPts([
            [-84, 50.4, 120],
            [24, 50.4, 120],
            [24, 50.4, 168],
            [-84, 50.4, 168],
          ])}
          fill="url(#ep03-glass-warm)"
          stroke={BRAND_COLORS.red}
          strokeWidth="2.5"
        />
        <line
          x1={isoPt(-30, 50.6, 120)[0]}
          y1={isoPt(-30, 50.6, 120)[1]}
          x2={isoPt(-30, 50.6, 168)[0]}
          y2={isoPt(-30, 50.6, 168)[1]}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="1.8"
        />

        {/* Ventana lateral derecha planta alta (x = 46) */}
        <polygon
          points={polyPts([
            [46.4, -64, 124],
            [46.4, 24, 124],
            [46.4, 24, 166],
            [46.4, -64, 166],
          ])}
          fill="url(#ep03-glass-warm)"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
        />
        <line
          x1={isoPt(46.6, -20, 124)[0]}
          y1={isoPt(46.6, -20, 124)[1]}
          x2={isoPt(46.6, -20, 166)[0]}
          y2={isoPt(46.6, -20, 166)[1]}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="1.6"
        />

        {/* Baranda de vidrio translúcido del balcón frontal (y = 78 y x = 52) */}
        <polygon
          points={polyPts([
            [-110, 78, 106],
            [52, 78, 106],
            [52, 78, 128],
            [-110, 78, 128],
          ])}
          fill="rgba(255, 255, 255, 0.52)"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="1.8"
        />
        <polygon
          points={polyPts([
            [52, 50, 106],
            [52, 78, 106],
            [52, 78, 128],
            [52, 50, 128],
          ])}
          fill="rgba(231, 223, 210, 0.55)"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="1.8"
        />
        {/* Pasamanos superior grafito del balcón */}
        <line
          x1={isoPt(-110, 78, 128)[0]}
          y1={isoPt(-110, 78, 128)[1]}
          x2={isoPt(52, 78, 128)[0]}
          y2={isoPt(52, 78, 128)[1]}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>

      {/* PIEZA 5: CUBIERTA A DOS AGUAS EN ROJO INMOBILIARIA (GEOMETRÍA EXACTA SIN FISURAS) */}
      <g {...dropStyle(pRoof, 68)}>
        {/* Tímpano / hastial triangular derecho exacto sobre x = 46 (y: -92 -> 50, cumbrera en y = -21) */}
        <polygon
          points={polyPts([
            [46, -92, 182],
            [46, 50, 182],
            [46, -21, 240],
          ])}
          fill={ISO_PALETTE.rightFace}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Ventana triangular / lucernario sutil en el tímpano */}
        <polygon
          points={polyPts([
            [46.5, -48, 194],
            [46.5, 6, 194],
            [46.5, -21, 218],
          ])}
          fill="url(#ep03-glass-warm)"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Espesor/cenefa posterior derecha del techo (alero en x = 56, pendiente trasera y: -102 -> -21) */}
        <polygon
          points={polyPts([
            [56, -102, 174],
            [56, -21, 240],
            [56, -21, 249],
            [56, -102, 183],
          ])}
          fill={ISO_PALETTE.redRight}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Faldón principal frontal-izquierdo en Rojo Inmobiliaria (x: -114 -> 56, y: -21 -> 62) */}
        <polygon
          points={polyPts([
            [-114, -21, 249],
            [56, -21, 249],
            [56, 62, 181],
            [-114, 62, 181],
          ])}
          fill="url(#ep03-roof-red)"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Espesor frontal-izquierdo del alero (y = 62) */}
        <polygon
          points={polyPts([
            [-114, 62, 172],
            [56, 62, 172],
            [56, 62, 181],
            [-114, 62, 181],
          ])}
          fill={ISO_PALETTE.redRight}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Espesor frontal-derecho de la cubierta en el hastial (x = 56, y: -21 -> 62) */}
        <polygon
          points={polyPts([
            [56, -21, 240],
            [56, 62, 172],
            [56, 62, 181],
            [56, -21, 249],
          ])}
          fill={ISO_PALETTE.redRight}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Línea de cumbrera luminosa */}
        <line
          x1={isoPt(-112, -21, 248.5)[0]}
          y1={isoPt(-112, -21, 248.5)[1]}
          x2={isoPt(54, -21, 248.5)[0]}
          y2={isoPt(54, -21, 248.5)[1]}
          stroke={BRAND_COLORS.white}
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.72"
        />

        {/* Chimenea arquitectónica minimalista integrada sobre la cubierta */}
        <IsoBox
          x0={-80}
          x1={-54}
          y0={-14}
          y1={12}
          z0={218}
          z1={264}
          topFill={ISO_PALETTE.graphiteTop}
          leftFill={ISO_PALETTE.graphiteLeft}
          rightFill={ISO_PALETTE.graphiteRight}
          strokeWidth={2}
        />
      </g>

      {/* ETIQUETA FLOTANTE 3D DE PRECIO PUBLICADO (sin cifras inventadas) */}
      {showPriceTag && tagProgress > 0.01 && (
        <g
          transform={`translate(422, ${46 + floatTagY}) scale(${interpolate(
            tagProgress,
            [0, 1],
            [0.84, 1]
          )})`}
          opacity={tagProgress}
          filter="url(#ep03-soft-shadow)"
        >
          {/* Línea conectora con pin hacia la cubierta */}
          <line
            x1="28"
            y1="118"
            x2={pinX - 422}
            y2={pinY - (46 + floatTagY)}
            stroke={BRAND_COLORS.red}
            strokeWidth="3"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <circle
            cx={pinX - 422}
            cy={pinY - (46 + floatTagY)}
            r="7"
            fill={BRAND_COLORS.red}
          />
          <circle
            cx={pinX - 422}
            cy={pinY - (46 + floatTagY)}
            r="13"
            stroke={BRAND_COLORS.red}
            strokeWidth="2"
            opacity="0.4"
          />

          {/* Tarjeta etiqueta */}
          <rect
            x="0"
            y="0"
            width="318"
            height="118"
            rx="22"
            fill={BRAND_COLORS.white}
            stroke={BRAND_COLORS.graphite}
            strokeWidth="2.8"
          />
          <rect x="16" y="18" width="8" height="82" rx="4" fill={BRAND_COLORS.red} />
          <circle
            cx="286"
            cy="32"
            r="9"
            fill={BRAND_COLORS.ivory}
            stroke={BRAND_COLORS.red}
            strokeWidth="2.5"
          />
          <text
            x="38"
            y="42"
            fill={BRAND_COLORS.red}
            fontFamily={FONT_BODY}
            fontSize="17"
            fontWeight="800"
            letterSpacing="0.09em"
          >
            PRECIO PUBLICADO
          </text>
          <g transform="translate(38, 58)">
            <rect
              x="0"
              y="0"
              width="66"
              height="38"
              rx="10"
              fill={BRAND_COLORS.graphite}
            />
            <text
              x="33"
              y="26"
              textAnchor="middle"
              fill={BRAND_COLORS.white}
              fontFamily={FONT_BODY}
              fontSize="20"
              fontWeight="800"
            >
              USD
            </text>
            <rect x="78" y="6" width="128" height="11" rx="5.5" fill={BRAND_COLORS.graphite} />
            <rect x="78" y="23" width="88" height="9" rx="4.5" fill={ISO_PALETTE.deepShade} />
          </g>
        </g>
      )}
    </svg>
  );
};

/**
 * 2. MONEDAS 3D ESTILIZADAS (Volumen cilíndrico minimalista marfil/rojo/grafito)
 */
export const IsometricCoinsCluster3D: React.FC<{
  scale?: number;
  floatPhase?: number;
}> = ({ scale = 1, floatPhase = 0 }) => {
  const dy1 = Math.sin(floatPhase) * 4;
  const dy2 = Math.cos(floatPhase + 1.1) * 4;

  const renderCoin = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    depth: number,
    accent: "red" | "ivory"
  ) => {
    const topFill = accent === "red" ? ISO_PALETTE.redTop : ISO_PALETTE.topLight;
    const sideFill = accent === "red" ? ISO_PALETTE.redRight : ISO_PALETTE.rightFace;
    const innerStroke = accent === "red" ? BRAND_COLORS.white : BRAND_COLORS.red;

    return (
      <g>
        <path
          d={`M ${cx - rx} ${cy} L ${cx - rx} ${cy + depth} A ${rx} ${ry} 0 0 0 ${
            cx + rx
          } ${cy + depth} L ${cx + rx} ${cy} Z`}
          fill={sideFill}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill={topFill}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx * 0.68}
          ry={ry * 0.65}
          fill="none"
          stroke={innerStroke}
          strokeWidth="1.8"
          opacity="0.85"
        />
      </g>
    );
  };

  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="64" cy="96" rx="52" ry="18" fill={ISO_PALETTE.shadowSoft} />
      <g transform={`translate(0, ${dy1})`}>
        {renderCoin(48, 72, 32, 14, 12, "ivory")}
        {renderCoin(48, 56, 32, 14, 12, "ivory")}
        {renderCoin(48, 40, 32, 14, 12, "red")}
      </g>
      <g transform={`translate(42, ${14 + dy2})`}>
        {renderCoin(44, 62, 26, 11.5, 10, "ivory")}
        {renderCoin(44, 48, 26, 11.5, 10, "red")}
      </g>
    </g>
  );
};

/**
 * 3. JUEGO DE LLAVES INMOBILIARIAS 3D CON ROTACIÓN SUAVE
 */
export const IsometricKeys3D: React.FC<{
  angleDeg?: number;
  scale?: number;
}> = ({ angleDeg = 0, scale = 1 }) => {
  return (
    <g transform={`scale(${scale}) rotate(${angleDeg}, 70, 65)`}>
      <ellipse cx="72" cy="112" rx="48" ry="14" fill={ISO_PALETTE.shadowSoft} />
      {/* Llavero arquitectónico rojo con forma de casa */}
      <g transform="translate(18, 26)">
        <path
          d="M26 4 L50 22 V54 H6 V22 Z"
          fill={ISO_PALETTE.redRight}
          transform="translate(4, 5)"
        />
        <path
          d="M26 4 L50 22 V54 H6 V22 Z"
          fill={BRAND_COLORS.red}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle
          cx="28"
          cy="22"
          r="6"
          fill={BRAND_COLORS.ivory}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2"
        />
      </g>

      {/* Argolla metálica */}
      <circle
        cx="56"
        cy="48"
        r="14"
        fill="none"
        stroke={ISO_PALETTE.graphiteStroke}
        strokeWidth="3.5"
      />

      {/* Llave principal 3D */}
      <g transform="translate(62, 38) rotate(14)">
        <circle
          cx="14"
          cy="14"
          r="15"
          fill={ISO_PALETTE.topLight}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.5"
        />
        <circle
          cx="14"
          cy="14"
          r="6"
          fill={ISO_PALETTE.rightFace}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2"
        />
        <path
          d="M28 10 H82 V18 H74 V27 H65 V18 H57 V25 H48 V18 H28 Z"
          fill={ISO_PALETTE.leftFace}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
};

/**
 * 4. ESCRITURA INMOBILIARIA 3D DESPLEGABLE (Escena 3)
 */
export const IsometricUnfoldingDeed3D: React.FC<{
  unfoldProgress: number;
  floatY?: number;
}> = ({ unfoldProgress, floatY = 0 }) => {
  const topPanelScaleY = interpolate(unfoldProgress, [0, 0.55, 1], [0.25, 0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });
  const lowerPanelScaleY = interpolate(unfoldProgress, [0.25, 1], [0.05, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });
  const sealScale = interpolate(unfoldProgress, [0.6, 1], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g transform={`translate(0, ${floatY})`}>
      {/* Sombra base 3D */}
      <rect
        x="18"
        y="20"
        width="308"
        height="410"
        rx="22"
        fill="rgba(30, 30, 30, 0.09)"
        transform="skewY(-3)"
      />

      {/* Carpeta / cubierta notarial posterior */}
      <rect
        x="6"
        y="6"
        width="308"
        height="410"
        rx="20"
        fill={ISO_PALETTE.graphiteLeft}
        stroke={ISO_PALETTE.graphiteStroke}
        strokeWidth="2.6"
      />
      {/* Lomo rojo */}
      <rect
        x="6"
        y="6"
        width="22"
        height="410"
        rx="10"
        fill={BRAND_COLORS.red}
      />

      {/* Hoja superior de escritura que se despliega */}
      <g
        transform={`translate(24, 18) scale(1, ${topPanelScaleY})`}
        style={{ transformOrigin: "24px 18px" }}
      >
        <rect
          x="0"
          y="0"
          width="276"
          height="196"
          rx="12"
          fill={BRAND_COLORS.white}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
        />
        {/* Encabezado protocolar */}
        <rect x="22" y="22" width="76" height="8" rx="4" fill={BRAND_COLORS.red} />
        <text
          x="22"
          y="52"
          fill={BRAND_COLORS.graphite}
          fontFamily={FONT_BODY}
          fontSize="18"
          fontWeight="800"
          letterSpacing="0.06em"
        >
          ESCRITURA PÚBLICA
        </text>
        <text
          x="22"
          y="74"
          fill={BRAND_COLORS.graphiteMuted}
          fontFamily={FONT_BODY}
          fontSize="14"
          fontWeight="600"
        >
          Registro Notarial · Dominio
        </text>
        <line
          x1="22"
          y1="92"
          x2="252"
          y2="92"
          stroke={BRAND_COLORS.hairline}
          strokeWidth="2"
        />
        {/* Líneas de texto protocolar */}
        <rect x="22" y="110" width="224" height="8" rx="4" fill={ISO_PALETTE.rightFace} />
        <rect x="22" y="128" width="198" height="8" rx="4" fill={ISO_PALETTE.rightFace} />
        <rect x="22" y="146" width="214" height="8" rx="4" fill={ISO_PALETTE.rightFace} />
        <rect x="22" y="164" width="142" height="8" rx="4" fill={ISO_PALETTE.redTint} />
      </g>

      {/* Hoja inferior desplegable con sello lacrado y firma */}
      <g
        transform={`translate(24, 208) scale(1, ${lowerPanelScaleY})`}
        opacity={interpolate(unfoldProgress, [0.22, 0.5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      >
        <rect
          x="0"
          y="0"
          width="276"
          height="192"
          rx="12"
          fill={ISO_PALETTE.topLight}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
        />
        {/* Línea sutil de pliegue */}
        <line
          x1="8"
          y1="2"
          x2="268"
          y2="2"
          stroke={ISO_PALETTE.deepShade}
          strokeWidth="2"
          strokeDasharray="5 5"
        />
        <rect x="22" y="24" width="210" height="8" rx="4" fill={ISO_PALETTE.rightFace} />
        <rect x="22" y="42" width="176" height="8" rx="4" fill={ISO_PALETTE.rightFace} />
        <rect x="22" y="60" width="194" height="8" rx="4" fill={ISO_PALETTE.rightFace} />

        {/* Trazo de firma notarial */}
        <path
          d="M28 138 C46 114, 62 148, 80 124 C94 108, 108 138, 134 128"
          fill="none"
          stroke={BRAND_COLORS.graphite}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="152"
          x2="146"
          y2="152"
          stroke={BRAND_COLORS.graphiteMuted}
          strokeWidth="1.6"
        />
        <text
          x="24"
          y="170"
          fill={BRAND_COLORS.graphiteMuted}
          fontFamily={FONT_BODY}
          fontSize="12"
          fontWeight="700"
          letterSpacing="0.06em"
        >
          FIRMA Y PROTOCOLO
        </text>

        {/* Sello notarial lacrado rojo 3D */}
        <g
          transform={`translate(212, 130) scale(${sealScale})`}
          opacity={interpolate(unfoldProgress, [0.55, 0.85], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          {/* Cintas del sello */}
          <polygon points="-14,18 -24,48 -10,40 -2,50" fill={ISO_PALETTE.redRight} />
          <polygon points="14,18 24,48 10,40 2,50" fill={BRAND_COLORS.red} />
          <circle
            cx="0"
            cy="0"
            r="32"
            fill={BRAND_COLORS.red}
            stroke={ISO_PALETTE.graphiteStroke}
            strokeWidth="2.2"
          />
          <circle
            cx="0"
            cy="0"
            r="23"
            fill="none"
            stroke={BRAND_COLORS.white}
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          <path
            d="M-9 1 L-2 8 L11 -7"
            stroke={BRAND_COLORS.white}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
};

/**
 * 5. CALCULADORA 3D ESTILIZADA SIN IMPORTES FICTICIOS (Escena 6)
 */
export const IsometricCalculator3D: React.FC<{
  activeStepFrame: number;
  progressRatio: number;
}> = ({ activeStepFrame, progressRatio }) => {
  const keys = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const activeKey = Math.floor(activeStepFrame / 7) % keys.length;

  return (
    <g>
      {/* Sombra proyectada */}
      <rect
        x="16"
        y="20"
        width="256"
        height="332"
        rx="30"
        fill={ISO_PALETTE.shadowSoft}
      />
      {/* Volumen lateral 3D */}
      <rect
        x="8"
        y="12"
        width="256"
        height="332"
        rx="28"
        fill={ISO_PALETTE.deepShade}
        stroke={ISO_PALETTE.graphiteStroke}
        strokeWidth="2.6"
      />
      {/* Frente superior calculadora */}
      <rect
        x="0"
        y="0"
        width="256"
        height="332"
        rx="28"
        fill={BRAND_COLORS.white}
        stroke={ISO_PALETTE.graphiteStroke}
        strokeWidth="2.6"
      />

      {/* Visor grafito sin cifras inventadas */}
      <rect
        x="22"
        y="24"
        width="212"
        height="92"
        rx="16"
        fill={ISO_PALETTE.graphiteLeft}
        stroke={ISO_PALETTE.graphiteStroke}
        strokeWidth="2"
      />
      <text
        x="38"
        y="50"
        fill="rgba(250, 247, 242, 0.72)"
        fontFamily={FONT_BODY}
        fontSize="13"
        fontWeight="700"
        letterSpacing="0.1em"
      >
        CÁLCULO INTEGRAL
      </text>

      {/* Barra visual de planificación total (sin montos inventados) */}
      <rect
        x="38"
        y="64"
        width="142"
        height="12"
        rx="6"
        fill="rgba(255, 255, 255, 0.14)"
      />
      <rect
        x="38"
        y="64"
        width={Math.max(18, 142 * progressRatio)}
        height="12"
        rx="6"
        fill={BRAND_COLORS.red}
      />
      <text
        x="38"
        y="99"
        fill={BRAND_COLORS.ivory}
        fontFamily={FONT_BODY}
        fontSize="13.5"
        fontWeight="800"
        letterSpacing="0.02em"
      >
        COSTO TOTAL PREVISTO
      </text>
      {/* Check circular cuando completa */}
      <g transform="translate(204, 72)">
        <circle
          cx="0"
          cy="0"
          r="15"
          fill={progressRatio > 0.75 ? BRAND_COLORS.red : "rgba(255,255,255,0.14)"}
        />
        <path
          d="M-6 0 L-1 5 L7 -5"
          stroke={BRAND_COLORS.white}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Grilla de botones 3D táctiles */}
      {keys.map((k) => {
        const col = k % 3;
        const row = Math.floor(k / 3);
        const isPressed = k === activeKey;
        const kx = 24 + col * 72;
        const ky = 136 + row * 60 + (isPressed ? 3 : 0);
        const isRedEqual = k === 8;

        return (
          <g key={k}>
            {!isPressed && (
              <rect
                x={24 + col * 72}
                y={141 + row * 60}
                width="60"
                height="44"
                rx="12"
                fill={isRedEqual ? ISO_PALETTE.redRight : ISO_PALETTE.rightFace}
              />
            )}
            <rect
              x={kx}
              y={ky}
              width="60"
              height="44"
              rx="12"
              fill={
                isRedEqual
                  ? BRAND_COLORS.red
                  : isPressed
                  ? ISO_PALETTE.redTint
                  : ISO_PALETTE.topLight
              }
              stroke={ISO_PALETTE.graphiteStroke}
              strokeWidth="2.2"
            />
            {isRedEqual ? (
              <text
                x={kx + 30}
                y={ky + 29}
                textAnchor="middle"
                fill={BRAND_COLORS.white}
                fontFamily={FONT_BODY}
                fontSize="24"
                fontWeight="800"
              >
                =
              </text>
            ) : (
              <circle
                cx={kx + 30}
                cy={ky + 22}
                r="4"
                fill={isPressed ? BRAND_COLORS.red : ISO_PALETTE.graphiteMuted}
              />
            )}
          </g>
        );
      })}
    </g>
  );
};

/**
 * 6. CARPETA DE DOCUMENTACIÓN 3D QUE SE ABRE MOSTRANDO SOLAPAS (Escena 6)
 */
export const IsometricFolder3D: React.FC<{
  openProgress: number;
}> = ({ openProgress }) => {
  const coverSkew = interpolate(openProgress, [0, 1], [0, -11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sheetsRise = interpolate(openProgress, [0, 1], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g>
      <ellipse cx="145" cy="246" rx="126" ry="22" fill={ISO_PALETTE.shadowSoft} />

      {/* Contratapa carpeta */}
      <path
        d="M18 44 H112 L130 64 H262 C272 64 280 72 280 82 V226 C280 236 272 244 262 244 H18 C8 244 0 236 0 226 V62 C0 52 8 44 18 44 Z"
        fill={ISO_PALETTE.graphiteLeft}
        stroke={ISO_PALETTE.graphiteStroke}
        strokeWidth="2.5"
      />

      {/* Hojas internas que emergen al abrirse la carpeta */}
      <g transform={`translate(22, ${24 + sheetsRise})`}>
        {/* Hoja 1 */}
        <rect
          x="12"
          y="0"
          width="216"
          height="168"
          rx="12"
          fill={ISO_PALETTE.leftFace}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2"
        />
        {/* Pestaña roja */}
        <rect x="158" y="-12" width="58" height="18" rx="6" fill={BRAND_COLORS.red} />

        {/* Hoja 2 frontal */}
        <rect
          x="0"
          y="18"
          width="224"
          height="172"
          rx="12"
          fill={BRAND_COLORS.white}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
        />
        <rect x="18" y="38" width="84" height="8" rx="4" fill={BRAND_COLORS.red} />
        <text
          x="18"
          y="66"
          fill={BRAND_COLORS.graphite}
          fontFamily={FONT_BODY}
          fontSize="16"
          fontWeight="800"
        >
          DETALLE DE GASTOS
        </text>
        <rect x="18" y="80" width="164" height="7" rx="3.5" fill={ISO_PALETTE.rightFace} />
        <rect x="18" y="96" width="138" height="7" rx="3.5" fill={ISO_PALETTE.rightFace} />
      </g>

      {/* Tapa frontal articulada en 3D */}
      <g
        transform={`translate(0, 244) skewX(${coverSkew}) translate(0, -244)`}
      >
        <rect
          x="0"
          y="96"
          width="280"
          height="148"
          rx="18"
          fill={ISO_PALETTE.redLeft}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.5"
        />
        {/* Etiqueta marfil en la portada de la carpeta */}
        <rect
          x="26"
          y="126"
          width="174"
          height="56"
          rx="12"
          fill={BRAND_COLORS.ivory}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2"
        />
        <text
          x="42"
          y="151"
          fill={BRAND_COLORS.red}
          fontFamily={FONT_BODY}
          fontSize="13"
          fontWeight="800"
          letterSpacing="0.08em"
        >
          CARPETA
        </text>
        <text
          x="42"
          y="170"
          fill={BRAND_COLORS.graphite}
          fontFamily={FONT_BODY}
          fontSize="16"
          fontWeight="800"
        >
          Operación Segura
        </text>
      </g>
    </g>
  );
};
