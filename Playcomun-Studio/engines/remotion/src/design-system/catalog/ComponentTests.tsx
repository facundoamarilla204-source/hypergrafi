import React from "react";
import { AbsoluteFill } from "remotion";
import {
  AnimatedCounter,
  COLORS,
  ComparisonCard,
  InteractionCTA,
  KaraokeCaptions,
  KineticTitle,
  SAFE_ZONES,
  useLocalBrandFonts,
} from "../components";
import sampleCaptions from "./captions-sample.json";

/**
 * Prueba individual: estrés tipográfico (textos largos, ñ, tildes, diéresis, signos ¿? ¡!, moneda).
 */
export const TestTypographyStress: React.FC = () => {
  useLocalBrandFonts();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        padding: `${SAFE_ZONES.top}px ${SAFE_ZONES.right}px ${SAFE_ZONES.bottom}px ${SAFE_ZONES.left}px`,
        justifyContent: "space-between",
      }}
    >
      <KineticTitle
        text="¡Pingüinos y diseñadores! ¿Cuánto ahorrás hoy con automatización?"
        highlightWords={["diseñadores", "automatización"]}
        level="title"
        variant="words"
        fontSize={72}
      />
      <AnimatedCounter
        from={0}
        to={98450.75}
        decimals={2}
        prefix="$ "
        suffix=" ARS"
        label="Prueba de decimales y moneda regional (valor ficticio)"
        fontSize={108}
      />
      <KaraokeCaptions phrases={sampleCaptions} />
    </AbsoluteFill>
  );
};

/**
 * Prueba individual: ComparisonCard variante vertical + InteractionCTA variante follow.
 */
export const TestComparisonAndCTA: React.FC = () => {
  useLocalBrandFonts();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        padding: `${SAFE_ZONES.top}px ${SAFE_ZONES.right}px ${SAFE_ZONES.bottom}px ${SAFE_ZONES.left}px`,
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <ComparisonCard
        layout="vertical"
        left={{
          tag: "Opción A",
          title: "Planilla dispersa",
          description: "Datos duplicados y errores de actualización diaria.",
          icon: "code",
        }}
        right={{
          tag: "Opción B",
          title: "Flujo unificado",
          description: "Información centralizada y decisiones rápidas.",
          icon: "spark",
          highlighted: true,
        }}
      />
      <InteractionCTA variant="follow" showBrand={false} />
    </AbsoluteFill>
  );
};
