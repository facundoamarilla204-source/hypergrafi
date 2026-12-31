import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  PAPEL_PALETTE,
  PapelStage,
  PapelSvgDefs,
  PaperStickman,
  StudyDeskBackdrop,
} from "../components/PapelStage";
import { PAPEL_SCENES, PAPEL_SUBTITLES } from "../script";

/* ============================================================================
 * ESCENA 1 (Párrafo 1): Escritorio en perspectiva con stickman doblando hoja A4;
 * en el doblez 6 la hoja se resiste y aparece cartel rojo "¡NO DA MÁS!" (470f).
 * ========================================================================== */
export const Scene1HookHojaA4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = PAPEL_SCENES.scene1HookHojaA4;

  const foldStep =
    frame < 125 ? 0 : frame < 200 ? 1 : frame < 260 ? 2 : frame < 320 ? 4 : 6;
  const isStuck = frame >= 446;

  const stampPop =
    frame >= 468
      ? spring({
          frame: frame - 468,
          fps,
          config: { damping: 9, stiffness: 270, mass: 0.6 },
        })
      : 0;

  // Ancho de la hoja disminuye y el grosor aumenta con cada doblez
  const sheetWidth = interpolate(foldStep, [0, 6], [520, 210]);
  const layerCount = foldStep === 0 ? 1 : Math.min(7, foldStep + 1);

  return (
    <PapelStage
      durationInFrames={sc.durationInFrames}
      subtitles={PAPEL_SUBTITLES.scene1HookHojaA4}
      transitionIn="zoom"
      alertPulse={isStuck}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PapelSvgDefs prefix="pap" />
        <StudyDeskBackdrop prefix="pap" showLamp />

        <PaperStickman
          x={530}
          y={1045}
          scale={1.38}
          mood={isStuck ? "strain" : "folding"}
          leaning={isStuck ? 8 : 0}
          frame={frame}
        />

        {/* Hoja A4 sobre el escritorio que se va achicando y engrosando */}
        <g transform="translate(540, 1415)">
          {Array.from({ length: layerCount }, (_, i) => (
            <rect
              key={i}
              x={-sheetWidth / 2}
              y={-18 - i * 13}
              width={sheetWidth}
              height={26}
              rx={10}
              fill={i % 2 === 0 ? PAPEL_PALETTE.paperWhite : "#E2E8F0"}
              stroke={PAPEL_PALETTE.ink}
              strokeWidth={7}
            />
          ))}
        </g>

        {/* Contador de dobleces arriba a la izquierda */}
        <g transform="translate(215, 795)">
          <rect x={-115} y={-54} width={230} height={108} rx={26} fill="#1E293B" stroke={PAPEL_PALETTE.ink} strokeWidth={9} />
          <text x={0} y={-12} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={24} fontWeight={800} fill={PAPEL_PALETTE.cyanBright}>
            DOBLEZ
          </text>
          <text x={0} y={36} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={54} fontWeight={900} fill={isStuck ? PAPEL_PALETTE.alertRed : PAPEL_PALETTE.yellow}>
            {foldStep} / 7
          </text>
        </g>

        {/* Cartel rojo "¡NO DA MÁS!" */}
        {frame >= 468 ? (
          <g
            transform={`translate(540, 825) rotate(-7) scale(${interpolate(stampPop, [0, 1], [2.1, 1])})`}
            opacity={stampPop}
          >
            <rect
              x={-290}
              y={-78}
              width={580}
              height={156}
              rx={28}
              fill={PAPEL_PALETTE.alertRed}
              stroke={PAPEL_PALETTE.ink}
              strokeWidth={13}
            />
            <text
              x={0}
              y={26}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={76}
              fontWeight={900}
              fill={PAPEL_PALETTE.white}
              letterSpacing="0.04em"
            >
              ¡NO DA MÁS!
            </text>
          </g>
        ) : null}
      </svg>
    </PapelStage>
  );
};

/* ============================================================================
 * ESCENA 2 (Párrafo 2): Comparación visual rápida: suma plana tachada
 * ("+1 +1") vs. multiplicación exponencial ("×2" iluminado en cian #38BDF8).
 * ========================================================================== */
export const Scene2ExponencialX2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = PAPEL_SCENES.scene2ExponencialX2;

  const crossPop =
    frame >= 225
      ? spring({ frame: frame - 225, fps, config: { damping: 11, stiffness: 260 } })
      : 0;
  const x2Pop =
    frame >= 305
      ? spring({ frame: frame - 305, fps, config: { damping: 9, stiffness: 240 } })
      : 0;

  return (
    <PapelStage
      durationInFrames={sc.durationInFrames}
      subtitles={PAPEL_SUBTITLES.scene2ExponencialX2}
      transitionIn="slideLeft"
      badge={{
        text: "CRECIMIENTO EXPONENCIAL",
        accentColor: PAPEL_PALETTE.cyan,
        textColor: PAPEL_PALETTE.ink,
        appearAtFrame: 72,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PapelSvgDefs prefix="pap" />
        <rect x={0} y={0} width={1080} height={1920} fill="#0A1124" />
        <circle cx={540} cy={1210} r={430} fill="url(#pap-cyan-glow)" opacity={frame >= 305 ? 0.9 : 0.25} />

        {/* Tarjeta superior: Suma plana "+1 +1" tachada */}
        <g transform="translate(540, 795)">
          <rect
            x={-360}
            y={-125}
            width={720}
            height={250}
            rx={36}
            fill="#1E293B"
            stroke={PAPEL_PALETTE.ink}
            strokeWidth={12}
            opacity={frame >= 225 ? 0.65 : 1}
          />
          <text
            x={0}
            y={-42}
            textAnchor="middle"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={34}
            fontWeight={800}
            fill="#94A3B8"
          >
            NO SUMA HOJAS
          </text>
          <text
            x={0}
            y={58}
            textAnchor="middle"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={106}
            fontWeight={900}
            fill={PAPEL_PALETTE.white}
          >
            +1   +1   +1
          </text>

          {/* Cruz roja gigante tachando la suma */}
          {frame >= 225 ? (
            <g transform={`scale(${crossPop})`} stroke={PAPEL_PALETTE.alertRed} strokeWidth={24} strokeLinecap="round">
              <line x1={-240} y1={-85} x2={240} y2={95} />
              <line x1={240} y1={-85} x2={-240} y2={95} />
            </g>
          ) : null}
        </g>

        {/* Tarjeta inferior: Multiplicación exponencial "×2" brillando en cian */}
        <g
          transform={`translate(540, 1215) scale(${frame >= 305 ? interpolate(x2Pop, [0, 1], [0.65, 1.06]) : 0.9})`}
          opacity={frame >= 290 ? 1 : 0.3}
        >
          <rect
            x={-360}
            y={-165}
            width={720}
            height={330}
            rx={42}
            fill={frame >= 305 ? PAPEL_PALETTE.cyan : "#1E293B"}
            stroke={PAPEL_PALETTE.ink}
            strokeWidth={14}
            filter={frame >= 305 ? "url(#pap-soft-glow)" : undefined}
          />
          <text
            x={0}
            y={-65}
            textAnchor="middle"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={38}
            fontWeight={900}
            fill={frame >= 305 ? PAPEL_PALETTE.ink : "#94A3B8"}
          >
            MULTIPLICA CADA VEZ
          </text>
          <text
            x={0}
            y={102}
            textAnchor="middle"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={196}
            fontWeight={900}
            fill={frame >= 305 ? PAPEL_PALETTE.ink : PAPEL_PALETTE.cyan}
          >
            ×2
          </text>
        </g>
      </svg>
    </PapelStage>
  );
};

/* ============================================================================
 * ESCENA 3 (Párrafo 3): Contador escalonado (1 → 2 → 4 → 8 → 16 → 32 → 64 →
 * 128 capas) con una pila de hojas creciendo verticalmente hasta chocar contra
 * el techo del cuadro.
 * ========================================================================== */
const STEPS_128 = [
  { val: 1, at: 0, h: 18 },
  { val: 2, at: 48, h: 36 },
  { val: 4, at: 79, h: 72 },
  { val: 8, at: 125, h: 130 },
  { val: 16, at: 163, h: 230 },
  { val: 32, at: 214, h: 390 },
  { val: 64, at: 294, h: 650 },
  { val: 128, at: 370, h: 1080 },
];

export const Scene3Contador128: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = PAPEL_SCENES.scene3Contador128;

  let currentIdx = 0;
  for (let i = 0; i < STEPS_128.length; i++) {
    if (frame >= STEPS_128[i].at) currentIdx = i;
  }
  const step = STEPS_128[currentIdx];
  const pop = spring({
    frame: Math.max(0, frame - step.at),
    fps,
    config: { damping: 11, stiffness: 280, mass: 0.55 },
  });

  const prevH = currentIdx > 0 ? STEPS_128[currentIdx - 1].h : 12;
  const stackH = interpolate(pop, [0, 1], [prevH, step.h]);
  const hitCeiling = currentIdx === STEPS_128.length - 1;
  const layersToDraw = Math.min(28, Math.max(2, Math.floor(stackH / 28)));

  return (
    <PapelStage
      durationInFrames={sc.durationInFrames}
      subtitles={PAPEL_SUBTITLES.scene3Contador128}
      transitionIn="zoom"
      alertPulse={hitCeiling}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PapelSvgDefs prefix="pap" />
        <rect x={0} y={0} width={1080} height={1920} fill="#0B1224" />

        {/* Piso / base de la pila */}
        <rect x={0} y={1620} width={1080} height={300} fill="#1E293B" stroke={PAPEL_PALETTE.ink} strokeWidth={11} />

        {/* Pila de hojas creciendo verticalmente hasta chocar arriba */}
        <g transform="translate(540, 1620)">
          <rect
            x={-220}
            y={-stackH}
            width={440}
            height={stackH}
            rx={18}
            fill={PAPEL_PALETTE.paperWhite}
            stroke={PAPEL_PALETTE.ink}
            strokeWidth={12}
          />
          {/* Líneas horizontales de capas apiladas */}
          {Array.from({ length: layersToDraw }, (_, i) => {
            const ly = -((stackH * (i + 1)) / (layersToDraw + 1));
            return (
              <line
                key={i}
                x1={-210}
                y1={ly}
                x2={210}
                y2={ly}
                stroke={i % 2 === 0 ? "#94A3B8" : "#CBD5E1"}
                strokeWidth={5}
              />
            );
          })}

          {/* Grietas de impacto al chocar contra el techo en 128 capas */}
          {hitCeiling ? (
            <g transform={`translate(0, ${-stackH})`} stroke={PAPEL_PALETTE.yellow} strokeWidth={10} strokeLinecap="round">
              <line x1={-190} y1={-10} x2={-260} y2={-65} />
              <line x1={0} y1={-18} x2={-18} y2={-92} />
              <line x1={190} y1={-10} x2={260} y2={-65} />
            </g>
          ) : null}
        </g>

        {/* Gran contador escalonado */}
        <g transform={`translate(540, 1465) scale(${interpolate(pop, [0, 1], [1.28, 1])})`}>
          <rect
            x={-330}
            y={-86}
            width={660}
            height={172}
            rx={36}
            fill={hitCeiling ? PAPEL_PALETTE.alertRed : PAPEL_PALETTE.yellow}
            stroke={PAPEL_PALETTE.ink}
            strokeWidth={12}
          />
          <text
            x={0}
            y={28}
            textAnchor="middle"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={86}
            fontWeight={900}
            fill={hitCeiling ? PAPEL_PALETTE.white : PAPEL_PALETTE.ink}
          >
            {step.val} {step.val === 1 ? "CAPA" : "CAPAS"}
          </text>
        </g>

        {/* Barra inferior de secuencia 1→2→4→8→16→32→64→128 */}
        <g transform="translate(540, 1735)" fontFamily={BLUEPRINT_FONTS.sans} fontWeight={900}>
          {STEPS_128.map((st, idx) => {
            const x = -435 + idx * 124;
            const active = idx <= currentIdx;
            return (
              <g key={st.val} transform={`translate(${x}, 0)`}>
                <rect
                  x={-52}
                  y={-36}
                  width={104}
                  height={72}
                  rx={16}
                  fill={idx === currentIdx ? PAPEL_PALETTE.cyan : active ? "#334155" : "#0F172A"}
                  stroke={PAPEL_PALETTE.ink}
                  strokeWidth={6}
                />
                <text
                  x={0}
                  y={12}
                  textAnchor="middle"
                  fontSize={34}
                  fill={idx === currentIdx ? PAPEL_PALETTE.ink : active ? PAPEL_PALETTE.white : "#64748B"}
                >
                  {st.val}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </PapelStage>
  );
};

/* ============================================================================
 * ESCENA 4 (Párrafo 4): Zoom lateral al borde del pliegue mostrando cómo las
 * capas externas recorren más distancia y tensan todo el bloque.
 * ========================================================================== */
export const Scene4CurvaturaBorde: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = PAPEL_SCENES.scene4CurvaturaBorde;

  // El radio de curvatura crece progresivamente
  const grow = interpolate(frame, [25, 360], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tensionPulse = 0.65 + 0.35 * Math.sin(frame * 0.25);

  return (
    <PapelStage
      durationInFrames={sc.durationInFrames}
      subtitles={PAPEL_SUBTITLES.scene4CurvaturaBorde}
      transitionIn="zoom"
      badge={{
        text: "RADIO DE CURVATURA ↗",
        accentColor: PAPEL_PALETTE.yellow,
        textColor: PAPEL_PALETTE.ink,
        appearAtFrame: 112,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PapelSvgDefs prefix="pap" />
        <rect x={0} y={0} width={1080} height={1920} fill="#0A1122" />

        {/* Cuadrícula técnica sutil de fondo */}
        {[600, 800, 1000, 1200, 1400].map((gy) => (
          <line key={gy} x1={60} y1={gy} x2={1020} y2={gy} stroke="#38BDF8" strokeWidth={2} opacity={0.12} />
        ))}

        {/* Corte lateral del pliegue en U: capas concéntricas de papel */}
        <g transform="translate(360, 1020)">
          {[0, 1, 2, 3, 4, 5, 6].map((layer) => {
            const r = 45 + layer * (18 + grow * 28);
            const isOuter = layer >= 5;
            const flatLen = Math.max(85, 480 - grow * 270);
            return (
              <path
                key={layer}
                d={`M ${flatLen} ${-r} L 0 ${-r} A ${r} ${r} 0 0 0 0 ${r} L ${flatLen} ${r}`}
                fill="none"
                stroke={isOuter ? PAPEL_PALETTE.coral : PAPEL_PALETTE.paperWhite}
                strokeWidth={18}
                strokeLinecap="round"
              />
            );
          })}

          {/* Contornos negros para look cel-shaded */}
          {[0, 3, 6].map((layer) => {
            const r = 45 + layer * (18 + grow * 28);
            const flatLen = Math.max(85, 480 - grow * 270);
            return (
              <path
                key={`ink-${layer}`}
                d={`M ${flatLen} ${-r} L 0 ${-r} A ${r} ${r} 0 0 0 0 ${r} L ${flatLen} ${r}`}
                fill="none"
                stroke={PAPEL_PALETTE.ink}
                strokeWidth={5}
                strokeLinecap="round"
              />
            );
          })}

          {/* Cota del radio de curvatura */}
          <line x1={0} y1={0} x2={-(45 + 6 * (18 + grow * 28))} y2={0} stroke={PAPEL_PALETTE.yellow} strokeWidth={8} strokeDasharray="12 10" />
          <circle cx={0} cy={0} r={14} fill={PAPEL_PALETTE.yellow} stroke={PAPEL_PALETTE.ink} strokeWidth={5} />

          {/* Etiqueta de tensión en capa externa */}
          <g transform={`translate(-10, ${-(75 + 6 * (18 + grow * 28))})`} opacity={tensionPulse}>
            <rect x={-195} y={-44} width={390} height={74} rx={20} fill={PAPEL_PALETTE.alertRed} stroke={PAPEL_PALETTE.ink} strokeWidth={8} />
            <text x={0} y={6} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={34} fontWeight={900} fill={PAPEL_PALETTE.white}>
              MÁS RECORRIDO = TENSIÓN
            </text>
          </g>
        </g>
      </svg>
    </PapelStage>
  );
};

/* ============================================================================
 * ESCENA 5 (Párrafo 5): Stickman apoyando el cuerpo entero sobre la hoja
 * doblada con medidor de fuerza al rojo ("100%") sin lograr un quiebre limpio.
 * ========================================================================== */
export const Scene5FuerzaAlLimite: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = PAPEL_SCENES.scene5FuerzaAlLimite;

  const forcePct = Math.round(
    interpolate(frame, [25, 195], [22, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const atLimit = forcePct >= 98;

  return (
    <PapelStage
      durationInFrames={sc.durationInFrames}
      subtitles={PAPEL_SUBTITLES.scene5FuerzaAlLimite}
      transitionIn="zoom"
      alertPulse={atLimit}
      badge={{
        text: "BLOQUE RÍGIDO 🧱",
        accentColor: PAPEL_PALETTE.alertRed,
        textColor: PAPEL_PALETTE.white,
        appearAtFrame: 295,
        top: 1560,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PapelSvgDefs prefix="pap" />
        <StudyDeskBackdrop prefix="pap" showLamp />

        {/* Medidor vertical de fuerza a la derecha */}
        <g transform="translate(865, 740)">
          <rect x={-52} y={0} width={104} height={470} rx={30} fill="#1E293B" stroke={PAPEL_PALETTE.ink} strokeWidth={11} />
          <rect
            x={-36}
            y={450 - (430 * forcePct) / 100}
            width={72}
            height={(430 * forcePct) / 100}
            rx={20}
            fill={atLimit ? PAPEL_PALETTE.alertRed : PAPEL_PALETTE.yellow}
          />
          <rect x={-85} y={-86} width={170} height={70} rx={20} fill={atLimit ? PAPEL_PALETTE.alertRed : PAPEL_PALETTE.yellow} stroke={PAPEL_PALETTE.ink} strokeWidth={8} />
          <text
            x={0}
            y={-38}
            textAnchor="middle"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={44}
            fontWeight={900}
            fill={atLimit ? PAPEL_PALETTE.white : PAPEL_PALETTE.ink}
          >
            {forcePct}%
          </text>
        </g>

        {/* Stickman apoyando todo el peso sobre la hoja */}
        <PaperStickman
          x={465}
          y={1040}
          scale={1.42}
          mood="strain"
          leaning={14}
          frame={frame}
        />

        {/* Bloque compacto de papel inmóvil */}
        <g transform="translate(480, 1410)">
          {Array.from({ length: 8 }, (_, i) => (
            <rect
              key={i}
              x={-145}
              y={-18 - i * 15}
              width={290}
              height={26}
              rx={10}
              fill={i % 2 === 0 ? PAPEL_PALETTE.paperWhite : "#CBD5E1"}
              stroke={PAPEL_PALETTE.ink}
              strokeWidth={8}
            />
          ))}
        </g>
      </svg>
    </PapelStage>
  );
};

/* ============================================================================
 * ESCENA 6 (Párrafo 6): Cartel técnico breve "Límite físico, no ley" con
 * íconos de fricción y rigidez.
 * ========================================================================== */
export const Scene6LimiteFisico: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = PAPEL_SCENES.scene6LimiteFisico;

  const crossLaw =
    frame >= 175
      ? spring({ frame: frame - 175, fps, config: { damping: 11, stiffness: 260 } })
      : 0;
  const mainCardPop =
    frame >= 312
      ? spring({ frame: frame - 312, fps, config: { damping: 11, stiffness: 250 } })
      : 0;

  return (
    <PapelStage
      durationInFrames={sc.durationInFrames}
      subtitles={PAPEL_SUBTITLES.scene6LimiteFisico}
      transitionIn="zoomOut"
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PapelSvgDefs prefix="pap" />
        <rect x={0} y={0} width={1080} height={1920} fill="#0A1224" />
        <circle cx={540} cy={1120} r={450} fill="url(#pap-cyan-glow)" opacity={0.45} />

        {/* Tarjeta superior: "Ley matemática absoluta" tachada */}
        <g transform="translate(540, 770)" opacity={frame >= 175 ? 0.6 : 1}>
          <rect x={-370} y={-92} width={740} height={184} rx={32} fill="#1E293B" stroke={PAPEL_PALETTE.ink} strokeWidth={11} />
          <text x={0} y={18} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={48} fontWeight={900} fill="#94A3B8">
            “LEY MATEMÁTICA”
          </text>
          {frame >= 175 ? (
            <g transform={`scale(${crossLaw})`} stroke={PAPEL_PALETTE.alertRed} strokeWidth={20} strokeLinecap="round">
              <line x1={-280} y1={-65} x2={280} y2={65} />
              <line x1={280} y1={-65} x2={-280} y2={65} />
            </g>
          ) : null}
        </g>

        {/* Tarjeta principal: "Límite físico, no ley" + Fricción y Rigidez */}
        <g
          transform={`translate(540, 1210) scale(${frame >= 312 ? interpolate(mainCardPop, [0, 1], [0.6, 1]) : 0.92})`}
          opacity={frame >= 290 ? 1 : 0.3}
        >
          <rect
            x={-410}
            y={-210}
            width={820}
            height={420}
            rx={42}
            fill="#172554"
            stroke={PAPEL_PALETTE.cyan}
            strokeWidth={12}
          />
          <text x={0} y={-92} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={62} fontWeight={900} fill={PAPEL_PALETTE.yellow}>
            Límite físico, no ley
          </text>

          {/* Dos pastillas de factores: Fricción y Rigidez */}
          <g transform="translate(-195, 62)">
            <rect x={-165} y={-88} width={330} height={176} rx={28} fill={PAPEL_PALETTE.coral} stroke={PAPEL_PALETTE.ink} strokeWidth={10} />
            <text x={0} y={-8} textAnchor="middle" fontSize={54}>🔥</text>
            <text x={0} y={56} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={40} fontWeight={900} fill={PAPEL_PALETTE.white}>
              FRICCIÓN
            </text>
          </g>

          <g transform="translate(195, 62)">
            <rect x={-165} y={-88} width={330} height={176} rx={28} fill={PAPEL_PALETTE.cyan} stroke={PAPEL_PALETTE.ink} strokeWidth={10} />
            <text x={0} y={-8} textAnchor="middle" fontSize={54}>🧱</text>
            <text x={0} y={56} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={40} fontWeight={900} fill={PAPEL_PALETTE.ink}>
              RIGIDEZ
            </text>
          </g>
        </g>
      </svg>
    </PapelStage>
  );
};

/* ============================================================================
 * ESCENA 7 (Párrafo 7): Giro cómico: rollo gigante de papel en un galpón con
 * grúas logrando más dobleces ("Excepción: escala extrema").
 * ========================================================================== */
export const Scene7RolloGigante: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = PAPEL_SCENES.scene7RolloGigante;

  const rollUnwind = interpolate(frame, [20, 320], [0, 480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const recordCount = Math.round(
    interpolate(frame, [240, 380], [7, 12], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <PapelStage
      durationInFrames={sc.durationInFrames}
      subtitles={PAPEL_SUBTITLES.scene7RolloGigante}
      transitionIn="slideLeft"
      badge={{
        text: "Excepción: escala extrema 🏗️",
        accentColor: PAPEL_PALETTE.mint,
        textColor: PAPEL_PALETTE.ink,
        appearAtFrame: 265,
        top: 1560,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PapelSvgDefs prefix="pap" />

        {/* Galpón industrial cel-shaded */}
        <rect x={0} y={0} width={1080} height={1920} fill="#0F172A" />
        {/* Vigas del techo del galpón */}
        <polygon points="0,460 1080,460 1080,530 0,530" fill="#334155" stroke={PAPEL_PALETTE.ink} strokeWidth={9} />
        <rect x={0} y={1395} width={1080} height={525} fill="#1E293B" stroke={PAPEL_PALETTE.ink} strokeWidth={10} />

        {/* Grúa amarilla arriba sujetando una banda de papel */}
        <g transform={`translate(${420 + Math.sin(frame * 0.08) * 65}, 530)`}>
          <rect x={-45} y={0} width={90} height={44} rx={10} fill={PAPEL_PALETTE.yellow} stroke={PAPEL_PALETTE.ink} strokeWidth={8} />
          <line x1={0} y1={44} x2={0} y2={285} stroke="#94A3B8" strokeWidth={10} />
          <path d="M -26 285 L 26 285 L 16 325 L -16 325 Z" fill={PAPEL_PALETTE.yellow} stroke={PAPEL_PALETTE.ink} strokeWidth={8} />
        </g>

        {/* Tira kilométrica de papel extendiéndose por el piso del galpón */}
        <rect
          x={260}
          y={1325}
          width={240 + rollUnwind}
          height={68}
          rx={14}
          fill={PAPEL_PALETTE.paperWhite}
          stroke={PAPEL_PALETTE.ink}
          strokeWidth={10}
        />

        {/* Rollo gigante de papel a la izquierda */}
        <g transform="translate(260, 1210)">
          <circle cx={0} cy={0} r={185} fill={PAPEL_PALETTE.paperWhite} stroke={PAPEL_PALETTE.ink} strokeWidth={13} />
          <circle cx={0} cy={0} r={130} fill="none" stroke="#CBD5E1" strokeWidth={8} strokeDasharray="24 14" />
          <circle cx={0} cy={0} r={52} fill="#92400E" stroke={PAPEL_PALETTE.ink} strokeWidth={10} />
        </g>

        {/* Marcador gigante de récord superando los 7 dobleces */}
        {frame >= 240 ? (
          <g transform="translate(780, 985)">
            <rect x={-185} y={-88} width={370} height={176} rx={32} fill={PAPEL_PALETTE.mint} stroke={PAPEL_PALETTE.ink} strokeWidth={12} />
            <text x={0} y={-18} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={32} fontWeight={900} fill={PAPEL_PALETTE.ink}>
              DOBLECES
            </text>
            <text x={0} y={62} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={88} fontWeight={900} fill={PAPEL_PALETTE.ink}>
              {recordCount} ✓
            </text>
          </g>
        ) : null}
      </svg>
    </PapelStage>
  );
};

/* ============================================================================
 * ESCENA 8 (Párrafo 8 — SIN OUTRO CTA): Cierre directo sobre el stickman
 * mirando la hoja compacta y dura con pregunta final en pantalla, corte limpio.
 * ========================================================================== */
export const Scene8CierreGeometria: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = PAPEL_SCENES.scene8CierreGeometria;

  const qPop =
    frame >= 265
      ? spring({ frame: frame - 265, fps, config: { damping: 12, stiffness: 250 } })
      : 0;

  return (
    <PapelStage
      durationInFrames={sc.durationInFrames}
      subtitles={PAPEL_SUBTITLES.scene8CierreGeometria}
      transitionIn="zoomOut"
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PapelSvgDefs prefix="pap" />
        <StudyDeskBackdrop prefix="pap" showLamp />

        {/* Stickman mirando la hoja compacta y luego a cámara */}
        <PaperStickman
          x={540}
          y={1045}
          scale={1.42}
          mood={frame >= 265 ? "curious" : "frustrated"}
          frame={frame}
        />

        {/* Hoja compacta y dura como un ladrillo sobre el escritorio */}
        <g transform="translate(540, 1410)">
          {Array.from({ length: 7 }, (_, i) => (
            <rect
              key={i}
              x={-115}
              y={-18 - i * 14}
              width={230}
              height={24}
              rx={9}
              fill={i % 2 === 0 ? PAPEL_PALETTE.paperWhite : "#CBD5E1"}
              stroke={PAPEL_PALETTE.ink}
              strokeWidth={7}
            />
          ))}
        </g>

        {/* Tarjeta de pregunta final directa (sin outro de seguir la cuenta) */}
        {frame >= 265 ? (
          <g transform={`translate(540, 1585) scale(${interpolate(qPop, [0, 1], [0.55, 1])})`}>
            <rect
              x={-395}
              y={-64}
              width={790}
              height={128}
              rx={30}
              fill={PAPEL_PALETTE.yellow}
              stroke={PAPEL_PALETTE.ink}
              strokeWidth={11}
            />
            <text
              x={0}
              y={20}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={48}
              fontWeight={900}
              fill={PAPEL_PALETTE.ink}
            >
              ¿Hasta qué doblez llegaste? 👇
            </text>
          </g>
        ) : null}
      </svg>
    </PapelStage>
  );
};
