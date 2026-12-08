import React from "react";
import { Composition, Still } from "remotion";
import { StyleTestDemo } from "./compositions/StyleTestDemo";
import { BoletoVsEscrituraReel } from "./episodes/01-boleto-vs-escritura/BoletoVsEscrituraReel";
import { getEpisode01TotalFrames } from "./episodes/01-boleto-vs-escritura/config";
import { VentaEnSucesionReel } from "./episodes/02-venta-en-sucesion/VentaEnSucesionReel";
import { VentaEnSucesionCover } from "./episodes/02-venta-en-sucesion/VentaEnSucesionCover";
import { getEpisode02TotalFrames } from "./episodes/02-venta-en-sucesion/config";
import { GastosAlComprarReel } from "./episodes/03-gastos-al-comprar/GastosAlComprarReel";
import { GastosAlComprarCover } from "./episodes/03-gastos-al-comprar/GastosAlComprarCover";
import { getEpisode03TotalFrames } from "./episodes/03-gastos-al-comprar/config";
import { VIDEO_CONFIG } from "./theme/brand";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="03-GastosAlComprar"
        component={GastosAlComprarReel}
        durationInFrames={getEpisode03TotalFrames()}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Still
        id="03-GastosAlComprar-Portada"
        component={GastosAlComprarCover}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="02-VentaEnSucesion"
        component={VentaEnSucesionReel}
        durationInFrames={getEpisode02TotalFrames()}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Still
        id="02-VentaEnSucesion-Portada"
        component={VentaEnSucesionCover}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="01-BoletoVsEscritura"
        component={BoletoVsEscrituraReel}
        durationInFrames={getEpisode01TotalFrames()}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="StyleTestDemo"
        component={StyleTestDemo}
        durationInFrames={270}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
