import React from "react";
import { Composition, Folder, Still } from "remotion";
import { PLAYCOMUN_VIDEOS } from "./config/videos";
import { SmokeTest } from "./smoke/SmokeTest";
import { DesignSystemCatalog } from "./design-system/catalog/DesignSystemCatalog";
import {
  TestComparisonAndCTA,
  TestTypographyStress,
} from "./design-system/catalog/ComponentTests";
import { CoverQueNecesitaTuNegocio } from "./productions/PC-20261130-DAILY-002/CoverComposition";
import { CoverTuWebNoDeberiaSerBonita } from "./productions/PC-20261130-DAILY-003/CoverComposition";
import { CoverComplejosDeportivos } from "./compositions/Video005/CoverComposition";
import { CoverTutorial01 } from "./compositions/Tutorial01/CoverTutorial01";
import { CoverTutorial02 } from "./compositions/Tutorial02/CoverTutorial02";
import { CoverTutorial03 } from "./compositions/Tutorial03/CoverTutorial03";
import { CoverVideo04 } from "./compositions/Video04WhatsAppLink/CoverVideo04";
import { CoverReelGimnasios } from "./compositions/ReelGimnasiosSistemaPropio/CoverReelGimnasios";
import { CoverReelGimnasiosClaro } from "./compositions/ReelGimnasiosClaro/CoverReelGimnasiosClaro";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Playcomun">
        {PLAYCOMUN_VIDEOS.map((video) => (
          <Composition
            key={video.id}
            id={video.id}
            component={video.component}
            durationInFrames={video.durationInFrames}
            fps={video.fps}
            width={video.width}
            height={video.height}
          />
        ))}
        <Still
          id="CoverReelGimnasiosClaro"
          component={CoverReelGimnasiosClaro}
          width={1080}
          height={1350}
        />
        <Still
          id="CoverReelGimnasios"
          component={CoverReelGimnasios}
          width={1080}
          height={1350}
        />
        <Still
          id="CoverVideo04"
          component={CoverVideo04}
          width={1080}
          height={1350}
        />
        <Still
          id="CoverTutorial03"
          component={CoverTutorial03}
          width={1080}
          height={1920}
        />
        <Still
          id="CoverTutorial02"
          component={CoverTutorial02}
          width={1080}
          height={1920}
        />
        <Still
          id="CoverTutorial01"
          component={CoverTutorial01}
          width={1080}
          height={1920}
        />
        <Still
          id="Cover-Video005-ComplejosDeportivos"
          component={CoverComplejosDeportivos}
          width={1080}
          height={1350}
        />
        <Still
          id="Cover-PC-20261130-DAILY-002"
          component={CoverQueNecesitaTuNegocio}
          width={1080}
          height={1920}
        />
        <Still
          id="Cover-PC-20261130-DAILY-003"
          component={CoverTuWebNoDeberiaSerBonita}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="DesignSystem">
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
      </Folder>
    </>
  );
};
