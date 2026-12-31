import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  CutawayBoltThreads,
  TechnicalGridBackdrop,
  TechnicalStage,
  TechnicalSvgDefs,
  WD40_PALETTE,
} from "../components/TechnicalStage";
import { WD40_SCENES, WD40_SUBTITLES } from "../script";

/**
 * ESCENA 1 (Párrafo 1):
 * Vista lateral limpia de una tuerca y tornillo metálico con una llave intentando girar
 * y temblando ("Trabado"). Rociado sutil en aerosol desde la derecha (326f), y al final
 * ("gira suave", 562f) la llave logra girar con suavidad.
 */
export const Scene1HookTornillo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = WD40_SCENES.scene1HookTornillo;

  // Temblor tenso de la llave mientras está trabado (0..310f)
  const isStuck = frame < 320;
  const strainPulse = Math.sin(frame * 0.22) > 0.15 ? 1 : 0.25;
  const shakeAngle = isStuck ? Math.sin(frame * 1.45) * 2.8 * strainPulse : 0;

  // Entrada de la cánula de aerosol desde la derecha (305..345f)
  const nozzleIn = spring({
    frame: Math.max(0, frame - 300),
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.7 },
  });
  const nozzleX = interpolate(nozzleIn, [0, 1], [320, 0]);

  // Rociado activo (324..435f)
  const sprayActive = frame >= 324 && frame <= 445;
  const sprayOpacity = sprayActive
    ? interpolate(frame, [324, 338, 420, 445], [0, 1, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // Destello sutil en la unión roscada tras el rociado
  const wetGlow = interpolate(frame, [345, 460], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Giro suave al decir "y de golpe gira suave" (555..670f)
  const smoothTurn = spring({
    frame: Math.max(0, frame - 555),
    fps,
    config: { damping: 20, stiffness: 90, mass: 1 },
  });
  const wrenchRotation = isStuck
    ? -8 + shakeAngle
    : interpolate(smoothTurn, [0, 1], [-8, 34]);

  const badgeText = frame >= 555 ? "Giro suave" : "Trabado";
  const badgeColor =
    frame >= 555 ? WD40_PALETTE.mintBright : WD40_PALETTE.rustBright;

  const mistParticles = Array.from({ length: 14 }, (_, i) => {
    const progress = ((frame - 324 + i * 5) % 28) / 28;
    const spreadY = ((i % 5) - 2) * 18 * progress;
    return {
      x: 725 - progress * 150,
      y: 912 + spreadY + progress * 22,
      r: 3 + (1 - progress) * 4.5,
      op: (1 - progress) * sprayOpacity * 0.85,
    };
  });

  return (
    <TechnicalStage
      durationInFrames={sc.durationInFrames}
      subtitles={WD40_SUBTITLES.scene1HookTornillo}
      transitionIn="zoomOut"
      sectionTag="01 · MECÁNICA DEL TORNILLO"
      badge={{
        text: badgeText,
        sublabel: frame >= 555 ? "Fricción liberada" : "Resistencia por óxido",
        accentColor: badgeColor,
        appearAtFrame: 35,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <TechnicalSvgDefs prefix="s1" />
        <TechnicalGridBackdrop prefix="s1" />

        {/* Bloque/placa metálica lateral donde está montado el tornillo */}
        <rect
          x={140}
          y={1135}
          width={800}
          height={145}
          rx={12}
          fill="#1E293B"
          stroke="#475569"
          strokeWidth={3}
        />
        <rect
          x={140}
          y={1135}
          width={800}
          height={145}
          rx={12}
          fill="url(#s1-hatch)"
        />
        <line
          x1={140}
          y1={1135}
          x2={940}
          y2={1135}
          stroke="#64748B"
          strokeWidth={3}
        />

        {/* Vástago roscado del tornillo (vista lateral limpia) */}
        <rect
          x={468}
          y={915}
          width={144}
          height={445}
          rx={6}
          fill="url(#s1-steel-h)"
          stroke="#64748B"
          strokeWidth={2.5}
        />
        {/* Estrías diagonales de rosca */}
        {[940, 972, 1004, 1036, 1068, 1100, 1298, 1326].map((ry) => (
          <line
            key={`s1-th-${ry}`}
            x1={470}
            y1={ry}
            x2={610}
            y2={ry + 12}
            stroke="#334155"
            strokeWidth={4}
            opacity={0.78}
          />
        ))}

        {/* Arandela y tuerca hexagonal oxidada */}
        <rect
          x={386}
          y={1098}
          width={308}
          height={37}
          rx={6}
          fill="url(#s1-steel-h)"
          stroke="#94A3B8"
          strokeWidth={2}
        />
        <rect
          x={405}
          y={990}
          width={270}
          height={108}
          rx={12}
          fill="url(#s1-steel-h)"
          stroke="#94A3B8"
          strokeWidth={2.5}
        />
        <line x1={478} y1={992} x2={478} y2={1096} stroke="#475569" strokeWidth={2.5} />
        <line x1={602} y1={992} x2={602} y2={1096} stroke="#475569" strokeWidth={2.5} />

        {/* Costra de óxido naranja cobre en la unión tuerca-rosca */}
        <g opacity={interpolate(smoothTurn, [0, 1], [0.95, 0.35])}>
          <ellipse cx={472} cy={992} rx={26} ry={10} fill="url(#s1-rust)" />
          <ellipse cx={606} cy={992} rx={28} ry={11} fill="url(#s1-rust)" />
          <ellipse cx={540} cy={988} rx={68} ry={9} fill={WD40_PALETTE.rustDeep} opacity={0.85} />
          <circle cx={454} cy={1008} r={6} fill={WD40_PALETTE.rustBright} />
          <circle cx={622} cy={1014} r={7} fill={WD40_PALETTE.rustCore} />
          <circle cx={586} cy={978} r={5} fill={WD40_PALETTE.rustBright} />
          <circle cx={496} cy={978} r={4.5} fill={WD40_PALETTE.rustCore} />
        </g>

        {/* Brillo cian penetrando por la junta tras el rociado */}
        {wetGlow > 0.02 ? (
          <g opacity={wetGlow}>
            <ellipse
              cx={540}
              cy={990}
              rx={88}
              ry={14}
              fill={WD40_PALETTE.fluidCore}
              filter="url(#s1-glow-cyan)"
              opacity={0.75}
            />
          </g>
        ) : null}

        {/* Cabeza hexagonal superior del tornillo */}
        <rect
          x={414}
          y={808}
          width={252}
          height={108}
          rx={14}
          fill="url(#s1-steel-h)"
          stroke="#CBD5E1"
          strokeWidth={3}
        />
        <line x1={482} y1={810} x2={482} y2={914} stroke="#475569" strokeWidth={2.5} />
        <line x1={598} y1={810} x2={598} y2={914} stroke="#475569" strokeWidth={2.5} />

        {/* Llave fija intentando girar la cabeza del tornillo */}
        <g transform={`translate(540, 862) rotate(${wrenchRotation})`}>
          {/* Mango de la llave hacia la izquierda */}
          <rect
            x={-455}
            y={-28}
            width={345}
            height={56}
            rx={22}
            fill="url(#s1-steel-v)"
            stroke={frame >= 555 ? WD40_PALETTE.mintBright : "#CBD5E1"}
            strokeWidth={3}
          />
          {/* Ranura central del mango */}
          <rect
            x={-390}
            y={-10}
            width={220}
            height={20}
            rx={10}
            fill="#1E293B"
            opacity={0.65}
          />
          {/* Mordaza en U abrazando la cabeza */}
          <path
            d="M -128 -62 L 62 -62 Q 92 -62 92 -38 L 92 -28 L -42 -28 L -42 28 L 92 28 L 92 38 Q 92 62 62 62 L -128 62 Q -156 62 -156 30 L -156 -30 Q -156 -62 -128 -62 Z"
            fill="url(#s1-steel-v)"
            stroke={frame >= 555 ? WD40_PALETTE.mintBright : "#CBD5E1"}
            strokeWidth={3}
          />

          {/* Líneas de tensión/vibración cuando está trabado */}
          {isStuck && strainPulse > 0.5 ? (
            <g stroke={WD40_PALETTE.rustBright} strokeWidth={4} strokeLinecap="round" opacity={0.9}>
              <line x1={-370} y1={-56} x2={-350} y2={-78} />
              <line x1={-330} y1={-60} x2={-322} y2={-86} />
              <line x1={-370} y1={56} x2={-350} y2={78} />
              <line x1={-330} y1={60} x2={-322} y2={86} />
            </g>
          ) : null}
        </g>

        {/* Flecha curva de torque / giro */}
        {frame >= 555 ? (
          <g opacity={smoothTurn}>
            <path
              d="M 225 685 A 320 320 0 0 1 380 570"
              fill="none"
              stroke={WD40_PALETTE.mintBright}
              strokeWidth={7}
              strokeLinecap="round"
            />
            <polygon points="388,566 355,556 368,588" fill={WD40_PALETTE.mintBright} />
          </g>
        ) : null}

        {/* Cánula y boquilla de aerosol WD-40 entrando desde la derecha */}
        <g transform={`translate(${nozzleX}, 0)`}>
          {/* Tubo aplicador rojo */}
          <g transform="translate(730, 912) rotate(-14)">
            <rect
              x={0}
              y={-7}
              width={250}
              height={14}
              rx={7}
              fill="#EF4444"
              stroke="#FCA5A5"
              strokeWidth={1.5}
            />
            {/* Cuerpo estilizado de boquilla/lata en el borde derecho */}
            <rect
              x={228}
              y={-46}
              width={130}
              height={120}
              rx={16}
              fill="#1E3A8A"
              stroke="#38BDF8"
              strokeWidth={3}
            />
            <rect
              x={244}
              y={-22}
              width={86}
              height={46}
              rx={8}
              fill="#FACC15"
            />
            <text
              x={287}
              y={10}
              textAnchor="middle"
              fill="#0F172A"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontWeight={900}
              fontSize={24}
            >
              WD-40
            </text>
          </g>
        </g>

        {/* Rociado en aerosol fino cian */}
        {sprayOpacity > 0.01 ? (
          <g>
            <polygon
              points="726,910 568,868 568,992"
              fill={WD40_PALETTE.fluidCore}
              opacity={sprayOpacity * 0.22}
            />
            {mistParticles.map((p, i) => (
              <circle
                key={`mist-${i}`}
                cx={p.x}
                cy={p.y}
                r={p.r}
                fill={WD40_PALETTE.fluidBright}
                opacity={p.op}
              />
            ))}
          </g>
        ) : null}
      </svg>
    </TechnicalStage>
  );
};

/**
 * ESCENA 2 (Párrafo 2):
 * Zoom a corte transversal (cutaway) de la rosca: partículas naranjas de óxido (#EA580C)
 * llenando todo el hueco entre los dientes metálicos ("Óxido = pegamento").
 */
export const Scene2OxidoPegamento: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = WD40_SCENES.scene2OxidoPegamento;

  const zoomProg = interpolate(frame, [0, 95, sc.durationInFrames], [1, 1.08, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Expansión progresiva del óxido al decir "la humedad forma óxido" (180..420f)
  const rustBuild = interpolate(frame, [140, 390], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Flechas de presión/expansión del óxido ("ocupa más espacio")
  const expandArrows = spring({
    frame: Math.max(0, frame - 390),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.7 },
  });

  return (
    <TechnicalStage
      durationInFrames={sc.durationInFrames}
      subtitles={WD40_SUBTITLES.scene2OxidoPegamento}
      transitionIn="zoom"
      sectionTag="02 · CORTE TRANSVERSAL"
      badge={{
        text: "Óxido = pegamento",
        sublabel: "Expansión volumétrica en la rosca",
        accentColor: WD40_PALETTE.rustCore,
        appearAtFrame: 420,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <TechnicalSvgDefs prefix="s2" />
        <TechnicalGridBackdrop prefix="s2" />

        <g
          transform={`translate(540, 1020) scale(${zoomProg}) translate(-540, -1000)`}
        >
          <CutawayBoltThreads
            prefix="s2"
            rustLevel={rustBuild}
            fluidProgress={0}
          />

          {/* Flechas técnicas indicando expansión del óxido bloqueando los dientes */}
          {expandArrows > 0.02 ? (
            <g opacity={expandArrows}>
              {[865, 1055, 1245].map((y, idx) => (
                <g key={`exp-${idx}`}>
                  <line
                    x1={345}
                    y1={y}
                    x2={398}
                    y2={y}
                    stroke={WD40_PALETTE.rustBright}
                    strokeWidth={4}
                    strokeLinecap="round"
                  />
                  <polygon
                    points={`404,${y} 388,${y - 9} 388,${y + 9}`}
                    fill={WD40_PALETTE.rustBright}
                  />
                  <line
                    x1={735}
                    y1={y}
                    x2={682}
                    y2={y}
                    stroke={WD40_PALETTE.rustBright}
                    strokeWidth={4}
                    strokeLinecap="round"
                  />
                  <polygon
                    points={`676,${y} 692,${y - 9} 692,${y + 9}`}
                    fill={WD40_PALETTE.rustBright}
                  />
                </g>
              ))}
            </g>
          ) : null}
        </g>

        {/* Cota flotante limpia de "Fe₂O₃ · ÓXIDO" */}
        <g
          opacity={interpolate(frame, [230, 270], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <line
            x1={685}
            y1={915}
            x2={832}
            y2={860}
            stroke={WD40_PALETTE.rustBright}
            strokeWidth={2.5}
          />
          <circle cx={685} cy={915} r={6} fill={WD40_PALETTE.rustBright} />
          <rect
            x={808}
            y={816}
            width={220}
            height={78}
            rx={14}
            fill="rgba(15, 23, 42, 0.92)"
            stroke={WD40_PALETTE.rustCore}
            strokeWidth={2}
          />
          <text
            x={918}
            y={852}
            textAnchor="middle"
            fill={WD40_PALETTE.rustBright}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontWeight={800}
            fontSize={26}
          >
            ÓXIDO SÓLIDO
          </text>
          <text
            x={918}
            y={880}
            textAnchor="middle"
            fill={WD40_PALETTE.textSecondary}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontWeight={700}
            fontSize={20}
          >
            SELLADO TOTAL
          </text>
        </g>
      </svg>
    </TechnicalStage>
  );
};

/**
 * ESCENA 3 (Párrafo 3):
 * Animación macro del líquido cian (#38BDF8) entrando por CAPILARIDAD en grietas
 * minúsculas gracias a su baja tensión superficial.
 */
export const Scene3Capilaridad: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = WD40_SCENES.scene3Capilaridad;

  // Avance del líquido cian por la microgrieta entre dos paredes de acero
  const creep = interpolate(frame, [160, 560], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Comparativa visual superior: aceite común (gota alta, no entra) vs WD-40 (menisco plano, penetra)
  const frontX = interpolate(creep, [0, 1], [230, 865]);

  // Micro-flechas de atracción capilar sobre las paredes metálicas
  const arrowPulse = 0.55 + 0.45 * Math.sin(frame * 0.16);

  return (
    <TechnicalStage
      durationInFrames={sc.durationInFrames}
      subtitles={WD40_SUBTITLES.scene3Capilaridad}
      transitionIn="slideLeft"
      sectionTag="03 · VISTA MACRO · CAPILARIDAD"
      badge={{
        text: "Baja tensión superficial",
        sublabel: "Penetración por acción capilar",
        accentColor: WD40_PALETTE.fluidCore,
        appearAtFrame: 260,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <TechnicalSvgDefs prefix="s3" />
        <TechnicalGridBackdrop prefix="s3" />

        {/* Panel comparativo compacto arriba del diagrama macro */}
        <g transform="translate(0, 515)">
          {/* Tarjeta izquierda: Aceite común */}
          <rect
            x={82}
            y={0}
            width={436}
            height={176}
            rx={18}
            fill="rgba(15, 23, 42, 0.85)"
            stroke="#334155"
            strokeWidth={2}
          />
          <text
            x={300}
            y={44}
            textAnchor="middle"
            fill={WD40_PALETTE.textSecondary}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontWeight={800}
            fontSize={24}
          >
            ACEITE COMÚN (ESPESO)
          </text>
          {/* Superficie metálica + gota redonda que no se mete */}
          <line x1={140} y1={138} x2={460} y2={138} stroke="#64748B" strokeWidth={5} />
          <path
            d="M 248 138 Q 248 76 300 76 Q 352 76 352 138 Z"
            fill={WD40_PALETTE.amber}
            opacity={0.82}
          />

          {/* Tarjeta derecha: WD-40 baja tensión */}
          <rect
            x={562}
            y={0}
            width={436}
            height={176}
            rx={18}
            fill="rgba(15, 23, 42, 0.85)"
            stroke={WD40_PALETTE.fluidCore}
            strokeWidth={2}
          />
          <text
            x={780}
            y={44}
            textAnchor="middle"
            fill={WD40_PALETTE.fluidBright}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontWeight={800}
            fontSize={24}
          >
            WD-40 (BAJA TENSIÓN)
          </text>
          <line x1={620} y1={138} x2={940} y2={138} stroke="#64748B" strokeWidth={5} />
          {/* Película ultra plana extendiéndose */}
          <path
            d="M 642 138 Q 680 112 780 112 Q 880 112 918 138 Z"
            fill={WD40_PALETTE.fluidCore}
            filter="url(#s3-glow-cyan)"
            opacity={0.9}
          />
        </g>

        {/* VISTA MACRO DE GRIETA MICROSCÓPICA ENTRE DOS PAREDES DE ACERO */}
        <g transform="translate(0, 770)">
          {/* Marco circular/editorial de lupa macro */}
          <rect
            x={72}
            y={0}
            width={936}
            height={690}
            rx={28}
            fill="#090F1D"
            stroke="rgba(56, 189, 248, 0.32)"
            strokeWidth={2.5}
          />

          {/* Pared metálica superior (diente de tornillo macro) */}
          <path
            d="M 74 28 Q 74 2 100 2 L 980 2 Q 1006 2 1006 28 L 1006 250 L 74 250 Z"
            fill="url(#s3-nut-cut)"
            stroke="#64748B"
            strokeWidth={3}
          />
          <rect x={74} y={2} width={932} height={248} fill="url(#s3-hatch)" />
          <text
            x={540}
            y={135}
            textAnchor="middle"
            fill="#CBD5E1"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontWeight={800}
            fontSize={30}
            letterSpacing="0.1em"
          >
            METAL · ROSCA DEL TORNILLO
          </text>

          {/* Pared metálica inferior (tuerca macro) */}
          <path
            d="M 74 440 L 1006 440 L 1006 662 Q 1006 688 980 688 L 100 688 Q 74 688 74 662 Z"
            fill="url(#s3-nut-cut)"
            stroke="#64748B"
            strokeWidth={3}
          />
          <rect x={74} y={440} width={932} height={248} fill="url(#s3-hatch)" />
          <text
            x={540}
            y={578}
            textAnchor="middle"
            fill="#CBD5E1"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontWeight={800}
            fontSize={30}
            letterSpacing="0.1em"
          >
            METAL · TUERCA
          </text>

          {/* Micro-irregularidades de óxido en el canal */}
          {[320, 440, 560, 680, 810].map((rx, idx) => {
            const passed = frontX > rx;
            return (
              <g key={`micro-rust-${idx}`} opacity={passed ? 0.35 : 0.92}>
                <circle cx={rx} cy={266} r={16} fill={WD40_PALETTE.rustCore} />
                <circle cx={rx + 36} cy={424} r={18} fill={WD40_PALETTE.rustDeep} />
              </g>
            );
          })}

          {/* Líquido penetrante cian avanzando con menisco cóncavo característico de capilaridad */}
          <path
            d={`M 76 252 L ${frontX + 28} 252 Q ${frontX - 38} 345 ${frontX + 28} 438 L 76 438 Z`}
            fill="url(#s3-fluid)"
            filter="url(#s3-glow-cyan)"
          />
          {/* Borde luminoso del menisco cóncavo */}
          <path
            d={`M ${frontX + 28} 252 Q ${frontX - 38} 345 ${frontX + 28} 438`}
            fill="none"
            stroke="#E0F2FE"
            strokeWidth={5}
            strokeLinecap="round"
          />

          {/* Flechas vectoriales mostrando la tracción capilar */}
          {[0, 1, 2].map((idx) => {
            const ax = Math.min(frontX - 65 - idx * 95, 820);
            if (ax < 140) return null;
            return (
              <g key={`cap-arr-${idx}`} opacity={arrowPulse}>
                <line
                  x1={ax - 35}
                  y1={345}
                  x2={ax + 24}
                  y2={345}
                  stroke="#E0F2FE"
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                <polygon
                  points={`${ax + 34},345 ${ax + 14},333 ${ax + 14},357`}
                  fill="#E0F2FE"
                />
              </g>
            );
          })}

          {/* Cota de escala microscópica */}
          <g transform="translate(815, 295)">
            <line x1={80} y1={-40} x2={80} y2={140} stroke={WD40_PALETTE.fluidBright} strokeWidth={2.5} />
            <line x1={68} y1={-40} x2={92} y2={-40} stroke={WD40_PALETTE.fluidBright} strokeWidth={2.5} />
            <line x1={68} y1={140} x2={92} y2={140} stroke={WD40_PALETTE.fluidBright} strokeWidth={2.5} />
            <text
              x={110}
              y={58}
              fill={WD40_PALETTE.fluidBright}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontWeight={800}
              fontSize={24}
            >
              μm
            </text>
          </g>
        </g>
      </svg>
    </TechnicalStage>
  );
};

/**
 * ESCENA 4 (Párrafo 4):
 * El líquido avanza hilo por hilo disolviendo y fragmentando las capas naranjas
 * de óxido y suciedad.
 */
export const Scene4SolventesRosca: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = WD40_SCENES.scene4SolventesRosca;

  // Avance hilo por hilo (0.05 -> 0.88)
  const fluidProg = interpolate(frame, [35, sc.durationInFrames - 30], [0.06, 0.86], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fragmentos de óxido desprendiéndose donde pasa el frente de solventes
  const activeFrontY = interpolate(fluidProg, [0, 1], [760, 1260]);
  const fragments = Array.from({ length: 16 }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    const baseY = 770 + (i % 6) * 90;
    const localBreak = Math.max(0, (activeFrontY - baseY) / 140);
    const driftX = side * localBreak * (45 + (i % 3) * 18);
    const driftY = localBreak * 26;
    const op = localBreak > 0 ? Math.max(0, 1 - localBreak * 0.85) : 0;
    return {
      x: (side < 0 ? 402 : 678) + driftX,
      y: baseY + driftY,
      r: 4 + (i % 3) * 2.2,
      op,
    };
  });

  return (
    <TechnicalStage
      durationInFrames={sc.durationInFrames}
      subtitles={WD40_SUBTITLES.scene4SolventesRosca}
      transitionIn="zoom"
      sectionTag="04 · ACCIÓN DE SOLVENTES"
      badge={{
        text: "Hilo por hilo",
        sublabel: "Disolución y fractura del óxido",
        accentColor: WD40_PALETTE.fluidCore,
        appearAtFrame: 150,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <TechnicalSvgDefs prefix="s4" />
        <TechnicalGridBackdrop prefix="s4" />

        <g transform="translate(0, 40)">
          <CutawayBoltThreads
            prefix="s4"
            rustLevel={0.96}
            fluidProgress={fluidProg}
            cleanSheen={fluidProg * 0.4}
          />

          {/* Partículas de óxido fragmentándose al contacto con el solvente */}
          {fragments.map((f, i) =>
            f.op > 0.02 ? (
              <rect
                key={`frag-${i}`}
                x={f.x - f.r}
                y={f.y - f.r}
                width={f.r * 2}
                height={f.r * 2}
                rx={2}
                fill={i % 2 === 0 ? WD40_PALETTE.rustBright : WD40_PALETTE.rustCore}
                opacity={f.op}
                transform={`rotate(${frame * 3 + i * 25}, ${f.x}, ${f.y})`}
              />
            ) : null
          )}

          {/* Indicador lateral vertical de profundidad de penetración */}
          <g transform="translate(945, 760)">
            <rect
              x={0}
              y={0}
              width={14}
              height={500}
              rx={7}
              fill="#1E293B"
              stroke="#334155"
              strokeWidth={2}
            />
            <rect
              x={2}
              y={2}
              width={10}
              height={Math.max(12, fluidProg * 496)}
              rx={5}
              fill={WD40_PALETTE.fluidCore}
              filter="url(#s4-glow-cyan)"
            />
          </g>
        </g>
      </svg>
    </TechnicalStage>
  );
};

/**
 * ESCENA 5 (Párrafo 5):
 * Las gotas oscuras de agua son empujadas hacia afuera por una película protectora
 * brillante ("WD = Water Displacement").
 */
export const Scene5DesplazaAgua: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = WD40_SCENES.scene5DesplazaAgua;

  const displace = interpolate(frame, [45, 310], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sheen = interpolate(frame, [260, 440], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <TechnicalStage
      durationInFrames={sc.durationInFrames}
      subtitles={WD40_SUBTITLES.scene5DesplazaAgua}
      transitionIn="cut"
      sectionTag="05 · DESPLAZAMIENTO DE AGUA"
      badge={{
        text: "WD = Water Displacement",
        sublabel: "Expulsa humedad · Reduce fricción",
        accentColor: WD40_PALETTE.fluidBright,
        appearAtFrame: 120,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <TechnicalSvgDefs prefix="s5" />
        <TechnicalGridBackdrop prefix="s5" />

        <g transform="translate(0, 40)">
          <CutawayBoltThreads
            prefix="s5"
            rustLevel={0.28}
            fluidProgress={0.94}
            showWater
            waterDisplace={displace}
            cleanSheen={sheen}
          />

          {/* Flechas limpias mostrando expulsión lateral del agua */}
          {[865, 1055, 1245].map((y, idx) => (
            <g
              key={`disp-arr-${idx}`}
              opacity={interpolate(displace, [0.1, 0.45, 0.95], [0, 0.9, 0.35], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            >
              <line
                x1={355}
                y1={y}
                x2={240}
                y2={y - 16}
                stroke="#60A5FA"
                strokeWidth={4}
                strokeLinecap="round"
              />
              <polygon
                points={`232,${y - 17} 252,${y - 25} 248,${y - 6}`}
                fill="#60A5FA"
              />
              <line
                x1={725}
                y1={y}
                x2={840}
                y2={y - 16}
                stroke="#60A5FA"
                strokeWidth={4}
                strokeLinecap="round"
              />
              <polygon
                points={`848,${y - 17} 828,${y - 25} 832,${y - 6}`}
                fill="#60A5FA"
              />
            </g>
          ))}

          {/* Etiqueta de gotas H₂O desplazadas */}
          <g
            opacity={interpolate(frame, [70, 115], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          >
            <rect
              x={84}
              y={780}
              width={168}
              height={58}
              rx={12}
              fill="rgba(30, 58, 138, 0.85)"
              stroke="#60A5FA"
              strokeWidth={2}
            />
            <text
              x={168}
              y={818}
              textAnchor="middle"
              fill="#DBEAFE"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontWeight={800}
              fontSize={26}
            >
              H₂O FUERA
            </text>
          </g>
        </g>
      </svg>
    </TechnicalStage>
  );
};

/**
 * ESCENA 6 (Párrafo 6):
 * Indicador circular de tiempo minimalista ("Esperar 5–10 min") mientras el líquido
 * termina de llegar al último hilo de la rosca.
 */
export const Scene6PacienciaMinutos: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = WD40_SCENES.scene6PacienciaMinutos;

  // El líquido completa el último tramo hasta el fondo (0.68 -> 1.0)
  const finalPenetration = interpolate(frame, [40, sc.durationInFrames - 40], [0.64, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Progreso del cronómetro circular (0..1)
  const timerProgress = interpolate(frame, [60, sc.durationInFrames - 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const radius = 122;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - timerProgress);
  const minutesDisplay = Math.round(interpolate(timerProgress, [0, 1], [0, 10]));

  return (
    <TechnicalStage
      durationInFrames={sc.durationInFrames}
      subtitles={WD40_SUBTITLES.scene6PacienciaMinutos}
      transitionIn="zoomOut"
      sectionTag="06 · TIEMPO DE ACTUACIÓN"
      badge={{
        text: "Esperar 5–10 min",
        sublabel: "Dejar que llegue al último hilo",
        accentColor: WD40_PALETTE.fluidCore,
        appearAtFrame: 120,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <TechnicalSvgDefs prefix="s6" />
        <TechnicalGridBackdrop prefix="s6" />

        {/* Corte transversal ligeramente desplazado a la izquierda para dar aire al cronómetro */}
        <g transform="translate(-115, 45) scale(0.92) translate(55, 60)">
          <CutawayBoltThreads
            prefix="s6"
            rustLevel={0.2}
            fluidProgress={finalPenetration}
            cleanSheen={finalPenetration * 0.85}
          />
          {/* Destello cuando alcanza el último hilo inferior */}
          {finalPenetration > 0.92 ? (
            <ellipse
              cx={540}
              cy={1255}
              rx={165}
              ry={34}
              fill={WD40_PALETTE.fluidCore}
              opacity={interpolate(finalPenetration, [0.92, 1], [0, 0.52])}
              filter="url(#s6-glow-cyan)"
            />
          ) : null}
        </g>

        {/* Indicador circular de tiempo minimalista a la derecha */}
        <g transform="translate(825, 960)">
          <circle
            cx={0}
            cy={0}
            r={148}
            fill="rgba(15, 23, 42, 0.9)"
            stroke="#334155"
            strokeWidth={3}
          />
          {/* Pista del anillo */}
          <circle
            cx={0}
            cy={0}
            r={radius}
            fill="none"
            stroke="#1E293B"
            strokeWidth={14}
          />
          {/* Progreso del anillo cian */}
          <circle
            cx={0}
            cy={0}
            r={radius}
            fill="none"
            stroke={WD40_PALETTE.fluidCore}
            strokeWidth={14}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90)"
            filter="url(#s6-glow-cyan)"
          />
          {/* Aguja minimalista */}
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={-78}
            stroke={WD40_PALETTE.textPrimary}
            strokeWidth={5}
            strokeLinecap="round"
            transform={`rotate(${timerProgress * 360})`}
          />
          <circle cx={0} cy={0} r={8} fill={WD40_PALETTE.fluidBright} />

          {/* Lectura digital limpia */}
          <text
            x={0}
            y={56}
            textAnchor="middle"
            fill={WD40_PALETTE.textPrimary}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontWeight={900}
            fontSize={44}
          >
            {minutesDisplay} min
          </text>
          <text
            x={0}
            y={86}
            textAnchor="middle"
            fill={WD40_PALETTE.fluidBright}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontWeight={700}
            fontSize={20}
            letterSpacing="0.08em"
          >
            PENETRACIÓN {Math.round(finalPenetration * 100)}%
          </text>
        </g>
      </svg>
    </TechnicalStage>
  );
};

/**
 * ESCENA 7 (Párrafo 7):
 * La llave gira ahora suave y limpia en verde menta ("¡Aflojó! ✅"), con una nota
 * visual compacta: "Destraba ≠ Lubricante pesado".
 */
export const Scene7AflojoLubricante: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = WD40_SCENES.scene7AflojoLubricante;

  const turnSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 18, stiffness: 85, mass: 1 },
  });
  const wrenchAngle = interpolate(turnSpring, [0, 1], [-18, 48]);
  // El tornillo sube suavemente al aflojarse
  const boltLift = interpolate(turnSpring, [0, 1], [0, -56]);

  // Tarjeta compacta editorial "Destraba ≠ Lubricante pesado" al mencionar lubricante (185f)
  const noteEnter = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: { damping: 16, stiffness: 210, mass: 0.65 },
  });

  return (
    <TechnicalStage
      durationInFrames={sc.durationInFrames}
      subtitles={WD40_SUBTITLES.scene7AflojoLubricante}
      transitionIn="zoom"
      sectionTag="07 · LIBERACIÓN Y USO CORRECTO"
      badge={{
        text: "¡Aflojó! ✅",
        sublabel: "Destraba ≠ Lubricante pesado",
        accentColor: WD40_PALETTE.mintBright,
        appearAtFrame: 85,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <TechnicalSvgDefs prefix="s7" />
        <TechnicalGridBackdrop prefix="s7" />

        {/* Halo verde menta de liberación */}
        <circle
          cx={540}
          cy={940}
          r={340}
          fill="rgba(16, 185, 129, 0.09)"
        />

        {/* Placa base metálica */}
        <rect
          x={140}
          y={1145}
          width={800}
          height={130}
          rx={12}
          fill="#1E293B"
          stroke="#475569"
          strokeWidth={3}
        />
        <rect x={140} y={1145} width={800} height={130} rx={12} fill="url(#s7-hatch)" />

        {/* Tuerca limpia */}
        <rect
          x={405}
          y={1035}
          width={270}
          height={108}
          rx={12}
          fill="url(#s7-steel-h)"
          stroke="#94A3B8"
          strokeWidth={2.5}
        />

        {/* Tornillo limpio subiendo al aflojarse */}
        <g transform={`translate(0, ${boltLift})`}>
          <rect
            x={468}
            y={915}
            width={144}
            height={360}
            rx={6}
            fill="url(#s7-steel-h)"
            stroke="#94A3B8"
            strokeWidth={2.5}
          />
          {[945, 978, 1011, 1044].map((ry) => (
            <line
              key={`s7-th-${ry}`}
              x1={470}
              y1={ry}
              x2={610}
              y2={ry + 12}
              stroke="#334155"
              strokeWidth={4}
              opacity={0.7}
            />
          ))}
          <rect
            x={414}
            y={808}
            width={252}
            height={108}
            rx={14}
            fill="url(#s7-steel-h)"
            stroke={WD40_PALETTE.mintBright}
            strokeWidth={3}
          />

          {/* Llave girando limpia en acento verde menta */}
          <g transform={`translate(540, 862) rotate(${wrenchAngle})`}>
            <rect
              x={-450}
              y={-28}
              width={340}
              height={56}
              rx={22}
              fill="url(#s7-mint)"
              stroke="#A7F3D0"
              strokeWidth={3}
            />
            <path
              d="M -128 -62 L 62 -62 Q 92 -62 92 -38 L 92 -28 L -42 -28 L -42 28 L 92 28 L 92 38 Q 92 62 62 62 L -128 62 Q -156 62 -156 30 L -156 -30 Q -156 -62 -128 -62 Z"
              fill="url(#s7-mint)"
              stroke="#A7F3D0"
              strokeWidth={3}
            />
          </g>
        </g>

        {/* Arco de giro suave en verde menta */}
        <path
          d="M 235 670 A 330 330 0 0 1 450 535"
          fill="none"
          stroke={WD40_PALETTE.mintBright}
          strokeWidth={8}
          strokeLinecap="round"
          opacity={turnSpring}
        />
        <polygon
          points="460,532 426,522 438,554"
          fill={WD40_PALETTE.mintBright}
          opacity={turnSpring}
        />

        {/* Nota visual compacta: Destraba ≠ Lubricante pesado */}
        <g
          transform={`translate(540, 1410) scale(${interpolate(noteEnter, [0, 1], [0.9, 1])})`}
          opacity={noteEnter}
        >
          <rect
            x={-430}
            y={-64}
            width={860}
            height={128}
            rx={20}
            fill="rgba(15, 23, 42, 0.92)"
            stroke={WD40_PALETTE.amber}
            strokeWidth={2.5}
          />
          <text
            x={0}
            y={-12}
            textAnchor="middle"
            fill={WD40_PALETTE.amber}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontWeight={900}
            fontSize={32}
            letterSpacing="0.03em"
          >
            DESTRABA ≠ LUBRICANTE PESADO
          </text>
          <text
            x={0}
            y={34}
            textAnchor="middle"
            fill={WD40_PALETTE.textSecondary}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontWeight={700}
            fontSize={25}
          >
            Para piezas con carga: usar grasa o aceite específico
          </text>
        </g>
      </svg>
    </TechnicalStage>
  );
};
