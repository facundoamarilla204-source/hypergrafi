import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  InterrogationRoomBackdrop,
  POLY_PALETTE,
  PolyStickman,
  PolySvgDefs,
  PolygraphPaperChart,
  PoligrafoStage,
} from "../components/PoligrafoStage";
import { POLIGRAFO_SCENES, POLIGRAFO_SUBTITLES } from "../script";

/* ============================================================================
 * ESCENA 1 (Párrafo 1): Sala de interrogatorio en perspectiva con lámpara
 * colgante; stickman sentado en la silla, la aguja vibra a tope (271f) y
 * aparece un sello rojo "¡MENTIRA!" estilo película (437f).
 * ========================================================================== */
export const Scene1HookPelicula: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = POLIGRAFO_SCENES.scene1HookPelicula;

  const isSpiking = frame >= 268;
  const showStamp = frame >= 434;

  const stampSpring = showStamp
    ? spring({
        frame: frame - 434,
        fps,
        config: { damping: 9, stiffness: 280, mass: 0.6 },
      })
    : 0;

  return (
    <PoligrafoStage
      durationInFrames={sc.durationInFrames}
      subtitles={POLIGRAFO_SUBTITLES.scene1HookPelicula}
      transitionIn="zoom"
      alertPulse={showStamp}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PolySvgDefs prefix="poly" />
        <InterrogationRoomBackdrop
          prefix="poly"
          frame={frame}
          lampTint={showStamp ? "red" : "warm"}
          showTable
        />

        <PolyStickman
          x={540}
          y={1025}
          scale={1.36}
          mood={isSpiking ? "nervous" : "calm"}
          wired
          frame={frame}
        />

        <PolygraphPaperChart
          x={160}
          y={1375}
          width={760}
          height={250}
          mode={isSpiking ? "spike" : "calm"}
          frame={frame}
        />

        {/* Sello rojo "¡MENTIRA!" estilo película */}
        {showStamp ? (
          <g
            transform={`translate(540, 815) rotate(-8) scale(${interpolate(stampSpring, [0, 1], [2.4, 1])})`}
            opacity={stampSpring}
          >
            <rect
              x={-285}
              y={-88}
              width={570}
              height={176}
              rx={28}
              fill="rgba(239, 68, 68, 0.94)"
              stroke={POLY_PALETTE.ink}
              strokeWidth={14}
            />
            <rect
              x={-262}
              y={-66}
              width={524}
              height={132}
              rx={16}
              fill="none"
              stroke={POLY_PALETTE.white}
              strokeWidth={6}
              strokeDasharray="16 10"
            />
            <text
              x={0}
              y={28}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={92}
              fontWeight={900}
              fill={POLY_PALETTE.white}
              letterSpacing="0.06em"
            >
              ¡MENTIRA!
            </text>
          </g>
        ) : null}
      </svg>
    </PoligrafoStage>
  );
};

/* ============================================================================
 * ESCENA 2 (Párrafo 2): El sello rojo se desarma y aparece un cartel cian
 * "NO LEE LA MENTE" mientras la cámara hace zoom a las líneas de tinta del papel.
 * ========================================================================== */
export const Scene2NoLeeMente: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = POLIGRAFO_SCENES.scene2NoLeeMente;

  // El sello rojo se desarma / cae en pedazos en los primeros 110 frames
  const breakProgress = interpolate(frame, [24, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Zoom progresivo hacia las líneas de tinta del papel del polígrafo
  const paperZoom = interpolate(frame, [110, 440], [1, 1.38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cyanPop =
    frame >= 120
      ? spring({
          frame: frame - 120,
          fps,
          config: { damping: 12, stiffness: 250, mass: 0.65 },
        })
      : 0;

  return (
    <PoligrafoStage
      durationInFrames={sc.durationInFrames}
      subtitles={POLIGRAFO_SUBTITLES.scene2NoLeeMente}
      transitionIn="zoom"
      badge={{
        text: "SEÑALES FÍSICAS",
        accentColor: POLY_PALETTE.yellow,
        textColor: POLY_PALETTE.ink,
        appearAtFrame: 350,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PolySvgDefs prefix="poly" />
        <rect x={0} y={0} width={1080} height={1920} fill="#0A1020" />
        <circle cx={540} cy={1040} r={470} fill="url(#poly-cyan-glow)" />

        {/* Papel del polígrafo en zoom dramático */}
        <g
          transform={`translate(540, 1140) scale(${paperZoom}) translate(-540, -1140)`}
        >
          <PolygraphPaperChart
            x={110}
            y={940}
            width={860}
            height={360}
            mode="spike"
            frame={frame}
            accentColor={POLY_PALETTE.cyan}
          />
        </g>

        {/* Sello rojo partiéndose en dos mitades y cayendo */}
        {breakProgress < 0.99 ? (
          <g opacity={1 - breakProgress}>
            <g
              transform={`translate(${410 - breakProgress * 220}, ${740 + breakProgress * 280}) rotate(${-8 - breakProgress * 32})`}
            >
              <rect x={-140} y={-68} width={280} height={136} rx={18} fill={POLY_PALETTE.alertRed} stroke={POLY_PALETTE.ink} strokeWidth={11} />
              <text x={12} y={24} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={72} fontWeight={900} fill={POLY_PALETTE.white}>
                ¡MEN
              </text>
            </g>
            <g
              transform={`translate(${675 + breakProgress * 220}, ${740 + breakProgress * 310}) rotate(${-8 + breakProgress * 36})`}
            >
              <rect x={-140} y={-68} width={280} height={136} rx={18} fill={POLY_PALETTE.alertRed} stroke={POLY_PALETTE.ink} strokeWidth={11} />
              <text x={-10} y={24} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={72} fontWeight={900} fill={POLY_PALETTE.white}>
                TIRA!
              </text>
            </g>
          </g>
        ) : null}

        {/* Cartel cian "NO LEE LA MENTE" */}
        {frame >= 120 ? (
          <g
            transform={`translate(540, 725) scale(${interpolate(cyanPop, [0, 1], [0.4, 1])})`}
            opacity={cyanPop}
          >
            <rect
              x={-355}
              y={-76}
              width={710}
              height={152}
              rx={32}
              fill={POLY_PALETTE.cyan}
              stroke={POLY_PALETTE.ink}
              strokeWidth={12}
            />
            <text
              x={0}
              y={22}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={66}
              fontWeight={900}
              fill={POLY_PALETTE.ink}
            >
              NO LEE LA MENTE
            </text>
          </g>
        ) : null}
      </svg>
    </PoligrafoStage>
  );
};

/* ============================================================================
 * ESCENA 3 (Párrafo 3): Cuatro indicadores cartoon nítidos iluminándose sobre
 * el cuerpo del stickman: "Pulso", "Presión", "Respiración" y "Sudor".
 * ========================================================================== */
export const Scene3CuatroSensores: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = POLIGRAFO_SCENES.scene3CuatroSensores;

  const sensors = [
    { label: "Pulso", icon: "❤️", x: 240, y: 745, color: POLY_PALETTE.coral, at: 242, lx: 505, ly: 1085 },
    { label: "Presión", icon: "💪", x: 840, y: 745, color: POLY_PALETTE.yellow, at: 315, lx: 425, ly: 1125 },
    { label: "Respiración", icon: "🫁", x: 240, y: 1475, color: POLY_PALETTE.cyan, at: 412, lx: 540, ly: 1110 },
    { label: "Sudor", icon: "💧", x: 840, y: 1475, color: POLY_PALETTE.mint, at: 492, lx: 655, ly: 1235 },
  ];

  return (
    <PoligrafoStage
      durationInFrames={sc.durationInFrames}
      subtitles={POLIGRAFO_SUBTITLES.scene3CuatroSensores}
      transitionIn="slideLeft"
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PolySvgDefs prefix="poly" />
        <InterrogationRoomBackdrop prefix="poly" frame={frame} lampTint="cool" showTable={false} />

        {/* Stickman centrado con sensores */}
        <PolyStickman
          x={540}
          y={1050}
          scale={1.45}
          mood="nervous"
          wired
          frame={frame}
        />

        {/* 4 indicadores cartoon iluminándose en sincronía exacta con la voz */}
        {sensors.map((s, idx) => {
          const active = frame >= s.at;
          const pop = active
            ? spring({
                frame: frame - s.at,
                fps,
                config: { damping: 11, stiffness: 260, mass: 0.6 },
              })
            : 0;
          const pulse = active ? 1 + Math.sin((frame - s.at) * 0.24) * 0.06 : 0.9;

          return (
            <g key={idx} opacity={active ? 1 : 0.22}>
              <line
                x1={s.x}
                y1={s.y}
                x2={s.lx}
                y2={s.ly}
                stroke={active ? s.color : "#475569"}
                strokeWidth={8}
                strokeDasharray="14 10"
              />
              <circle cx={s.lx} cy={s.ly} r={14} fill={active ? s.color : "#475569"} stroke={POLY_PALETTE.ink} strokeWidth={5} />
              <g transform={`translate(${s.x}, ${s.y}) scale(${(active ? interpolate(pop, [0, 1], [0.5, 1]) : 0.9) * pulse})`}>
                <rect
                  x={-175}
                  y={-58}
                  width={350}
                  height={116}
                  rx={30}
                  fill={active ? s.color : "#1E293B"}
                  stroke={POLY_PALETTE.ink}
                  strokeWidth={10}
                />
                <text
                  x={0}
                  y={16}
                  textAnchor="middle"
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={42}
                  fontWeight={900}
                  fill={active ? POLY_PALETTE.ink : "#94A3B8"}
                >
                  {s.icon} {s.label}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </PoligrafoStage>
  );
};

/* ============================================================================
 * ESCENA 4 (Párrafo 4): Preguntas simples ("¿Tu nombre?", "¿Qué día es?").
 * Las líneas en el papel avanzan suaves y parejas en verde menta ("Línea base").
 * ========================================================================== */
export const Scene4LineaBase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = POLIGRAFO_SCENES.scene4LineaBase;

  const q1Pop =
    frame >= 132
      ? spring({ frame: frame - 132, fps, config: { damping: 12, stiffness: 260 } })
      : 0;
  const q2Pop =
    frame >= 188
      ? spring({ frame: frame - 188, fps, config: { damping: 12, stiffness: 260 } })
      : 0;

  return (
    <PoligrafoStage
      durationInFrames={sc.durationInFrames}
      subtitles={POLIGRAFO_SUBTITLES.scene4LineaBase}
      transitionIn="zoomOut"
      badge={{
        text: "Línea base ✓",
        accentColor: POLY_PALETTE.mint,
        textColor: POLY_PALETTE.ink,
        appearAtFrame: 290,
        top: 1565,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PolySvgDefs prefix="poly" />
        <InterrogationRoomBackdrop prefix="poly" frame={frame} lampTint="warm" showTable />

        {/* Burbujas de preguntas simples del entrevistador */}
        {frame >= 132 ? (
          <g transform={`translate(275, 650) scale(${q1Pop})`}>
            <rect x={-195} y={-50} width={390} height={100} rx={28} fill={POLY_PALETTE.white} stroke={POLY_PALETTE.ink} strokeWidth={9} />
            <text x={0} y={14} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={40} fontWeight={900} fill={POLY_PALETTE.ink}>
              “¿Tu nombre?”
            </text>
          </g>
        ) : null}

        {frame >= 188 ? (
          <g transform={`translate(795, 760) scale(${q2Pop})`}>
            <rect x={-195} y={-50} width={390} height={100} rx={28} fill={POLY_PALETTE.mint} stroke={POLY_PALETTE.ink} strokeWidth={9} />
            <text x={0} y={14} textAnchor="middle" fontFamily={BLUEPRINT_FONTS.sans} fontSize={40} fontWeight={900} fill={POLY_PALETTE.ink}>
              “¿Qué día es?”
            </text>
          </g>
        ) : null}

        {/* Stickman totalmente tranquilo */}
        <PolyStickman x={540} y={1025} scale={1.34} mood="calm" wired frame={frame} />

        {/* Línea verde menta pareja y tranquila */}
        <PolygraphPaperChart
          x={160}
          y={1350}
          width={760}
          height={230}
          mode="calm"
          frame={frame}
          accentColor={POLY_PALETTE.mint}
        />
      </svg>
    </PoligrafoStage>
  );
};

/* ============================================================================
 * ESCENA 5 (Párrafo 5): Llega una pregunta clave con signo de alerta; las
 * agujas dibujan picos altos en coral/amarillo ("Suben los nervios").
 * ========================================================================== */
export const Scene5PreguntasClave: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = POLIGRAFO_SCENES.scene5PreguntasClave;

  const isKeyQuestion = frame >= 70;
  const isNervous = frame >= 260;

  const alertPop = isKeyQuestion
    ? spring({ frame: frame - 70, fps, config: { damping: 11, stiffness: 250 } })
    : 0;

  return (
    <PoligrafoStage
      durationInFrames={sc.durationInFrames}
      subtitles={POLIGRAFO_SUBTITLES.scene5PreguntasClave}
      transitionIn="zoom"
      alertPulse={isNervous}
      badge={{
        text: "Suben los nervios 📈",
        accentColor: POLY_PALETTE.coral,
        textColor: POLY_PALETTE.white,
        appearAtFrame: 278,
        top: 1565,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PolySvgDefs prefix="poly" />
        <InterrogationRoomBackdrop
          prefix="poly"
          frame={frame}
          lampTint={isNervous ? "red" : "warm"}
          showTable
        />

        {/* Cartel de alerta "PREGUNTA CLAVE" */}
        {isKeyQuestion ? (
          <g transform={`translate(540, 665) scale(${alertPop})`}>
            <rect
              x={-285}
              y={-56}
              width={570}
              height={112}
              rx={28}
              fill={POLY_PALETTE.yellow}
              stroke={POLY_PALETTE.ink}
              strokeWidth={10}
            />
            <text
              x={0}
              y={16}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={46}
              fontWeight={900}
              fill={POLY_PALETTE.ink}
            >
              ⚠️ PREGUNTA CLAVE
            </text>
          </g>
        ) : null}

        <PolyStickman
          x={540}
          y={1025}
          scale={1.36}
          mood={isNervous ? "nervous" : "calm"}
          wired
          frame={frame}
        />

        <PolygraphPaperChart
          x={160}
          y={1350}
          width={760}
          height={230}
          mode={isNervous ? "spike" : "calm"}
          frame={frame}
          accentColor={isNervous ? POLY_PALETTE.coral : POLY_PALETTE.yellow}
        />
      </svg>
    </PoligrafoStage>
  );
};

/* ============================================================================
 * ESCENA 6 (Párrafo 6): Escena cómica de un stickman totalmente inocente
 * mirando los cables con pánico y sudando a mares; pico alto + "FALSO POSITIVO".
 * ========================================================================== */
export const Scene6FalsoPositivo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = POLIGRAFO_SCENES.scene6FalsoPositivo;

  const showFalsePos = frame >= 480;
  const stampPop = showFalsePos
    ? spring({ frame: frame - 480, fps, config: { damping: 10, stiffness: 260 } })
    : 0;

  return (
    <PoligrafoStage
      durationInFrames={sc.durationInFrames}
      subtitles={POLIGRAFO_SUBTITLES.scene6FalsoPositivo}
      transitionIn="slideLeft"
      alertPulse={showFalsePos}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PolySvgDefs prefix="poly" />
        <InterrogationRoomBackdrop prefix="poly" frame={frame} lampTint="warm" showTable />

        {/* Aureola angelical + etiqueta "100% INOCENTE" */}
        <g transform="translate(540, 795)">
          <ellipse
            cx={0}
            cy={0}
            rx={88}
            ry={22}
            fill="none"
            stroke={POLY_PALETTE.yellow}
            strokeWidth={11}
            filter="url(#poly-soft-glow)"
          />
          <rect
            x={-165}
            y={-110}
            width={330}
            height={68}
            rx={22}
            fill={POLY_PALETTE.mint}
            stroke={POLY_PALETTE.ink}
            strokeWidth={8}
          />
          <text
            x={0}
            y={-64}
            textAnchor="middle"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={36}
            fontWeight={900}
            fill={POLY_PALETTE.ink}
          >
            100% INOCENTE 😇
          </text>
        </g>

        {/* Stickman inocente en pánico total sudando a mares entre cables */}
        <PolyStickman x={540} y={1040} scale={1.38} mood="panic" wired frame={frame} />

        {/* Gráfico disparado en rojo */}
        <PolygraphPaperChart
          x={160}
          y={1360}
          width={760}
          height={240}
          mode="spike"
          frame={frame}
          accentColor={POLY_PALETTE.alertRed}
        />

        {/* Cartel grande "FALSO POSITIVO" */}
        {showFalsePos ? (
          <g transform={`translate(540, 1480) rotate(-4) scale(${interpolate(stampPop, [0, 1], [1.9, 1])})`}>
            <rect
              x={-340}
              y={-68}
              width={680}
              height={136}
              rx={26}
              fill={POLY_PALETTE.alertRed}
              stroke={POLY_PALETTE.ink}
              strokeWidth={12}
            />
            <text
              x={0}
              y={22}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={64}
              fontWeight={900}
              fill={POLY_PALETTE.white}
              letterSpacing="0.04em"
            >
              FALSO POSITIVO
            </text>
          </g>
        ) : null}
      </svg>
    </PoligrafoStage>
  );
};

/* ============================================================================
 * ESCENA 7 (Párrafo 7): Contraste rápido: stickman con gafas oscuras y cara
 * de piedra dice una mentira obvia con la nariz creciendo apenas mientras la
 * línea sigue plana ("Sin nervios = pasa").
 * ========================================================================== */
export const Scene7MentirososFrios: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = POLIGRAFO_SCENES.scene7MentirososFrios;

  const noseGrow = interpolate(frame, [175, 295], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bubblePop =
    frame >= 165
      ? spring({ frame: frame - 165, fps, config: { damping: 12, stiffness: 260 } })
      : 0;

  return (
    <PoligrafoStage
      durationInFrames={sc.durationInFrames}
      subtitles={POLIGRAFO_SUBTITLES.scene7MentirososFrios}
      transitionIn="cut"
      badge={{
        text: "Sin nervios = pasa 😎",
        accentColor: POLY_PALETTE.cyan,
        textColor: POLY_PALETTE.ink,
        appearAtFrame: 245,
        top: 1565,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PolySvgDefs prefix="poly" />
        <InterrogationRoomBackdrop prefix="poly" frame={frame} lampTint="cool" showTable />

        {/* Burbuja de mentira obvia */}
        {frame >= 165 ? (
          <g transform={`translate(540, 685) scale(${bubblePop})`}>
            <rect
              x={-280}
              y={-52}
              width={560}
              height={104}
              rx={28}
              fill={POLY_PALETTE.white}
              stroke={POLY_PALETTE.ink}
              strokeWidth={10}
            />
            <text
              x={0}
              y={14}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={42}
              fontWeight={900}
              fill={POLY_PALETTE.ink}
            >
              “¡Yo jamás mentí!”
            </text>
          </g>
        ) : null}

        {/* Stickman frío con gafas oscuras y nariz creciendo apenas */}
        <PolyStickman
          x={540}
          y={1025}
          scale={1.38}
          mood="cool"
          wired
          noseGrow={noseGrow}
          frame={frame}
        />

        {/* Línea totalmente plana */}
        <PolygraphPaperChart
          x={160}
          y={1350}
          width={760}
          height={230}
          mode="flat"
          frame={frame}
          accentColor={POLY_PALETTE.cyan}
        />
      </svg>
    </PoligrafoStage>
  );
};

/* ============================================================================
 * ESCENA 8 (Párrafo 8 — SIN OUTRO CTA): Plano final cerrado sobre un martillo
 * de juez con cartel "NO ES PRUEBA DEFINITIVA" y el stickman mirando a cámara
 * dudando, con corte limpio final.
 * ========================================================================== */
export const Scene8CierreTribunal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = POLIGRAFO_SCENES.scene8CierreTribunal;

  // Golpe del martillo judicial sincronizado con "se acepta como prueba definitiva" (~170f)
  const gavelSwing = interpolate(frame, [130, 168, 182, 200], [-36, 4, -8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bannerPop =
    frame >= 174
      ? spring({ frame: frame - 174, fps, config: { damping: 11, stiffness: 260 } })
      : 0;

  const showQuestionFocus = frame >= 295;

  return (
    <PoligrafoStage
      durationInFrames={sc.durationInFrames}
      subtitles={POLIGRAFO_SUBTITLES.scene8CierreTribunal}
      transitionIn="zoomOut"
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <PolySvgDefs prefix="poly" />
        <InterrogationRoomBackdrop prefix="poly" frame={frame} lampTint="warm" showTable />

        {/* Martillo de juez cel-shaded sobre base de madera */}
        <g transform="translate(270, 1280)">
          {/* Base de madera (sound block) */}
          <rect x={-110} y={40} width={220} height={44} rx={14} fill="#78350F" stroke={POLY_PALETTE.ink} strokeWidth={9} />
          <rect x={-88} y={18} width={176} height={28} rx={10} fill="#B45309" stroke={POLY_PALETTE.ink} strokeWidth={8} />

          {/* Mazo animado */}
          <g transform={`translate(75, 22) rotate(${gavelSwing})`}>
            {/* Mango */}
            <rect x={-160} y={-14} width={235} height={28} rx={12} fill="#92400E" stroke={POLY_PALETTE.ink} strokeWidth={8} />
            {/* Cabeza del martillo */}
            <rect x={-195} y={-68} width={88} height={136} rx={20} fill="#B45309" stroke={POLY_PALETTE.ink} strokeWidth={10} />
            <rect x={-195} y={-44} width={88} height={22} fill={POLY_PALETTE.yellow} stroke={POLY_PALETTE.ink} strokeWidth={5} />
            <rect x={-195} y={24} width={88} height={22} fill={POLY_PALETTE.yellow} stroke={POLY_PALETTE.ink} strokeWidth={5} />
          </g>

          {/* Chispas cómic al golpear */}
          {frame >= 168 && frame < 208 ? (
            <g stroke={POLY_PALETTE.yellow} strokeWidth={8} strokeLinecap="round">
              <line x1={-130} y1={-10} x2={-175} y2={-45} />
              <line x1={-40} y1={-32} x2={-52} y2={-82} />
              <line x1={55} y1={-18} x2={98} y2={-52} />
            </g>
          ) : null}
        </g>

        {/* Stickman mirando a cámara dudando */}
        <PolyStickman
          x={735}
          y={1085}
          scale={showQuestionFocus ? 1.46 : 1.32}
          mood="doubt"
          wired={false}
          frame={frame}
        />

        {/* Signo "?" flotando junto a la cabeza cuando pregunta al espectador */}
        {showQuestionFocus ? (
          <text
            x={905}
            y={940 + Math.sin(frame * 0.14) * 10}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={112}
            fontWeight={900}
            fill={POLY_PALETTE.yellow}
            stroke={POLY_PALETTE.ink}
            strokeWidth={7}
          >
            ?
          </text>
        ) : null}

        {/* Cartel "NO ES PRUEBA DEFINITIVA" */}
        {frame >= 174 ? (
          <g transform={`translate(540, 1575) scale(${interpolate(bannerPop, [0, 1], [0.5, 1])})`}>
            <rect
              x={-415}
              y={-64}
              width={830}
              height={128}
              rx={28}
              fill={POLY_PALETTE.alertRed}
              stroke={POLY_PALETTE.ink}
              strokeWidth={11}
            />
            <text
              x={0}
              y={20}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={52}
              fontWeight={900}
              fill={POLY_PALETTE.white}
              letterSpacing="0.03em"
            >
              NO ES PRUEBA DEFINITIVA
            </text>
          </g>
        ) : null}
      </svg>
    </PoligrafoStage>
  );
};
