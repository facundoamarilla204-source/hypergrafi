import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WebCrossSectionStage } from "../components/WebCrossSectionStage";
import { PRIMERA_WEB_SCENES, WEB_STAGE_PALETTE } from "../script";
import { NextCubeServerSvg, WebGlowDefs } from "../svg/CernWebCrossSectionArt";

const GLOBE_NODES = [
  { x: 640, y: 390, delay: 48 },
  { x: 742, y: 344, delay: 62 },
  { x: 836, y: 408, delay: 78 },
  { x: 696, y: 478, delay: 92 },
  { x: 814, y: 504, delay: 108 },
  { x: 620, y: 520, delay: 124 },
  { x: 758, y: 570, delay: 140 },
];

const GLOBE_LINKS = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 3],
  [2, 4],
  [3, 4],
  [3, 5],
  [3, 6],
  [4, 6],
];

export const Scene5WorldWideConnect: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMERA_WEB_SCENES.scene5WorldWideConnect;

  const globePop = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const waveDashOffset = -frame * 3.8;
  const tw1 = 0.55 + Math.sin(frame * 0.08) * 0.45;
  const tw2 = 0.55 + Math.cos(frame * 0.07 + 1.2) * 0.45;

  return (
    <WebCrossSectionStage
      subtitle="Ese pequeño sitio explicaba una sola cosa: qué era la World Wide Web y cómo cualquier persona podía crear su propia página."
      keywords={["World", "Wide", "Web", "cualquier", "persona", "crear", "página."]}
      subtitleAccent={WEB_STAGE_PALETTE.cyan}
      durationInFrames={durationInFrames}
      fromScale={0.995}
      toScale={1.032}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WebGlowDefs prefix="w5" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Escena dividida en corte transversal: oficina a la izquierda + cielo nocturno exterior a la derecha */}
        <rect
          x={42}
          y={84}
          width={996}
          height={932}
          rx={28}
          fill="#162035"
          stroke="#475569"
          strokeWidth={10}
        />

        {/* Lado derecho: cielo nocturno exterior estrellado */}
        <rect
          x={410}
          y={94}
          width={618}
          height={912}
          rx={18}
          fill="url(#w5-night-sky)"
        />
        <circle cx={480} cy={176} r={2.5} fill="#FEF9C3" opacity={tw1} />
        <circle cx={610} cy={150} r={2.2} fill="#BAE6FD" opacity={tw2} />
        <circle cx={880} cy={188} r={2.8} fill="#FEF9C3" opacity={tw1} />
        <circle cx={960} cy={270} r={2.3} fill="#E0F2FE" opacity={tw2} />
        <circle cx={520} cy={780} r={2.2} fill="#BAE6FD" opacity={tw1} />
        <circle cx={930} cy={760} r={2.6} fill="#FEF9C3" opacity={tw2} />

        {/* Lado izquierdo: corte transversal de la oficina del CERN */}
        <rect x={52} y={94} width={358} height={912} fill="#232942" />
        {/* Pared con ventana abierta/corte por donde salen las ondas */}
        <rect x={392} y={94} width={22} height={220} fill="#475569" />
        <rect x={392} y={660} width={22} height={346} fill="#475569" />
        {/* Vidrio translúcido de la ventana nocturna */}
        <rect
          x={397}
          y={314}
          width={12}
          height={346}
          fill="#38BDF8"
          opacity={0.28}
        />

        {/* Escritorio izquierdo */}
        <rect
          x={52}
          y={718}
          width={340}
          height={28}
          rx={8}
          fill="url(#w5-desk-wood)"
          stroke="#3A2318"
          strokeWidth={4}
        />
        <rect x={52} y={860} width={340} height={146} fill="#5C3D2E" />

        {/* NeXT Cube emitiendo señal luminosa por la parte trasera */}
        <NextCubeServerSvg
          x={116}
          y={518}
          size={198}
          prefix="w5"
          frame={frame}
          showWarningNote
          ledColor={WEB_STAGE_PALETTE.mint}
        />

        {/* Ondas luminosas cian y verde menta atravesando la ventana hacia el globo */}
        <g filter="url(#w5-cyan-glow)">
          <path
            d="M 326 600 C 420 580 460 470 578 468"
            stroke={WEB_STAGE_PALETTE.cyan}
            strokeWidth={7}
            strokeDasharray="18 14"
            strokeDashoffset={waveDashOffset}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 326 620 C 436 632 480 518 604 510"
            stroke={WEB_STAGE_PALETTE.mint}
            strokeWidth={7}
            strokeDasharray="16 14"
            strokeDashoffset={waveDashOffset * 0.85}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 326 584 C 410 530 462 412 612 396"
            stroke={WEB_STAGE_PALETTE.mint}
            strokeWidth={5}
            strokeDasharray="12 16"
            strokeDashoffset={waveDashOffset * 1.15}
            strokeLinecap="round"
            fill="none"
            opacity={0.85}
          />
        </g>

        {/* Anillos expansivos saliendo de la parte trasera del NeXT Cube */}
        {[0, 1, 2].map((i) => {
          const cycle = ((frame + i * 24) % 72) / 72;
          return (
            <circle
              key={i}
              cx={336}
              cy={604}
              r={interpolate(cycle, [0, 1], [16, 128])}
              stroke={i % 2 === 0 ? WEB_STAGE_PALETTE.cyan : WEB_STAGE_PALETTE.mint}
              strokeWidth={4}
              opacity={1 - cycle}
              fill="none"
            />
          );
        })}

        {/* Globo terráqueo minimalista conectado por primera vez */}
        <g
          transform={`translate(734, 466) scale(${interpolate(globePop, [0, 1], [0.78, 1])})`}
          opacity={globePop}
        >
          {/* Halo global */}
          <circle
            cx={0}
            cy={0}
            r={224}
            fill={WEB_STAGE_PALETTE.cyan}
            opacity={0.12}
            filter="url(#w5-cyan-glow)"
          />
          {/* Esfera */}
          <circle
            cx={0}
            cy={0}
            r={204}
            fill="url(#w5-globe-grad)"
            stroke={WEB_STAGE_PALETTE.cyan}
            strokeWidth={4}
          />
          {/* Meridianos y paralelos minimalistas */}
          <ellipse cx={0} cy={0} rx={104} ry={204} stroke="#38BDF8" strokeOpacity={0.28} strokeWidth={2.5} />
          <ellipse cx={0} cy={0} rx={166} ry={204} stroke="#38BDF8" strokeOpacity={0.18} strokeWidth={2} />
          <line x1={-204} y1={0} x2={204} y2={0} stroke="#38BDF8" strokeOpacity={0.28} strokeWidth={2.5} />
          <ellipse cx={0} cy={-86} rx={182} ry={34} stroke="#38BDF8" strokeOpacity={0.22} strokeWidth={2} />
          <ellipse cx={0} cy={86} rx={182} ry={34} stroke="#38BDF8" strokeOpacity={0.22} strokeWidth={2} />
        </g>

        {/* Conexiones entre nodos alrededor del globo */}
        <g>
          {GLOBE_LINKS.map(([aIdx, bIdx], idx) => {
            const a = GLOBE_NODES[aIdx];
            const b = GLOBE_NODES[bIdx];
            const reveal = interpolate(
              frame,
              [b.delay, b.delay + 18],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return (
              <line
                key={idx}
                x1={a.x}
                y1={a.y}
                x2={interpolate(reveal, [0, 1], [a.x, b.x])}
                y2={interpolate(reveal, [0, 1], [a.y, b.y])}
                stroke={idx % 2 === 0 ? WEB_STAGE_PALETTE.mint : WEB_STAGE_PALETTE.cyan}
                strokeWidth={4}
                opacity={reveal * 0.9}
                filter="url(#w5-mint-glow)"
              />
            );
          })}

          {GLOBE_NODES.map((node, idx) => {
            const p = spring({
              frame: Math.max(0, frame - node.delay),
              fps,
              config: FRIENDLY_SPRING.pop,
            });
            return (
              <g key={idx} transform={`translate(${node.x}, ${node.y}) scale(${p})`}>
                <circle
                  cx={0}
                  cy={0}
                  r={12}
                  fill={idx % 2 === 0 ? WEB_STAGE_PALETTE.mint : WEB_STAGE_PALETTE.cyan}
                  filter="url(#w5-mint-glow)"
                />
                <circle cx={0} cy={0} r={5} fill="#FFFFFF" />
              </g>
            );
          })}
        </g>

        {/* Badge inferior: "1 web ➔ Todo el mundo 🌐" */}
        <g
          transform={`translate(540, 892) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-286}
            y={-38}
            width={572}
            height={76}
            rx={38}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={WEB_STAGE_PALETTE.mint}
            strokeWidth={4.5}
            filter="url(#w5-mint-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill={WEB_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={34}
            fontWeight={900}
          >
            1 web ➔ Todo el mundo 🌐
          </text>
        </g>
      </svg>
    </WebCrossSectionStage>
  );
};
