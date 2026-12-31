import React, { useEffect, useRef, useState } from "react";
import {
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface Scene3DFrameProps {
  /** Carpeta dentro de public/scenes/<slug>/index.html */
  slug: string;
  /** Desplazamiento opcional en segundos dentro de la escena */
  timeOffsetSec?: number;
  /** Color de fondo mientras monta la escena */
  background?: string;
}

/**
 * Puente determinístico entre Remotion Studio y escenas 3D del motor /anim-cartoon (Three.js).
 * Cada frame despacha el evento `hf-seek` y actualiza `__hfThreeTime` para previsualizar y
 * renderizar cuadro a cuadro con sincronización exacta.
 */
export const Scene3DFrame: React.FC<Scene3DFrameProps> = ({
  slug,
  timeOffsetSec = 0,
  background = "#10131c",
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [handle] = useState(() => delayRender(`Cargando escena 3D: ${slug}`));

  const seekTime = Math.max(0, frame / fps + timeOffsetSec);

  const dispatchSeek = (t: number) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      (win as unknown as { __hfThreeTime?: number }).__hfThreeTime = t;
      win.dispatchEvent(new CustomEvent("hf-seek", { detail: { time: t } }));
    } catch {
      // Ignorar errores transitorios mientras carga el iframe
    }
  };

  useEffect(() => {
    if (loaded) {
      dispatchSeek(seekTime);
    }
  }, [seekTime, loaded]);

  const handleLoad = () => {
    requestAnimationFrame(() => {
      dispatchSeek(seekTime);
      setLoaded(true);
      continueRender(handle);
    });
  };

  return (
    <iframe
      ref={iframeRef}
      src={staticFile(`scenes/${slug}/index.html`)}
      onLoad={handleLoad}
      title={slug}
      style={{
        position: "absolute",
        inset: 0,
        width,
        height,
        border: "none",
        display: "block",
        pointerEvents: "none",
        background,
      }}
    />
  );
};
