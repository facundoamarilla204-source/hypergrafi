import React from "react";
import { Composition } from "remotion";
import { SmokeTest } from "./smoke/SmokeTest";
import { DesignSystemCatalog } from "./design-system/catalog/DesignSystemCatalog";
import {
  TestComparisonAndCTA,
  TestTypographyStress,
} from "./design-system/catalog/ComponentTests";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DesignSystemCatalog"
        component={DesignSystemCatalog}
        durationInFrames={1140}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TestTypographyStress"
        component={TestTypographyStress}
        durationInFrames={135}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TestComparisonAndCTA"
        component={TestComparisonAndCTA}
        durationInFrames={120}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SmokeTest"
        component={SmokeTest}
        durationInFrames={240}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
