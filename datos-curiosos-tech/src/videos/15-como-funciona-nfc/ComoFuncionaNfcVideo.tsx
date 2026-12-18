import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import { COMO_FUNCIONA_NFC_CONFIG, COMO_FUNCIONA_NFC_SCENES } from "./script";
import { Scene1TapToPayHook } from "./scenes/Scene1TapToPayHook";
import { Scene2NfcFourCmRule } from "./scenes/Scene2NfcFourCmRule";
import { Scene3CardCoilXray } from "./scenes/Scene3CardCoilXray";
import { Scene4WirelessPowerTransfer } from "./scenes/Scene4WirelessPowerTransfer";
import { Scene5ChipWakeUp } from "./scenes/Scene5ChipWakeUp";
import { Scene6EncryptedOneTimeCode } from "./scenes/Scene6EncryptedOneTimeCode";
import { Scene7PhoneWatchWallet } from "./scenes/Scene7PhoneWatchWallet";
import { Scene8TokenizationBiometrics } from "./scenes/Scene8TokenizationBiometrics";
import { Scene9FastAndSafeSummary } from "./scenes/Scene9FastAndSafeSummary";

export const ComoFuncionaNfcVideo: React.FC = () => {
  const s1 = COMO_FUNCIONA_NFC_SCENES.scene1TapToPayHook.from;
  const s2 = COMO_FUNCIONA_NFC_SCENES.scene2NfcFourCmRule.from;
  const s3 = COMO_FUNCIONA_NFC_SCENES.scene3CardCoilXray.from;
  const s4 = COMO_FUNCIONA_NFC_SCENES.scene4WirelessPowerTransfer.from;
  const s5 = COMO_FUNCIONA_NFC_SCENES.scene5ChipWakeUp.from;
  const s6 = COMO_FUNCIONA_NFC_SCENES.scene6EncryptedOneTimeCode.from;
  const s7 = COMO_FUNCIONA_NFC_SCENES.scene7PhoneWatchWallet.from;
  const s8 = COMO_FUNCIONA_NFC_SCENES.scene8TokenizationBiometrics.from;
  const s9 = COMO_FUNCIONA_NFC_SCENES.scene9FastAndSafeSummary.from;
  const s10 = COMO_FUNCIONA_NFC_SCENES.scene10OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: se activa con `npm run sync:nfc` cuando exista public/audio/como-funciona-nfc-voice.mp3 */}
      {COMO_FUNCIONA_NFC_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(COMO_FUNCIONA_NFC_CONFIG.voiceover.src)}
          volume={COMO_FUNCIONA_NFC_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Bip de pago en SUBE + bip de pago aprobado en Posnet */}
      <SfxCue sound="unlockChime" from={s1 + 62} volume={0.34} durationInFrames={55} />
      <SfxCue sound="unlockChime" from={s1 + 152} volume={0.36} durationInFrames={60} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Siglas NFC + regla de 4 cm */}
      <SfxCue sound="uiTick" from={s2 + 12} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s2 + 108} volume={0.22} durationInFrames={16} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Radiografía de la tarjeta */}
      <SfxCue sound="scanSweep" from={s3 + 38} volume={0.26} durationInFrames={65} />
      <SfxCue sound="uiTick" from={s3 + 125} volume={0.22} durationInFrames={16} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Pulso magnético de energía inalámbrica */}
      <SfxCue sound="irHum" from={s4 + 38} volume={0.26} durationInFrames={95} />
      <SfxCue sound="dataSync" from={s4 + 95} volume={0.28} durationInFrames={60} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Encendido del chip */}
      <SfxCue sound="unlockChime" from={s5 + 85} volume={0.36} durationInFrames={60} />

      {/* Transición 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={30} />

      {/* Escena 6: Candado cifrado + código anterior vencido */}
      <SfxCue sound="dataSync" from={s6 + 48} volume={0.28} durationInFrames={60} />
      <SfxCue sound="uiTick" from={s6 + 66} volume={0.26} durationInFrames={18} />
      <SfxCue sound="errorLock" from={s6 + 122} volume={0.2} durationInFrames={35} />

      {/* Transición 6 -> 7 (cambio a fondo oscuro) */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} volume={0.28} durationInFrames={28} />

      {/* Escena 7: Celular y smartwatch */}
      <SfxCue sound="uiTick" from={s7 + 42} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s7 + 105} volume={0.24} durationInFrames={16} />

      {/* Transición 7 -> 8 */}
      <SfxCue sound="transitionWhoosh" from={s8 - 8} durationInFrames={30} />

      {/* Escena 8: Check de huella/Face ID + Token virtual */}
      <SfxCue sound="unlockChime" from={s8 + 60} volume={0.36} durationInFrames={60} />
      <SfxCue sound="dataSync" from={s8 + 145} volume={0.28} durationInFrames={55} />

      {/* Transición 8 -> 9 */}
      <SfxCue sound="transitionWhoosh" from={s9 - 8} durationInFrames={30} />

      {/* Escena 9: 3 checks de resumen */}
      <SfxCue sound="uiTick" from={s9 + 22} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s9 + 88} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s9 + 154} volume={0.24} durationInFrames={16} />

      {/* Transición 9 -> 10 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s10 - 8} durationInFrames={28} />

      {/* Escena 10: Pop limpio en CTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s10 + 6} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s10 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (3780 frames iniciales = 63s @ 60fps, 10 escenas)  */}
      {/* =================================================================== */}
      <Sequence
        from={COMO_FUNCIONA_NFC_SCENES.scene1TapToPayHook.from}
        durationInFrames={COMO_FUNCIONA_NFC_SCENES.scene1TapToPayHook.durationInFrames}
        name={COMO_FUNCIONA_NFC_SCENES.scene1TapToPayHook.id}
      >
        <Scene1TapToPayHook />
      </Sequence>

      <Sequence
        from={COMO_FUNCIONA_NFC_SCENES.scene2NfcFourCmRule.from}
        durationInFrames={COMO_FUNCIONA_NFC_SCENES.scene2NfcFourCmRule.durationInFrames}
        name={COMO_FUNCIONA_NFC_SCENES.scene2NfcFourCmRule.id}
      >
        <Scene2NfcFourCmRule />
      </Sequence>

      <Sequence
        from={COMO_FUNCIONA_NFC_SCENES.scene3CardCoilXray.from}
        durationInFrames={COMO_FUNCIONA_NFC_SCENES.scene3CardCoilXray.durationInFrames}
        name={COMO_FUNCIONA_NFC_SCENES.scene3CardCoilXray.id}
      >
        <Scene3CardCoilXray />
      </Sequence>

      <Sequence
        from={COMO_FUNCIONA_NFC_SCENES.scene4WirelessPowerTransfer.from}
        durationInFrames={
          COMO_FUNCIONA_NFC_SCENES.scene4WirelessPowerTransfer.durationInFrames
        }
        name={COMO_FUNCIONA_NFC_SCENES.scene4WirelessPowerTransfer.id}
      >
        <Scene4WirelessPowerTransfer />
      </Sequence>

      <Sequence
        from={COMO_FUNCIONA_NFC_SCENES.scene5ChipWakeUp.from}
        durationInFrames={COMO_FUNCIONA_NFC_SCENES.scene5ChipWakeUp.durationInFrames}
        name={COMO_FUNCIONA_NFC_SCENES.scene5ChipWakeUp.id}
      >
        <Scene5ChipWakeUp />
      </Sequence>

      <Sequence
        from={COMO_FUNCIONA_NFC_SCENES.scene6EncryptedOneTimeCode.from}
        durationInFrames={
          COMO_FUNCIONA_NFC_SCENES.scene6EncryptedOneTimeCode.durationInFrames
        }
        name={COMO_FUNCIONA_NFC_SCENES.scene6EncryptedOneTimeCode.id}
      >
        <Scene6EncryptedOneTimeCode />
      </Sequence>

      <Sequence
        from={COMO_FUNCIONA_NFC_SCENES.scene7PhoneWatchWallet.from}
        durationInFrames={COMO_FUNCIONA_NFC_SCENES.scene7PhoneWatchWallet.durationInFrames}
        name={COMO_FUNCIONA_NFC_SCENES.scene7PhoneWatchWallet.id}
      >
        <Scene7PhoneWatchWallet />
      </Sequence>

      <Sequence
        from={COMO_FUNCIONA_NFC_SCENES.scene8TokenizationBiometrics.from}
        durationInFrames={
          COMO_FUNCIONA_NFC_SCENES.scene8TokenizationBiometrics.durationInFrames
        }
        name={COMO_FUNCIONA_NFC_SCENES.scene8TokenizationBiometrics.id}
      >
        <Scene8TokenizationBiometrics />
      </Sequence>

      <Sequence
        from={COMO_FUNCIONA_NFC_SCENES.scene9FastAndSafeSummary.from}
        durationInFrames={COMO_FUNCIONA_NFC_SCENES.scene9FastAndSafeSummary.durationInFrames}
        name={COMO_FUNCIONA_NFC_SCENES.scene9FastAndSafeSummary.id}
      >
        <Scene9FastAndSafeSummary />
      </Sequence>

      <Sequence
        from={COMO_FUNCIONA_NFC_SCENES.scene10OutroCTA.from}
        durationInFrames={COMO_FUNCIONA_NFC_SCENES.scene10OutroCTA.durationInFrames}
        name={COMO_FUNCIONA_NFC_SCENES.scene10OutroCTA.id}
      >
        <BrandOutroCTA
          durationInFrames={COMO_FUNCIONA_NFC_SCENES.scene10OutroCTA.durationInFrames}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
