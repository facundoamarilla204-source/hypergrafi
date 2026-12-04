import React from "react";
import { Composition, Folder } from "remotion";
import { PLAYCOMUN_VIDEOS } from "./config/videos";
import { SmokeTest } from "./smoke/SmokeTest";
import { DesignSystemCatalog } from "./design-system/catalog/DesignSystemCatalog";
import {
  TestComparisonAndCTA,
  TestTypographyStress,
} from "./design-system/catalog/ComponentTests";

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
