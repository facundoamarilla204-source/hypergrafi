import React, { useEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export interface Scene3DFrameProps {
  /** Carpeta dentro de public/scenes/<slug>/index.html */
  slug: string;
  /** Desplazamiento opcional en segundos dentro de la escena */
  timeOffsetSec?: number;
  /** Color de fondo del iframe mientras carga */
  background?: string;
}

/**
 * Puente determinístico entre Remotion Studio y escenas Three.js de /roblox.
 * Cada cambio de frame dispara el evento `hf-seek` para previsualizar y renderizar cuadro a cuadro.
 */
export const Scene3DFrame: React.FC<Scene3DFrameProps> = ({
  slug,
  timeOffsetSec = 0,
  background = "#7cc6ff",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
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
      // Ignore transient load timing errors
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
        width: 1080,
        height: 1920,
        border: "none",
        display: "block",
        pointerEvents: "none",
        background,
      }}
    />
  );
};
