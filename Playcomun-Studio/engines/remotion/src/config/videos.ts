import React from "react";
import { Video001 } from "../compositions/Video001";
import { Video002 } from "../compositions/Video002";
import { Video003 } from "../compositions/Video003";
import { Video004 } from "../compositions/Video004";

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
  category: "Daily" | "Tools" | "Design" | "AI" | "News" | "Lab" | "Tips" | "VS";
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
    code: "PC-20261027-TOOLS-002",
    title: "Video 002 — ¿Qué necesita tu negocio: web, tienda online o aplicación?",
    category: "Tools",
    description:
      "Guía comparativa para elegir entre sitio web, aplicación web o plataforma SaaS según la etapa del negocio.",
    component: Video002,
    durationInFrames: 900,
    fps: 30,
    width: 1080,
    height: 1920,
    status: "Finalizado",
    engineOrigin: "hyperframes-integrated",
    sourceRef: "../PlaycomunWeb-que-necesita-tu-negocio",
  },
  {
    id: "Video003-TuPaginaWebNoSoloBonita",
    code: "PC-202612-DESIGN-003",
    title: "Video 003 — Tu página web no debería ser solamente bonita",
    category: "Design",
    description:
      "Reel educativo sobre diseño estratégico orientado a conversión y claridad comercial (pendiente de desarrollo de escenas).",
    component: Video003,
    durationInFrames: 900,
    fps: 30,
    width: 1080,
    height: 1920,
    status: "En producción",
    engineOrigin: "remotion-placeholder",
  },
];
