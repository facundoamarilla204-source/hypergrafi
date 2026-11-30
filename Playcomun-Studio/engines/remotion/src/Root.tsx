import React from "react";
import { Composition, Still } from "remotion";
import { SmokeTest } from "./smoke/SmokeTest";
import { DesignSystemCatalog } from "./design-system/catalog/DesignSystemCatalog";
import {
  TestComparisonAndCTA,
  TestTypographyStress,
} from "./design-system/catalog/ComponentTests";
import { QueNecesitaTuNegocioReel } from "./productions/PC-20261130-DAILY-002/QueNecesitaTuNegocioReel";
import { CoverQueNecesitaTuNegocio } from "./productions/PC-20261130-DAILY-002/CoverComposition";
import { getVideo02TotalFrames } from "./productions/PC-20261130-DAILY-002/config";
import { TuWebNoDeberiaSerBonitaReel } from "./productions/PC-20261130-DAILY-003/TuWebNoDeberiaSerBonitaReel";
import { CoverTuWebNoDeberiaSerBonita } from "./productions/PC-20261130-DAILY-003/CoverComposition";
import { getVideo03TotalFrames } from "./productions/PC-20261130-DAILY-003/config";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PC-20261130-DAILY-003"
        component={TuWebNoDeberiaSerBonitaReel}
        durationInFrames={getVideo03TotalFrames()}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="Cover-PC-20261130-DAILY-003"
        component={CoverTuWebNoDeberiaSerBonita}
        width={1080}
        height={1920}
      />
      <Composition
        id="PC-20261130-DAILY-002"
        component={QueNecesitaTuNegocioReel}
        durationInFrames={getVideo02TotalFrames()}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="Cover-PC-20261130-DAILY-002"
        component={CoverQueNecesitaTuNegocio}
        width={1080}
        height={1920}
      />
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
