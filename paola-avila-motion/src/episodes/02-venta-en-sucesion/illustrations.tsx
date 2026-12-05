import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_COLORS, FONT_BODY } from "../../theme/brand";
import { drawStroke, EDITORIAL_EASE } from "../../animations/motion";

/**
 * ESCENA 1: GANCHO INICIAL (Fondo limpio editorial)
 * Lamina arquitectonica de una casa residencial argentina conectada a una tarjeta
 * de transmision hereditaria ("PROPIEDAD HEREDADA · EN SUCESION").
 */
export const InheritedHouseHeroGraphic: React.FC<{ startFrame?: number }> = ({
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const cardOpacity = interpolate(local, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });

  const badgeSpring = spring({
    frame: Math.max(0, local - 24),
    fps,
    config: { damping: 18, stiffness: 155 },
  });

  const statusSpring = spring({
    frame: Math.max(0, local - 38),
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  const pulse = interpolate(Math.sin(local * 0.16), [-1, 1], [0.45, 1]);

  return (
    <svg width="880" height="580" viewBox="0 0 880 580" fill="none">
      {/* Lamina base limpia con borde arquitectonico */}
      <rect
        x="10"
        y="10"
        width="860"
        height="560"
        rx="28"
        fill={BRAND_COLORS.white}
        stroke={BRAND_COLORS.hairline}
        strokeWidth="2"
        opacity={cardOpacity}
      />

      {/* Grilla tecnica sutil */}
      <line
        x1="44"
        y1="455"
        x2="836"
        y2="455"
        stroke={BRAND_COLORS.hairline}
        strokeWidth="1.5"
        strokeDasharray="6 6"
        opacity={cardOpacity}
      />
      <line
        x1="470"
        y1="44"
        x2="470"
        y2="455"
        stroke={BRAND_COLORS.hairline}
        strokeWidth="1.5"
        strokeDasharray="6 6"
        opacity={cardOpacity}
      />

      {/* IZQUIERDA: ELEVACION ARQUITECTONICA DE CASA RESIDENCIAL */}
      <g transform="translate(48, 72)">
        {/* Cota superior */}
        <g opacity={cardOpacity}>
          <line
            x1="24"
            y1="14"
            x2="356"
            y2="14"
            stroke={BRAND_COLORS.graphiteMuted}
            strokeWidth="1.5"
            {...drawStroke(frame, startFrame + 4, 18, 340)}
          />
          <line
            x1="24"
            y1="6"
            x2="24"
            y2="22"
            stroke={BRAND_COLORS.graphiteMuted}
            strokeWidth="1.5"
          />
          <line
            x1="356"
            y1="6"
            x2="356"
            y2="22"
            stroke={BRAND_COLORS.graphiteMuted}
            strokeWidth="1.5"
          />
          <text
            x="190"
            y="6"
            textAnchor="middle"
            fill={BRAND_COLORS.graphiteMuted}
            fontSize="19"
            fontFamily={FONT_BODY}
            fontWeight="700"
          >
            10.40 m · VIVIENDA
          </text>
        </g>

        {/* Linea de tierra */}
        <line
          x1="8"
          y1="322"
          x2="376"
          y2="322"
          stroke={BRAND_COLORS.graphite}
          strokeWidth="4"
          strokeLinecap="round"
          {...drawStroke(frame, startFrame + 2, 16, 380)}
        />

        {/* Volumen principal de la casa */}
        <path
          d="M38 322V156L144 68L250 156V322"
          stroke={BRAND_COLORS.graphite}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...drawStroke(frame, startFrame + 6, 24, 650)}
        />

        {/* Modulo lateral moderno */}
        <path
          d="M202 122L276 62L348 122V322"
          stroke={BRAND_COLORS.graphite}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...drawStroke(frame, startFrame + 10, 22, 460)}
        />

        {/* Cubierta doble en Rojo Institucional */}
        <path
          d="M20 170L144 64L222 128M198 122L276 58L362 130"
          stroke={BRAND_COLORS.red}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...drawStroke(frame, startFrame + 14, 24, 520)}
        />

        {/* Puerta principal y ventanal arquitectonico */}
        <rect
          x="116"
          y="214"
          width="56"
          height="108"
          rx="4"
          stroke={BRAND_COLORS.graphite}
          strokeWidth="3"
          {...drawStroke(frame, startFrame + 18, 16, 340)}
        />
        <rect
          x="266"
          y="168"
          width="52"
          height="74"
          rx="4"
          fill={BRAND_COLORS.redSoft}
          stroke={BRAND_COLORS.red}
          strokeWidth="2.5"
          {...drawStroke(frame, startFrame + 22, 16, 260)}
        />

        {/* Nodos de vertice */}
        <circle
          cx="144"
          cy="64"
          r="5.5"
          fill={BRAND_COLORS.red}
          opacity={cardOpacity}
        />
        <circle
          cx="276"
          cy="58"
          r="5.5"
          fill={BRAND_COLORS.red}
          opacity={cardOpacity}
        />
      </g>

      {/* Conector central hacia el estado sucesorio */}
      <path
        d="M426 245H504"
        stroke={BRAND_COLORS.red}
        strokeWidth="3.5"
        strokeLinecap="round"
        {...drawStroke(frame, startFrame + 20, 14, 90)}
      />
      <circle
        cx="504"
        cy="245"
        r="6.5"
        fill={BRAND_COLORS.red}
        opacity={badgeSpring}
      />

      {/* DERECHA: TARJETA DE TRANSMISION Y ESTADO SUCESORIO */}
      <g
        transform={`translate(514, 68) scale(${interpolate(badgeSpring, [0, 1], [0.92, 1])})`}
        opacity={badgeSpring}
      >
        <rect
          x="0"
          y="0"
          width="318"
          height="346"
          rx="22"
          fill={BRAND_COLORS.ivory}
          stroke={BRAND_COLORS.graphite}
          strokeWidth="3"
        />

        <rect
          x="28"
          y="28"
          width="120"
          height="7"
          rx="3.5"
          fill={BRAND_COLORS.red}
        />
        <text
          x="28"
          y="68"
          fill={BRAND_COLORS.red}
          fontSize="20"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="0.1em"
        >
          SITUACIÓN ACTUAL
        </text>
        <text
          x="28"
          y="108"
          fill={BRAND_COLORS.graphite}
          fontSize="31"
          fontFamily={FONT_BODY}
          fontWeight="800"
        >
          Casa Heredada
        </text>
        <line
          x1="28"
          y1="130"
          x2="290"
          y2="130"
          stroke={BRAND_COLORS.hairline}
          strokeWidth="2"
        />

        {/* Pildora 1: En Sucesion */}
        <g transform="translate(28, 152)">
          <rect
            x="0"
            y="0"
            width="262"
            height="72"
            rx="14"
            fill={BRAND_COLORS.white}
            stroke={BRAND_COLORS.red}
            strokeWidth="2"
          />
          <circle
            cx="28"
            cy="36"
            r="7"
            fill={BRAND_COLORS.red}
            opacity={pulse}
          />
          <text
            x="48"
            y="32"
            fill={BRAND_COLORS.graphiteMuted}
            fontSize="17"
            fontFamily={FONT_BODY}
            fontWeight="700"
          >
            EXPEDIENTE
          </text>
          <text
            x="48"
            y="55"
            fill={BRAND_COLORS.graphite}
            fontSize="22"
            fontFamily={FONT_BODY}
            fontWeight="800"
          >
            En Sucesión
          </text>
        </g>

        {/* Pildora 2: Intencion de Venta */}
        <g transform="translate(28, 242)" opacity={statusSpring}>
          <rect
            x="0"
            y="0"
            width="262"
            height="72"
            rx="14"
            fill={BRAND_COLORS.redSoft}
            stroke={BRAND_COLORS.red}
            strokeWidth="2"
          />
          <text
            x="24"
            y="31"
            fill={BRAND_COLORS.red}
            fontSize="16"
            fontFamily={FONT_BODY}
            fontWeight="800"
          >
            OBJETIVO
          </text>
          <text
            x="24"
            y="55"
            fill={BRAND_COLORS.graphite}
            fontSize="21"
            fontFamily={FONT_BODY}
            fontWeight="800"
          >
            ¿Se puede vender?
          </text>
        </g>
      </g>

      {/* Pie tecnico inferior de la lamina */}
      <g transform="translate(48, 488)" opacity={statusSpring}>
        <rect
          x="0"
          y="0"
          width="784"
          height="54"
          rx="14"
          fill={BRAND_COLORS.ivory}
        />
        <text
          x="392"
          y="35"
          textAnchor="middle"
          fill={BRAND_COLORS.graphite}
          fontSize="23"
          fontFamily={FONT_BODY}
          fontWeight="700"
        >
          INMUEBLE EN SUCESIÓN ·{" "}
          <tspan fill={BRAND_COLORS.red} fontWeight="800">
            CONSULTA INMOBILIARIA FRECUENTE
          </tspan>
        </text>
      </g>
    </svg>
  );
};

/**
 * ESCENA 2: EL PROBLEMA (Fondo limpio editorial)
 * Representacion vectorial limpia de la documentacion sucesoria,
 * el juego de llaves de la propiedad y el interrogante sobre la posibilidad de vender.
 */
export const SuccessionDeskKeysGraphic: React.FC<{ startFrame?: number }> = ({
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const folderSpring = spring({
    frame: local,
    fps,
    config: { damping: 20, stiffness: 135 },
  });

  const keysSpring = spring({
    frame: Math.max(0, local - 10),
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  const questionSpring = spring({
    frame: Math.max(0, local - 20),
    fps,
    config: { damping: 18, stiffness: 155 },
  });

  return (
    <svg width="880" height="620" viewBox="0 0 880 620" fill="none">
      {/* Contenedor general editorial */}
      <rect
        x="10"
        y="10"
        width="860"
        height="600"
        rx="28"
        fill={BRAND_COLORS.ivory}
        stroke={BRAND_COLORS.hairline}
        strokeWidth="2"
      />

      {/* IZQUIERDA: CARPETA / EXPEDIENTE DE SUCESION */}
      <g
        transform={`translate(48, 56) scale(${interpolate(folderSpring, [0, 1], [0.92, 1])})`}
        opacity={folderSpring}
      >
        {/* Solapa superior de carpeta */}
        <path
          d="M0 32C0 18.7452 10.7452 8 24 8H156L184 36H346C359.255 36 370 46.7452 370 60V340C370 353.255 359.255 364 346 364H24C10.7452 364 0 353.255 0 340V32Z"
          fill={BRAND_COLORS.white}
          stroke={BRAND_COLORS.graphite}
          strokeWidth="3.5"
        />
        <rect
          x="32"
          y="68"
          width="130"
          height="8"
          rx="4"
          fill={BRAND_COLORS.red}
        />
        <text
          x="32"
          y="108"
          fill={BRAND_COLORS.red}
          fontSize="20"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="0.1em"
        >
          DOCUMENTACIÓN
        </text>
        <text
          x="32"
          y="148"
          fill={BRAND_COLORS.graphite}
          fontSize="32"
          fontFamily={FONT_BODY}
          fontWeight="800"
        >
          Expediente
        </text>
        <text
          x="32"
          y="184"
          fill={BRAND_COLORS.graphite}
          fontSize="32"
          fontFamily={FONT_BODY}
          fontWeight="800"
        >
          Sucesorio
        </text>

        <line
          x1="32"
          y1="212"
          x2="338"
          y2="212"
          stroke={BRAND_COLORS.hairline}
          strokeWidth="2"
        />

        {/* Lineas de tramite en curso */}
        <rect
          x="32"
          y="236"
          width="240"
          height="12"
          rx="6"
          fill={BRAND_COLORS.hairline}
        />
        <rect
          x="32"
          y="264"
          width="190"
          height="12"
          rx="6"
          fill={BRAND_COLORS.hairline}
        />

        {/* Etiqueta "EN TRAMITE" */}
        <g transform="translate(32, 298)">
          <rect
            x="0"
            y="0"
            width="210"
            height="42"
            rx="10"
            fill={BRAND_COLORS.redSoft}
          />
          <text
            x="105"
            y="28"
            textAnchor="middle"
            fill={BRAND_COLORS.red}
            fontSize="19"
            fontFamily={FONT_BODY}
            fontWeight="800"
            letterSpacing="0.06em"
          >
            ● TRÁMITE ABIERTO
          </text>
        </g>
      </g>

      {/* DERECHA: JUEGO DE LLAVES DE LA PROPIEDAD (ILUSTRACION VECTORIAL ANIMADA) */}
      <g
        transform={`translate(462, 64) scale(${interpolate(keysSpring, [0, 1], [0.9, 1])})`}
        opacity={keysSpring}
      >
        <rect
          x="0"
          y="0"
          width="370"
          height="356"
          rx="24"
          fill={BRAND_COLORS.white}
          stroke={BRAND_COLORS.graphite}
          strokeWidth="3.5"
        />

        <text
          x="36"
          y="58"
          fill={BRAND_COLORS.graphiteMuted}
          fontSize="20"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="0.1em"
        >
          LA PROPIEDAD
        </text>
        <text
          x="36"
          y="96"
          fill={BRAND_COLORS.graphite}
          fontSize="30"
          fontFamily={FONT_BODY}
          fontWeight="800"
        >
          Llaves del Inmueble
        </text>

        {/* Dibujo vectorial de Llave Maestra + Llavero Casa */}
        <g transform="translate(56, 132)">
          {/* Aro principal del llavero */}
          <circle
            cx="54"
            cy="72"
            r="34"
            stroke={BRAND_COLORS.red}
            strokeWidth="5"
            {...drawStroke(frame, startFrame + 14, 18, 240)}
          />
          {/* Cabeza de la llave */}
          <circle
            cx="112"
            cy="72"
            r="38"
            fill={BRAND_COLORS.redSoft}
            stroke={BRAND_COLORS.graphite}
            strokeWidth="4.5"
            {...drawStroke(frame, startFrame + 18, 18, 260)}
          />
          <circle cx="112" cy="72" r="12" fill={BRAND_COLORS.graphite} />

          {/* Vastago y dientes de la llave */}
          <path
            d="M150 72H254V102M224 72V96M198 72V88"
            stroke={BRAND_COLORS.graphite}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...drawStroke(frame, startFrame + 22, 20, 220)}
          />

          {/* Medalla/Tag con icono de casa colgado del aro */}
          <path
            d="M24 106L54 128L84 106V158H24V106Z"
            fill={BRAND_COLORS.ivory}
            stroke={BRAND_COLORS.red}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>

        <text
          x="36"
          y="324"
          fill={BRAND_COLORS.graphiteMuted}
          fontSize="21"
          fontFamily={FONT_BODY}
          fontWeight="600"
        >
          Lista para ofrecer al mercado
        </text>
      </g>

      {/* BLOQUE INFERIOR DE INTERROGANTE: ¿SE PUEDE VENDER EL INMUEBLE? */}
      <g
        transform={`translate(48, ${interpolate(questionSpring, [0, 1], [472, 452])})`}
        opacity={questionSpring}
      >
        <rect
          x="0"
          y="0"
          width="784"
          height="120"
          rx="24"
          fill={BRAND_COLORS.graphite}
          stroke={BRAND_COLORS.red}
          strokeWidth="3.5"
        />
        <circle cx="64" cy="60" r="30" fill={BRAND_COLORS.red} />
        <text
          x="64"
          y="71"
          textAnchor="middle"
          fill={BRAND_COLORS.white}
          fontSize="34"
          fontFamily={FONT_BODY}
          fontWeight="800"
        >
          ?
        </text>
        <text
          x="116"
          y="50"
          fill={BRAND_COLORS.ivory}
          fontSize="19"
          fontFamily={FONT_BODY}
          fontWeight="700"
          letterSpacing="0.12em"
          opacity="0.85"
        >
          LA PREGUNTA CLAVE
        </text>
        <text
          x="116"
          y="88"
          fill={BRAND_COLORS.white}
          fontSize="27"
          fontFamily={FONT_BODY}
          fontWeight="800"
        >
          ¿Se puede <tspan fill={BRAND_COLORS.red}>vender la propiedad</tspan>{" "}
          en sucesión?
        </text>
      </g>
    </svg>
  );
};

/**
 * ESCENA 3: ROMPER EL MITO
 * Linea de tiempo/calendario burocratico que se comprime y transforma
 * para revelar con contundencia la frase "NO SIEMPRE ES ASI".
 */
export const MythTimelineMorphGraphic: React.FC<{ startFrame?: number }> = ({
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  // Fase 1 (frames 0 a 52): Linea de tiempo de espera
  const timelineDraw = interpolate(local, [4, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });

  // Fase 2 (a partir de frame 50): Morphing y ruptura del mito
  const morphSpring = spring({
    frame: Math.max(0, local - 50),
    fps,
    config: { damping: 16, stiffness: 185, mass: 0.75 },
  });

  const strikeProgress = interpolate(local, [46, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });

  const nodes = [
    { label: "Apertura", sub: "Mes 1", x: 115 },
    { label: "Edictos", sub: "Mes 4", x: 325 },
    { label: "Trámites", sub: "Mes 9", x: 535 },
    { label: "¿Final?", sub: "Larga espera", x: 745 },
  ];

  return (
    <svg width="880" height="640" viewBox="0 0 880 640" fill="none">
      {/* BLOQUE SUPERIOR: EL MITO (Calendario + Linea de tiempo que se tacha y comprime) */}
      <g
        transform={`translate(20, ${interpolate(morphSpring, [0, 1], [60, 10])}) scale(${interpolate(morphSpring, [0, 1], [1, 0.95])})`}
        opacity={interpolate(morphSpring, [0, 1], [1, 0.58])}
      >
        <rect
          x="0"
          y="0"
          width="840"
          height="255"
          rx="26"
          fill={BRAND_COLORS.white}
          stroke={BRAND_COLORS.hairline}
          strokeWidth="2.5"
        />

        {/* Etiqueta de Mito */}
        <rect
          x="36"
          y="26"
          width="390"
          height="40"
          rx="10"
          fill="rgba(30, 30, 30, 0.07)"
        />
        <text
          x="56"
          y="53"
          fill={BRAND_COLORS.graphiteMuted}
          fontSize="21"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="0.08em"
        >
          CREENCIA HABITUAL · EL MITO
        </text>

        {/* Icono de calendario / reloj */}
        <g transform="translate(756, 26)">
          <rect
            x="0"
            y="0"
            width="46"
            height="44"
            rx="10"
            stroke={BRAND_COLORS.graphiteMuted}
            strokeWidth="2.5"
          />
          <line
            x1="0"
            y1="14"
            x2="46"
            y2="14"
            stroke={BRAND_COLORS.graphiteMuted}
            strokeWidth="2.5"
          />
          <circle cx="15" cy="28" r="3" fill={BRAND_COLORS.red} />
          <circle cx="31" cy="28" r="3" fill={BRAND_COLORS.graphiteMuted} />
        </g>

        {/* Eje horizontal de la linea de tiempo */}
        <line
          x1="115"
          y1="140"
          x2={115 + 630 * timelineDraw}
          y2="140"
          stroke={BRAND_COLORS.graphiteMuted}
          strokeWidth="4"
          strokeDasharray="10 8"
        />

        {/* Nodos del calendario que se comprimen levemente al irrumpir la verdad */}
        {nodes.map((n, idx) => {
          const nodeAppear = interpolate(
            local,
            [6 + idx * 8, 18 + idx * 8],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
          const compressedX = interpolate(
            morphSpring,
            [0, 1],
            [n.x, 430 + (n.x - 430) * 0.72]
          );

          return (
            <g
              key={n.label}
              transform={`translate(${compressedX}, 140)`}
              opacity={nodeAppear}
            >
              <circle
                cx="0"
                cy="0"
                r="18"
                fill={BRAND_COLORS.ivory}
                stroke={BRAND_COLORS.graphite}
                strokeWidth="3"
              />
              <circle cx="0" cy="0" r="6" fill={BRAND_COLORS.graphiteMuted} />
              <text
                x="0"
                y="46"
                textAnchor="middle"
                fill={BRAND_COLORS.graphite}
                fontSize="23"
                fontFamily={FONT_BODY}
                fontWeight="800"
              >
                {n.label}
              </text>
              <text
                x="0"
                y="74"
                textAnchor="middle"
                fill={BRAND_COLORS.graphiteMuted}
                fontSize="19"
                fontFamily={FONT_BODY}
                fontWeight="600"
              >
                {n.sub}
              </text>
            </g>
          );
        })}

        {/* Tacho rojo diagonal que invalida la espera completa */}
        <line
          x1="60"
          y1="215"
          x2={60 + 720 * strikeProgress}
          y2={215 - 140 * strikeProgress}
          stroke={BRAND_COLORS.red}
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>

      {/* BLOQUE INFERIOR PROTAGONISTA: TRANSFORMACION EN "NO SIEMPRE ES ASI" */}
      <g
        transform={`translate(20, ${interpolate(morphSpring, [0, 1], [355, 292])}) scale(${interpolate(morphSpring, [0, 1], [0.86, 1])})`}
        opacity={interpolate(local, [48, 58], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      >
        <rect
          x="0"
          y="0"
          width="840"
          height="325"
          rx="30"
          fill={BRAND_COLORS.graphite}
          stroke={BRAND_COLORS.red}
          strokeWidth="4"
        />

        {/* Barra arquitectonica roja superior */}
        <rect
          x="56"
          y="38"
          width={220 * morphSpring}
          height="10"
          rx="5"
          fill={BRAND_COLORS.red}
        />

        <text
          x="56"
          y="92"
          fill={BRAND_COLORS.ivory}
          fontSize="23"
          fontFamily={FONT_BODY}
          fontWeight="700"
          letterSpacing="0.14em"
          opacity="0.85"
        >
          LA REALIDAD LEGAL
        </text>

        <text
          x="56"
          y="180"
          fill={BRAND_COLORS.ivory}
          fontSize="72"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="-0.02em"
        >
          NO SIEMPRE
        </text>
        <text
          x="56"
          y="262"
          fill={BRAND_COLORS.red}
          fontSize="80"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="-0.02em"
        >
          ES ASÍ.
        </text>

        {/* Sello circular de desbloqueo a la derecha */}
        <g transform="translate(705, 182)">
          <circle
            cx="0"
            cy="0"
            r="64"
            fill="rgba(226, 35, 26, 0.18)"
            stroke={BRAND_COLORS.red}
            strokeWidth="3.5"
          />
          <path
            d="M-24 2L-6 20L28 -16"
            stroke={BRAND_COLORS.ivory}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...drawStroke(frame, startFrame + 56, 18, 90)}
          />
        </g>
      </g>
    </svg>
  );
};

/**
 * ESCENA 4: DECLARATORIA DE HEREDEROS
 * Documento juridico estilizado con aparicion progresiva, subrayado rojo animado
 * y los requisitos legales que habilitan avanzar con la venta.
 */
export const DeclaratoriaDocumentGraphic: React.FC<{ startFrame?: number }> = ({
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const docSpring = spring({
    frame: local,
    fps,
    config: { damping: 20, stiffness: 130 },
  });

  const sealSpring = spring({
    frame: Math.max(0, local - 64),
    fps,
    config: { damping: 15, stiffness: 180 },
  });

  const requirements = [
    {
      title: "1. Declaratoria de herederos dictada",
      desc: "Reconocimiento judicial de quiénes heredan",
      delay: 38,
    },
    {
      title: "2. Requisitos legales cumplidos",
      desc: "Habilitación para avanzar con la venta",
      delay: 72,
    },
  ];

  return (
    <svg width="880" height="670" viewBox="0 0 880 670" fill="none">
      {/* Hoja de respaldo en marfil para dar volumen 2.5D */}
      <rect
        x="105"
        y="26"
        width="700"
        height="400"
        rx="26"
        fill={BRAND_COLORS.ivory}
        stroke={BRAND_COLORS.hairline}
        strokeWidth="2.5"
        opacity={docSpring}
      />

      {/* Documento Judicial Principal */}
      <g
        transform={`translate(75, ${interpolate(docSpring, [0, 1], [42, 8])}) scale(${interpolate(docSpring, [0, 1], [0.94, 1])})`}
        opacity={docSpring}
      >
        <rect
          x="0"
          y="0"
          width="710"
          height="404"
          rx="26"
          fill={BRAND_COLORS.white}
          stroke={BRAND_COLORS.graphite}
          strokeWidth="3.5"
        />

        {/* Cabecera del expediente */}
        <rect
          x="48"
          y="34"
          width="170"
          height="8"
          rx="4"
          fill={BRAND_COLORS.red}
        />
        <text
          x="48"
          y="72"
          fill={BRAND_COLORS.graphiteMuted}
          fontSize="20"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="0.12em"
        >
          RESOLUCIÓN JUDICIAL · SUCESIÓN
        </text>

        {/* Bloque resaltado para DECLARATORIA DE HEREDEROS */}
        <rect
          x="42"
          y="96"
          width="626"
          height="108"
          rx="16"
          fill={BRAND_COLORS.redSoft}
        />
        <text
          x="355"
          y="144"
          textAnchor="middle"
          fill={BRAND_COLORS.graphite}
          fontSize="33"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="-0.01em"
        >
          DECLARATORIA DE HEREDEROS
        </text>

        {/* Subrayado rojo protagonista animado */}
        <line
          x1="82"
          y1="170"
          x2="628"
          y2="170"
          stroke={BRAND_COLORS.red}
          strokeWidth="6"
          strokeLinecap="round"
          {...drawStroke(frame, startFrame + 16, 24, 560)}
        />

        {/* Lineas estilizadas de texto juridico */}
        <line
          x1="56"
          y1="242"
          x2="460"
          y2="242"
          stroke={BRAND_COLORS.hairline}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <line
          x1="56"
          y1="276"
          x2="410"
          y2="276"
          stroke={BRAND_COLORS.hairline}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <line
          x1="56"
          y1="310"
          x2="350"
          y2="310"
          stroke={BRAND_COLORS.hairline}
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Firma judicial */}
        <path
          d="M64 366C98 336 130 380 168 350C198 330 225 368 264 352"
          stroke={BRAND_COLORS.graphite}
          strokeWidth="3.5"
          strokeLinecap="round"
          {...drawStroke(frame, startFrame + 28, 24, 240)}
        />

        {/* Sello de Habilitacion Legal */}
        <g transform={`translate(568, 306) scale(${sealSpring})`}>
          <circle
            cx="0"
            cy="0"
            r="68"
            fill={BRAND_COLORS.redSoft}
            stroke={BRAND_COLORS.red}
            strokeWidth="3.5"
          />
          <circle
            cx="0"
            cy="0"
            r="52"
            stroke={BRAND_COLORS.red}
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <text
            x="0"
            y="-4"
            textAnchor="middle"
            fill={BRAND_COLORS.red}
            fontSize="17"
            fontFamily={FONT_BODY}
            fontWeight="800"
          >
            VENTA
          </text>
          <text
            x="0"
            y="18"
            textAnchor="middle"
            fill={BRAND_COLORS.red}
            fontSize="17"
            fontFamily={FONT_BODY}
            fontWeight="800"
          >
            HABILITADA
          </text>
        </g>
      </g>

      {/* Pildoras inferiores de verificacion */}
      {requirements.map((req, idx) => {
        const pillSpring = spring({
          frame: Math.max(0, local - req.delay),
          fps,
          config: { damping: 20, stiffness: 150 },
        });
        const y = 442 + idx * 108;

        return (
          <g
            key={req.title}
            transform={`translate(75, ${y + interpolate(pillSpring, [0, 1], [22, 0])})`}
            opacity={pillSpring}
          >
            <rect
              x="0"
              y="0"
              width="710"
              height="92"
              rx="20"
              fill={BRAND_COLORS.white}
              stroke={idx === 1 ? BRAND_COLORS.red : BRAND_COLORS.hairline}
              strokeWidth={idx === 1 ? "3" : "2"}
            />
            <circle cx="52" cy="46" r="21" fill={BRAND_COLORS.red} />
            <path
              d="M42 46L49 53L62 39"
              stroke={BRAND_COLORS.white}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="96"
              y="41"
              fill={BRAND_COLORS.graphite}
              fontSize="26"
              fontFamily={FONT_BODY}
              fontWeight="800"
            >
              {req.title}
            </text>
            <text
              x="96"
              y="72"
              fill={BRAND_COLORS.graphiteMuted}
              fontSize="21"
              fontFamily={FONT_BODY}
              fontWeight="600"
            >
              {req.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * ESCENA 5: TRACTO ABREVIADO (ESCENA CENTRAL)
 * Explica visualmente como la propiedad pasa directamente al comprador
 * sin inscribirla primero a nombre de los herederos.
 */
export const TractoAbreviadoFlowGraphic: React.FC<{ startFrame?: number }> = ({
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const headerSpring = spring({
    frame: local,
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  const leftNodesSpring = spring({
    frame: Math.max(0, local - 12),
    fps,
    config: { damping: 20, stiffness: 130 },
  });

  const buyerSpring = spring({
    frame: Math.max(0, local - 46),
    fps,
    config: { damping: 18, stiffness: 145 },
  });

  const bypassSpring = spring({
    frame: Math.max(0, local - 96),
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  return (
    <svg width="900" height="710" viewBox="0 0 900 710" fill="none">
      {/* INSIGNIA HERO: TRACTO ABREVIADO */}
      <g
        transform={`translate(40, ${interpolate(headerSpring, [0, 1], [24, 0])})`}
        opacity={headerSpring}
      >
        <rect
          x="0"
          y="0"
          width="820"
          height="102"
          rx="24"
          fill={BRAND_COLORS.graphite}
          stroke={BRAND_COLORS.red}
          strokeWidth="3.5"
        />
        <text
          x="410"
          y="38"
          textAnchor="middle"
          fill={BRAND_COLORS.ivory}
          fontSize="19"
          fontFamily={FONT_BODY}
          fontWeight="700"
          letterSpacing="0.16em"
          opacity="0.85"
        >
          PROCEDIMIENTO DE TRANSFERENCIA DIRECTA
        </text>
        <text
          x="410"
          y="80"
          textAnchor="middle"
          fill={BRAND_COLORS.red}
          fontSize="42"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="0.04em"
        >
          TRACTO ABREVIADO
        </text>
      </g>

      {/* NODO 1 (ARRIBA IZQUIERDA): PROPIEDAD EN SUCESION */}
      <g
        transform={`translate(40, 130) scale(${interpolate(leftNodesSpring, [0, 1], [0.92, 1])})`}
        opacity={leftNodesSpring}
      >
        <rect
          x="0"
          y="0"
          width="360"
          height="164"
          rx="22"
          fill={BRAND_COLORS.white}
          stroke={BRAND_COLORS.graphite}
          strokeWidth="3"
        />
        {/* Icono Casa Arquitectonica */}
        <g transform="translate(28, 32)">
          <path
            d="M12 92V44L48 14L84 44V92H12Z"
            stroke={BRAND_COLORS.graphite}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M4 48L48 10L92 48"
            stroke={BRAND_COLORS.red}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <rect
            x="38"
            y="58"
            width="20"
            height="34"
            stroke={BRAND_COLORS.graphite}
            strokeWidth="2.5"
          />
        </g>
        <text
          x="138"
          y="58"
          fill={BRAND_COLORS.red}
          fontSize="19"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="0.08em"
        >
          1 · ORIGEN
        </text>
        <text
          x="138"
          y="96"
          fill={BRAND_COLORS.graphite}
          fontSize="29"
          fontFamily={FONT_BODY}
          fontWeight="800"
        >
          Propiedad
        </text>
        <text
          x="138"
          y="128"
          fill={BRAND_COLORS.graphiteMuted}
          fontSize="20"
          fontFamily={FONT_BODY}
          fontWeight="600"
        >
          En sucesión
        </text>
      </g>

      {/* Conector vertical corto: Propiedad -> Herederos */}
      <line
        x1="220"
        y1="294"
        x2="220"
        y2="332"
        stroke={BRAND_COLORS.graphite}
        strokeWidth="3.5"
        {...drawStroke(frame, startFrame + 18, 14, 50)}
      />

      {/* NODO 2 (MEDIO IZQUIERDA): HEREDEROS DECLARADOS */}
      <g
        transform={`translate(40, 332) scale(${interpolate(leftNodesSpring, [0, 1], [0.92, 1])})`}
        opacity={leftNodesSpring}
      >
        <rect
          x="0"
          y="0"
          width="360"
          height="142"
          rx="22"
          fill={BRAND_COLORS.white}
          stroke={BRAND_COLORS.graphite}
          strokeWidth="3"
        />
        {/* Icono Herederos */}
        <g transform="translate(36, 32)">
          <circle
            cx="28"
            cy="22"
            r="14"
            stroke={BRAND_COLORS.graphite}
            strokeWidth="3.2"
          />
          <path
            d="M4 68C4 52 15 44 28 44C41 44 52 52 52 68"
            stroke={BRAND_COLORS.graphite}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle
            cx="56"
            cy="26"
            r="11"
            stroke={BRAND_COLORS.red}
            strokeWidth="3"
          />
          <path
            d="M42 68C44 56 51 50 62 50"
            stroke={BRAND_COLORS.red}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
        <text
          x="138"
          y="50"
          fill={BRAND_COLORS.red}
          fontSize="19"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="0.08em"
        >
          2 · DECLARATORIA
        </text>
        <text
          x="138"
          y="88"
          fill={BRAND_COLORS.graphite}
          fontSize="29"
          fontFamily={FONT_BODY}
          fontWeight="800"
        >
          Herederos
        </text>
        <text
          x="138"
          y="118"
          fill={BRAND_COLORS.graphiteMuted}
          fontSize="20"
          fontFamily={FONT_BODY}
          fontWeight="600"
        >
          Firman la venta
        </text>
      </g>

      {/* PASO EVITADO (ABAJO IZQUIERDA): INSCRIPCION PREVIA TACHADA */}
      <g
        transform="translate(40, 514)"
        opacity={interpolate(local, [24, 40], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      >
        <line
          x1="180"
          y1="-40"
          x2="180"
          y2="0"
          stroke={BRAND_COLORS.graphiteMuted}
          strokeWidth="2.5"
          strokeDasharray="6 6"
        />
        <rect
          x="0"
          y="0"
          width="360"
          height="168"
          rx="20"
          fill="rgba(30, 30, 30, 0.04)"
          stroke={BRAND_COLORS.graphiteMuted}
          strokeWidth="2"
          strokeDasharray="8 6"
        />
        <text
          x="28"
          y="44"
          fill={BRAND_COLORS.graphiteMuted}
          fontSize="20"
          fontFamily={FONT_BODY}
          fontWeight="700"
        >
          PASO TRADICIONAL:
        </text>
        <text
          x="28"
          y="78"
          fill={BRAND_COLORS.graphiteMuted}
          fontSize="23"
          fontFamily={FONT_BODY}
          fontWeight="700"
        >
          Inscribir primero a
        </text>
        <text
          x="28"
          y="108"
          fill={BRAND_COLORS.graphiteMuted}
          fontSize="23"
          fontFamily={FONT_BODY}
          fontWeight="700"
        >
          nombre de herederos
        </text>

        {/* Tachado y sello de "SIN INSCRIPCION PREVIA" */}
        <line
          x1="22"
          y1="138"
          x2={22 + 316 * bypassSpring}
          y2={138 - 104 * bypassSpring}
          stroke={BRAND_COLORS.red}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <g
          transform={`translate(24, 120) scale(${bypassSpring})`}
          opacity={bypassSpring}
        >
          <rect
            x="0"
            y="0"
            width="312"
            height="36"
            rx="10"
            fill={BRAND_COLORS.red}
          />
          <text
            x="156"
            y="25"
            textAnchor="middle"
            fill={BRAND_COLORS.white}
            fontSize="19"
            fontFamily={FONT_BODY}
            fontWeight="800"
            letterSpacing="0.06em"
          >
            ✕ PASO AHORRADO
          </text>
        </g>
      </g>

      {/* PUENTE ROJO PROTAGONISTA: TRANSFERENCIA DIRECTA AL COMPRADOR */}
      <path
        d="M400 212 C 520 212, 510 365, 555 365"
        stroke={BRAND_COLORS.red}
        strokeWidth="6"
        strokeLinecap="round"
        {...drawStroke(frame, startFrame + 40, 28, 320)}
      />
      <path
        d="M400 403 C 485 403, 495 365, 555 365"
        stroke={BRAND_COLORS.red}
        strokeWidth="6"
        strokeLinecap="round"
        {...drawStroke(frame, startFrame + 44, 26, 240)}
      />
      {/* Punta de flecha de transferencia directa */}
      <path
        d="M538 348L562 365L538 382"
        stroke={BRAND_COLORS.red}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...drawStroke(frame, startFrame + 64, 14, 70)}
      />

      {/* NODO 3 (DERECHA DESTACADO): COMPRADOR / NUEVO TITULAR */}
      <g
        transform={`translate(565, 206) scale(${interpolate(buyerSpring, [0, 1], [0.9, 1])})`}
        opacity={buyerSpring}
      >
        <rect
          x="0"
          y="0"
          width="295"
          height="312"
          rx="26"
          fill={BRAND_COLORS.white}
          stroke={BRAND_COLORS.red}
          strokeWidth="4"
        />
        <rect
          x="24"
          y="24"
          width="247"
          height="44"
          rx="12"
          fill={BRAND_COLORS.red}
        />
        <text
          x="147"
          y="53"
          textAnchor="middle"
          fill={BRAND_COLORS.white}
          fontSize="21"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="0.08em"
        >
          TRANSFERENCIA DIRECTA
        </text>

        {/* Icono Llave / Nuevo Titular */}
        <g transform="translate(108, 88)">
          <circle
            cx="40"
            cy="40"
            r="38"
            fill={BRAND_COLORS.redSoft}
            stroke={BRAND_COLORS.red}
            strokeWidth="3"
          />
          <path
            d="M24 42L36 54L58 30"
            stroke={BRAND_COLORS.red}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <text
          x="147"
          y="208"
          textAnchor="middle"
          fill={BRAND_COLORS.graphite}
          fontSize="36"
          fontFamily={FONT_BODY}
          fontWeight="800"
        >
          COMPRADOR
        </text>
        <text
          x="147"
          y="246"
          textAnchor="middle"
          fill={BRAND_COLORS.graphiteMuted}
          fontSize="23"
          fontFamily={FONT_BODY}
          fontWeight="700"
        >
          Recibe la escritura
        </text>
        <text
          x="147"
          y="276"
          textAnchor="middle"
          fill={BRAND_COLORS.red}
          fontSize="23"
          fontFamily={FONT_BODY}
          fontWeight="800"
        >
          en un solo acto
        </text>
      </g>
    </svg>
  );
};

/**
 * ESCENA 6: REVISION DE DOCUMENTACION (Fondo limpio editorial)
 * Legajo tecnico y plano catastral a la izquierda + 3 verificaciones en cascada a la derecha.
 */
export const DocumentationAuditGraphic: React.FC<{ startFrame?: number }> = ({
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const leftSpring = spring({
    frame: local,
    fps,
    config: { damping: 20, stiffness: 135 },
  });

  const scanY = interpolate(local, [10, 75], [88, 355], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });

  const checks = [
    {
      title: "Estado de la sucesión",
      sub: "Etapa procesal y declaratoria",
      delay: 14,
    },
    {
      title: "Títulos y documentación",
      sub: "Escritura original e informes",
      delay: 32,
    },
    {
      title: "Conformidad de herederos",
      sub: "Requisitos legales verificados",
      delay: 50,
    },
  ];

  return (
    <svg width="880" height="610" viewBox="0 0 880 610" fill="none">
      {/* IZQUIERDA: LEGAJO INMOBILIARIO + ESCANER DE VERIFICACION */}
      <g
        transform={`translate(20, 24) scale(${interpolate(leftSpring, [0, 1], [0.93, 1])})`}
        opacity={leftSpring}
      >
        <rect
          x="0"
          y="0"
          width="340"
          height="555"
          rx="26"
          fill={BRAND_COLORS.white}
          stroke={BRAND_COLORS.graphite}
          strokeWidth="3.5"
        />

        <rect
          x="32"
          y="36"
          width="110"
          height="8"
          rx="4"
          fill={BRAND_COLORS.red}
        />
        <text
          x="32"
          y="76"
          fill={BRAND_COLORS.red}
          fontSize="19"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="0.1em"
        >
          AUDITORÍA PREVIA
        </text>
        <text
          x="32"
          y="114"
          fill={BRAND_COLORS.graphite}
          fontSize="30"
          fontFamily={FONT_BODY}
          fontWeight="800"
        >
          Carpeta Técnica
        </text>

        {/* Mini plano arquitectonico verificado */}
        <g transform="translate(32, 146)">
          <rect
            x="0"
            y="0"
            width="276"
            height="196"
            rx="16"
            fill={BRAND_COLORS.ivory}
            stroke={BRAND_COLORS.hairline}
            strokeWidth="2"
          />
          <path
            d="M48 152V84L138 30L228 84V152H48Z"
            stroke={BRAND_COLORS.graphite}
            strokeWidth="3"
            strokeLinejoin="round"
            {...drawStroke(frame, startFrame + 6, 22, 460)}
          />
          <path
            d="M36 90L138 24L240 90"
            stroke={BRAND_COLORS.red}
            strokeWidth="4"
            strokeLinecap="round"
            {...drawStroke(frame, startFrame + 12, 20, 260)}
          />
          <line
            x1="138"
            y1="30"
            x2="138"
            y2="152"
            stroke={BRAND_COLORS.hairline}
            strokeWidth="2"
            strokeDasharray="5 5"
          />
        </g>

        {/* Barra de escaneo / revision */}
        <line
          x1="24"
          y1={scanY}
          x2="316"
          y2={scanY}
          stroke={BRAND_COLORS.red}
          strokeWidth="3"
          opacity={interpolate(local, [10, 20, 68, 78], [0, 0.85, 0.85, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />

        {/* Sello inferior de control */}
        <g transform="translate(32, 378)">
          <rect
            x="0"
            y="0"
            width="276"
            height="136"
            rx="16"
            fill={BRAND_COLORS.redSoft}
            stroke={BRAND_COLORS.red}
            strokeWidth="2"
          />
          <text
            x="24"
            y="46"
            fill={BRAND_COLORS.red}
            fontSize="19"
            fontFamily={FONT_BODY}
            fontWeight="800"
            letterSpacing="0.08em"
          >
            REVISIÓN PROFESIONAL
          </text>
          <text
            x="24"
            y="82"
            fill={BRAND_COLORS.graphite}
            fontSize="24"
            fontFamily={FONT_BODY}
            fontWeight="800"
          >
            Operación segura
          </text>
          <text
            x="24"
            y="112"
            fill={BRAND_COLORS.graphiteMuted}
            fontSize="20"
            fontFamily={FONT_BODY}
            fontWeight="600"
          >
            sin imprevistos legales
          </text>
        </g>
      </g>

      {/* DERECHA: 3 TARJETAS DE CHECKLIST EN CASCADA */}
      {checks.map((item, idx) => {
        const itemSpring = spring({
          frame: Math.max(0, local - item.delay),
          fps,
          config: { damping: 18, stiffness: 160 },
        });
        const y = 24 + idx * 192;

        return (
          <g
            key={item.title}
            transform={`translate(${388 + interpolate(itemSpring, [0, 1], [24, 0])}, ${y})`}
            opacity={itemSpring}
          >
            <rect
              x="0"
              y="0"
              width="472"
              height="168"
              rx="22"
              fill={BRAND_COLORS.white}
              stroke={BRAND_COLORS.red}
              strokeWidth="2.5"
            />
            <circle cx="56" cy="84" r="26" fill={BRAND_COLORS.red} />
            <path
              d="M44 84L53 93L68 75"
              stroke={BRAND_COLORS.white}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="96"
              y="52"
              fill={BRAND_COLORS.red}
              fontSize="18"
              fontFamily={FONT_BODY}
              fontWeight="800"
              letterSpacing="0.1em"
            >
              CONTROL 0{idx + 1}
            </text>
            <text
              x="96"
              y="90"
              fill={BRAND_COLORS.graphite}
              fontSize="25"
              fontFamily={FONT_BODY}
              fontWeight="800"
            >
              {item.title}
            </text>
            <text
              x="96"
              y="124"
              fill={BRAND_COLORS.graphiteMuted}
              fontSize="20"
              fontFamily={FONT_BODY}
              fontWeight="600"
            >
              {item.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * ESCENA 7: PREGUNTA AL ESPECTADOR (Fondo limpio editorial)
 * Hoja de ruta clara ("¿No sabes por donde empezar?") que conecta la propiedad heredada
 * con el asesoramiento paso a paso de Paola Avila Propiedades.
 */
export const InheritedPropertyRoadmapGraphic: React.FC<{
  startFrame?: number;
}> = ({ startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const heroSpring = spring({
    frame: local,
    fps,
    config: { damping: 18, stiffness: 145 },
  });

  const steps = [
    {
      num: "01",
      title: "Revisamos tu expediente",
      sub: "Diagnóstico claro del estado actual",
      delay: 14,
    },
    {
      num: "02",
      title: "Definimos la estrategia",
      sub: "Declaratoria y tracto abreviado",
      delay: 26,
    },
    {
      num: "03",
      title: "Avanzamos con la venta",
      sub: "Acompañamiento integral",
      delay: 38,
    },
  ];

  return (
    <svg width="880" height="610" viewBox="0 0 880 610" fill="none">
      {/* TARJETA SUPERIOR: ¿POR DONDE EMPEZAR? */}
      <g
        transform={`translate(20, ${interpolate(heroSpring, [0, 1], [24, 10])})`}
        opacity={heroSpring}
      >
        <rect
          x="0"
          y="0"
          width="840"
          height="168"
          rx="26"
          fill={BRAND_COLORS.white}
          stroke={BRAND_COLORS.graphite}
          strokeWidth="3.5"
        />

        {/* Icono Casa + Brujula/Orientacion */}
        <g transform="translate(38, 30)">
          <circle
            cx="54"
            cy="54"
            r="52"
            fill={BRAND_COLORS.redSoft}
            stroke={BRAND_COLORS.red}
            strokeWidth="3"
          />
          <path
            d="M28 76V46L54 24L80 46V76H28Z"
            stroke={BRAND_COLORS.graphite}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M22 49L54 21L86 49"
            stroke={BRAND_COLORS.red}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>

        <text
          x="176"
          y="58"
          fill={BRAND_COLORS.red}
          fontSize="21"
          fontFamily={FONT_BODY}
          fontWeight="800"
          letterSpacing="0.12em"
        >
          HOJA DE RUTA CLARA
        </text>
        <text
          x="176"
          y="102"
          fill={BRAND_COLORS.graphite}
          fontSize="36"
          fontFamily={FONT_BODY}
          fontWeight="800"
        >
          ¿No sabés por dónde empezar?
        </text>
        <text
          x="176"
          y="138"
          fill={BRAND_COLORS.graphiteMuted}
          fontSize="23"
          fontFamily={FONT_BODY}
          fontWeight="600"
        >
          Te guiamos en cada etapa de la operación:
        </text>
      </g>

      {/* 3 PASOS DE ORIENTACION */}
      {steps.map((step, idx) => {
        const sSpring = spring({
          frame: Math.max(0, local - step.delay),
          fps,
          config: { damping: 18, stiffness: 155 },
        });
        const y = 208 + idx * 130;

        return (
          <g
            key={step.num}
            transform={`translate(20, ${y + interpolate(sSpring, [0, 1], [20, 0])})`}
            opacity={sSpring}
          >
            <rect
              x="0"
              y="0"
              width="840"
              height="112"
              rx="22"
              fill={idx === 2 ? BRAND_COLORS.graphite : BRAND_COLORS.white}
              stroke={idx === 2 ? BRAND_COLORS.red : BRAND_COLORS.hairline}
              strokeWidth={idx === 2 ? "3.5" : "2.5"}
            />
            <rect
              x="28"
              y="24"
              width="76"
              height="64"
              rx="14"
              fill={BRAND_COLORS.red}
            />
            <text
              x="66"
              y="66"
              textAnchor="middle"
              fill={BRAND_COLORS.white}
              fontSize="28"
              fontFamily={FONT_BODY}
              fontWeight="800"
            >
              {step.num}
            </text>
            <text
              x="132"
              y="52"
              fill={idx === 2 ? BRAND_COLORS.ivory : BRAND_COLORS.graphite}
              fontSize="30"
              fontFamily={FONT_BODY}
              fontWeight="800"
            >
              {step.title}
            </text>
            <text
              x="132"
              y="86"
              fill={
                idx === 2 ? BRAND_COLORS.ivory : BRAND_COLORS.graphiteMuted
              }
              fontSize="22"
              fontFamily={FONT_BODY}
              fontWeight="600"
              opacity={idx === 2 ? 0.85 : 1}
            >
              {step.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
