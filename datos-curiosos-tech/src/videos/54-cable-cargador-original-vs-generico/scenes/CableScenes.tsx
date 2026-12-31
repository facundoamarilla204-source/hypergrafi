import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  CABLE_PALETTE,
  CableCrossSection,
  CableSvgDefs,
  TechnicalCableStage,
  TechnicalGridBackdrop,
} from "../components/TechnicalCableStage";
import { CABLE_SCENES, CABLE_SUBTITLES } from "../script";

/* ============================================================================
 * ESCENA 1 (Párrafo 1): Comparativa lado a lado de dos cables idénticos por
 * fuera con contadores de carga ("Carga rápida" vs. "Lento").
 * ========================================================================== */
export const Scene1Comparativa: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = CABLE_SCENES.scene1Comparativa;

  const origPlugged = frame >= 340;
  const genPlugged = frame >= 546;

  const origPct = origPlugged
    ? Math.round(
        interpolate(frame, [340, 740], [18, 92], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      )
    : 18;

  const genPct = genPlugged
    ? Math.round(
        interpolate(frame, [546, 740], [18, 31], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      )
    : 18;

  return (
    <TechnicalCableStage
      durationInFrames={sc.durationInFrames}
      subtitles={CABLE_SUBTITLES.scene1Comparativa}
      transitionIn="zoom"
      sectionTag="01 · COMPARATIVA EXTERIOR"
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <CableSvgDefs prefix="s1" />
        <TechnicalGridBackdrop prefix="s1" />

        <line
          x1={540}
          y1={610}
          x2={540}
          y2={1660}
          stroke="rgba(148, 163, 184, 0.22)"
          strokeWidth={2}
          strokeDasharray="10 10"
        />

        {/* Dos cables USB-C blancos idénticos por fuera */}
        {[
          {
            x: 280,
            title: "ORIGINAL",
            status: origPlugged ? "Carga rápida" : "USB-C · 1m",
            watts: origPlugged ? "65W" : "--",
            pct: origPct,
            accent: CABLE_PALETTE.mintBright,
            plugged: origPlugged,
          },
          {
            x: 800,
            title: "GENÉRICO",
            status: genPlugged ? "Lento" : "USB-C · 1m",
            watts: genPlugged ? "10W" : "--",
            pct: genPct,
            accent: CABLE_PALETTE.heatRed,
            plugged: genPlugged,
          },
        ].map((item, idx) => (
          <g key={idx} transform={`translate(${item.x}, 0)`} fontFamily={BLUEPRINT_FONTS.sans}>
            {/* Carcasa USB-C exterior idéntica */}
            <rect x={-32} y={760} width={64} height={58} rx={10} fill="url(#s1-metal)" stroke="#475569" strokeWidth={3} />
            <rect x={-46} y={818} width={92} height={135} rx={18} fill="#F1F5F9" stroke="#94A3B8" strokeWidth={3} />
            <rect x={-26} y={953} width={52} height={42} rx={8} fill="#E2E8F0" />
            {/* Cable blanco bajando */}
            <rect x={-16} y={995} width={32} height={225} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={2} />

            {/* Pulso de energía viajando por el cable cuando está enchufado */}
            {item.plugged ? (
              <circle
                cx={0}
                cy={1210 - ((frame * (idx === 0 ? 11 : 3.5)) % 220)}
                r={10}
                fill={item.accent}
                filter={idx === 0 ? "url(#s1-glow-cyan)" : "url(#s1-glow-red)"}
              />
            ) : null}

            {/* Tarjeta de telemetría de batería */}
            <rect
              x={-185}
              y={1255}
              width={370}
              height={265}
              rx={24}
              fill="rgba(15, 23, 42, 0.92)"
              stroke={item.plugged ? item.accent : "#334155"}
              strokeWidth={2.5}
            />
            <text x={0} y={1310} textAnchor="middle" fill={CABLE_PALETTE.textSecondary} fontSize={26} fontWeight={800}>
              {item.title}
            </text>
            <text x={0} y={1395} textAnchor="middle" fill={item.plugged ? item.accent : CABLE_PALETTE.textPrimary} fontSize={78} fontWeight={900}>
              {item.pct}%
            </text>

            {/* Barra de progreso de batería */}
            <rect x={-140} y={1422} width={280} height={24} rx={12} fill="#1E293B" />
            <rect x={-140} y={1422} width={(280 * item.pct) / 100} height={24} rx={12} fill={item.plugged ? item.accent : "#64748B"} />

            <text x={0} y={1492} textAnchor="middle" fill={item.plugged ? item.accent : CABLE_PALETTE.textSecondary} fontSize={30} fontWeight={800}>
              {item.status} · {item.watts}
            </text>
          </g>
        ))}
      </svg>
    </TechnicalCableStage>
  );
};

/* ============================================================================
 * ESCENA 2 (Párrafo 2): Corte transversal del cable original mostrando haces
 * de cobre gruesos y limpios ("Menor resistencia").
 * ========================================================================== */
export const Scene2CalibreCobre: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = CABLE_SCENES.scene2CalibreCobre;

  const zoom = interpolate(frame, [0, 380], [1, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <TechnicalCableStage
      durationInFrames={sc.durationInFrames}
      subtitles={CABLE_SUBTITLES.scene2CalibreCobre}
      transitionIn="zoom"
      sectionTag="02 · CALIBRE DE COBRE (20 AWG)"
      badge={{
        text: "Menor resistencia",
        sublabel: "Hilos de cobre puro · alta sección",
        accentColor: CABLE_PALETTE.mintBright,
        appearAtFrame: 295,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <CableSvgDefs prefix="s2" />
        <TechnicalGridBackdrop prefix="s2" />

        <g transform={`translate(540, 1045) scale(${zoom}) translate(-540, -1045)`}>
          <CableCrossSection
            x={540}
            y={1045}
            scale={1.58}
            variant="original"
            prefix="s2"
            flowPhase={frame * 0.025}
          />
        </g>

        {/* Cotas técnicas limpias */}
        <g fontFamily={BLUEPRINT_FONTS.sans} fontWeight={800}>
          <line x1={270} y1={855} x2={445} y2={955} stroke={CABLE_PALETTE.copperCore} strokeWidth={2.5} />
          <circle cx={445} cy={955} r={7} fill={CABLE_PALETTE.copperBright} />
          <rect x={78} y={815} width={230} height={68} rx={14} fill={CABLE_PALETTE.bgCard} stroke={CABLE_PALETTE.copperCore} strokeWidth={2} />
          <text x={193} y={858} textAnchor="middle" fill={CABLE_PALETTE.copperBright} fontSize={28}>
            COBRE GRUESO
          </text>

          <line x1={825} y1={1245} x2={690} y2={1165} stroke={CABLE_PALETTE.cyan} strokeWidth={2.5} />
          <circle cx={690} cy={1165} r={7} fill={CABLE_PALETTE.cyanBright} />
          <rect x={765} y={1225} width={245} height={68} rx={14} fill={CABLE_PALETTE.bgCard} stroke={CABLE_PALETTE.cyan} strokeWidth={2} />
          <text x={887} y={1268} textAnchor="middle" fill={CABLE_PALETTE.cyanBright} fontSize={26}>
            LÍNEAS VBUS / GND
          </text>
        </g>
      </svg>
    </TechnicalCableStage>
  );
};

/* ============================================================================
 * ESCENA 3 (Párrafo 3): Corte transversal del cable barato con filamentos
 * finos y etiqueta "Cu / CCA (mayor resistencia)".
 * ========================================================================== */
export const Scene3CableBaratoCCA: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = CABLE_SCENES.scene3CableBaratoCCA;

  return (
    <TechnicalCableStage
      durationInFrames={sc.durationInFrames}
      subtitles={CABLE_SUBTITLES.scene3CableBaratoCCA}
      transitionIn="slideLeft"
      sectionTag="03 · CONDUCTOR GENÉRICO"
      badge={{
        text: "Cu / CCA (mayor resistencia)",
        sublabel: "Aluminio recubierto · sección reducida",
        accentColor: CABLE_PALETTE.heatRed,
        appearAtFrame: 225,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <CableSvgDefs prefix="s3" />
        <TechnicalGridBackdrop prefix="s3" />

        <CableCrossSection
          x={540}
          y={1045}
          scale={1.58}
          variant="generic"
          prefix="s3"
          flowPhase={frame * 0.03}
        />

        {/* Cotas técnicas señalando núcleo de aluminio y espacio vacío */}
        <g fontFamily={BLUEPRINT_FONTS.sans} fontWeight={800}>
          <line x1={265} y1={855} x2={455} y2={995} stroke={CABLE_PALETTE.heatRed} strokeWidth={2.5} />
          <circle cx={455} cy={995} r={7} fill={CABLE_PALETTE.heatRed} />
          <rect x={68} y={815} width={250} height={68} rx={14} fill={CABLE_PALETTE.bgCard} stroke={CABLE_PALETTE.heatRed} strokeWidth={2} />
          <text x={193} y={858} textAnchor="middle" fill="#FCA5A5" fontSize={26}>
            HILOS MUY FINOS
          </text>

          <line x1={815} y1={855} x2={628} y2={995} stroke={CABLE_PALETTE.copperCore} strokeWidth={2.5} />
          <circle cx={628} cy={995} r={7} fill={CABLE_PALETTE.copperBright} />
          <rect x={745} y={815} width={275} height={68} rx={14} fill={CABLE_PALETTE.bgCard} stroke={CABLE_PALETTE.copperCore} strokeWidth={2} />
          <text x={882} y={858} textAnchor="middle" fill={CABLE_PALETTE.copperBright} fontSize={25}>
            NÚCLEO ALUMINIO
          </text>
        </g>
      </svg>
    </TechnicalCableStage>
  );
};

/* ============================================================================
 * ESCENA 4 (Párrafo 4): Diagrama térmico: el cable fino se calienta en los
 * bordes con ondas rojas ("Pérdida por calor").
 * ========================================================================== */
export const Scene4PerdidaCalor: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = CABLE_SCENES.scene4PerdidaCalor;

  const heatLevel = interpolate(frame, [45, 290], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tempC = Math.round(24 + heatLevel * 29);

  return (
    <TechnicalCableStage
      durationInFrames={sc.durationInFrames}
      subtitles={CABLE_SUBTITLES.scene4PerdidaCalor}
      transitionIn="zoom"
      sectionTag="04 · EFECTO JOULE · DISIPACIÓN"
      badge={{
        text: "Pérdida por calor",
        sublabel: `Temperatura del conductor: ${tempC}°C`,
        accentColor: CABLE_PALETTE.heatRed,
        appearAtFrame: 210,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <CableSvgDefs prefix="s4" />
        <TechnicalGridBackdrop prefix="s4" />

        {/* Halo térmico rojo creciendo alrededor del tramo fino */}
        <ellipse cx={540} cy={1040} rx={420} ry={250} fill="url(#s4-heat-glow)" opacity={heatLevel} />

        {/* Tramo longitudinal de cable con cuello fino en el centro */}
        <g transform="translate(0, 1040)">
          {/* Funda exterior izquierda/derecha */}
          <rect x={40} y={-85} width={1000} height={170} rx={24} fill="rgba(30, 41, 59, 0.78)" stroke="#475569" strokeWidth={3} />

          {/* Conductor fino brillando al rojo vivo por alta resistencia */}
          <rect
            x={90}
            y={-22}
            width={900}
            height={44}
            rx={16}
            fill={heatLevel > 0.5 ? CABLE_PALETTE.heatRed : CABLE_PALETTE.copperCore}
            filter="url(#s4-glow-red)"
          />

          {/* Partículas de corriente chocando / atascándose en el conductor fino */}
          {Array.from({ length: 10 }, (_, i) => {
            const px = 110 + ((i * 92 + frame * 5) % 860);
            const jitter = Math.sin(frame * 0.4 + i * 2) * 8;
            return (
              <circle
                key={i}
                cx={px}
                cy={jitter}
                r={8}
                fill={CABLE_PALETTE.copperBright}
              />
            );
          })}

          {/* Ondas rojas de calor escapando hacia arriba y abajo */}
          {[-280, -140, 0, 140, 280].map((ox, idx) => {
            const waveRise = ((frame * 2.4 + idx * 18) % 95);
            const op = Math.max(0, 1 - waveRise / 95) * heatLevel;
            return (
              <g key={idx} transform={`translate(${540 + ox}, 0)`} opacity={op}>
                <path
                  d={`M -16 ${-95 - waveRise} Q 0 ${-115 - waveRise} 16 ${-95 - waveRise}`}
                  fill="none"
                  stroke={CABLE_PALETTE.heatRed}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                <path
                  d={`M -16 ${95 + waveRise} Q 0 ${115 + waveRise} 16 ${95 + waveRise}`}
                  fill="none"
                  stroke={CABLE_PALETTE.heatOrange}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </g>

        {/* Indicador de pérdida de energía */}
        <g transform="translate(540, 745)" fontFamily={BLUEPRINT_FONTS.sans} fontWeight={900}>
          <text x={-290} y={0} textAnchor="middle" fill={CABLE_PALETTE.cyanBright} fontSize={40}>
            ENTRADA 100%
          </text>
          <text x={0} y={0} textAnchor="middle" fill={CABLE_PALETTE.heatRed} fontSize={36}>
            → CALOR 🔥 →
          </text>
          <text x={290} y={0} textAnchor="middle" fill={CABLE_PALETTE.copperCore} fontSize={40}>
            LLEGA MENOS
          </text>
        </g>
      </svg>
    </TechnicalCableStage>
  );
};

/* ============================================================================
 * ESCENA 5 (Párrafo 5): Zoom al interior del conector USB-C destacando el
 * micro-chip de protocolo ("Negociación W / V").
 * ========================================================================== */
export const Scene5ChipNegociacion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = CABLE_SCENES.scene5ChipNegociacion;

  const chipGlow = frame >= 165;
  const chipPop = chipGlow
    ? spring({ frame: frame - 165, fps, config: { damping: 14, stiffness: 220 } })
    : 0;

  return (
    <TechnicalCableStage
      durationInFrames={sc.durationInFrames}
      subtitles={CABLE_SUBTITLES.scene5ChipNegociacion}
      transitionIn="zoom"
      sectionTag="05 · PROTOCOLO E-MARKER / USB-PD"
      badge={{
        text: "Negociación W / V",
        sublabel: "Handshake digital · 20V × 3.25A = 65W",
        accentColor: CABLE_PALETTE.cyan,
        appearAtFrame: 270,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <CableSvgDefs prefix="s5" />
        <TechnicalGridBackdrop prefix="s5" />

        <circle cx={540} cy={1040} r={430} fill="url(#s5-cyan-glow)" opacity={chipGlow ? 0.95 : 0.35} />

        {/* Corte longitudinal de conector USB-C con PCB verde petróleo interna */}
        <g transform="translate(540, 1040)">
          {/* Punta metálica USB-C izquierda */}
          <rect x={-430} y={-88} width={160} height={176} rx={22} fill="url(#s5-metal)" stroke="#64748B" strokeWidth={4} />
          {/* Cuerpo translúcido del conector */}
          <rect x={-270} y={-145} width={540} height={290} rx={36} fill="rgba(30, 41, 59, 0.85)" stroke={CABLE_PALETTE.cyan} strokeWidth={3.5} />
          {/* Salida del cable derecha */}
          <rect x={270} y={-56} width={190} height={112} rx={16} fill="url(#s5-jacket)" />

          {/* Placa PCB interna */}
          <rect x={-220} y={-95} width={440} height={190} rx={16} fill="#064E3B" stroke={CABLE_PALETTE.mint} strokeWidth={3} />

          {/* Pistas doradas de circuito */}
          {[-56, -20, 20, 56].map((py, pi) => (
            <line key={pi} x1={-215} y1={py} x2={215} y2={py} stroke={CABLE_PALETTE.copperCore} strokeWidth={5} opacity={0.75} />
          ))}

          {/* Micro-chip E-Marker central iluminándose */}
          <g transform={`scale(${chipGlow ? interpolate(chipPop, [0, 1], [0.88, 1.06]) : 1})`}>
            <rect
              x={-88}
              y={-68}
              width={176}
              height={136}
              rx={16}
              fill="#0F172A"
              stroke={chipGlow ? CABLE_PALETTE.cyanBright : "#64748B"}
              strokeWidth={4.5}
              filter={chipGlow ? "url(#s5-glow-cyan)" : undefined}
            />
            <text x={0} y={-6} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={26} fontWeight={900} fill={CABLE_PALETTE.cyanBright}>
              E-MARKER
            </text>
            <text x={0} y={32} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={22} fontWeight={800} fill={CABLE_PALETTE.mintBright}>
              USB-PD 3.1
            </text>
          </g>

          {/* Paquetes de datos viajando bidireccionalmente */}
          {chipGlow ? (
            <g>
              <circle cx={-120 - ((frame * 5) % 240)} cy={-20} r={9} fill={CABLE_PALETTE.cyanBright} filter="url(#s5-glow-cyan)" />
              <circle cx={120 + ((frame * 5) % 240)} cy={20} r={9} fill={CABLE_PALETTE.mintBright} filter="url(#s5-glow-cyan)" />
            </g>
          ) : null}
        </g>

        {/* Telemetría de voltaje/amperaje negociado */}
        <g transform="translate(540, 745)" fontFamily={BLUEPRINT_FONTS.sans} fontWeight={900}>
          <rect x={-320} y={-44} width={640} height={88} rx={20} fill={CABLE_PALETTE.bgCard} stroke={CABLE_PALETTE.cyan} strokeWidth={2.5} />
          <text x={0} y={12} textAnchor="middle" fill={CABLE_PALETTE.textPrimary} fontSize={36}>
            20V · 3.25A · <tspan fill={CABLE_PALETTE.mintBright}>AUTORIZADO ✓</tspan>
          </text>
        </g>
      </svg>
    </TechnicalCableStage>
  );
};

/* ============================================================================
 * ESCENA 6 (Párrafo 6): Gráfico de potencia cayendo de un pico alto a una
 * meseta baja ("Modo seguro / lento").
 * ========================================================================== */
export const Scene6ModoSeguroLento: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = CABLE_SCENES.scene6ModoSeguroLento;

  const dropProgress = interpolate(frame, [175, 265], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const currentW = Math.round(interpolate(dropProgress, [0, 1], [65, 10]));

  return (
    <TechnicalCableStage
      durationInFrames={sc.durationInFrames}
      subtitles={CABLE_SUBTITLES.scene6ModoSeguroLento}
      transitionIn="slideLeft"
      sectionTag="06 · FALLBACK DE SEGURIDAD"
      badge={{
        text: "Modo seguro / lento",
        sublabel: "Sin chip E-Marker → caída automática a 5V · 2A",
        accentColor: CABLE_PALETTE.heatRed,
        appearAtFrame: 225,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <CableSvgDefs prefix="s6" />
        <TechnicalGridBackdrop prefix="s6" />

        {/* Tarjeta del gráfico de potencia (Watts vs Tiempo) */}
        <g transform="translate(90, 740)">
          <rect
            x={0}
            y={0}
            width={900}
            height={680}
            rx={32}
            fill="rgba(15, 23, 42, 0.92)"
            stroke={dropProgress > 0.5 ? CABLE_PALETTE.heatRed : "#334155"}
            strokeWidth={3}
          />

          {/* Ejes y líneas de referencia */}
          <line x1={110} y1={120} x2={830} y2={120} stroke="#334155" strokeWidth={2} strokeDasharray="8 8" />
          <line x1={110} y1={340} x2={830} y2={340} stroke="#334155" strokeWidth={2} strokeDasharray="8 8" />
          <line x1={110} y1={520} x2={830} y2={520} stroke="#475569" strokeWidth={3} />
          <line x1={110} y1={95} x2={110} y2={560} stroke="#475569" strokeWidth={3} />

          <g fontFamily={BLUEPRINT_FONTS.sans} fontSize={26} fontWeight={800} fill={CABLE_PALETTE.textSecondary}>
            <text x={92} y={128} textAnchor="end">65W</text>
            <text x={92} y={348} textAnchor="end">30W</text>
            <text x={92} y={528} textAnchor="end">10W</text>
          </g>

          {/* Curva de potencia cayendo de 65W a meseta de 10W */}
          <path
            d={`M 110 140 L 340 140 L ${340 + 130 * dropProgress} ${140 + 370 * dropProgress} L ${340 + 130 * dropProgress + 340 * dropProgress} ${140 + 370 * dropProgress}`}
            fill="none"
            stroke={dropProgress > 0.4 ? CABLE_PALETTE.heatRed : CABLE_PALETTE.mintBright}
            strokeWidth={12}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={dropProgress > 0.4 ? "url(#s6-glow-red)" : "url(#s6-glow-cyan)"}
          />

          {/* Lectura en vivo arriba a la derecha */}
          <rect x={570} y={42} width={275} height={115} rx={20} fill="#0B1220" stroke={dropProgress > 0.4 ? CABLE_PALETTE.heatRed : CABLE_PALETTE.mint} strokeWidth={2.5} />
          <text x={707} y={84} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={24} fontWeight={800} fill={CABLE_PALETTE.textSecondary}>
            POTENCIA REAL
          </text>
          <text x={707} y={138} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={54} fontWeight={900} fill={dropProgress > 0.4 ? CABLE_PALETTE.heatRed : CABLE_PALETTE.mintBright}>
            {currentW} W
          </text>
        </g>
      </svg>
    </TechnicalCableStage>
  );
};

/* ============================================================================
 * ESCENA 7 (Párrafo 7): Vista de blindaje y malla metálica protegiendo la
 * señal frente a interferencias y caídas de tensión en tramos largos.
 * ========================================================================== */
export const Scene7BlindajeInterno: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = CABLE_SCENES.scene7BlindajeInterno;

  return (
    <TechnicalCableStage
      durationInFrames={sc.durationInFrames}
      subtitles={CABLE_SUBTITLES.scene7BlindajeInterno}
      transitionIn="zoomOut"
      sectionTag="07 · BLINDAJE EMI Y MALLA METÁLICA"
      badge={{
        text: "Blindaje anti-interferencias",
        sublabel: "Malla trenzada + lámina de aluminio",
        accentColor: CABLE_PALETTE.cyan,
        appearAtFrame: 95,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <CableSvgDefs prefix="s7" />
        <TechnicalGridBackdrop prefix="s7" />

        {/* Cable longitudinal con capas peladas en escalón */}
        <g transform="translate(0, 1055)">
          {/* Capa 1: Funda exterior izquierda */}
          <rect x={40} y={-125} width={250} height={250} rx={20} fill="url(#s7-jacket)" stroke="#64748B" strokeWidth={3} />

          {/* Capa 2: Malla metálica trenzada (blindaje) */}
          <rect x={285} y={-102} width={450} height={204} rx={14} fill="#1E293B" stroke={CABLE_PALETTE.cyanBright} strokeWidth={4} />
          {Array.from({ length: 14 }, (_, i) => (
            <g key={i} opacity={0.65}>
              <line x1={300 + i * 32} y1={-98} x2={332 + i * 32} y2={98} stroke="#CBD5E1" strokeWidth={3} />
              <line x1={332 + i * 32} y1={-98} x2={300 + i * 32} y2={98} stroke="#94A3B8" strokeWidth={3} />
            </g>
          ))}

          {/* Capa 3: Conductores internos protegidos saliendo limpios a la derecha */}
          <rect x={735} y={-62} width={305} height={36} rx={12} fill="url(#s7-copper)" />
          <rect x={735} y={-12} width={305} height={24} rx={10} fill={CABLE_PALETTE.cyan} />
          <rect x={735} y={26} width={305} height={36} rx={12} fill="url(#s7-copper)" />

          {/* Señal estable viajando sin caída */}
          <circle cx={755 + ((frame * 8) % 265)} cy={0} r={10} fill={CABLE_PALETTE.mintBright} filter="url(#s7-glow-cyan)" />

          {/* Ondas externas de interferencia (EMI) rebotando contra el blindaje */}
          {[370, 510, 650].map((ex, idx) => {
            const bounce = Math.sin(frame * 0.22 + idx) * 18;
            return (
              <g key={idx}>
                <path
                  d={`M ${ex - 35} ${-260 + bounce} Q ${ex} ${-195 + bounce} ${ex + 35} ${-260 + bounce}`}
                  fill="none"
                  stroke={CABLE_PALETTE.heatOrange}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                <text x={ex} y={-278 + bounce} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={24} fontWeight={900} fill={CABLE_PALETTE.heatOrange}>
                  EMI ✕
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </TechnicalCableStage>
  );
};

/* ============================================================================
 * ESCENA 8 (Párrafo 8 — SIN OUTRO CTA): Cierre técnico limpio con el resumen
 * "Calibre + Chip + Blindaje" y corte seco.
 * ========================================================================== */
export const Scene8CierreFisica: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = CABLE_SCENES.scene8CierreFisica;

  const pillars = [
    { num: "01", title: "CALIBRE", desc: "Cobre grueso · menor resistencia", color: CABLE_PALETTE.copperCore, at: 18 },
    { num: "02", title: "CHIP", desc: "E-Marker / USB-PD · negociación segura", color: CABLE_PALETTE.cyan, at: 58 },
    { num: "03", title: "BLINDAJE", desc: "Malla metálica · sin caídas de tensión", color: CABLE_PALETTE.mintBright, at: 98 },
  ];

  return (
    <TechnicalCableStage
      durationInFrames={sc.durationInFrames}
      subtitles={CABLE_SUBTITLES.scene8CierreFisica}
      transitionIn="zoomOut"
      sectionTag="08 · RESUMEN TÉCNICO"
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <CableSvgDefs prefix="s8" />
        <TechnicalGridBackdrop prefix="s8" />

        <circle cx={540} cy={1120} r={460} fill="url(#s8-cyan-glow)" opacity={0.45} />

        {/* Tres bloques limpios: Calibre + Chip + Blindaje */}
        {pillars.map((p, idx) => {
          const y = 760 + idx * 255;
          const enter =
            frame >= p.at
              ? spring({ frame: frame - p.at, fps, config: { damping: 14, stiffness: 230 } })
              : 0;
          return (
            <g
              key={p.num}
              transform={`translate(540, ${y + interpolate(enter, [0, 1], [35, 0])}) scale(${interpolate(enter, [0, 1], [0.92, 1])})`}
              opacity={enter}
              fontFamily={BLUEPRINT_FONTS.sans}
            >
              <rect
                x={-410}
                y={-95}
                width={820}
                height={190}
                rx={28}
                fill={CABLE_PALETTE.bgCard}
                stroke={p.color}
                strokeWidth={3}
              />
              <text x={-350} y={20} fill={p.color} fontSize={54} fontWeight={900}>
                {p.num}
              </text>
              <text x={-230} y={-10} fill={CABLE_PALETTE.textPrimary} fontSize={48} fontWeight={900}>
                {p.title}
              </text>
              <text x={-230} y={44} fill={CABLE_PALETTE.textSecondary} fontSize={30} fontWeight={700}>
                {p.desc}
              </text>
            </g>
          );
        })}

        {/* Línea final editorial */}
        <g transform="translate(540, 1560)" fontFamily={BLUEPRINT_FONTS.sans}>
          <text x={0} y={0} textAnchor="middle" fill={CABLE_PALETTE.cyanBright} fontSize={36} fontWeight={900} letterSpacing="0.08em">
            CALIBRE  +  CHIP  +  BLINDAJE
          </text>
        </g>
      </svg>
    </TechnicalCableStage>
  );
};
