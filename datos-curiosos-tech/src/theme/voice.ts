/**
 * Configuración oficial de voz en off para toda la serie `datos-curiosos-tech`.
 * Centraliza el voice_id, modelo y parámetros estándar de ElevenLabs.
 */
export const ELEVENLABS_VOICE_CONFIG = {
  voiceId: "htFfPSZGJwjBv1CL0aMD", // Antonio - Confident, Gentle and Clear (es / es-AR)
  modelId: "eleven_v4_turbo",
  languageCode: "es",
  speed: 1.05,
  outputFormat: "mp3_44100_128",
  fps: 60,
} as const;
