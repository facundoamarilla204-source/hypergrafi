import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, TILDE_PALETTE } from "../components/FullBleedStage";
import { TILDE_AZUL_SCENES, TILDE_AZUL_SUBTITLES } from "../script";

export const Scene3VintageRestaurant: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // En frame 400 ("pero los olvidaban al segundo de cerrar la cuenta") la comanda de Mesa 1 se sella "PAGADO" y se desvanece
  const paidStamp = spring({
    frame: Math.max(0, frame - 400),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.6 },
  });

  const paidFadeOut = interpolate(frame, [445, 515], [1, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const waiterWalkX = Math.sin(frame * 0.04) * 18;

  return (
    <FullBleedStage
      subtitles={TILDE_AZUL_SUBTITLES.scene3VintageRestaurant}
      durationInFrames={TILDE_AZUL_SCENES.scene3VintageRestaurant.durationInFrames}
      transitionIn="slideLeft"
    >
      {/* Fondo cálido de restaurante vintage años 20 full-bleed */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 35%, #3B281E 0%, #22171A 55%, #120E14 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Lámparas vintage colgantes cálidas */}
        {[240, 540, 840].map((lx) => (
          <g key={lx}>
            <line x1={lx} y1="0" x2={lx} y2="490" stroke="#78716C" strokeWidth="5" />
            <path d={`M ${lx - 48} 490 L ${lx + 48} 490 L ${lx + 66} 550 L ${lx - 66} 550 Z`} fill="#FBBF24" opacity="0.85" />
          </g>
        ))}

        {/* Piso del restaurante */}
        <rect x="0" y="1420" width="1080" height="500" fill="#1C1418" />
        <line x1="0" y1="1420" x2="1080" y2="1420" stroke="rgba(251, 191, 36, 0.2)" strokeWidth="4" />

        {/* Mozo minimalista llevando bandeja con platos */}
        <g transform={`translate(${540 + waiterWalkX}, 1150)`}>
          {/* Cuerpo traje de mozo */}
          <rect x="-78" y="80" width="156" height="235" rx="60" fill="#1E293B" stroke="#94A3B8" strokeWidth="4" />
          {/* Camisa blanca + moño */}
          <polygon points="-28,80 28,80 0,165" fill="#F8FAFC" />
          <polygon points="-22,95 0,108 -22,120" fill="#EF4444" />
          <polygon points="22,95 0,108 22,120" fill="#EF4444" />
          {/* Cabeza */}
          <circle cx="0" cy="0" r="76" fill="#F6C39E" />
          <path d="M -72 -18 C -72 -82, 54 -88, 72 -18 C 36 -42, -32 -42, -72 -18 Z" fill="#1E293B" />
          <circle cx="-22" cy="-2" r="8" fill="#0F172A" />
          <circle cx="22" cy="-2" r="8" fill="#0F172A" />
          <path d="M -14 28 Q 0 38 14 28" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />

          {/* Brazo sosteniendo bandeja */}
          <path d="M 74 140 Q 150 140 165 65" fill="none" stroke="#1E293B" strokeWidth="32" strokeLinecap="round" />
          <ellipse cx="170" cy="52" rx="95" ry="16" fill="#CBD5E1" />
          <path d="M 110 46 A 60 50 0 0 1 230 46 Z" fill="#E2E8F0" />
          <circle cx="170" cy="-6" r="10" fill="#FBBF24" />
        </g>
      </svg>

      {/* Comandas flotantes brillantes */}
      <div
        style={{
          position: "absolute",
          top: 635,
          left: 72,
          right: 72,
          display: "flex",
          justifyContent: "space-between",
          gap: 28,
          zIndex: 20,
        }}
      >
        {/* Comanda 1: Se sella "PAGADO" y se desvanece */}
        <div
          style={{
            flex: 1,
            padding: "26px 28px",
            borderRadius: 26,
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            border: `3.5px solid ${frame >= 400 ? TILDE_PALETTE.mintRelief : TILDE_PALETTE.amberPending}`,
            opacity: paidFadeOut,
            transform: `translateY(${Math.sin(frame * 0.06) * 6}px)`,
            boxShadow: "0 16px 36px rgba(0, 0, 0, 0.4)",
          }}
        >
          <div style={{ fontFamily: BLUEPRINT_FONTS.sans, fontSize: 32, fontWeight: 900, color: "#FFFFFF" }}>
            🧾 Mesa 1
          </div>
          <div style={{ fontFamily: BLUEPRINT_FONTS.sans, fontSize: 26, fontWeight: 700, color: "#CBD5E1", marginTop: 8 }}>
            2 cafés + pasta
          </div>
          {frame >= 400 && (
            <div
              style={{
                marginTop: 14,
                display: "inline-block",
                padding: "6px 18px",
                borderRadius: 12,
                backgroundColor: "rgba(52, 211, 153, 0.22)",
                border: `2.5px solid ${TILDE_PALETTE.mintRelief}`,
                color: TILDE_PALETTE.mintRelief,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
                transform: `scale(${interpolate(paidStamp, [0, 1], [1.4, 1])}) rotate(-4deg)`,
              }}
            >
              PAGADO ✅
            </div>
          )}
        </div>

        {/* Comanda 2: Pendiente, sigue brillando en amarillo */}
        <div
          style={{
            flex: 1,
            padding: "26px 28px",
            borderRadius: 26,
            backgroundColor: "rgba(32, 24, 12, 0.94)",
            border: `3.5px solid ${TILDE_PALETTE.amberPending}`,
            transform: `translateY(${Math.cos(frame * 0.06) * 6}px)`,
            boxShadow: "0 0 36px rgba(251, 191, 36, 0.45)",
          }}
        >
          <div style={{ fontFamily: BLUEPRINT_FONTS.sans, fontSize: 32, fontWeight: 900, color: TILDE_PALETTE.amberLight }}>
            🧾 Mesa 4
          </div>
          <div style={{ fontFamily: BLUEPRINT_FONTS.sans, fontSize: 26, fontWeight: 700, color: "#FFFBEB", marginTop: 8 }}>
            Sin cobrar todavía
          </div>
          <div
            style={{
              marginTop: 14,
              display: "inline-block",
              padding: "6px 18px",
              borderRadius: 12,
              backgroundColor: "rgba(251, 191, 36, 0.2)",
              color: TILDE_PALETTE.amberPending,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 26,
              fontWeight: 900,
            }}
          >
            ACTIVO 🔥
          </div>
        </div>
      </div>
    </FullBleedStage>
  );
};
