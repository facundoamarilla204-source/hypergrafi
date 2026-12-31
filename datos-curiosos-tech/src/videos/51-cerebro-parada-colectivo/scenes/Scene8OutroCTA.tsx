import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { BrandOutroCTA } from "../../../components";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  BUS_PALETTE,
  BusSvgDefs,
  CartoonBusStage,
  ExpressiveStickman,
} from "../components/CartoonBusStage";
import {
  COLECTIVO_CTA_START_LOCAL,
  COLECTIVO_OUTRO_SUBTITLES,
  COLECTIVO_SCENES,
} from "../script";

/**
 * ESCENA 8 (Párrafo 8):
 * Pregunta final en la parada de colectivo iluminada + cierre reutilizando
 * components/BrandOutroCTA.tsx ("Seguime para más datos").
 */
export const Scene8OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = COLECTIVO_SCENES.scene8OutroCTA;

  // Colectivo alejándose suavemente por la calle nocturna
  const busDepartX = interpolate(frame, [0, COLECTIVO_CTA_START_LOCAL], [620, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BUS_PALETTE.bgNight }}>
      {frame < COLECTIVO_CTA_START_LOCAL ? (
        <CartoonBusStage
          durationInFrames={COLECTIVO_CTA_START_LOCAL}
          subtitles={COLECTIVO_OUTRO_SUBTITLES}
          transitionIn="zoomOut"
        >
          <svg width={1080} height={1920} viewBox="0 0 1080 1920">
            <BusSvgDefs prefix="bus" />

            {/* Cielo nocturno/atardecer de barrio */}
            <rect x={0} y={0} width={1080} height={1920} fill="url(#bus-dusk-sky)" />

            {/* Vereda y calle */}
            <rect x={0} y={1360} width={1080} height={560} fill="#1E293B" stroke={BUS_PALETTE.ink} strokeWidth={10} />
            <rect x={0} y={1490} width={1080} height={430} fill="#0F172A" stroke={BUS_PALETTE.ink} strokeWidth={10} />

            {/* Refugio / parada de colectivo iluminada */}
            <g transform="translate(150, 740)">
              {/* Halo de luz cálida del refugio */}
              <circle cx={290} cy={120} r={330} fill="url(#bus-amber-light)" opacity={0.55} />
              {/* Techo del refugio */}
              <rect x={0} y={0} width={580} height={46} rx={16} fill="#334155" stroke={BUS_PALETTE.ink} strokeWidth={10} />
              <rect x={60} y={42} width={460} height={18} rx={9} fill="#FEF08A" />
              {/* Columnas y vidrio */}
              <rect x={32} y={46} width={28} height={580} fill="#475569" stroke={BUS_PALETTE.ink} strokeWidth={9} />
              <rect x={520} y={46} width={28} height={580} fill="#475569" stroke={BUS_PALETTE.ink} strokeWidth={9} />
              <rect x={60} y={80} width={460} height={420} fill="rgba(125, 211, 252, 0.14)" stroke={BUS_PALETTE.ink} strokeWidth={6} />
            </g>

            {/* Poste con cartel "PARADA" */}
            <g transform="translate(820, 780)">
              <rect x={-12} y={0} width={24} height={590} fill="#64748B" stroke={BUS_PALETTE.ink} strokeWidth={8} />
              <rect x={-96} y={-20} width={192} height={88} rx={18} fill={BUS_PALETTE.cyan} stroke={BUS_PALETTE.ink} strokeWidth={9} />
              <text
                x={0}
                y={38}
                textAnchor="middle"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={38}
                fontWeight={900}
                fill={BUS_PALETTE.ink}
              >
                PARADA
              </text>
            </g>

            {/* Colectivo alejándose en segundo plano */}
            <g transform={`translate(${busDepartX}, 1410)`}>
              <rect x={-130} y={-85} width={260} height={135} rx={26} fill={BUS_PALETTE.yellow} stroke={BUS_PALETTE.ink} strokeWidth={10} />
              <rect x={-105} y={-62} width={86} height={46} rx={10} fill="#7DD3FC" stroke={BUS_PALETTE.ink} strokeWidth={6} />
              <rect x={-6} y={-62} width={108} height={46} rx={10} fill="#7DD3FC" stroke={BUS_PALETTE.ink} strokeWidth={6} />
              <circle cx={-114} cy={14} r={14} fill="#EF4444" />
              <circle cx={-75} cy={52} r={24} fill="#0F172A" stroke={BUS_PALETTE.ink} strokeWidth={8} />
              <circle cx={75} cy={52} r={24} fill="#0F172A" stroke={BUS_PALETTE.ink} strokeWidth={8} />
            </g>

            {/* Stickman ya en la parada con expresión de alivio */}
            <ExpressiveStickman
              x={440}
              y={1140}
              scale={1.15}
              mood="relief"
              frame={frame}
            />
          </svg>
        </CartoonBusStage>
      ) : null}

      <Sequence
        from={COLECTIVO_CTA_START_LOCAL}
        durationInFrames={sc.durationInFrames - COLECTIVO_CTA_START_LOCAL}
        name="BrandOutroCTA"
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={sc.durationInFrames - COLECTIVO_CTA_START_LOCAL}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
