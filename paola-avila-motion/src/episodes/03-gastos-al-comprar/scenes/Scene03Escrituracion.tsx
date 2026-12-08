import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS, FONT_BODY } from "../../../theme/brand";
import {
  drawStroke,
  EDITORIAL_EASE,
  fadeSlideUp,
} from "../../../animations/motion";
import { Episode03Frame } from "../components/Episode03Frame";
import { IsometricUnfoldingDeed3D } from "../illustrations/Isometric3DObjects";
import {
  CertificateBadgeIcon,
  NotaryQuillIcon,
  RegistryFeeIcon,
  TaxBalanceIcon,
} from "../illustrations/EditorialCharactersAndIcons";
import { ISO_PALETTE } from "../illustrations/palette3d";
import { SCENE_03_CARD_FRAMES } from "../config";

interface Scene03EscrituracionProps {
  durationInFrames: number;
}

/**
 * ESCENA 3 — GASTOS DE ESCRITURACIÓN (12–21s)
 * - Escritura inmobiliaria 3D que entra desde el lateral izquierdo y se despliega.
 * - 4 tarjetas explicativas con íconos vectoriales originales sincronizadas al frame exacto
 *   con la narración: Honorarios del escribano, Certificados, Tasas, Impuestos correspondientes.
 */
export const Scene03Escrituracion: React.FC<Scene03EscrituracionProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrada lateral de la escritura desde la izquierda + despliegue progresivo
  const deedSlideX = interpolate(frame, [0, 26], [-180, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });
  const deedOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const unfoldProgress = interpolate(frame, [10, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EDITORIAL_EASE,
  });

  const floatY = Math.sin(frame * 0.06) * 4;

  const cards = [
    {
      key: "escribano",
      title: "Honorarios del escribano",
      sub: "Intervención y protocolo notarial",
      start: SCENE_03_CARD_FRAMES.escribano,
      icon: <NotaryQuillIcon size={54} />,
      accentRed: true,
    },
    {
      key: "certificados",
      title: "Certificados",
      sub: "Dominio, inhibiciones y estado",
      start: SCENE_03_CARD_FRAMES.certificados,
      icon: <CertificateBadgeIcon size={54} />,
      accentRed: false,
    },
    {
      key: "tasas",
      title: "Tasas",
      sub: "Aranceles registrales y trámites",
      start: SCENE_03_CARD_FRAMES.tasas,
      icon: <RegistryFeeIcon size={54} />,
      accentRed: false,
    },
    {
      key: "impuestos",
      title: "Impuestos correspondientes",
      sub: "Según jurisdicción y normativa",
      start: SCENE_03_CARD_FRAMES.impuestos,
      icon: <TaxBalanceIcon size={54} />,
      accentRed: true,
    },
  ];

  return (
    <Episode03Frame
      sceneNumber="02 · Escrituración"
      category="Acto notarial"
      tone="ivory"
      durationInFrames={durationInFrames}
      maskReveal="wipe-right"
      watermarkOpacity={0.05}
    >
      {/* Concepto destacado */}
      <div
        style={{
          ...fadeSlideUp(frame, fps, 2, 20),
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 60,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.02em",
            color: BRAND_COLORS.graphite,
          }}
        >
          GASTOS DE{" "}
          <span style={{ color: BRAND_COLORS.red }}>ESCRITURACIÓN</span>
        </div>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 600,
            color: BRAND_COLORS.graphiteMuted,
          }}
        >
          Documentación y conceptos vinculados al acto notarial
        </div>
      </div>

      {/* Escenario compuesto: Escritura 3D desplegable (izquierda) + 4 tarjetas sincronizadas (derecha) */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          marginTop: 18,
        }}
      >
        {/* Columna izquierda: Escritura 3D desplegable */}
        <div
          style={{
            width: 344,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: deedOpacity,
            transform: `translateX(${deedSlideX}px)`,
          }}
        >
          <svg
            width="344"
            height="460"
            viewBox="0 0 344 460"
            fill="none"
            style={{ overflow: "visible" }}
          >
            <IsometricUnfoldingDeed3D
              unfoldProgress={unfoldProgress}
              floatY={floatY}
            />
          </svg>
        </div>

        {/* Columna derecha: 4 tarjetas explicativas sincronizadas con la voz */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {cards.map((card, idx) => {
            const p = spring({
              frame: Math.max(0, frame - card.start),
              fps,
              config: { damping: 18, stiffness: 160, mass: 0.85 },
            });
            const isVisible = frame >= card.start - 2;

            return (
              <div
                key={card.key}
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "20px 22px",
                  borderRadius: 22,
                  backgroundColor: BRAND_COLORS.white,
                  border: `2px solid ${
                    card.accentRed ? BRAND_COLORS.red : BRAND_COLORS.hairline
                  }`,
                  boxShadow: ISO_PALETTE.shadowCard,
                  opacity: isVisible ? p : 0,
                  transform: `translateX(${interpolate(p, [0, 1], [44, 0])}px) scale(${interpolate(
                    p,
                    [0, 1],
                    [0.95, 1]
                  )})`,
                }}
              >
                {/* Conector izquierdo con punto rojo */}
                <svg
                  width="26"
                  height="16"
                  viewBox="0 0 26 16"
                  style={{
                    position: "absolute",
                    left: -28,
                    top: "50%",
                    transform: "translateY(-50%)",
                    overflow: "visible",
                  }}
                >
                  <line
                    x1="0"
                    y1="8"
                    x2="24"
                    y2="8"
                    stroke={
                      card.accentRed ? BRAND_COLORS.red : BRAND_COLORS.graphite
                    }
                    strokeWidth="2.5"
                    {...drawStroke(frame, card.start, 10, 30)}
                  />
                  <circle
                    cx="2"
                    cy="8"
                    r="4.5"
                    fill={
                      card.accentRed ? BRAND_COLORS.red : BRAND_COLORS.graphite
                    }
                    opacity={p}
                  />
                </svg>

                {/* Ícono vectorial original */}
                <div style={{ flexShrink: 0 }}>{card.icon}</div>

                {/* Textos en Manrope */}
                <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONT_BODY,
                        fontSize: 16,
                        fontWeight: 800,
                        color: BRAND_COLORS.red,
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_BODY,
                        fontSize: 27,
                        fontWeight: 800,
                        color: BRAND_COLORS.graphite,
                        lineHeight: 1.15,
                      }}
                    >
                      {card.title}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: FONT_BODY,
                      fontSize: 20,
                      fontWeight: 500,
                      color: BRAND_COLORS.graphiteMuted,
                    }}
                  >
                    {card.sub}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Episode03Frame>
  );
};
