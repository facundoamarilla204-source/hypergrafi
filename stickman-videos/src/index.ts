import { registerRoot, staticFile } from "remotion";
import { RemotionRoot } from "./Root";

// Carga la tipografía Nunito Black del motor /anim-cartoon para textos breves en pantalla
if (typeof document !== "undefined") {
  const existing = document.getElementById("stickman-nunito-font");
  if (!existing) {
    const link = document.createElement("link");
    link.id = "stickman-nunito-font";
    link.rel = "stylesheet";
    link.href = staticFile("motor/fuentes/fuentes.css");
    document.head.appendChild(link);
  }
}

registerRoot(RemotionRoot);
