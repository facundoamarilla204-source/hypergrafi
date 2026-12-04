import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  CellTowerSvg,
  DataFlowLine,
  PhoneMockup,
  SignalWaves,
} from "../components";
import { FONTS, hexToRgba, PALETTE } from "../theme/palette";
import type { TechSceneData } from "../types/script";

type TechSceneCanvasProps = {
  scene: TechSceneData;
};

/**
 * Escena 1: Red propia bloqueada, pero hay señal de antena externa en el aire.
 */
const BlockedSignalVisual: React.FC<{ scene: TechSceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scanY = interpolate((frame % 120) / 120, [0, 1], [0, 180]);
  const warningBlink = 0.55 + 0.45 * Math.sin((frame / fps) * 6.5);

  return (
    <AbsoluteFill>
      {/* Capa SVG de ondas, antenas y flujo bloqueado */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Ondas tenues en cian desde la antena externa (hay señal disponible) */}
        <SignalWaves
          cx={825}
          cy={1060}
          color={PALETTE.cyan}
          speed={0.48}
          opacity={0.72}
          ringCount={4}
          minRadius={30}
          maxRadius={270}
          strokeWidth={3}
          filterId="s1-ext-waves"
        />

        {/* Ondas cortas en coral desde el teléfono intentando conectar */}
        <SignalWaves
          cx={315}
          cy={940}
          color={PALETTE.coral}
          speed={0.65}
          opacity={0.45}
          ringCount={3}
          minRadius={80}
          maxRadius={210}
          strokeWidth={2.5}
          dashed
          filterId="s1-phone-waves"
        />

        {/* Línea de conexión bloqueada hacia tu operador */}
        <DataFlowLine
          x1={450}
          y1={880}
          x2={790}
          y2={690}
          controlX={610}
          controlY={740}
          color={PALETTE.coral}
          speed={190}
          strokeWidth={4.5}
          blockedAt={0.56}
          idPrefix="s1-blocked"
        />

        {/* Onda pasiva detectada desde antena externa hacia el borde del celular */}
        <DataFlowLine
          x1={790}
          y1={1160}
          x2={470}
          y2={1080}
          controlX={640}
          controlY={1180}
          color={PALETTE.cyan}
          speed={130}
          strokeWidth={3}
          opacity={0.65}
          idPrefix="s1-detected"
        />

        {/* Antena propia (bloqueada / sin cobertura) */}
        <CellTowerSvg
          x={825}
          y={765}
          scale={0.78}
          tone="coral"
          label="TU OPERADOR"
          sublabel="SIN COBERTURA"
          filterId="s1-tower-coral"
        />

        {/* Antena de otro operador (disponible en cian) */}
        <CellTowerSvg
          x={825}
          y={1170}
          scale={0.86}
          tone="cyan"
          label="OTRO OPERADOR"
          sublabel="SEÑAL EN EL AIRE"
          filterId="s1-tower-cyan"
        />
      </svg>

      {/* Smartphone en primer plano a la izquierda */}
      <div
        style={{
          position: "absolute",
          left: 132,
          top: 675,
        }}
      >
        <PhoneMockup
          width={334}
          height={640}
          tone="coral"
          signalBars={scene.telemetry.signalBars}
          statusLabel={scene.telemetry.phoneStatus}
        >
          {/* Animación interna: Icono de señal bloqueada + radar */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              width: "100%",
              padding: "0 14px",
            }}
          >
            <div
              style={{
                position: "relative",
                width: 170,
                height: 170,
                borderRadius: "50%",
                background: "rgba(244, 63, 94, 0.08)",
                border: "1.5px solid rgba(244, 63, 94, 0.38)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {/* Barra de escaneo vertical */}
              <div
                style={{
                  position: "absolute",
                  top: scanY,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: `linear-gradient(90deg, transparent, ${PALETTE.coral}, transparent)`,
                  opacity: 0.7,
                }}
              />
              <svg width={90} height={90} viewBox="0 0 90 90">
                <g opacity={warningBlink}>
                  <rect x={14} y={56} width={11} height={18} rx={3} fill="rgba(148,163,184,0.28)" />
                  <rect x={31} y={44} width={11} height={30} rx={3} fill="rgba(148,163,184,0.28)" />
                  <rect x={48} y={32} width={11} height={42} rx={3} fill="rgba(148,163,184,0.28)" />
                  <rect x={65} y={18} width={11} height={56} rx={3} fill="rgba(148,163,184,0.28)" />
                  <line
                    x1={14}
                    y1={76}
                    x2={78}
                    y2={14}
                    stroke={PALETTE.coral}
                    strokeWidth={6}
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </div>

            <div
              style={{
                textAlign: "center",
                fontFamily: FONTS.display,
                fontSize: 28,
                fontWeight: 800,
                color: PALETTE.textWhite,
                letterSpacing: "-0.01em",
              }}
            >
              Sin señal
            </div>

            <div
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: 16,
                backgroundColor: "rgba(15, 23, 42, 0.85)",
                border: "1px solid rgba(6, 182, 212, 0.3)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: FONTS.mono,
                fontSize: 13,
              }}
            >
              <span style={{ color: PALETTE.textMuted }}>ANTENAS CERCA</span>
              <span style={{ color: PALETTE.cyan, fontWeight: 700 }}>2 ACTIVAS</span>
            </div>
          </div>
        </PhoneMockup>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Escena 2: Al marcar 911, el chip ignora la SIM y dispara búsqueda multi-banda en Ámbar.
 */
const EmergencyOverrideVisual: React.FC<{ scene: TechSceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const d1 = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 16, stiffness: 200 } });
  const d2 = spring({ frame: Math.max(0, frame - 32), fps, config: { damping: 16, stiffness: 200 } });
  const d3 = spring({ frame: Math.max(0, frame - 46), fps, config: { damping: 16, stiffness: 200 } });

  const simBypassProgress = interpolate(frame, [60, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scanPercent = Math.min(100, Math.floor(interpolate(frame, [40, 260], [12, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })));

  const nodes = [
    { x: 185, y: 745, label: "700 MHZ", tone: PALETTE.cyan },
    { x: 895, y: 745, label: "900 MHZ", tone: PALETTE.amber },
    { x: 895, y: 1210, label: "1800 MHZ", tone: PALETTE.cyan },
    { x: 185, y: 1210, label: "E911 SOS", tone: PALETTE.amber },
  ];

  return (
    <AbsoluteFill>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Ondas expansivas de alta energía desde el centro del teléfono */}
        <SignalWaves
          cx={540}
          cy={985}
          color={PALETTE.amber}
          speed={0.72}
          opacity={0.85}
          ringCount={5}
          minRadius={130}
          maxRadius={470}
          strokeWidth={3.5}
          filterId="s2-amber-waves"
        />
        <SignalWaves
          cx={540}
          cy={985}
          color={PALETTE.cyan}
          speed={0.44}
          opacity={0.45}
          ringCount={3}
          minRadius={160}
          maxRadius={430}
          strokeWidth={2}
          dashed
          filterId="s2-cyan-waves"
        />

        {/* Líneas de barrido multi-banda hacia los 4 nodos periféricos */}
        {nodes.map((node, idx) => (
          <React.Fragment key={node.label}>
            <DataFlowLine
              x1={540}
              y1={985}
              x2={node.x}
              y2={node.y}
              controlX={540 + (node.x - 540) * 0.5}
              controlY={node.y + (idx < 2 ? -55 : 55)}
              color={node.tone}
              speed={260}
              strokeWidth={4}
              idPrefix={`s2-ray-${idx}`}
            />
            <g transform={`translate(${node.x}, ${node.y})`}>
              <circle
                r={46}
                fill="rgba(8, 18, 38, 0.88)"
                stroke={node.tone}
                strokeWidth={2.2}
              />
              <text
                x={0}
                y={5}
                textAnchor="middle"
                fill={PALETTE.textWhite}
                fontFamily={FONTS.mono}
                fontSize={16}
                fontWeight={700}
              >
                {node.label}
              </text>
            </g>
          </React.Fragment>
        ))}
      </svg>

      {/* Smartphone protagonista centrado */}
      <div
        style={{
          position: "absolute",
          left: 540 - 178,
          top: 660,
        }}
      >
        <PhoneMockup
          width={356}
          height={665}
          tone="amber"
          signalBars={scene.telemetry.signalBars}
          statusLabel={scene.telemetry.phoneStatus}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              width: "100%",
              padding: "0 16px",
            }}
          >
            {/* Dígitos 9-1-1 entrando con spring */}
            <div
              style={{
                display: "flex",
                gap: 10,
                fontFamily: FONTS.mono,
                fontSize: 82,
                fontWeight: 700,
                color: PALETTE.textWhite,
                textShadow: `0 0 28px ${hexToRgba(PALETTE.amber, 0.7)}`,
              }}
            >
              <span style={{ opacity: d1, transform: `scale(${interpolate(d1, [0, 1], [0.5, 1])})` }}>
                9
              </span>
              <span style={{ opacity: d2, transform: `scale(${interpolate(d2, [0, 1], [0.5, 1])})` }}>
                1
              </span>
              <span style={{ opacity: d3, transform: `scale(${interpolate(d3, [0, 1], [0.5, 1])})` }}>
                1
              </span>
            </div>

            {/* Tarjeta visual de SIM BYPASS */}
            <div
              style={{
                width: "100%",
                padding: "16px 18px",
                borderRadius: 18,
                backgroundColor: "rgba(245, 158, 11, 0.12)",
                border: `1.5px solid ${hexToRgba(PALETTE.amber, 0.55)}`,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                <span style={{ color: PALETTE.amber }}>CHIP SIM</span>
                <span
                  style={{
                    color: simBypassProgress > 0.4 ? PALETTE.coral : PALETTE.textMuted,
                    textDecoration: simBypassProgress > 0.4 ? "line-through" : "none",
                  }}
                >
                  IGNORADA
                </span>
              </div>

              {/* Barra de escaneo multi-banda */}
              <div
                style={{
                  width: "100%",
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: "rgba(15, 23, 42, 0.9)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${scanPercent}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${PALETTE.amber}, ${PALETTE.cyan})`,
                    boxShadow: `0 0 14px ${PALETTE.amber}`,
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  color: PALETTE.textMuted,
                }}
              >
                <span>BUSCANDO ANTENAS</span>
                <span style={{ color: PALETTE.textWhite, fontWeight: 700 }}>{scanPercent}%</span>
              </div>
            </div>

            {/* Botón SOS activo */}
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: "50%",
                backgroundColor: PALETTE.amber,
                boxShadow: `0 0 32px ${hexToRgba(PALETTE.amber, 0.7)}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
                color: "#05050A",
              }}
            >
              SOS
            </div>
          </div>
        </PhoneMockup>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Escena 3: Cualquier antena cercana conecta la llamada en Verde Esmeralda.
 */
const ExternalHandshakeVisual: React.FC<{ scene: TechSceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const handshakePop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 18, stiffness: 170 },
  });

  const elapsedSeconds = Math.floor(frame / fps);
  const timerStr = `00:0${Math.min(9, elapsedSeconds + 1)}`;

  return (
    <AbsoluteFill>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Ondas fuertes en Verde Esmeralda desde la antena externa conectada */}
        <SignalWaves
          cx={820}
          cy={860}
          color={PALETTE.emerald}
          speed={0.62}
          opacity={0.85}
          ringCount={5}
          minRadius={34}
          maxRadius={340}
          strokeWidth={3.5}
          filterId="s3-tower-waves"
        />

        {/* Flujo bidireccional luminoso: Uplink Esmeralda + Downlink Cian */}
        <DataFlowLine
          x1={460}
          y1={910}
          x2={795}
          y2={860}
          controlX={630}
          controlY={745}
          color={PALETTE.emerald}
          speed={300}
          strokeWidth={5}
          pulseLength={56}
          gapLength={64}
          idPrefix="s3-uplink"
        />
        <DataFlowLine
          x1={460}
          y1={1035}
          x2={795}
          y2={935}
          controlX={630}
          controlY={1135}
          color={PALETTE.cyan}
          speed={270}
          strokeWidth={4.5}
          pulseLength={48}
          gapLength={72}
          reverse
          idPrefix="s3-downlink"
        />

        {/* Antena externa conectada en Esmeralda */}
        <CellTowerSvg
          x={820}
          y={970}
          scale={1.04}
          tone="emerald"
          label="ANTENA EXTERNA"
          sublabel="ACCESO PRIORITARIO"
          filterId="s3-tower-emerald"
        />

        {/* Píldora central HANDSHAKE OK */}
        <g
          transform={`translate(625, 955) scale(${interpolate(handshakePop, [0, 1], [0.7, 1])})`}
          opacity={handshakePop}
        >
          <rect
            x={-98}
            y={-26}
            width={196}
            height={52}
            rx={26}
            fill="rgba(8, 18, 38, 0.92)"
            stroke={PALETTE.emerald}
            strokeWidth={2}
          />
          <text
            x={0}
            y={6}
            textAnchor="middle"
            fill={PALETTE.emerald}
            fontFamily={FONTS.mono}
            fontSize={17}
            fontWeight={700}
            letterSpacing="0.08em"
          >
            ENLACE OK ✓
          </text>
        </g>
      </svg>

      {/* Smartphone conectado a la izquierda */}
      <div
        style={{
          position: "absolute",
          left: 126,
          top: 668,
        }}
      >
        <PhoneMockup
          width={338}
          height={648}
          tone="emerald"
          signalBars={scene.telemetry.signalBars}
          statusLabel={scene.telemetry.phoneStatus}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 22,
              width: "100%",
              padding: "0 14px",
            }}
          >
            {/* Ícono de llamada activa con halo esmeralda */}
            <div
              style={{
                width: 118,
                height: 118,
                borderRadius: "50%",
                backgroundColor: "rgba(16, 185, 129, 0.16)",
                border: `2px solid ${PALETTE.emerald}`,
                boxShadow: `0 0 36px ${hexToRgba(PALETTE.emerald, 0.45)}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width={52} height={52} viewBox="0 0 24 24" fill="none">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
                  stroke={PALETTE.emerald}
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill={hexToRgba(PALETTE.emerald, 0.2)}
                />
              </svg>
            </div>

            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 34,
                  fontWeight: 800,
                  color: PALETTE.textWhite,
                }}
              >
                Emergencias 911
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: PALETTE.emerald,
                }}
              >
                {timerStr}
              </div>
            </div>

            {/* Ecualizador de voz animado determinístico */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                height: 54,
                width: "100%",
                padding: "0 18px",
              }}
            >
              {Array.from({ length: 11 }).map((_, idx) => {
                const wave =
                  Math.abs(Math.sin((frame / fps) * 7.5 + idx * 0.72)) * 0.75 + 0.25;
                const centerWeight = 1 - Math.abs(idx - 5) / 6.5;
                const barHeight = Math.max(10, Math.round(50 * wave * centerWeight));
                return (
                  <div
                    key={idx}
                    style={{
                      width: 7,
                      height: barHeight,
                      borderRadius: 999,
                      background: `linear-gradient(180deg, ${PALETTE.emerald}, ${PALETTE.cyan})`,
                      boxShadow: `0 0 10px ${hexToRgba(PALETTE.emerald, 0.55)}`,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </PhoneMockup>
      </div>
    </AbsoluteFill>
  );
};

export const TechSceneCanvas: React.FC<TechSceneCanvasProps> = ({ scene }) => {
  switch (scene.visualMode) {
    case "blocked-signal":
      return <BlockedSignalVisual scene={scene} />;
    case "emergency-override":
      return <EmergencyOverrideVisual scene={scene} />;
    case "external-handshake":
      return <ExternalHandshakeVisual scene={scene} />;
  }
};
