export const PRIMER_BUG_LITERAL_CONFIG = {
  id: "Tech19PrimerBugLiteral",
  title: "El primer bug de la historia fue un insecto real (1947)",
  fps: 60,
  totalFrames: 3151, // 52.52s a 60fps (audio de 51.76s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/primer-bug-literal-voice.mp3",
    volume: 1,
  },
  elevenLabs: {
    voiceId: "htFfPSZGJwjBv1CL0aMD",
    model: "eleven_v4_turbo",
    speed: 1.05,
  },
} as const;

// Tiempos sincronizados con los 7 párrafos detectados en primer-bug-literal-voice.mp3
export const PRIMER_BUG_LITERAL_SCENES = {
  scene1ModernBugToMothHook: {
    id: "Scene1ModernBugToMothHook",
    from: 0,
    durationInFrames: 587, // 0.00s a 9.78s
  },
  scene2HarvardMarkII1947: {
    id: "Scene2HarvardMarkII1947",
    from: 587,
    durationInFrames: 357, // 9.78s a 15.73s
  },
  scene3CalculationError: {
    id: "Scene3CalculationError",
    from: 944,
    durationInFrames: 595, // 15.73s a 25.65s
  },
  scene4InspectingRelays: {
    id: "Scene4InspectingRelays",
    from: 1539,
    durationInFrames: 387, // 25.65s a 32.10s
  },
  scene5Relay70MothTrapped: {
    id: "Scene5Relay70MothTrapped",
    from: 1926,
    durationInFrames: 543, // 32.10s a 41.15s
  },
  scene6LogBook1947: {
    id: "Scene6LogBook1947",
    from: 2469,
    durationInFrames: 538, // 41.15s a 50.12s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 3007,
    durationInFrames: 144, // 50.12s a 52.52s
  },
} as const;

export const BUG_STAGE_PALETTE = {
  bgDeep: "#0F172A",
  bgStageNight: "#131C31",
  labWall: "#252940",
  labFloor: "#473528",
  cabinetSteel: "#38465E",
  cabinetDark: "#1E293B",
  paperBeige: "#F5EBD6",
  paperLines: "#CBD5E1",
  mint: "#34D399",
  cyan: "#38BDF8",
  coral: "#FF6B4A",
  amber: "#FBBF24",
  warmLamp: "#FDE68A",
  textWhite: "#F8FAFC",
  textMuted: "#94A3B8",
} as const;
