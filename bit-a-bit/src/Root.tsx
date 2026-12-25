import React from "react";
import { Composition } from "remotion";
import { VIDEO_CONFIG } from "./theme/tokens";
import {
  VIDEO1_JAVA_RANDOM_CONFIG,
  Video01JavaRandom,
} from "./videos/Video01JavaRandom";
import {
  VIDEO2_CSS_CENTER_CONFIG,
  Video02CssCenter,
} from "./videos/Video02CssCenter";
import {
  VIDEO3_JS_OPTIONAL_CHAINING_CONFIG,
  Video03JsOptionalChaining,
} from "./videos/Video03JsOptionalChaining";
import { VIDEO4_JAVA_IF_CONFIG, Video04JavaIf } from "./videos/Video04JavaIf";
import {
  VIDEO5_JAVA_FOR_CONFIG,
  Video05JavaFor,
} from "./videos/Video05JavaFor";
import {
  VIDEO6_WEB_LOGIN_CONFIG,
  Video06WebLoginLayers,
} from "./videos/Video06WebLoginLayers";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={VIDEO6_WEB_LOGIN_CONFIG.id}
        component={Video06WebLoginLayers}
        durationInFrames={VIDEO6_WEB_LOGIN_CONFIG.totalFrames}
        fps={VIDEO6_WEB_LOGIN_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id={VIDEO5_JAVA_FOR_CONFIG.id}
        component={Video05JavaFor}
        durationInFrames={VIDEO5_JAVA_FOR_CONFIG.totalFrames}
        fps={VIDEO5_JAVA_FOR_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id={VIDEO4_JAVA_IF_CONFIG.id}
        component={Video04JavaIf}
        durationInFrames={VIDEO4_JAVA_IF_CONFIG.totalFrames}
        fps={VIDEO4_JAVA_IF_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id={VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.id}
        component={Video03JsOptionalChaining}
        durationInFrames={VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.totalFrames}
        fps={VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id={VIDEO2_CSS_CENTER_CONFIG.id}
        component={Video02CssCenter}
        durationInFrames={VIDEO2_CSS_CENTER_CONFIG.totalFrames}
        fps={VIDEO2_CSS_CENTER_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id={VIDEO1_JAVA_RANDOM_CONFIG.id}
        component={Video01JavaRandom}
        durationInFrames={VIDEO1_JAVA_RANDOM_CONFIG.totalFrames}
        fps={VIDEO1_JAVA_RANDOM_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
