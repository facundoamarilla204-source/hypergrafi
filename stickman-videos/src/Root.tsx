import React from "react";
import { Composition } from "remotion";
import { StudioReadyCheck } from "./components/StudioReadyCheck";
import { BlackCharacterSheet } from "./components/BlackCharacterSheet";
import {
  BLACK_ANIMATION_TEST_CONFIG,
  BlackAnimationTest,
} from "./videos/BlackAnimationTest";
import {
  EL_POSTIT_CONFIG,
  ElPostitQueSeRebelo,
} from "./videos/ElPostitQueSeRebelo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={EL_POSTIT_CONFIG.id}
        component={ElPostitQueSeRebelo}
        durationInFrames={EL_POSTIT_CONFIG.durationInFrames}
        fps={EL_POSTIT_CONFIG.fps}
        width={EL_POSTIT_CONFIG.width}
        height={EL_POSTIT_CONFIG.height}
      />
      <Composition
        id={BLACK_ANIMATION_TEST_CONFIG.id}
        component={BlackAnimationTest}
        durationInFrames={BLACK_ANIMATION_TEST_CONFIG.durationInFrames}
        fps={BLACK_ANIMATION_TEST_CONFIG.fps}
        width={BLACK_ANIMATION_TEST_CONFIG.width}
        height={BLACK_ANIMATION_TEST_CONFIG.height}
      />
      <Composition
        id="black-character-sheet"
        component={BlackCharacterSheet}
        durationInFrames={1}
        fps={30}
        width={2400}
        height={1600}
      />
      <Composition
        id="studio-ready-check"
        component={StudioReadyCheck}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
