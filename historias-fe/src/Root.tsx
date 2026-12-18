import React from "react";
import { Composition, Folder } from "remotion";
import { createVideoCalculateMetadata } from "./shared/audioUtils";
import { SERIES_SPECS } from "./shared/theme";
import { BaseVideoPropsSchema } from "./shared/types";
import {
  VIDEO1_DEFAULT_PROPS,
  VIDEO1_FALLBACK_DURATION_SEC,
} from "./videos/video1/config";
import { Video1 } from "./videos/video1/Video1";
import {
  VIDEO2_DEFAULT_PROPS,
  VIDEO2_FALLBACK_DURATION_SEC,
} from "./videos/video2/config";
import { Video2 } from "./videos/video2/Video2";
import {
  VIDEO3_DEFAULT_PROPS,
  VIDEO3_FALLBACK_DURATION_SEC,
} from "./videos/video3/config";
import { Video3 } from "./videos/video3/Video3";
import {
  VIDEO4_DEFAULT_PROPS,
  VIDEO4_FALLBACK_DURATION_SEC,
  VIDEO4_SFX_PATHS,
} from "./videos/video4/config";
import { Video4 } from "./videos/video4/Video4";

const calculateVideo1Metadata = createVideoCalculateMetadata(
  VIDEO1_FALLBACK_DURATION_SEC,
);

const calculateVideo2Metadata = createVideoCalculateMetadata(
  VIDEO2_FALLBACK_DURATION_SEC,
);

const calculateVideo3Metadata = createVideoCalculateMetadata(
  VIDEO3_FALLBACK_DURATION_SEC,
);

const calculateVideo4Metadata = createVideoCalculateMetadata(
  VIDEO4_FALLBACK_DURATION_SEC,
  VIDEO4_SFX_PATHS,
);

/**
 * Root registry for the unified "Historias de Fe" Remotion project.
 * Every episode appears in the left sidebar of Remotion Studio under
 * "Historias-de-Fe" with clean sequential IDs (`video1`, `video2`, `video3`, ...).
 */
export const RemotionRoot: React.FC = () => {
  return (
    <Folder name={SERIES_SPECS.folderName}>
      <Composition
        id="video1"
        component={Video1}
        schema={BaseVideoPropsSchema}
        durationInFrames={VIDEO1_FALLBACK_DURATION_SEC * SERIES_SPECS.fps}
        fps={SERIES_SPECS.fps}
        width={SERIES_SPECS.width}
        height={SERIES_SPECS.height}
        defaultProps={VIDEO1_DEFAULT_PROPS}
        calculateMetadata={calculateVideo1Metadata}
      />

      <Composition
        id="video2"
        component={Video2}
        schema={BaseVideoPropsSchema}
        durationInFrames={VIDEO2_FALLBACK_DURATION_SEC * SERIES_SPECS.fps}
        fps={SERIES_SPECS.fps}
        width={SERIES_SPECS.width}
        height={SERIES_SPECS.height}
        defaultProps={VIDEO2_DEFAULT_PROPS}
        calculateMetadata={calculateVideo2Metadata}
      />

      <Composition
        id="video3"
        component={Video3}
        schema={BaseVideoPropsSchema}
        durationInFrames={VIDEO3_FALLBACK_DURATION_SEC * SERIES_SPECS.fps}
        fps={SERIES_SPECS.fps}
        width={SERIES_SPECS.width}
        height={SERIES_SPECS.height}
        defaultProps={VIDEO3_DEFAULT_PROPS}
        calculateMetadata={calculateVideo3Metadata}
      />

      <Composition
        id="video4"
        component={Video4}
        schema={BaseVideoPropsSchema}
        durationInFrames={VIDEO4_FALLBACK_DURATION_SEC * SERIES_SPECS.fps}
        fps={SERIES_SPECS.fps}
        width={SERIES_SPECS.width}
        height={SERIES_SPECS.height}
        defaultProps={VIDEO4_DEFAULT_PROPS}
        calculateMetadata={calculateVideo4Metadata}
      />
    </Folder>
  );
};
