import React from "react";
import { Video001 } from "../compositions/Video001";
import { Video004 } from "../compositions/Video004";
import { Video005, VIDEO005_TOTAL_FRAMES } from "../compositions/Video005";
import { Tutorial01PageSpeed, TUTORIAL01_TOTAL_FRAMES } from "../compositions/Tutorial01";
import { Video02Squoosh, VIDEO02_TOTAL_FRAMES } from "../compositions/Tutorial02";
import { Video03DevTools, VIDEO03_TOTAL_FRAMES } from "../compositions/Tutorial03";
import {
  Video04WhatsAppLink,
  VIDEO04_WA_TOTAL_FRAMES,
} from "../compositions/Video04WhatsAppLink";
import {
  ReelGimnasiosSistemaPropio,
  REEL_GIMNASIOS_TOTAL_FRAMES,
} from "../compositions/ReelGimnasiosSistemaPropio";
import {
  ReelSearchConsoleIndexacion,
  GSC_REEL_FPS,
  GSC_REEL_HEIGHT,
  GSC_REEL_TOTAL_FRAMES,
  GSC_REEL_WIDTH,
} from "../compositions/ReelSearchConsoleIndexacion";
import {
  ReelSeoTecnicoIA,
  SEO_REEL_FPS,
  SEO_REEL_HEIGHT,
  SEO_REEL_TOTAL_FRAMES,
  SEO_REEL_WIDTH,
} from "../compositions/ReelSeoTecnicoIA";
import {
  PlaycomunReel,
  PLAYCOMUN_REEL_FPS,
  PLAYCOMUN_REEL_HEIGHT,
  PLAYCOMUN_REEL_TOTAL_FRAMES,
  PLAYCOMUN_REEL_WIDTH,
} from "../compositions/PlaycomunReel";
import {
  ReelGimnasiosClaro,
  REEL_GIMNASIOS_CLARO_TOTAL_FRAMES,
} from "../compositions/ReelGimnasiosClaro";
import { QueNecesitaTuNegocioReel } from "../productions/PC-20261130-DAILY-002/QueNecesitaTuNegocioReel";
import { getVideo02TotalFrames } from "../productions/PC-20261130-DAILY-002/config";
import { TuWebNoDeberiaSerBonitaReel } from "../productions/PC-20261130-DAILY-003/TuWebNoDeberiaSerBonitaReel";
import { getVideo03TotalFrames } from "../productions/PC-20261130-DAILY-003/config";

export type ProductionStatus =
  | "En producción"
  | "En revisión"
  | "Finalizado"
  | "Publicado";

export type EngineOrigin = "remotion-native" | "hyperframes-integrated" | "remotion-placeholder";

export interface VideoCatalogEntry {
  /** Identificador único de la composición en Remotion Studio */
  id: string;
  /** Código de catálogo Playcomun */
  code: string;
  /** Título legible de la pieza */
  title: string;
  /** Categoría o serie editorial */
  category: "Daily" | "Tools" | "Design" | "AI" | "News" | "Lab" | "Tips" | "VS" | "Tutorials";
  /** Descripción breve de la producción */
  description: string;
  /** Componente React registrado en Remotion */
  component: React.FC;
  /** Duración total en frames */
  durationInFrames: number;
  /** Fotogramas por segundo */
  fps: number;
  /** Resolución de salida */
  width: number;
  height: number;
  /** Estado editorial actual (nunca marcar como Publicado sin confirmación humana) */
  status: ProductionStatus;
  /** Origen técnico para trazabilidad entre Remotion y HyperFrames */
  engineOrigin: EngineOrigin;
  /** Ruta de referencia en disco cuando existe proyecto fuente externo */
  sourceRef?: string;
}

/**
 * Catálogo centralizado de producciones audiovisuales de Playcomun.
 * El primer elemento de esta lista es la composición predeterminada al abrir Remotion Studio.
 * Para agregar un nuevo video: crear src/compositions/Video00X/ y registrar una entrada aquí.
 */
export const PLAYCOMUN_VIDEOS: VideoCatalogEntry[] = [
  {
    id: "ReelSearchConsoleIndexacion",
    code: "PC-20261223-GSC-001",
    title: "Playcomun — Cómo indexar tu web en Google Search Console",
    category: "Daily",
    description:
      "Reel educativo vertical (82.2 s, 2465 frames @ 30 fps) sobre Google Search Console con voz eleven_v4_turbo, cámara con zoom-follow, cursor animado y subtítulos sincronizados.",
    component: ReelSearchConsoleIndexacion,
    durationInFrames: GSC_REEL_TOTAL_FRAMES,
    fps: GSC_REEL_FPS,
    width: GSC_REEL_WIDTH,
    height: GSC_REEL_HEIGHT,
    status: "En revisión",
    engineOrigin: "remotion-native",
  },
  {
    id: "ReelSeoTecnicoIA",
    code: "PC-20261223-SEO-001",
    title: "Playcomun — SEO técnico y preparación de una web para búsquedas e IA",
    category: "Daily",
    description:
      "Reel educativo vertical (30 s, 900 frames @ 30 fps) sobre jerarquía HTML, texto real indexable, datos estructurados JSON-LD, base técnica y coherencia (preview sin audio).",
    component: ReelSeoTecnicoIA,
    durationInFrames: SEO_REEL_TOTAL_FRAMES,
    fps: SEO_REEL_FPS,
    width: SEO_REEL_WIDTH,
    height: SEO_REEL_HEIGHT,
    status: "En revisión",
    engineOrigin: "remotion-native",
  },
  {
    id: "PlaycomunReel",
    code: "PC-20261223-SERV-001",
    title: "Playcomun — Servicios reales (Webs, Apps y Sistemas de gestión)",
    category: "Lab",
    description:
      "Reel vertical de 20 s en modo claro editorial Playcomun presentando los 3 servicios reales de playcomun.com (sin voz en off hasta aprobación visual).",
    component: PlaycomunReel,
    durationInFrames: PLAYCOMUN_REEL_TOTAL_FRAMES,
    fps: PLAYCOMUN_REEL_FPS,
    width: PLAYCOMUN_REEL_WIDTH,
    height: PLAYCOMUN_REEL_HEIGHT,
    status: "En revisión",
    engineOrigin: "remotion-native",
  },
  {
    id: "ReelGimnasiosClaro",
    code: "PC-20261221-GYM-002",
    title: "Reel Gimnasios (Modo Claro) — Sistema propio para cuotas y cobros",
    category: "Lab",
    description:
      "Reel vertical en modo claro editorial Playcomun con voz eleven_v4_turbo sobre cómo resolvimos el caos de cuotas, panel de estados, rutinas personalizadas y app de socios con un sistema propio.",
    component: ReelGimnasiosClaro,
    durationInFrames: REEL_GIMNASIOS_CLARO_TOTAL_FRAMES,
    fps: 30,
    width: 1080,
    height: 1920,
    status: "En revisión",
    engineOrigin: "remotion-native",
  },
  {
    id: "ReelGimnasiosSistemaPropio",
    code: "PC-20261221-GYM-001",
    title: "Reel Gimnasios — Sistema propio para cuotas, vencimientos y cobros",
    category: "Lab",
    description:
      "Reel vertical en modo oscuro Playcomun sobre cómo resolvimos el caos de cuotas, vencimientos automáticos, comprobantes y caja en vivo para gimnasios con un sistema propio.",
    component: ReelGimnasiosSistemaPropio,
    durationInFrames: REEL_GIMNASIOS_TOTAL_FRAMES,
    fps: 30,
    width: 1080,
    height: 1920,
    status: "En revisión",
    engineOrigin: "remotion-native",
  },
  {
    id: "Video04WhatsAppLink",
    code: "PC-VIDEO-04",
    title: "Playcomun — Cómo crear un link directo de WhatsApp con mensaje personalizado en 10 segundos",
    category: "Daily",
    description:
      "Reel educativo vertical sobre cómo armar un link directo de WhatsApp (wa.me/549...) con mensaje prearmado (?text=...) en 10 segundos.",
    component: Video04WhatsAppLink,
    durationInFrames: VIDEO04_WA_TOTAL_FRAMES,
    fps: 30,
    width: 1080,
    height: 1920,
    status: "En producción",
    engineOrigin: "remotion-native",
  },
  {
    id: "Video03DevTools",
    code: "PC-TUTORIAL-03",
    title: "Playcomun Tutorials 03 — ¿Tu web se ve bien en celular o se rompe?",
    category: "Tutorials",
    description:
      "Reel educativo vertical sobre cómo probar una página web en distintos celulares usando Google Chrome DevTools (F12 → Modo dispositivo).",
    component: Video03DevTools,
    durationInFrames: VIDEO03_TOTAL_FRAMES,
    fps: 30,
    width: 1080,
    height: 1920,
    status: "En producción",
    engineOrigin: "remotion-native",
  },
  {
    id: "Video02Squoosh",
    code: "PC-TUTORIAL-02",
    title: "Playcomun Tutorials — Video 06: ¿Tu web carga lento? Achicá tus fotos sin perder calidad.",
    category: "Tutorials",
    description:
      "Reel educativo vertical sobre cómo optimizar y comprimir imágenes gratis a WebP con Squoosh.app (de 3.2 MB a 140 KB, -96% de peso sin perder calidad).",
    component: Video02Squoosh,
    durationInFrames: VIDEO02_TOTAL_FRAMES,
    fps: 30,
    width: 1080,
    height: 1920,
    status: "En producción",
    engineOrigin: "remotion-native",
  },
  {
    id: "Tutorial01-PageSpeedInsights",
    code: "PC-TUTORIAL-01",
    title: "Playcomun Tutorials 01 — ¿Qué tan rápida es tu página web? Aprendé a comprobarlo.",
    category: "Tutorials",
    description:
      "Reel educativo vertical sobre cómo medir la velocidad y el rendimiento de una página web con Google PageSpeed Insights usando playcomun.com como caso real.",
    component: Tutorial01PageSpeed,
    durationInFrames: TUTORIAL01_TOTAL_FRAMES,
    fps: 30,
    width: 1080,
    height: 1920,
    status: "En producción",
    engineOrigin: "remotion-native",
  },
  {
    id: "Video005-SistemaGestionComplejosDeportivos",
    code: "PC-20261205-LAB-002",
    title: "Video 005 — Sistema de gestión para complejos deportivos",
    category: "Lab",
    description:
      "Demostración audiovisual completa de un sistema de gestión para complejos deportivos: canchas, horarios, combinación de espacios, reservas online, señas con bloqueo temporal, adicionales, turnos fijos, WhatsApp y gestión multicomplejo.",
    component: Video005,
    durationInFrames: VIDEO005_TOTAL_FRAMES,
    fps: 30,
    width: 1080,
    height: 1920,
    status: "En revisión",
    engineOrigin: "remotion-native",
    sourceRef: "productions/2026/12/PC-20261205-LAB-002",
  },
  {
    id: "Video004-SistemaGestionGimnasios",
    code: "PC-20261203-LAB-001",
    title: "Video 004 — Sistema de gestión para gimnasios",
    category: "Lab",
    description:
      "Reel educativo y demostrativo sobre cómo un gimnasio centraliza socios, membresías y validación de asistencia por DNI.",
    component: Video004,
    durationInFrames: 1500,
    fps: 30,
    width: 1080,
    height: 1920,
    status: "En revisión",
    engineOrigin: "remotion-native",
    sourceRef: "productions/2026/12/PC-20261203-LAB-001",
  },
  {
    id: "Video001-TresSenalesDigitalizarse",
    code: "PC-20261127-DAILY-001",
    title: "Video 001 — 3 señales de que tu negocio necesita digitalizarse",
    category: "Daily",
    description:
      "Reel educativo sobre los tres síntomas cotidianos que indican que un negocio necesita ordenarse digitalmente.",
    component: Video001,
    durationInFrames: 1050,
    fps: 30,
    width: 1080,
    height: 1920,
    status: "En revisión",
    engineOrigin: "hyperframes-integrated",
    sourceRef: "productions/2026/11/PC-20261127-DAILY-001",
  },
  {
    id: "Video002-QueNecesitaTuNegocio",
    code: "PC-20261130-DAILY-002",
    title: "Video 002 — ¿Qué necesita tu negocio: página web, tienda online o aplicación?",
    category: "Daily",
    description:
      "Guía comparativa en Remotion para elegir entre página web, tienda online o aplicación según la etapa del negocio.",
    component: QueNecesitaTuNegocioReel,
    durationInFrames: getVideo02TotalFrames(),
    fps: 30,
    width: 1080,
    height: 1920,
    status: "En revisión",
    engineOrigin: "remotion-native",
    sourceRef: "productions/2026/11/PC-20261130-DAILY-002",
  },
  {
    id: "Video003-TuPaginaWebNoSoloBonita",
    code: "PC-20261130-DAILY-003",
    title: "Video 003 — Tu página web no debería ser solamente bonita",
    category: "Daily",
    description:
      "Reel educativo en Remotion sobre diseño estratégico orientado a conversión, claridad y resultados reales.",
    component: TuWebNoDeberiaSerBonitaReel,
    durationInFrames: getVideo03TotalFrames(),
    fps: 30,
    width: 1080,
    height: 1920,
    status: "En revisión",
    engineOrigin: "remotion-native",
    sourceRef: "productions/2026/11/PC-20261130-DAILY-003",
  },
];
