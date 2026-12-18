import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BlueprintBackground,
  BlueprintCamera,
  EditorialHeadline,
} from "../../../components";
import {
  BLUEPRINT_FONTS,
  CARD_SHADOW_DARK,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { ALARMA_ROPA_SCENES } from "../script";
import { RfStickerSvg } from "../svg/AlarmaIllustrations";

export const Scene6AdhesiveTags: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ALARMA_ROPA_SCENES.scene6AdhesiveTags;

  const card1Pop = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const card2Pop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const card3Pop = spring({
    frame: Math.max(0, frame - 72),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Zoom limpio sobre la pegatina blanca cuadrada con código de barras falso
  const stickerZoomPop = spring({
    frame: Math.max(0, frame - 148),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 245),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const floatY = Math.sin(frame * 0.08) * 5;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.022}
        slideInX={26}
      >
        {/* Carrusel superior de 3 productos reales */}
        <div
          style={{
            position: "absolute",
            top: 472,
            left: 56,
            right: 56,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 22,
          }}
        >
          {/* Tarjeta 1: Libro */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
              borderRadius: 34,
              border: `5px solid ${FRIENDLY_COLORS.skyBlue}`,
              boxShadow: CARD_SHADOW_DARK,
              padding: "26px 16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              transform: `translateY(${interpolate(card1Pop, [0, 1], [48, 0])}px) scale(${interpolate(card1Pop, [0, 1], [0.75, 1])})`,
              opacity: card1Pop,
            }}
          >
            <svg width={150} height={155} viewBox="0 0 150 155" fill="none">
              <rect x={24} y={14} width={104} height={128} rx={16} fill={FRIENDLY_COLORS.skyBlue} stroke="#FFF9F0" strokeWidth={5} />
              <rect x={24} y={14} width={22} height={128} rx={8} fill="#1D4ED8" stroke="#FFF9F0" strokeWidth={4} />
              <rect x={58} y={36} width={54} height={12} rx={6} fill="#DBEAFE" />
              <rect x={58} y={56} width={40} height={10} rx={5} fill="#93C5FD" />
              {/* Pegatina blanca chiquita */}
              <rect x={76} y={92} width={36} height={36} rx={6} fill="#FFFFFF" stroke={FRIENDLY_COLORS.textNavy} strokeWidth={3} />
              <line x1={84} y1={100} x2={84} y2={120} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={2.5} />
              <line x1={91} y1={100} x2={91} y2={120} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={2} />
              <line x1={97} y1={100} x2={97} y2={120} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={3} />
              <line x1={104} y1={100} x2={104} y2={120} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={2} />
            </svg>
            <span
              style={{
                backgroundColor: FRIENDLY_COLORS.skyBlue,
                color: "#FFFFFF",
                padding: "8px 20px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              Libro 📖
            </span>
          </div>

          {/* Tarjeta 2: Perfume */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
              borderRadius: 34,
              border: `5px solid ${FRIENDLY_COLORS.coral}`,
              boxShadow: CARD_SHADOW_DARK,
              padding: "26px 16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              transform: `translateY(${interpolate(card2Pop, [0, 1], [48, 0])}px) scale(${interpolate(card2Pop, [0, 1], [0.75, 1])})`,
              opacity: card2Pop,
            }}
          >
            <svg width={150} height={155} viewBox="0 0 150 155" fill="none">
              <rect x={54} y={14} width={42} height={24} rx={8} fill={FRIENDLY_COLORS.yellow} stroke="#FFF9F0" strokeWidth={4.5} />
              <rect x={30} y={36} width={90} height={106} rx={20} fill={FRIENDLY_COLORS.coral} stroke="#FFF9F0" strokeWidth={5} />
              <rect x={44} y={52} width={62} height={24} rx={8} fill="#FFF9F0" />
              {/* Pegatina blanca chiquita */}
              <rect x={56} y={92} width={38} height={38} rx={6} fill="#FFFFFF" stroke={FRIENDLY_COLORS.textNavy} strokeWidth={3} />
              <line x1={64} y1={100} x2={64} y2={122} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={2.5} />
              <line x1={71} y1={100} x2={71} y2={122} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={2} />
              <line x1={78} y1={100} x2={78} y2={122} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={3} />
              <line x1={85} y1={100} x2={85} y2={122} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={2} />
            </svg>
            <span
              style={{
                backgroundColor: FRIENDLY_COLORS.coral,
                color: "#FFFFFF",
                padding: "8px 20px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              Perfume 🧴
            </span>
          </div>

          {/* Tarjeta 3: Electrónica / Auriculares */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
              borderRadius: 34,
              border: `5px solid ${FRIENDLY_COLORS.mint}`,
              boxShadow: CARD_SHADOW_DARK,
              padding: "26px 16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              transform: `translateY(${interpolate(card3Pop, [0, 1], [48, 0])}px) scale(${interpolate(card3Pop, [0, 1], [0.75, 1])})`,
              opacity: card3Pop,
            }}
          >
            <svg width={150} height={155} viewBox="0 0 150 155" fill="none">
              <rect x={22} y={20} width={106} height={122} rx={18} fill={FRIENDLY_COLORS.mint} stroke="#FFF9F0" strokeWidth={5} />
              {/* Ícono simple de auriculares */}
              <path d="M 48 72 C 48 48 102 48 102 72" stroke="#FFF9F0" strokeWidth={6} strokeLinecap="round" fill="none" />
              <rect x={40} y={66} width={14} height={22} rx={7} fill="#FFF9F0" />
              <rect x={96} y={66} width={14} height={22} rx={7} fill="#FFF9F0" />
              {/* Pegatina blanca chiquita */}
              <rect x={56} y={96} width={38} height={36} rx={6} fill="#FFFFFF" stroke={FRIENDLY_COLORS.textNavy} strokeWidth={3} />
              <line x1={64} y1={104} x2={64} y2={124} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={2.5} />
              <line x1={71} y1={104} x2={71} y2={124} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={2} />
              <line x1={78} y1={104} x2={78} y2={124} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={3} />
              <line x1={85} y1={104} x2={85} y2={124} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={2} />
            </svg>
            <span
              style={{
                backgroundColor: FRIENDLY_COLORS.mint,
                color: "#FFFFFF",
                padding: "8px 18px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 23,
                fontWeight: 900,
              }}
            >
              Electrónica 🎧
            </span>
          </div>
        </div>

        {/* Zoom central sobre la pegatina blanca cuadrada con código de barras falso */}
        <div
          style={{
            position: "absolute",
            top: 808 + floatY,
            left: 96,
            right: 96,
            height: 485,
            borderRadius: 46,
            backgroundColor: FRIENDLY_COLORS.bgCream,
            border: `6px solid ${FRIENDLY_COLORS.yellow}`,
            boxShadow: CARD_SHADOW_DARK,
            padding: "28px 36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 32,
            transform: `scale(${interpolate(stickerZoomPop, [0, 1], [0.55, 1])})`,
            opacity: stickerZoomPop,
            zIndex: 14,
          }}
        >
          <div style={{ flexShrink: 0 }}>
            <RfStickerSvg size={310} revealSpiral={0} />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              flex: 1,
            }}
          >
            <span
              style={{
                display: "inline-block",
                alignSelf: "flex-start",
                backgroundColor: FRIENDLY_COLORS.yellow,
                color: FRIENDLY_COLORS.textNavy,
                padding: "10px 22px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              🔍 Zoom a la pegatina
            </span>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 38,
                fontWeight: 900,
                lineHeight: 1.18,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Código de barras falso
            </span>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 27,
                fontWeight: 700,
                lineHeight: 1.32,
                color: FRIENDLY_COLORS.textMuted,
              }}
            >
              Parece una etiqueta común de precio, pero por dentro oculta una antena completa.
            </span>
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1365,
            left: 54,
            right: 54,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="Son planas como un papel, pero cumplen la misma función"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Y las"
        highlight="etiquetas finitas"
        suffix="de libros o perfumes?"
        accent="yellow"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
