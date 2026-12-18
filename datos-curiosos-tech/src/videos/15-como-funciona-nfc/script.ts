export const COMO_FUNCIONA_NFC_CONFIG = {
  id: "Tech15ComoFuncionaNfc",
  title: "¿Cómo pagás en medio segundo sin contacto?",
  fps: 60,
  totalFrames: 4320, // 72.00s a 60fps (audio de 71.24s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/comofunciona-nfc-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con los 10 párrafos detectados en comofunciona-nfc-voice.mp3
export const COMO_FUNCIONA_NFC_SCENES = {
  scene1TapToPayHook: {
    id: "Scene1TapToPayHook",
    from: 0,
    durationInFrames: 414, // 0.00s a 6.90s
  },
  scene2NfcFourCmRule: {
    id: "Scene2NfcFourCmRule",
    from: 414,
    durationInFrames: 508, // 6.90s a 15.37s
  },
  scene3CardCoilXray: {
    id: "Scene3CardCoilXray",
    from: 922,
    durationInFrames: 404, // 15.37s a 22.10s
  },
  scene4WirelessPowerTransfer: {
    id: "Scene4WirelessPowerTransfer",
    from: 1326,
    durationInFrames: 665, // 22.10s a 33.18s
  },
  scene5ChipWakeUp: {
    id: "Scene5ChipWakeUp",
    from: 1991,
    durationInFrames: 335, // 33.18s a 38.77s
  },
  scene6EncryptedOneTimeCode: {
    id: "Scene6EncryptedOneTimeCode",
    from: 2326,
    durationInFrames: 443, // 38.77s a 46.15s
  },
  scene7PhoneWatchWallet: {
    id: "Scene7PhoneWatchWallet",
    from: 2769,
    durationInFrames: 508, // 46.15s a 54.62s
  },
  scene8TokenizationBiometrics: {
    id: "Scene8TokenizationBiometrics",
    from: 3277,
    durationInFrames: 382, // 54.62s a 60.98s
  },
  scene9FastAndSafeSummary: {
    id: "Scene9FastAndSafeSummary",
    from: 3659,
    durationInFrames: 517, // 60.98s a 69.60s
  },
  scene10OutroCTA: {
    id: "Scene10OutroCTA",
    from: 4176,
    durationInFrames: 144, // 69.60s a 72.00s
  },
} as const;
