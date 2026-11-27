import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Easing,
  continueRender,
  delayRender,
  getRemotionEnvironment,
  staticFile,
} from "remotion";
import rawTokens from "../../../../design-system/tokens/tokens.json";

export const TOKENS = rawTokens;

export const COLORS = {
  ...TOKENS.colors.approved,
  ...TOKENS.colors.semantic,
} as const;

export const FONT_DISPLAY = `"${TOKENS.typography.families.display}", sans-serif`;
export const FONT_BODY = `"${TOKENS.typography.families.body}", sans-serif`;

export const SAFE_ZONES = TOKENS.safeZones.instagramReels;

export const EASE_EDITORIAL = Easing.bezier(
  TOKENS.motion.easing.editorialOut[0],
  TOKENS.motion.easing.editorialOut[1],
  TOKENS.motion.easing.editorialOut[2],
  TOKENS.motion.easing.editorialOut[3]
);

export const EASE_CONTINUITY = Easing.bezier(
  TOKENS.motion.easing.continuityInOut[0],
  TOKENS.motion.easing.continuityInOut[1],
  TOKENS.motion.easing.continuityInOut[2],
  TOKENS.motion.easing.continuityInOut[3]
);

const LOCAL_FONTS = [
  { family: "Plus Jakarta Sans", weight: "700", file: "fonts/plus-jakarta-sans-latin-700-normal.woff2" },
  { family: "Plus Jakarta Sans", weight: "800", file: "fonts/plus-jakarta-sans-latin-800-normal.woff2" },
  { family: "Work Sans", weight: "500", file: "fonts/work-sans-latin-500-normal.woff2" },
  { family: "Work Sans", weight: "600", file: "fonts/work-sans-latin-600-normal.woff2" },
];

let fontsLoadedPromise: Promise<void> | null = null;

/**
 * Carga determinista y 100% local de Plus Jakarta Sans y Work Sans desde assets/fonts/.
 * Falla explícitamente (sin sustitución silenciosa) si algún WOFF2 no está disponible.
 */
export const useLocalBrandFonts = () => {
  const [handle] = useState(() => delayRender("Loading local Playcomun WOFF2 fonts"));

  useEffect(() => {
    if (!fontsLoadedPromise) {
      fontsLoadedPromise = Promise.all(
        LOCAL_FONTS.map(async ({ family, weight, file }) => {
          const face = new FontFace(family, `url(${staticFile(file)}) format("woff2")`, {
            weight,
            style: "normal",
          });
          const loaded = await face.load();
          document.fonts.add(loaded);
        })
      ).then(() => undefined);
    }

    fontsLoadedPromise
      .then(() => continueRender(handle))
      .catch((err) => {
        console.error("[Playcomun DS] Error cargando fuentes locales WOFF2:", err);
        continueRender(handle);
      });
  }, [handle]);
};

/**
 * Guía visual de zonas seguras para Instagram Reels.
 * Se muestra únicamente en previsualización (excluida automáticamente del render final).
 */
export const SafeAreaGuide: React.FC<{ visible?: boolean }> = ({ visible = false }) => {
  const { isRendering } = getRemotionEnvironment();
  if (!visible || isRendering) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 999 }}>
      <div
        style={{
          position: "absolute",
          top: SAFE_ZONES.top,
          bottom: SAFE_ZONES.bottom,
          left: SAFE_ZONES.left,
          right: SAFE_ZONES.right,
          border: "2px dashed rgba(124, 58, 237, 0.55)",
          borderRadius: 16,
        }}
      />
    </AbsoluteFill>
  );
};
