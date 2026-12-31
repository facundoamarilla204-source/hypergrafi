import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  BUS_PALETTE,
  BusInteriorBackdrop,
  BusSvgDefs,
  CartoonBusStage,
  ExpressiveStickman,
  GuardBrainCharacter,
} from "../components/CartoonBusStage";
import { COLECTIVO_SCENES, COLECTIVO_SUBTITLES } from "../script";

/* ============================================================================
 * ESCENA 1 (Párrafo 1): Interior de colectivo en perspectiva; stickman
 * cabeceando dormido ("Zzz...") hasta que abre los ojos de golpe (473f) y
 * toca el timbre (547f, "¡JUSTO A TIEMPO! 🔔").
 * ========================================================================== */
export const Scene1HookColectivo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = COLECTIVO_SCENES.scene1HookColectivo;

  const isWaking = frame >= 470;
  const isPressingBell = frame >= 544;

  // Cabeceo dormido que se frena de golpe al despertar
  const dozeTilt = isWaking
    ? interpolate(frame, [470, 484], [-18, 2], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : -14 + Math.sin(frame * 0.08) * 11;

  // Brazo derecho estirándose rápido hacia el botón STOP
  const reach = isPressingBell
    ? spring({
        frame: frame - 544,
        fps,
        config: { damping: 11, stiffness: 260, mass: 0.6 },
      })
    : 0;

  // Suave vibración constante del colectivo en marcha
  const busBump = Math.sin(frame * 0.25) * 4 + Math.sin(frame * 0.72) * 2;

  // Pequeño zoom dramático cuando abre los ojos de golpe
  const wakeZoom = isWaking
    ? interpolate(
        spring({
          frame: frame - 470,
          fps,
          config: { damping: 14, stiffness: 210, mass: 0.7 },
        }),
        [0, 1],
        [1, 1.07]
      )
    : 1;

  return (
    <CartoonBusStage
      durationInFrames={sc.durationInFrames}
      subtitles={COLECTIVO_SUBTITLES.scene1HookColectivo}
      transitionIn="zoom"
      badge={{
        text: "¡JUSTO A TIEMPO! 🔔",
        accentColor: BUS_PALETTE.yellow,
        textColor: BUS_PALETTE.ink,
        appearAtFrame: 548,
        top: 1540,
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ transform: `scale(${wakeZoom})`, transformOrigin: "540px 1100px" }}
      >
        <BusSvgDefs prefix="bus" />
        <BusInteriorBackdrop
          prefix="bus"
          scrollOffset={frame}
          bumpY={busBump}
          showBellButton
          bellPressed={isPressingBell}
        />

        {/* Stickman sentado: dormitando -> mirando celu -> ojos saltones -> toca timbre */}
        <ExpressiveStickman
          x={415}
          y={1165 + busBump}
          scale={1.32}
          mood={isWaking ? "shocked" : "dozing"}
          headTilt={dozeTilt}
          holdPhone={!isWaking && frame >= 210 && frame < 340}
          reachRightArm={reach}
          frame={frame}
        />

        {/* Indicador de cuenta regresiva "10s" antes de despertar */}
        {frame >= 348 && frame < 470 ? (
          <g transform="translate(765, 650)">
            <rect
              x={-110}
              y={-52}
              width={220}
              height={104}
              rx={28}
              fill="rgba(15, 23, 42, 0.9)"
              stroke={BUS_PALETTE.cyan}
              strokeWidth={8}
            />
            <text
              x={0}
              y={18}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={58}
              fontWeight={900}
              fill={BUS_PALETTE.yellow}
            >
              -10 seg
            </text>
          </g>
        ) : null}
      </svg>
    </CartoonBusStage>
  );
};

/* ============================================================================
 * ESCENA 2 (Párrafo 2): Corte al interior estilizado de la cabeza del stickman:
 * mientras el personaje descansa, un pequeño cerebro-guardia con auriculares y
 * radar sigue despierto frente a una pantalla ("Modo segundo plano").
 * ========================================================================== */
export const Scene2CerebroGuardia: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = COLECTIVO_SCENES.scene2CerebroGuardia;

  const radarAngle = (frame * 5.2) % 360;
  const blipPulse = 0.5 + 0.5 * Math.sin(frame * 0.22);

  return (
    <CartoonBusStage
      durationInFrames={sc.durationInFrames}
      subtitles={COLECTIVO_SUBTITLES.scene2CerebroGuardia}
      transitionIn="zoom"
      badge={{
        text: "Modo segundo plano",
        accentColor: BUS_PALETTE.cyan,
        textColor: BUS_PALETTE.ink,
        appearAtFrame: 220,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <BusSvgDefs prefix="bus" />

        {/* Fondo oscuro de interior mental con cuadrícula sutil */}
        <rect x={0} y={0} width={1080} height={1920} fill="#090F1E" />
        <circle cx={540} cy={1040} r={490} fill={`url(#bus-cyan-glow)`} opacity={0.35} />

        {/* Gran silueta estilizada de la cabeza del stickman descansando (cutaway) */}
        <g transform="translate(540, 1020)">
          <circle
            cx={0}
            cy={0}
            r={445}
            fill="#111C33"
            stroke={BUS_PALETTE.white}
            strokeWidth={14}
          />
          <circle
            cx={0}
            cy={0}
            r={422}
            fill="none"
            stroke={BUS_PALETTE.cyan}
            strokeWidth={6}
            strokeDasharray="18 14"
            opacity={0.7}
          />

          {/* Etiqueta superior del cuerpo afuera descansando */}
          <g transform="translate(-265, -350) rotate(-10)">
            <rect
              x={-110}
              y={-36}
              width={220}
              height={72}
              rx={20}
              fill="#1E293B"
              stroke={BUS_PALETTE.ink}
              strokeWidth={7}
            />
            <text
              x={0}
              y={12}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={34}
              fontWeight={900}
              fill="#94A3B8"
            >
              CUERPO: Zzz
            </text>
          </g>

          {/* Pantalla gigante de radar de guardia frente al cerebro */}
          <g transform="translate(0, -110)">
            <rect
              x={-300}
              y={-155}
              width={600}
              height={295}
              rx={32}
              fill="#071525"
              stroke={BUS_PALETTE.ink}
              strokeWidth={10}
            />
            <rect
              x={-282}
              y={-137}
              width={564}
              height={259}
              rx={22}
              fill="#062230"
              stroke={BUS_PALETTE.cyan}
              strokeWidth={4}
            />

            {/* Círculos concéntricos del radar */}
            <g transform="translate(-95, -8)">
              <circle cx={0} cy={0} r={104} fill="none" stroke="#0EA5E9" strokeWidth={3} opacity={0.45} />
              <circle cx={0} cy={0} r={68} fill="none" stroke="#0EA5E9" strokeWidth={3} opacity={0.45} />
              <circle cx={0} cy={0} r={32} fill="none" stroke="#0EA5E9" strokeWidth={3} opacity={0.45} />
              <line x1={-106} y1={0} x2={106} y2={0} stroke="#0EA5E9" strokeWidth={2} opacity={0.4} />
              <line x1={0} y1={-106} x2={0} y2={106} stroke="#0EA5E9" strokeWidth={2} opacity={0.4} />

              {/* Haz giratorio del radar */}
              <g transform={`rotate(${radarAngle})`}>
                <path d="M 0 0 L 0 -104 A 104 104 0 0 1 74 -74 Z" fill="rgba(52, 211, 153, 0.34)" />
                <line x1={0} y1={0} x2={0} y2={-104} stroke={BUS_PALETTE.mint} strokeWidth={5} strokeLinecap="round" />
              </g>

              {/* Blips detectados */}
              <circle cx={42} cy={-44} r={9} fill={BUS_PALETTE.yellow} opacity={0.45 + blipPulse * 0.55} />
              <circle cx={-56} cy={32} r={8} fill={BUS_PALETTE.mint} opacity={0.35 + (1 - blipPulse) * 0.65} />
            </g>

            {/* Telemetría derecha de la pantalla */}
            <g transform="translate(55, -82)" fontFamily={BLUEPRINT_FONTS.sans} fontWeight={900}>
              <text x={0} y={0} fill={BUS_PALETTE.mint} fontSize={26}>
                ● GUARDIA ACTIVA
              </text>
              <text x={0} y={48} fill={BUS_PALETTE.cyanBright} fontSize={24}>
                RUTA: HABITUAL
              </text>
              <text x={0} y={92} fill={BUS_PALETTE.yellow} fontSize={24}>
                SONIDOS: OK
              </text>
              <rect x={0} y={118} width={190} height={24} rx={12} fill="#0F172A" stroke={BUS_PALETTE.cyan} strokeWidth={3} />
              <rect
                x={4}
                y={122}
                width={65 + Math.sin(frame * 0.12) * 35 + 55}
                height={16}
                rx={8}
                fill={BUS_PALETTE.mint}
              />
            </g>
          </g>

          {/* Escritorio de control + Cerebro-guardia con auriculares */}
          <rect
            x={-260}
            y={220}
            width={520}
            height={115}
            rx={28}
            fill="#1E293B"
            stroke={BUS_PALETTE.ink}
            strokeWidth={10}
          />
          <GuardBrainCharacter x={0} y={165} scale={1.25} alertMode={false} frame={frame} />
        </g>
      </svg>
    </CartoonBusStage>
  );
};

/* ============================================================================
 * ESCENA 3 (Párrafo 3): Mapa/ruta animada del recorrido del colectivo
 * mostrando puntos clave que se iluminan solos: "Frenadas", "Curvas", "Esquinas".
 * ========================================================================== */
export const Scene3PilotoAutomatico: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = COLECTIVO_SCENES.scene3PilotoAutomatico;

  // Progreso del colectivo a lo largo de la ruta
  const routeProg = interpolate(frame, [20, 560], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Posición aproximada del colectivo sobre la curva en S
  const busY = interpolate(routeProg, [0, 1], [1420, 620]);
  const busX = 540 + Math.sin(routeProg * Math.PI * 2.2) * 240;

  const frenadasLit = frame >= 340;
  const curvasLit = frame >= 412;
  const esquinasLit = frame >= 486;

  const nodePop = (startF: number) =>
    frame >= startF
      ? spring({
          frame: frame - startF,
          fps,
          config: { damping: 12, stiffness: 260, mass: 0.6 },
        })
      : 0;

  return (
    <CartoonBusStage
      durationInFrames={sc.durationInFrames}
      subtitles={COLECTIVO_SUBTITLES.scene3PilotoAutomatico}
      transitionIn="slideLeft"
      badge={{
        text: "PILOTO AUTOMÁTICO",
        accentColor: BUS_PALETTE.mint,
        textColor: BUS_PALETTE.ink,
        appearAtFrame: 52,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <BusSvgDefs prefix="bus" />

        {/* Fondo de mapa nocturno cel-shaded con manzanas del barrio */}
        <rect x={0} y={0} width={1080} height={1920} fill="#0B132B" />

        {/* Manzanas estilizadas del barrio */}
        {[
          { x: 65, y: 540, w: 220, h: 170 },
          { x: 785, y: 550, w: 230, h: 185 },
          { x: 80, y: 840, w: 210, h: 195 },
          { x: 790, y: 860, w: 225, h: 190 },
          { x: 75, y: 1180, w: 230, h: 205 },
          { x: 780, y: 1190, w: 235, h: 200 },
        ].map((b, i) => (
          <rect
            key={i}
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx={24}
            fill="#162241"
            stroke={BUS_PALETTE.ink}
            strokeWidth={7}
          />
        ))}

        {/* Ruta sinuosa del colectivo */}
        <path
          d="M 540 1440 C 860 1320 840 1120 540 1020 C 240 920 260 720 540 600"
          fill="none"
          stroke="#1E293B"
          strokeWidth={56}
          strokeLinecap="round"
        />
        <path
          d="M 540 1440 C 860 1320 840 1120 540 1020 C 240 920 260 720 540 600"
          fill="none"
          stroke={BUS_PALETTE.cyan}
          strokeWidth={14}
          strokeDasharray="24 18"
          strokeLinecap="round"
          filter="url(#bus-soft-glow)"
        />

        {/* Punto clave 1: Frenadas */}
        <g transform="translate(755, 1245)">
          <circle
            cx={0}
            cy={0}
            r={frenadasLit ? 38 : 24}
            fill={frenadasLit ? BUS_PALETTE.coral : "#334155"}
            stroke={BUS_PALETTE.ink}
            strokeWidth={8}
          />
          <g transform={`translate(-22, -76) scale(${0.85 + nodePop(340) * 0.25})`}>
            <rect
              x={-115}
              y={-34}
              width={230}
              height={68}
              rx={18}
              fill={frenadasLit ? BUS_PALETTE.coral : "#1E293B"}
              stroke={BUS_PALETTE.ink}
              strokeWidth={7}
            />
            <text
              x={0}
              y={12}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={34}
              fontWeight={900}
              fill={BUS_PALETTE.white}
            >
              Frenadas
            </text>
          </g>
        </g>

        {/* Punto clave 2: Curvas */}
        <g transform="translate(320, 910)">
          <circle
            cx={0}
            cy={0}
            r={curvasLit ? 38 : 24}
            fill={curvasLit ? BUS_PALETTE.yellow : "#334155"}
            stroke={BUS_PALETTE.ink}
            strokeWidth={8}
          />
          <g transform={`translate(22, -78) scale(${0.85 + nodePop(412) * 0.25})`}>
            <rect
              x={-105}
              y={-34}
              width={210}
              height={68}
              rx={18}
              fill={curvasLit ? BUS_PALETTE.yellow : "#1E293B"}
              stroke={BUS_PALETTE.ink}
              strokeWidth={7}
            />
            <text
              x={0}
              y={12}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={34}
              fontWeight={900}
              fill={curvasLit ? BUS_PALETTE.ink : BUS_PALETTE.white}
            >
              Curvas
            </text>
          </g>
        </g>

        {/* Punto clave 3: Esquinas */}
        <g transform="translate(540, 610)">
          <circle
            cx={0}
            cy={0}
            r={esquinasLit ? 42 : 26}
            fill={esquinasLit ? BUS_PALETTE.mint : "#334155"}
            stroke={BUS_PALETTE.ink}
            strokeWidth={8}
          />
          <g transform={`translate(0, -82) scale(${0.85 + nodePop(486) * 0.25})`}>
            <rect
              x={-115}
              y={-34}
              width={230}
              height={68}
              rx={18}
              fill={esquinasLit ? BUS_PALETTE.mint : "#1E293B"}
              stroke={BUS_PALETTE.ink}
              strokeWidth={7}
            />
            <text
              x={0}
              y={12}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={34}
              fontWeight={900}
              fill={esquinasLit ? BUS_PALETTE.ink : BUS_PALETTE.white}
            >
              Esquinas
            </text>
          </g>
        </g>

        {/* Colectivo cartoon cel-shaded avanzando sobre la ruta */}
        <g transform={`translate(${busX}, ${busY})`}>
          <rect
            x={-72}
            y={-42}
            width={144}
            height={84}
            rx={22}
            fill={BUS_PALETTE.yellow}
            stroke={BUS_PALETTE.ink}
            strokeWidth={9}
          />
          <rect x={-52} y={-26} width={44} height={30} rx={8} fill="#7DD3FC" stroke={BUS_PALETTE.ink} strokeWidth={5} />
          <rect x={4} y={-26} width={52} height={30} rx={8} fill="#7DD3FC" stroke={BUS_PALETTE.ink} strokeWidth={5} />
          <circle cx={-38} cy={42} r={18} fill="#1E293B" stroke={BUS_PALETTE.ink} strokeWidth={7} />
          <circle cx={38} cy={42} r={18} fill="#1E293B" stroke={BUS_PALETTE.ink} strokeWidth={7} />
        </g>
      </svg>
    </CartoonBusStage>
  );
};

/* ============================================================================
 * ESCENA 4 (Párrafo 4): Tres cortes rápidos con micro-señales sensoriales en
 * cian y amarillo:
 *  - Corte 1 (0..226f): lomo de burro sacudiendo el asiento + ondas de motor
 *  - Corte 2 (226..312f): luz naranja cálida de una esquina cruzando el vidrio
 *  - Corte 3 (312..522f): semáforo cambiando + badge "Pistas silenciosas"
 * ========================================================================== */
export const Scene4PistasSilenciosas: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = COLECTIVO_SCENES.scene4PistasSilenciosas;

  const cut = frame < 226 ? 1 : frame < 312 ? 2 : 3;

  // Sacudida física al pasar el lomo de burro (~158..220f)
  const bumpPhase = interpolate(frame, [158, 174, 192, 212], [0, -48, 16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Barrido de luz naranja de esquina en Corte 2
  const cornerLightX = interpolate(frame, [226, 312], [-180, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Semáforo cambiando en Corte 3
  const lightState = frame < 365 ? "red" : frame < 415 ? "yellow" : "green";

  return (
    <CartoonBusStage
      durationInFrames={sc.durationInFrames}
      subtitles={COLECTIVO_SUBTITLES.scene4PistasSilenciosas}
      transitionIn="cut"
      badge={{
        text: "Pistas silenciosas",
        accentColor: BUS_PALETTE.cyan,
        textColor: BUS_PALETTE.ink,
        appearAtFrame: 425,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <BusSvgDefs prefix="bus" />

        {/* CORTE 1: Lomo de burro sacudiendo el asiento */}
        {cut === 1 ? (
          <g>
            <BusInteriorBackdrop
              prefix="bus"
              scrollOffset={frame * 1.4}
              bumpY={bumpPhase}
              showBellButton={false}
            />
            <ExpressiveStickman
              x={520}
              y={1145 + bumpPhase * 1.45}
              scale={1.32}
              mood="dozing"
              headTilt={-12 + bumpPhase * 0.45}
              frame={frame}
            />
            {/* Ondas sensoriales cian/amarillas del motor y lomo de burro */}
            <g transform="translate(540, 1495)">
              <path
                d="M -260 0 Q -130 -65 0 0 T 260 0"
                fill="none"
                stroke={BUS_PALETTE.yellow}
                strokeWidth={14}
                strokeLinecap="round"
                opacity={0.9}
              />
              <path
                d="M -320 42 Q -160 -28 0 42 T 320 42"
                fill="none"
                stroke={BUS_PALETTE.cyan}
                strokeWidth={10}
                strokeLinecap="round"
                opacity={0.85}
              />
              <rect
                x={-195}
                y={-110}
                width={390}
                height={66}
                rx={18}
                fill={BUS_PALETTE.yellow}
                stroke={BUS_PALETTE.ink}
                strokeWidth={8}
              />
              <text
                x={0}
                y={-65}
                textAnchor="middle"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={36}
                fontWeight={900}
                fill={BUS_PALETTE.ink}
              >
                LOMO DE BURRO 💥
              </text>
            </g>
          </g>
        ) : null}

        {/* CORTE 2: Luz naranja de una esquina barriendo la ventana */}
        {cut === 2 ? (
          <g>
            <BusInteriorBackdrop
              prefix="bus"
              scrollOffset={frame * 1.6}
              windowTint="rgba(251, 146, 60, 0.24)"
              showBellButton={false}
            />
            {/* Haz diagonal dorado/naranja cruzando la cabina */}
            <polygon
              points={`${cornerLightX - 240},440 ${cornerLightX + 240},440 ${cornerLightX - 10},1660 ${cornerLightX - 490},1660`}
              fill="rgba(251, 146, 60, 0.42)"
            />
            <ExpressiveStickman
              x={520}
              y={1160}
              scale={1.34}
              mood="dozing"
              headTilt={-10}
              frame={frame}
            />
            <g transform="translate(540, 1480)">
              <rect
                x={-215}
                y={-36}
                width={430}
                height={72}
                rx={20}
                fill="#FB923C"
                stroke={BUS_PALETTE.ink}
                strokeWidth={8}
              />
              <text
                x={0}
                y={12}
                textAnchor="middle"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={36}
                fontWeight={900}
                fill={BUS_PALETTE.ink}
              >
                LUZ DE ESQUINA 💡
              </text>
            </g>
          </g>
        ) : null}

        {/* CORTE 3: Semáforo cambiando con aros sensoriales cian y amarillo */}
        {cut === 3 ? (
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill="#090F1E" />
            <circle cx={540} cy={980} r={440} fill={`url(#bus-cyan-glow)`} opacity={0.32} />

            {/* Poste y caja del semáforo cel-shaded */}
            <rect x={516} y={1280} width={48} height={640} fill="#334155" stroke={BUS_PALETTE.ink} strokeWidth={10} />
            <rect
              x={380}
              y={540}
              width={320}
              height={760}
              rx={56}
              fill="#1E293B"
              stroke={BUS_PALETTE.ink}
              strokeWidth={14}
            />

            {/* Luz roja */}
            <circle
              cx={540}
              cy={700}
              r={84}
              fill={lightState === "red" ? "#EF4444" : "#3F1D24"}
              stroke={BUS_PALETTE.ink}
              strokeWidth={10}
              filter={lightState === "red" ? "url(#bus-soft-glow)" : undefined}
            />
            {/* Luz amarilla */}
            <circle
              cx={540}
              cy={920}
              r={84}
              fill={lightState === "yellow" ? "#FACC15" : "#423410"}
              stroke={BUS_PALETTE.ink}
              strokeWidth={10}
              filter={lightState === "yellow" ? "url(#bus-soft-glow)" : undefined}
            />
            {/* Luz verde */}
            <circle
              cx={540}
              cy={1140}
              r={84}
              fill={lightState === "green" ? "#34D399" : "#11382B"}
              stroke={BUS_PALETTE.ink}
              strokeWidth={10}
              filter={lightState === "green" ? "url(#bus-soft-glow)" : undefined}
            />

            {/* Aros de señal cian/amarillo expandiéndose */}
            <circle
              cx={540}
              cy={lightState === "red" ? 700 : lightState === "yellow" ? 920 : 1140}
              r={130 + ((frame * 4) % 90)}
              fill="none"
              stroke={BUS_PALETTE.cyan}
              strokeWidth={7}
              opacity={0.65}
            />
          </g>
        ) : null}
      </svg>
    </CartoonBusStage>
  );
};

/* ============================================================================
 * ESCENA 5 (Párrafo 5): El cerebro-guardia uniendo las pistas en un tablero
 * tipo calculadora con una barra de progreso que llega al "99%".
 * ========================================================================== */
export const Scene5Calculadora99: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = COLECTIVO_SCENES.scene5Calculadora99;

  const progress = interpolate(frame, [24, 295], [14, 99], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pct = Math.round(progress);

  const clues = [
    { label: "MOTOR", x: 185, y: 635, color: BUS_PALETTE.cyan, appear: 32 },
    { label: "LOMO", x: 895, y: 635, color: BUS_PALETTE.yellow, appear: 72 },
    { label: "ESQUINA", x: 185, y: 815, color: "#FB923C", appear: 112 },
    { label: "SEMÁFORO", x: 895, y: 815, color: BUS_PALETTE.mint, appear: 152 },
  ];

  return (
    <CartoonBusStage
      durationInFrames={sc.durationInFrames}
      subtitles={COLECTIVO_SUBTITLES.scene5Calculadora99}
      transitionIn="zoomOut"
      badge={{
        text: `CÁLCULO: ${pct}%`,
        accentColor: pct >= 99 ? BUS_PALETTE.yellow : BUS_PALETTE.cyan,
        textColor: BUS_PALETTE.ink,
        appearAtFrame: 190,
        top: 1560,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <BusSvgDefs prefix="bus" />
        <rect x={0} y={0} width={1080} height={1920} fill="#0A1124" />
        <circle cx={540} cy={1040} r={470} fill={`url(#bus-cyan-glow)`} opacity={0.28} />

        {/* Chips de micro-señales conectándose al cerebro */}
        {clues.map((c, idx) => {
          const active = frame >= c.appear;
          return (
            <g key={idx} opacity={active ? 1 : 0.25}>
              <line
                x1={c.x}
                y1={c.y}
                x2={540}
                y2={860}
                stroke={c.color}
                strokeWidth={8}
                strokeDasharray="14 10"
              />
              <rect
                x={c.x - 110}
                y={c.y - 38}
                width={220}
                height={76}
                rx={22}
                fill={active ? c.color : "#1E293B"}
                stroke={BUS_PALETTE.ink}
                strokeWidth={8}
              />
              <text
                x={c.x}
                y={c.y + 12}
                textAnchor="middle"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={30}
                fontWeight={900}
                fill={active ? BUS_PALETTE.ink : "#94A3B8"}
              >
                {c.label}
              </text>
            </g>
          );
        })}

        {/* Cerebro-guardia calculando */}
        <GuardBrainCharacter x={540} y={840} scale={1.3} alertMode={false} frame={frame} />

        {/* Tablero calculadora con barra de progreso que sube hasta 99% */}
        <g transform="translate(115, 1070)">
          <rect
            x={0}
            y={0}
            width={850}
            height={395}
            rx={40}
            fill="#1E293B"
            stroke={BUS_PALETTE.ink}
            strokeWidth={12}
          />
          {/* Display digital */}
          <rect
            x={42}
            y={42}
            width={766}
            height={178}
            rx={24}
            fill="#071525"
            stroke={BUS_PALETTE.cyan}
            strokeWidth={6}
          />
          <text
            x={80}
            y={104}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={32}
            fontWeight={800}
            fill={BUS_PALETTE.cyanBright}
          >
            PROXIMIDAD DE PARADA
          </text>
          <text
            x={770}
            y={186}
            textAnchor="end"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={102}
            fontWeight={900}
            fill={pct >= 99 ? BUS_PALETTE.yellow : BUS_PALETTE.mint}
          >
            {pct}%
          </text>

          {/* Barra de progreso */}
          <rect
            x={42}
            y={258}
            width={766}
            height={78}
            rx={39}
            fill="#0F172A"
            stroke={BUS_PALETTE.ink}
            strokeWidth={8}
          />
          <rect
            x={52}
            y={268}
            width={(746 * progress) / 100}
            height={58}
            rx={29}
            fill={pct >= 95 ? BUS_PALETTE.yellow : BUS_PALETTE.mint}
          />
        </g>
      </svg>
    </CartoonBusStage>
  );
};

/* ============================================================================
 * ESCENA 6 (Párrafo 6): Se prende una luz verde/coral "¡ES ACÁ!" y el stickman
 * se incorpora al instante tocando el botón de bajada.
 * ========================================================================== */
export const Scene6AlertaEsAca: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = COLECTIVO_SCENES.scene6AlertaEsAca;

  const alertOn = frame >= 188;
  const awakeNow = frame >= 318;

  const popAlert = alertOn
    ? spring({
        frame: frame - 188,
        fps,
        config: { damping: 10, stiffness: 250, mass: 0.65 },
      })
    : 0;

  const reachBell = awakeNow
    ? spring({
        frame: frame - 318,
        fps,
        config: { damping: 11, stiffness: 260, mass: 0.6 },
      })
    : 0;

  const flashGreen = alertOn && Math.floor(frame / 8) % 2 === 0;

  return (
    <CartoonBusStage
      durationInFrames={sc.durationInFrames}
      subtitles={COLECTIVO_SUBTITLES.scene6AlertaEsAca}
      transitionIn="zoom"
      alertPulse={alertOn}
      badge={{
        text: "¡ES ACÁ! 🟢",
        accentColor: flashGreen ? BUS_PALETTE.mint : BUS_PALETTE.coral,
        textColor: BUS_PALETTE.ink,
        appearAtFrame: 192,
        top: 1555,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <BusSvgDefs prefix="bus" />
        <BusInteriorBackdrop
          prefix="bus"
          scrollOffset={frame * (awakeNow ? 0.5 : 1.1)}
          showBellButton
          bellPressed={awakeNow}
        />

        {/* Gran luz de alerta verde/coral "¡ES ACÁ!" arriba del stickman */}
        {alertOn ? (
          <g transform={`translate(540, 675) scale(${interpolate(popAlert, [0, 1], [0.4, 1])})`}>
            <circle
              cx={0}
              cy={0}
              r={195}
              fill={flashGreen ? "rgba(52, 211, 153, 0.28)" : "rgba(251, 113, 133, 0.28)"}
            />
            <rect
              x={-230}
              y={-76}
              width={460}
              height={152}
              rx={38}
              fill={flashGreen ? BUS_PALETTE.mint : BUS_PALETTE.coral}
              stroke={BUS_PALETTE.ink}
              strokeWidth={12}
            />
            <text
              x={0}
              y={24}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={80}
              fontWeight={900}
              fill={BUS_PALETTE.ink}
            >
              ¡ES ACÁ!
            </text>
          </g>
        ) : (
          <GuardBrainCharacter x={540} y={700} scale={1.1} alertMode frame={frame} />
        )}

        {/* Stickman incorporándose al instante y tocando el botón de bajada */}
        <ExpressiveStickman
          x={420}
          y={1160 - reachBell * 35}
          scale={1.32}
          mood={awakeNow ? "relief" : alertOn ? "shocked" : "dozing"}
          headTilt={awakeNow ? 4 : -10}
          reachRightArm={reachBell}
          frame={frame}
        />
      </svg>
    </CartoonBusStage>
  );
};

/* ============================================================================
 * ESCENA 7 (Párrafo 7): Remate cómico en contraste: el colectivo dobla por un
 * cartel de "DESVÍO" y el stickman se queda con cara de pánico mirando un mapa
 * desconocido ("¿Dónde estoy? 😅").
 * ========================================================================== */
export const Scene7DesvioPanico: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = COLECTIVO_SCENES.scene7DesvioPanico;

  const isDetour = frame >= 245;
  const isLost = frame >= 315;

  const signPop = isDetour
    ? spring({
        frame: frame - 245,
        fps,
        config: { damping: 11, stiffness: 250, mass: 0.6 },
      })
    : 0;

  const swerveAngle = isDetour
    ? interpolate(frame, [245, 275, 315], [0, -9, -3], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <CartoonBusStage
      durationInFrames={sc.durationInFrames}
      subtitles={COLECTIVO_SUBTITLES.scene7DesvioPanico}
      transitionIn="slideLeft"
      badge={{
        text: "¿Dónde estoy? 😅",
        accentColor: BUS_PALETTE.coral,
        textColor: BUS_PALETTE.white,
        appearAtFrame: 325,
        top: 1555,
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ transform: `rotate(${swerveAngle}deg)`, transformOrigin: "540px 1200px" }}
      >
        <BusSvgDefs prefix="bus" />
        <BusInteriorBackdrop
          prefix="bus"
          scrollOffset={frame * 1.3}
          windowTint={isDetour ? "rgba(239, 68, 68, 0.16)" : "transparent"}
          showBellButton={false}
        />

        {/* Cartel grande "DESVÍO" que aparece por la ventana */}
        {isDetour ? (
          <g transform={`translate(715, 725) rotate(8) scale(${interpolate(signPop, [0, 1], [0.3, 1])})`}>
            <rect x={-16} y={90} width={32} height={220} fill="#475569" stroke={BUS_PALETTE.ink} strokeWidth={8} />
            <rect
              x={-205}
              y={-75}
              width={410}
              height={170}
              rx={24}
              fill="#F97316"
              stroke={BUS_PALETTE.ink}
              strokeWidth={12}
            />
            <rect
              x={-185}
              y={-55}
              width={370}
              height={130}
              rx={14}
              fill="none"
              stroke={BUS_PALETTE.ink}
              strokeWidth={6}
              strokeDasharray="16 10"
            />
            <text
              x={0}
              y={18}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={64}
              fontWeight={900}
              fill={BUS_PALETTE.ink}
            >
              DESVÍO ↱
            </text>
          </g>
        ) : (
          /* Estado inicial: ruta habitual perfecta */
          <g transform="translate(540, 680)">
            <rect
              x={-225}
              y={-56}
              width={450}
              height={112}
              rx={28}
              fill="rgba(15, 23, 42, 0.9)"
              stroke={BUS_PALETTE.mint}
              strokeWidth={8}
            />
            <text
              x={0}
              y={16}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={44}
              fontWeight={900}
              fill={BUS_PALETTE.mint}
            >
              RUTA HABITUAL ✓
            </text>
          </g>
        )}

        {/* Stickman relajado -> pánico mirando un mapa desconocido */}
        <ExpressiveStickman
          x={435}
          y={1175}
          scale={1.34}
          mood={isLost ? "panic" : isDetour ? "shocked" : "relief"}
          holdMap={isLost}
          frame={frame}
        />
      </svg>
    </CartoonBusStage>
  );
};
