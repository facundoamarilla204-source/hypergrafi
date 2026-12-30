import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  CartoonLightningBolt,
  CartoonRain,
  CartoonStickman,
  RAYOS_PALETTE,
  StormCartoonStage,
  StormClouds,
} from "../components/StormCartoonStage";
import { RAYOS_SCENES, RAYOS_SUBTITLES } from "../script";

/**
 * ESCENA 1 (Párrafo 1):
 * Calle de tormenta en perspectiva; stickman mira hacia arriba mientras
 * un rayo en zigzag ilumina el cielo y una línea recta punteada aparece tachada con "NO".
 */
export const Scene1HookTormenta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = RAYOS_SCENES.scene1HookTormenta.durationInFrames;

  // Línea recta punteada aparece con "línea recta" (~95f) y se tacha con "NO" (~128f)
  const straightProg = interpolate(frame, [78, 122], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const noStamp = spring({
    frame: Math.max(0, frame - 126),
    fps,
    config: { damping: 11, stiffness: 290, mass: 0.55 },
  });

  // Rayo zigzag cae en "zigzag roto" (~215f) y vuelve a destellar en "electricidad" (~495f)
  const boltProg = interpolate(frame, [212, 232], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flash1 =
    frame >= 218 && frame <= 246
      ? interpolate(frame, [218, 224, 246], [0, 0.58, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const flash2 =
    frame >= 496 && frame <= 524
      ? interpolate(frame, [496, 502, 524], [0, 0.42, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const flash = Math.max(flash1, flash2);

  // Micro cámara lenta empujando hacia la tormenta
  const camScale = interpolate(frame, [0, dur], [1, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const mainBolt =
    "650,350 565,545 710,700 520,910 675,1095 505,1315 620,1490";
  const branchL = "565,545 435,665 465,770";
  const branchR = "710,700 845,830 800,960";

  return (
    <StormCartoonStage
      durationInFrames={dur}
      subtitles={RAYOS_SUBTITLES.scene1HookTormenta}
      transitionIn="zoom"
      flashIntensity={flash}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "540px 960px",
        }}
      >
        <defs>
          <linearGradient id="s1Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070B19" />
            <stop offset="48%" stopColor="#132248" />
            <stop offset="78%" stopColor="#1E3A64" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#s1Sky)" />

        {/* Edificios laterales en perspectiva profunda */}
        <path
          d="M -10 1440 L -10 1040 L 175 1130 L 175 1440 Z"
          fill="#111C38"
          stroke={RAYOS_PALETTE.ink}
          strokeWidth={8}
        />
        <rect x={35} y={1175} width={34} height={44} rx={4} fill="#FACC15" opacity={0.75} />
        <rect x={95} y={1200} width={34} height={44} rx={4} fill="#38BDF8" opacity={0.5} />
        <path
          d="M 905 1440 L 905 1125 L 1090 1020 L 1090 1440 Z"
          fill="#111C38"
          stroke={RAYOS_PALETTE.ink}
          strokeWidth={8}
        />
        <rect x={955} y={1185} width={36} height={44} rx={4} fill="#FACC15" opacity={0.68} />

        {/* Calle mojada en perspectiva */}
        <polygon
          points="0,1440 1080,1440 1080,1920 0,1920"
          fill={RAYOS_PALETTE.groundDark}
          stroke={RAYOS_PALETTE.ink}
          strokeWidth={8}
        />
        <polygon
          points="365,1440 715,1440 990,1920 90,1920"
          fill={RAYOS_PALETTE.roadDark}
          stroke={RAYOS_PALETTE.ink}
          strokeWidth={8}
        />
        {/* Línea central de calle */}
        <line
          x1={540}
          y1={1470}
          x2={540}
          y2={1890}
          stroke="#475569"
          strokeWidth={10}
          strokeDasharray="46 38"
        />

        {/* Reflejo eléctrico en el asfalto */}
        {boltProg > 0.7 ? (
          <ellipse
            cx={620}
            cy={1560}
            rx={185}
            ry={34}
            fill="rgba(34, 211, 238, 0.34)"
          />
        ) : null}

        <CartoonRain frame={frame} count={36} opacity={0.44} />
        <StormClouds frame={frame} flashIntensity={flash + (boltProg > 0.5 ? 0.35 : 0)} />

        {/* Línea recta punteada tachada con "NO" */}
        {straightProg > 0.01 ? (
          <g>
            <line
              x1={310}
              y1={420}
              x2={310}
              y2={420 + 980 * straightProg}
              stroke="rgba(255, 253, 245, 0.72)"
              strokeWidth={10}
              strokeDasharray="24 22"
              strokeLinecap="round"
            />
            {frame >= 126 ? (
              <g
                transform={`translate(310, 910) scale(${interpolate(noStamp, [0, 1], [1.9, 1])}) rotate(-10)`}
                opacity={noStamp}
              >
                <line
                  x1={-110}
                  y1={-75}
                  x2={110}
                  y2={75}
                  stroke={RAYOS_PALETTE.dangerRed}
                  strokeWidth={18}
                  strokeLinecap="round"
                />
                <line
                  x1={110}
                  y1={-75}
                  x2={-110}
                  y2={75}
                  stroke={RAYOS_PALETTE.dangerRed}
                  strokeWidth={18}
                  strokeLinecap="round"
                />
                <rect
                  x={-76}
                  y={-44}
                  width={152}
                  height={88}
                  rx={20}
                  fill={RAYOS_PALETTE.dangerRed}
                  stroke={RAYOS_PALETTE.ink}
                  strokeWidth={8}
                />
                <text
                  x={0}
                  y={19}
                  textAnchor="middle"
                  fill="#FFFDF5"
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontWeight={900}
                  fontSize={52}
                >
                  NO
                </text>
              </g>
            ) : null}
          </g>
        ) : null}

        {/* Rayo zigzag principal */}
        {boltProg > 0.01 ? (
          <g opacity={0.86 + Math.sin(frame * 0.9) * 0.14}>
            <CartoonLightningBolt
              points={branchL}
              progress={boltProg}
              thickness={10}
              color={RAYOS_PALETTE.electricCyan}
            />
            <CartoonLightningBolt
              points={branchR}
              progress={boltProg}
              thickness={10}
              color={RAYOS_PALETTE.electricCyan}
            />
            <CartoonLightningBolt
              points={mainBolt}
              progress={boltProg}
              thickness={22}
              color={RAYOS_PALETTE.electricYellow}
            />
          </g>
        ) : null}

        {/* Stickman mirando hacia arriba sorprendido */}
        <CartoonStickman
          x={265}
          y={1590}
          scale={1.45}
          pose={frame >= 215 ? "lookUpShock" : "pointUp"}
          shirtColor="#F97316"
          frame={frame}
        />
      </svg>
    </StormCartoonStage>
  );
};

/**
 * ESCENA 2 (Párrafo 2):
 * Zoom al espacio entre nube y suelo con partículas de aire estilizadas
 * actuando como obstáculos/muros que frenan el paso directo.
 */
export const Scene2AireAislante: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = RAYOS_SCENES.scene2AireAislante.durationInFrames;

  // Muros de aire cel-shaded aparecen escalonados
  const barriers = [
    { x: 540, y: 690, w: 320, h: 74, label: "AIRE", delay: 22 },
    { x: 350, y: 940, w: 300, h: 74, label: "AISLANTE", delay: 56 },
    { x: 690, y: 1170, w: 310, h: 74, label: "BLOQUEO", delay: 92 },
    { x: 480, y: 1390, w: 330, h: 74, label: "RESISTENCIA", delay: 128 },
  ];

  // Intento directo que rebota contra el primer muro
  const directTry = interpolate(frame, [40, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bounceSpark =
    frame >= 92 && frame <= 145
      ? Math.sin((frame - 92) * 0.45) * 0.5 + 0.5
      : 0;

  // Descarga rompiendo camino a los tumbos (desde "rompiendo camino" local ~335f)
  const jaggedProg = interpolate(frame, [265, 420], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zigzagAround =
    "540,390 540,610 315,695 245,865 565,980 420,1150 385,1275 765,1345 640,1565";

  return (
    <StormCartoonStage
      durationInFrames={dur}
      subtitles={RAYOS_SUBTITLES.scene2AireAislante}
      transitionIn="slideLeft"
      badge={{
        text: "🧱 AIRE = AISLANTE",
        accentColor: RAYOS_PALETTE.electricCyan,
        textColor: RAYOS_PALETTE.ink,
        top: 1620,
        appearAtFrame: 62,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="s2Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#091026" />
            <stop offset="50%" stopColor="#162854" />
            <stop offset="100%" stopColor="#101B36" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#s2Sky)" />

        {/* Grilla técnica sutil estilo cel-shaded */}
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={i}
            x1={0}
            y1={420 + i * 115}
            x2={1080}
            y2={420 + i * 115}
            stroke="rgba(165, 243, 252, 0.08)"
            strokeWidth={3}
          />
        ))}

        {/* Partículas de aire flotando como obstáculos */}
        {Array.from({ length: 24 }, (_, i) => {
          const cx = ((i * 197 + 110) % 940) + 70;
          const cy = 500 + ((i * 151) % 1020);
          const floatY = Math.sin(frame * 0.06 + i) * 12;
          const r = 18 + (i % 3) * 8;
          return (
            <g key={i} transform={`translate(${cx}, ${cy + floatY})`}>
              <circle
                r={r}
                fill="#1E3A5F"
                stroke={RAYOS_PALETTE.ink}
                strokeWidth={5}
              />
              <circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.25} fill="rgba(165, 243, 252, 0.35)" />
            </g>
          );
        })}

        {/* Nube superior cargada */}
        <StormClouds frame={frame} flashIntensity={0.45} yOffset={-15} />

        {/* Muros de moléculas de aire bloqueando el paso recto */}
        {barriers.map((b, idx) => {
          const pop = spring({
            frame: Math.max(0, frame - b.delay),
            fps,
            config: { damping: 13, stiffness: 220, mass: 0.65 },
          });
          const sway = Math.sin(frame * 0.05 + idx * 1.4) * 8;
          return (
            <g
              key={b.label}
              transform={`translate(${b.x + sway}, ${b.y}) scale(${pop})`}
              opacity={pop}
            >
              <rect
                x={-b.w / 2}
                y={-b.h / 2}
                width={b.w}
                height={b.h}
                rx={22}
                fill="#293B66"
                stroke={RAYOS_PALETTE.ink}
                strokeWidth={8}
              />
              <rect
                x={-b.w / 2 + 10}
                y={-b.h / 2 + 8}
                width={b.w - 20}
                height={18}
                rx={9}
                fill="rgba(165, 243, 252, 0.24)"
              />
              <text
                x={0}
                y={12}
                textAnchor="middle"
                fill="#E0F2FE"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontWeight={900}
                fontSize={32}
                letterSpacing="0.06em"
              >
                {b.label}
              </text>
            </g>
          );
        })}

        {/* Rayo directo frenado contra el primer muro */}
        {directTry > 0.01 ? (
          <g>
            <line
              x1={540}
              y1={390}
              x2={540}
              y2={390 + 250 * directTry}
              stroke={RAYOS_PALETTE.dangerRed}
              strokeWidth={14}
              strokeLinecap="round"
              strokeDasharray="20 14"
            />
            {bounceSpark > 0.05 ? (
              <g transform="translate(540, 645)" opacity={bounceSpark}>
                <circle r={34} fill={RAYOS_PALETTE.dangerRed} opacity={0.45} />
                <text
                  x={0}
                  y={14}
                  textAnchor="middle"
                  fill="#FFFDF5"
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontWeight={900}
                  fontSize={44}
                >
                  ✕
                </text>
              </g>
            ) : null}
          </g>
        ) : null}

        {/* Descarga rompiendo camino a los tumbos alrededor de los bloques */}
        {jaggedProg > 0.01 ? (
          <CartoonLightningBolt
            points={zigzagAround}
            progress={jaggedProg}
            thickness={15}
            color={RAYOS_PALETTE.electricYellow}
            glowColor={RAYOS_PALETTE.electricCyan}
          />
        ) : null}

        {/* Suelo inferior */}
        <rect
          x={-10}
          y={1560}
          width={1100}
          height={370}
          fill={RAYOS_PALETTE.groundDark}
          stroke={RAYOS_PALETTE.ink}
          strokeWidth={10}
        />
      </svg>
    </StormCartoonStage>
  );
};

/**
 * ESCENA 3 (Párrafo 3):
 * Animación en cámara lenta de ramales finos (trazadores) avanzando por etapas
 * y probando desvíos ("Tanteando camino").
 */
export const Scene3Trazadores: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = RAYOS_SCENES.scene3Trazadores.durationInFrames;

  // Avance por pasos (stepped leader) en cámara lenta
  const step1 = interpolate(frame, [30, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const step2 = interpolate(frame, [115, 220], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const step3 = interpolate(frame, [215, 340], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const step4 = interpolate(frame, [330, 460], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Nodos donde el trazador frena, tantea y se divide
  const probeNodes = [
    { x: 485, y: 635, at: 115 },
    { x: 640, y: 880, at: 215 },
    { x: 465, y: 1150, at: 330 },
    { x: 605, y: 1410, at: 430 },
  ];

  return (
    <StormCartoonStage
      durationInFrames={dur}
      subtitles={RAYOS_SUBTITLES.scene3Trazadores}
      transitionIn="zoom"
      badge={{
        text: "🔍 Tanteando camino",
        accentColor: RAYOS_PALETTE.electricYellow,
        textColor: RAYOS_PALETTE.ink,
        top: 1610,
        appearAtFrame: 335,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="s3Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#060A18" />
            <stop offset="55%" stopColor="#101D3E" />
            <stop offset="100%" stopColor="#152A54" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#s3Sky)" />
        <CartoonRain frame={Math.floor(frame * 0.35)} count={26} opacity={0.28} />
        <StormClouds frame={frame} flashIntensity={0.28} yOffset={-20} />

        {/* Etiqueta discreta de cámara lenta */}
        <g transform="translate(815, 445)">
          <rect
            x={-170}
            y={-30}
            width={340}
            height={58}
            rx={29}
            fill="rgba(15, 23, 42, 0.85)"
            stroke={RAYOS_PALETTE.electricCyan}
            strokeWidth={4}
          />
          <text
            x={0}
            y={10}
            textAnchor="middle"
            fill={RAYOS_PALETTE.electricCyanSoft}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontWeight={900}
            fontSize={28}
          >
            ⏱ CÁMARA LENTA
          </text>
        </g>

        {/* Trazadores finos avanzando por pasos */}
        <CartoonLightningBolt
          points="540,365 510,500 485,635"
          progress={step1}
          thickness={9}
          color={RAYOS_PALETTE.electricCyan}
          glowColor={RAYOS_PALETTE.electricCyan}
          opacity={0.92}
        />
        {/* Ramal secundario muerto 1 */}
        <CartoonLightningBolt
          points="485,635 335,745 270,855"
          progress={step2}
          thickness={6}
          color={RAYOS_PALETTE.electricCyanSoft}
          glowColor={RAYOS_PALETTE.electricCyan}
          opacity={0.5}
        />
        {/* Paso 2 principal */}
        <CartoonLightningBolt
          points="485,635 585,755 640,880"
          progress={step2}
          thickness={9}
          color={RAYOS_PALETTE.electricCyan}
          glowColor={RAYOS_PALETTE.electricCyan}
        />
        {/* Ramal secundario muerto 2 */}
        <CartoonLightningBolt
          points="640,880 795,975 860,1090"
          progress={step3}
          thickness={6}
          color={RAYOS_PALETTE.electricCyanSoft}
          glowColor={RAYOS_PALETTE.electricCyan}
          opacity={0.48}
        />
        {/* Paso 3 principal */}
        <CartoonLightningBolt
          points="640,880 535,1015 465,1150"
          progress={step3}
          thickness={9}
          color={RAYOS_PALETTE.electricCyan}
          glowColor={RAYOS_PALETTE.electricCyan}
        />
        {/* Ramal secundario muerto 3 */}
        <CartoonLightningBolt
          points="465,1150 325,1275 300,1380"
          progress={step4}
          thickness={6}
          color={RAYOS_PALETTE.electricCyanSoft}
          glowColor={RAYOS_PALETTE.electricCyan}
          opacity={0.48}
        />
        {/* Paso 4 principal */}
        <CartoonLightningBolt
          points="465,1150 565,1280 605,1410"
          progress={step4}
          thickness={10}
          color={RAYOS_PALETTE.electricYellowSoft}
          glowColor={RAYOS_PALETTE.electricCyan}
        />

        {/* Pulsos de sondeo en cada paso */}
        {probeNodes.map((n, i) => {
          if (frame < n.at) return null;
          const age = frame - n.at;
          const ringR = interpolate(age, [0, 38], [10, 68], { extrapolateRight: "clamp" });
          const ringOp = interpolate(age, [0, 12, 38], [0, 0.9, 0.15], { extrapolateRight: "clamp" });
          return (
            <g key={i} transform={`translate(${n.x}, ${n.y})`}>
              <circle
                r={ringR}
                fill="none"
                stroke={RAYOS_PALETTE.electricCyan}
                strokeWidth={5}
                opacity={ringOp}
              />
              <circle
                r={12}
                fill={RAYOS_PALETTE.whiteCore}
                stroke={RAYOS_PALETTE.ink}
                strokeWidth={4}
              />
            </g>
          );
        })}
      </svg>
    </StormCartoonStage>
  );
};

/**
 * ESCENA 4 (Párrafo 4):
 * Etiquetas visuales cortas sobre los quiebres del rayo:
 * "Humedad", "Temperatura" y "Polvo / cargas" desviando el trazo.
 */
export const Scene4FactoresDesvio: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = RAYOS_SCENES.scene4FactoresDesvio.durationInFrames;

  const boltProg = interpolate(frame, [15, 290], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Sincronizado con las palabras exactas de P4 (scene4 empieza en 1500f):
  // humedad (~108f), temperatura (~156f), polvo/cargas (~218f)
  const factors = [
    {
      label: "💧 Humedad",
      x: 340,
      y: 720,
      tagX: 690,
      tagY: 705,
      color: "#38BDF8",
      at: 96,
    },
    {
      label: "🌡️ Temperatura",
      x: 715,
      y: 1055,
      tagX: 330,
      tagY: 1045,
      color: "#FB923C",
      at: 148,
    },
    {
      label: "⚡ Polvo / cargas",
      x: 410,
      y: 1385,
      tagX: 725,
      tagY: 1385,
      color: "#FACC15",
      at: 210,
    },
  ];

  const mainPath = "540,390 480,555 340,720 615,890 715,1055 520,1220 410,1385 570,1575";

  return (
    <StormCartoonStage
      durationInFrames={dur}
      subtitles={RAYOS_SUBTITLES.scene4FactoresDesvio}
      transitionIn="slideLeft"
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="s4Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#091026" />
            <stop offset="50%" stopColor="#162952" />
            <stop offset="100%" stopColor="#0E1A35" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#s4Sky)" />
        <StormClouds frame={frame} flashIntensity={0.35} yOffset={-35} />

        {/* Zonas de perturbación atmosférica en cada quiebre */}
        {factors.map((f) => {
          const pop = spring({
            frame: Math.max(0, frame - f.at),
            fps,
            config: { damping: 12, stiffness: 240, mass: 0.6 },
          });
          return (
            <g key={f.label} opacity={pop}>
              {/* Bolsillo atmosférico cel-shaded */}
              <circle
                cx={f.x}
                cy={f.y}
                r={86 * pop}
                fill={f.color}
                opacity={0.22}
                stroke={f.color}
                strokeWidth={5}
                strokeDasharray="16 12"
              />
              {/* Línea conectora hacia la etiqueta */}
              <line
                x1={f.x}
                y1={f.y}
                x2={f.tagX}
                y2={f.tagY}
                stroke={RAYOS_PALETTE.ink}
                strokeWidth={11}
                strokeLinecap="round"
              />
              <line
                x1={f.x}
                y1={f.y}
                x2={f.tagX}
                y2={f.tagY}
                stroke={f.color}
                strokeWidth={5}
                strokeLinecap="round"
              />
              {/* Pill editorial cel-shaded */}
              <g transform={`translate(${f.tagX}, ${f.tagY}) scale(${pop})`}>
                <rect
                  x={-205}
                  y={-42}
                  width={410}
                  height={84}
                  rx={24}
                  fill={f.color}
                  stroke={RAYOS_PALETTE.ink}
                  strokeWidth={7}
                />
                <text
                  x={0}
                  y={15}
                  textAnchor="middle"
                  fill={RAYOS_PALETTE.ink}
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontWeight={900}
                  fontSize={38}
                >
                  {f.label}
                </text>
              </g>
            </g>
          );
        })}

        {/* Rayo doblando exactamente en cada factor */}
        <CartoonLightningBolt
          points={mainPath}
          progress={boltProg}
          thickness={17}
          color={RAYOS_PALETTE.electricYellow}
          glowColor={RAYOS_PALETTE.electricCyan}
        />

        {/* Puntos de quiebre resaltados */}
        {factors.map((f) =>
          frame >= f.at ? (
            <circle
              key={`${f.label}-dot`}
              cx={f.x}
              cy={f.y}
              r={16}
              fill={RAYOS_PALETTE.whiteCore}
              stroke={RAYOS_PALETTE.ink}
              strokeWidth={6}
            />
          ) : null
        )}
      </svg>
    </StormCartoonStage>
  );
};

/**
 * ESCENA 5 (Párrafo 5):
 * Desde el suelo o un pararrayos/árbol sube un destello breve
 * que conecta con la rama principal ("Conexión").
 */
export const Scene5ConexionTierra: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = RAYOS_SCENES.scene5ConexionTierra.durationInFrames;

  // Rama descendente baja hasta y=1080
  const downProg = interpolate(frame, [10, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Destello ascendente sube desde el pararrayos ("sube desde tierra" ~182f)
  const upProg = interpolate(frame, [170, 232], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Momento de conexión (~232f)
  const connected = frame >= 230;
  const connectPop = spring({
    frame: Math.max(0, frame - 230),
    fps,
    config: { damping: 11, stiffness: 280, mass: 0.55 },
  });
  const shockRingR = interpolate(frame, [230, 290], [20, 240], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shockRingOp = interpolate(frame, [230, 244, 290], [0, 0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flash =
    frame >= 230 && frame <= 260
      ? interpolate(frame, [230, 236, 260], [0, 0.5, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <StormCartoonStage
      durationInFrames={dur}
      subtitles={RAYOS_SUBTITLES.scene5ConexionTierra}
      transitionIn="zoom"
      flashIntensity={flash}
      badge={{
        text: "⚡ CONEXIÓN",
        accentColor: RAYOS_PALETTE.electricCyan,
        textColor: RAYOS_PALETTE.ink,
        top: 1620,
        appearAtFrame: 232,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="s5Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070C1E" />
            <stop offset="60%" stopColor="#142754" />
            <stop offset="100%" stopColor="#1B3563" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#s5Sky)" />
        <CartoonRain frame={frame} count={32} opacity={0.36} />
        <StormClouds frame={frame} flashIntensity={flash + 0.3} yOffset={-20} />

        {/* Suelo y colina cel-shaded */}
        <path
          d="M -20 1540 Q 260 1480 540 1525 Q 820 1570 1100 1500 L 1100 1940 L -20 1940 Z"
          fill="#162338"
          stroke={RAYOS_PALETTE.ink}
          strokeWidth={10}
        />

        {/* Árbol cartoon a la izquierda */}
        <g transform="translate(220, 1495)">
          <rect
            x={-22}
            y={-120}
            width={44}
            height={135}
            rx={10}
            fill="#5B3A29"
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={8}
          />
          <circle cx={0} cy={-175} r={86} fill="#1E4D3B" stroke={RAYOS_PALETTE.ink} strokeWidth={8} />
          <circle cx={-56} cy={-135} r={58} fill="#193F31" stroke={RAYOS_PALETTE.ink} strokeWidth={8} />
          <circle cx={58} cy={-135} r={58} fill="#193F31" stroke={RAYOS_PALETTE.ink} strokeWidth={8} />
        </g>

        {/* Torre / pararrayos metálico cel-shaded al centro */}
        <g transform="translate(555, 1520)">
          <polygon
            points="-65,20 -26,-165 26,-165 65,20"
            fill="#334155"
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={9}
          />
          <line
            x1={0}
            y1={-165}
            x2={0}
            y2={-275}
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={16}
            strokeLinecap="round"
          />
          <line
            x1={0}
            y1={-165}
            x2={0}
            y2={-275}
            stroke="#94A3B8"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <circle
            cx={0}
            cy={-282}
            r={18}
            fill={upProg > 0.05 ? RAYOS_PALETTE.electricYellow : "#CBD5E1"}
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={6}
          />
        </g>

        {/* Rama descendente desde la nube */}
        <CartoonLightningBolt
          points="595,355 510,550 635,740 495,930 555,1075"
          progress={downProg}
          thickness={connected ? 18 : 11}
          color={connected ? RAYOS_PALETTE.electricYellow : RAYOS_PALETTE.electricCyan}
          glowColor={RAYOS_PALETTE.electricCyan}
        />

        {/* Destello breve que sube desde el pararrayos */}
        {upProg > 0.01 ? (
          <CartoonLightningBolt
            points="555,1235 585,1165 538,1120 555,1075"
            progress={upProg}
            thickness={connected ? 18 : 12}
            color={RAYOS_PALETTE.electricYellow}
            glowColor={RAYOS_PALETTE.electricCyan}
          />
        ) : null}

        {/* Explosión de conexión en el punto de encuentro */}
        {connected ? (
          <g transform="translate(555, 1075)">
            <circle
              r={shockRingR}
              fill="none"
              stroke={RAYOS_PALETTE.electricCyan}
              strokeWidth={10}
              opacity={shockRingOp}
            />
            <circle
              r={46 * connectPop}
              fill={RAYOS_PALETTE.electricYellow}
              stroke={RAYOS_PALETTE.ink}
              strokeWidth={7}
            />
            <circle r={22 * connectPop} fill={RAYOS_PALETTE.whiteCore} />
          </g>
        ) : null}
      </svg>
    </StormCartoonStage>
  );
};

/**
 * ESCENA 6 (Párrafo 6):
 * Descarga principal brillante recorriendo el zigzag completo
 * en un golpe limpio con flash controlado.
 */
export const Scene6FogonazoPrincipal: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = RAYOS_SCENES.scene6FogonazoPrincipal.durationInFrames;

  // Fogonazo principal sincronizado a "fogonazo principal" (~44f)
  const strikeProg = interpolate(frame, [40, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Flash controlado (pico brillante corto + rebote)
  const flash =
    frame >= 44 && frame <= 92
      ? interpolate(frame, [44, 52, 68, 92], [0, 0.62, 0.25, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Micro temblor de cámara en el impacto
  const shakeAmt =
    frame >= 46 && frame <= 78
      ? interpolate(frame, [46, 78], [16, 0], { extrapolateRight: "clamp" })
      : 0;
  const shakeX = Math.sin(frame * 2.4) * shakeAmt;
  const shakeY = Math.cos(frame * 2.9) * shakeAmt * 0.7;

  const flicker = frame >= 58 ? 0.88 + Math.sin(frame * 1.3) * 0.12 : 1;

  const mainChannel =
    "585,330 480,535 660,715 445,945 630,1150 455,1375 565,1565";
  const branch1 = "480,535 320,665 360,785";
  const branch2 = "660,715 835,860 785,990";
  const branch3 = "445,945 275,1095 315,1215";

  return (
    <StormCartoonStage
      durationInFrames={dur}
      subtitles={RAYOS_SUBTITLES.scene6FogonazoPrincipal}
      transitionIn="cut"
      flashIntensity={flash}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ transform: `translate(${shakeX}px, ${shakeY}px)` }}
      >
        <defs>
          <linearGradient id="s6Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#080F24" />
            <stop offset="50%" stopColor="#1A3268" />
            <stop offset="100%" stopColor="#0F1C3A" />
          </linearGradient>
          <radialGradient id="s6Glow" cx="52%" cy="52%" r="52%">
            <stop offset="0%" stopColor="rgba(250, 204, 21, 0.42)" />
            <stop offset="48%" stopColor="rgba(34, 211, 238, 0.25)" />
            <stop offset="100%" stopColor="rgba(8, 15, 36, 0)" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#s6Sky)" />
        {frame >= 44 ? (
          <rect
            x={0}
            y={0}
            width={1080}
            height={1920}
            fill="url(#s6Glow)"
            opacity={flicker}
          />
        ) : null}

        {/* Horizonte urbano iluminado */}
        <polygon
          points="0,1520 1080,1520 1080,1920 0,1920"
          fill="#111B30"
          stroke={RAYOS_PALETTE.ink}
          strokeWidth={10}
        />

        {/* Cráter / destello en el suelo */}
        {frame >= 54 ? (
          <g transform="translate(565, 1565)" opacity={flicker}>
            <ellipse rx={235} ry={48} fill="rgba(34, 211, 238, 0.38)" />
            <ellipse rx={115} ry={24} fill="rgba(250, 204, 21, 0.72)" />
          </g>
        ) : null}

        <CartoonRain frame={frame} count={40} opacity={0.48} />
        <StormClouds frame={frame} flashIntensity={frame >= 44 ? 0.95 : 0.3} yOffset={-10} />

        {/* Guía tenue previa del canal armado */}
        <polyline
          points={mainChannel}
          fill="none"
          stroke={RAYOS_PALETTE.electricCyan}
          strokeWidth={7}
          opacity={0.35}
          strokeDasharray="14 14"
        />

        {/* Fogonazo principal recorriendo el zigzag completo */}
        {strikeProg > 0.01 ? (
          <g opacity={flicker}>
            <CartoonLightningBolt
              points={branch1}
              progress={strikeProg}
              thickness={12}
              color={RAYOS_PALETTE.electricCyan}
            />
            <CartoonLightningBolt
              points={branch2}
              progress={strikeProg}
              thickness={13}
              color={RAYOS_PALETTE.electricCyan}
            />
            <CartoonLightningBolt
              points={branch3}
              progress={strikeProg}
              thickness={11}
              color={RAYOS_PALETTE.electricCyan}
            />
            <CartoonLightningBolt
              points={mainChannel}
              progress={strikeProg}
              thickness={30}
              color={RAYOS_PALETTE.electricYellow}
              glowColor={RAYOS_PALETTE.electricCyan}
            />
          </g>
        ) : null}

        {/* Stickman cubriéndose/asombrado por el fogonazo */}
        <CartoonStickman
          x={220}
          y={1635}
          scale={1.32}
          pose="lookUpShock"
          shirtColor="#F97316"
          frame={frame}
        />
      </svg>
    </StormCartoonStage>
  );
};

/**
 * ESCENA 7 (Párrafo 7):
 * Congelado editorial del rayo ramificado mostrando por qué queda
 * esa forma orgánica y no geométrica.
 */
export const Scene7CongeladoEditorial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = RAYOS_SCENES.scene7CongeladoEditorial.durationInFrames;

  // Etiquetas editoriales sincronizadas: "ramas" (~40f), "quiebres bruscos" (~80f), "mano alzada" (~210f)
  const callouts = [
    { text: "RAMAS", x: 255, y: 740, tx: 375, ty: 785, at: 32, color: RAYOS_PALETTE.electricCyan },
    { text: "QUIEBRES BRUSCOS", x: 790, y: 1030, tx: 615, ty: 1075, at: 74, color: RAYOS_PALETTE.electricYellow },
    { text: "TRAZO ORGÁNICO", x: 770, y: 1410, tx: 545, ty: 1365, at: 155, color: "#A78BFA" },
  ];

  const mainChannel =
    "560,415 470,605 640,765 440,965 615,1145 475,1345 570,1525";
  const b1 = "470,605 335,735 375,845";
  const b2 = "640,765 785,895 750,1010";
  const b3 = "440,965 305,1105 340,1225";

  return (
    <StormCartoonStage
      durationInFrames={dur}
      subtitles={RAYOS_SUBTITLES.scene7CongeladoEditorial}
      transitionIn="zoomOut"
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="s7Bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090E20" />
            <stop offset="50%" stopColor="#142347" />
            <stop offset="100%" stopColor="#0C142B" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#s7Bg)" />

        {/* Marco editorial tipo lámina / freeze-frame */}
        <rect
          x={52}
          y={405}
          width={976}
          height={1205}
          rx={36}
          fill="rgba(15, 23, 42, 0.55)"
          stroke="rgba(165, 243, 252, 0.3)"
          strokeWidth={5}
        />

        {/* Línea geométrica recta fantasma comparativa */}
        <line
          x1={560}
          y1={445}
          x2={560}
          y2={1525}
          stroke="rgba(239, 68, 68, 0.35)"
          strokeWidth={6}
          strokeDasharray="18 18"
        />

        {/* Rayo congelado ramificado */}
        <CartoonLightningBolt points={b1} thickness={11} color={RAYOS_PALETTE.electricCyan} />
        <CartoonLightningBolt points={b2} thickness={11} color={RAYOS_PALETTE.electricCyan} />
        <CartoonLightningBolt points={b3} thickness={10} color={RAYOS_PALETTE.electricCyan} />
        <CartoonLightningBolt points={mainChannel} thickness={22} color={RAYOS_PALETTE.electricYellow} />

        {/* Anotaciones editoriales animadas */}
        {callouts.map((c) => {
          const pop = spring({
            frame: Math.max(0, frame - c.at),
            fps,
            config: { damping: 13, stiffness: 245, mass: 0.6 },
          });
          return (
            <g key={c.text} opacity={pop}>
              <line
                x1={c.x}
                y1={c.y}
                x2={c.tx}
                y2={c.ty}
                stroke={RAYOS_PALETTE.ink}
                strokeWidth={10}
                strokeLinecap="round"
              />
              <line
                x1={c.x}
                y1={c.y}
                x2={c.tx}
                y2={c.ty}
                stroke={c.color}
                strokeWidth={4.5}
                strokeLinecap="round"
              />
              <circle
                cx={c.tx}
                cy={c.ty}
                r={10}
                fill={RAYOS_PALETTE.whiteCore}
                stroke={RAYOS_PALETTE.ink}
                strokeWidth={4}
              />
              <g transform={`translate(${c.x}, ${c.y}) scale(${pop})`}>
                <rect
                  x={-175}
                  y={-34}
                  width={350}
                  height={68}
                  rx={18}
                  fill={c.color}
                  stroke={RAYOS_PALETTE.ink}
                  strokeWidth={6}
                />
                <text
                  x={0}
                  y={11}
                  textAnchor="middle"
                  fill={RAYOS_PALETTE.ink}
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontWeight={900}
                  fontSize={29}
                >
                  {c.text}
                </text>
              </g>
            </g>
          );
        })}

        {/* Stickman en esquina inferior señalando el esquema */}
        <CartoonStickman
          x={225}
          y={1665}
          scale={1.32}
          pose="pointUp"
          shirtColor="#F97316"
          frame={frame}
        />
      </svg>
    </StormCartoonStage>
  );
};
