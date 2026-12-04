import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintBackground,
  BlueprintCamera,
  EditorialHeadline,
} from "../../../components";
import {
  BLUEPRINT_FONTS,
  CARD_SHADOW_LIGHT,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { BORRAR_SCENES } from "../script";
import { FastBoltSvg, SlowClockSvg } from "../svg/BorrarIllustrations";

export const Scene3RipIndex: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = BORRAR_SCENES.scene3RipIndex;

  // Tachado coral sobre Foto.jpg en el índice (frames 34-64)
  const strikeProgress = interpolate(frame, [34, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Desprendimiento y caída suave de la línea Foto.jpg del índice (frames 76-148)
  const fallProgress = interpolate(frame, [76, 148], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.32, 0, 0.67, 0),
  });

  const fallenY = interpolate(fallProgress, [0, 1], [0, 220]);
  const fallenRot = interpolate(fallProgress, [0, 1], [0, -14]);
  const fallenOpacity = interpolate(fallProgress, [0, 0.72, 1], [1, 0.9, 0]);

  // Pulso verde en la tarjeta de la foto intacta en la página 12
  const intactPop = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Dos tarjetas comparativas abajo
  const fastCardPop = spring({
    frame: Math.max(0, frame - 132),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const slowCardPop = spring({
    frame: Math.max(0, frame - 156),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.04}
        slideInX={26}
      >
        {/* Zoom suave al libro abierto */}
        <div
          style={{
            position: "absolute",
            top: 455,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <svg width={940} height={540} viewBox="0 0 940 540" fill="none" style={{ overflow: "visible" }}>
            <rect x={28} y={32} width={884} height={476} rx={36} fill="rgba(30, 41, 59, 0.1)" />
            <rect
              x={20}
              y={18}
              width={900}
              height={476}
              rx={36}
              fill={FRIENDLY_COLORS.skyBlue}
              stroke="#1E293B"
              strokeWidth={7}
            />

            {/* Página izquierda (ÍNDICE) */}
            <path
              d="M 52 38 H 442 Q 466 38 470 62 V 470 Q 466 458 442 458 H 52 Q 40 458 40 446 V 50 Q 40 38 52 38 Z"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth={5.5}
            />
            {/* Página derecha (PÁGINAS) */}
            <path
              d="M 888 38 H 498 Q 474 38 470 62 V 470 Q 474 458 498 458 H 888 Q 900 458 900 446 V 50 Q 900 38 888 38 Z"
              fill="#FFFDF8"
              stroke="#1E293B"
              strokeWidth={5.5}
            />

            {/* Encabezados */}
            <text x={248} y={96} textAnchor="middle" fill={FRIENDLY_COLORS.skyBlue} fontFamily={BLUEPRINT_FONTS.sans} fontSize={28} fontWeight={900}>
              ÍNDICE
            </text>
            <text x={700} y={96} textAnchor="middle" fill={FRIENDLY_COLORS.mint} fontFamily={BLUEPRINT_FONTS.sans} fontSize={28} fontWeight={900}>
              PÁGINA 12
            </text>

            {/* Hueco vacío punteado donde estaba Foto.jpg */}
            <rect
              x={76}
              y={132}
              width={346}
              height={84}
              rx={20}
              fill="#FFF1F2"
              stroke={FRIENDLY_COLORS.coral}
              strokeWidth={3.5}
              strokeDasharray="10 10"
              opacity={fallProgress > 0.05 ? 1 : 0}
            />
            {fallProgress > 0.25 ? (
              <text
                x={249}
                y={182}
                textAnchor="middle"
                fill={FRIENDLY_COLORS.coral}
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={24}
                fontWeight={800}
              >
                Borrado del índice
              </text>
            ) : null}

            {/* Renglón Foto.jpg tachado y cayendo con física suave */}
            <g
              transform={`translate(76, ${132 + fallenY}) rotate(${fallenRot}, 173, 42)`}
              opacity={fallenOpacity}
            >
              <rect
                x={0}
                y={0}
                width={346}
                height={84}
                rx={20}
                fill="#FFF1F2"
                stroke={FRIENDLY_COLORS.coral}
                strokeWidth={4.5}
              />
              <circle cx={32} cy={42} r={12} fill={FRIENDLY_COLORS.coral} />
              <text x={56} y={50} fill="#1E293B" fontFamily={BLUEPRINT_FONTS.sans} fontSize={26} fontWeight={800}>
                Foto.jpg
              </text>
              <text x={326} y={50} textAnchor="end" fill={FRIENDLY_COLORS.coral} fontFamily={BLUEPRINT_FONTS.sans} fontSize={24} fontWeight={900}>
                → Pág. 12
              </text>

              {/* Tachado coral animado */}
              {strikeProgress > 0 ? (
                <line
                  x1={18}
                  y1={42}
                  x2={interpolate(strikeProgress, [0, 1], [18, 328])}
                  y2={42}
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth={8}
                  strokeLinecap="round"
                />
              ) : null}
            </g>

            {/* Renglones 2 y 3 intactos */}
            <g transform="translate(76, 238)">
              <rect x={0} y={0} width={346} height={74} rx={18} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={3} />
              <circle cx={30} cy={37} r={10} fill={FRIENDLY_COLORS.skyBlue} />
              <text x={52} y={45} fill="#475569" fontFamily={BLUEPRINT_FONTS.sans} fontSize={24} fontWeight={700}>
                Video.mp4 → Pág. 45
              </text>
            </g>
            <g transform="translate(76, 332)">
              <rect x={0} y={0} width={346} height={74} rx={18} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={3} />
              <circle cx={30} cy={37} r={10} fill={FRIENDLY_COLORS.mint} />
              <text x={52} y={45} fill="#475569" fontFamily={BLUEPRINT_FONTS.sans} fontSize={24} fontWeight={700}>
                Audio.mp3 → Pág. 80
              </text>
            </g>

            {/* Página derecha: Tarjeta de la foto SIGUE INTACTA */}
            <g transform="translate(528, 132)">
              <rect
                x={0}
                y={0}
                width={334}
                height={240}
                rx={26}
                fill="#FFFFFF"
                stroke={FRIENDLY_COLORS.mint}
                strokeWidth={5.5}
              />
              <rect x={20} y={20} width={294} height={140} rx={18} fill="#DBEAFE" />
              <circle cx={250} cy={58} r={22} fill={FRIENDLY_COLORS.yellow} />
              <path d="M 20 144 L 96 86 L 160 132 L 210 92 L 314 144 V 146 Q 314 160 300 160 H 34 Q 20 160 20 146 Z" fill={FRIENDLY_COLORS.mint} />
              <text x={167} y={206} textAnchor="middle" fill="#1E293B" fontFamily={BLUEPRINT_FONTS.sans} fontSize={28} fontWeight={900}>
                Foto.jpg
              </text>

              {/* Sello "¡Sigue intacta!" */}
              <g
                transform={`translate(167, 268) scale(${interpolate(intactPop, [0, 1], [0.4, 1])})`}
                opacity={intactPop}
              >
                <rect x={-124} y={-24} width={248} height={48} rx={24} fill={FRIENDLY_COLORS.mint} />
                <text x={0} y={8} textAnchor="middle" fill="#FFFFFF" fontFamily={BLUEPRINT_FONTS.sans} fontSize={24} fontWeight={900}>
                  ✓ ¡Sigue intacta!
                </text>
              </g>
            </g>
          </svg>
        </div>

        {/* Comparación visual abajo en 2 tarjetitas lado a lado */}
        <div
          style={{
            position: "absolute",
            top: 1125,
            left: 84,
            right: 84,
            display: "flex",
            gap: 28,
            alignItems: "stretch",
          }}
        >
          {/* Izquierda: Borrar índice ⚡ 0.01 seg */}
          <div
            style={{
              flex: 1,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 30,
              padding: "28px 24px",
              border: `4px solid ${FRIENDLY_COLORS.mint}`,
              boxShadow: CARD_SHADOW_LIGHT,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              transform: `scale(${interpolate(fastCardPop, [0, 1], [0.75, 1])})`,
              opacity: fastCardPop,
            }}
          >
            <FastBoltSvg size={84} />
            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
                textAlign: "center",
              }}
            >
              Borrar índice
            </div>
            <div
              style={{
                padding: "8px 22px",
                borderRadius: 999,
                backgroundColor: "#D1FAE5",
                color: FRIENDLY_COLORS.mint,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
              }}
            >
              ✓ 0.01 seg
            </div>
          </div>

          {/* Derecha: Borrar todo 🐢 Lento */}
          <div
            style={{
              flex: 1,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 30,
              padding: "28px 24px",
              border: `4px solid ${FRIENDLY_COLORS.yellow}`,
              boxShadow: CARD_SHADOW_LIGHT,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              transform: `scale(${interpolate(slowCardPop, [0, 1], [0.75, 1])})`,
              opacity: slowCardPop,
            }}
          >
            <SlowClockSvg size={84} />
            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
                textAlign: "center",
              }}
            >
              Borrar todo
            </div>
            <div
              style={{
                padding: "8px 22px",
                borderRadius: 999,
                backgroundColor: "#FEF3C7",
                color: "#B45309",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
              }}
            >
              Lento
            </div>
          </div>
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Solo"
        highlight="arranca el índice"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
