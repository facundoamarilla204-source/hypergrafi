export const SERIES_SPECS = {
  folderName: "Historias-de-Fe",
  width: 1080,
  height: 1920,
  fps: 60,
} as const;

export const SERIES_VOICE = {
  provider: "elevenlabs",
  voiceId: "8mBRP99B2Ng2QwsJMFQl",
  voiceName: "El faraon",
  defaultModel: "eleven_v4_turbo",
  useAudioTags: true,
} as const;

export const COLORS = {
  nightDeep: "#0B0D12",
  stormSkyTop: "#161B33",
  stormSkyMid: "#1E2747",
  stormSkyLow: "#263354",
  calmSkyTop: "#2A395B",
  calmSkyMid: "#6D5B62",
  calmSkyWarm: "#D79A5E",
  gold: "#F5C26B",
  goldLight: "#F5D08A",
  goldSoft: "#FBE3B5",
  white: "#FFFFFF",
  cream: "#F8F3E8",
} as const;
