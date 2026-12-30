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
import {
  VIDEO7_RESTAURANT_ARCH_CONFIG,
  Video07RestaurantArch,
} from "./videos/Video07RestaurantArch";
import {
  VIDEO8_API_WAITER_CONFIG,
  Video08ApiWaiter,
} from "./videos/Video08ApiWaiter";
import {
  VIDEO9_COOKIES_TOKENS_CONFIG,
  Video09CookiesTokens,
} from "./videos/Video09CookiesTokens";
import {
  VIDEO10_JAVA_OBJECT_CONFIG,
  Video10JavaObject,
} from "./videos/Video10JavaObject";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={VIDEO10_JAVA_OBJECT_CONFIG.id}
        component={Video10JavaObject}
        durationInFrames={VIDEO10_JAVA_OBJECT_CONFIG.totalFrames}
        fps={VIDEO10_JAVA_OBJECT_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id={VIDEO9_COOKIES_TOKENS_CONFIG.id}
        component={Video09CookiesTokens}
        durationInFrames={VIDEO9_COOKIES_TOKENS_CONFIG.totalFrames}
        fps={VIDEO9_COOKIES_TOKENS_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id={VIDEO8_API_WAITER_CONFIG.id}
        component={Video08ApiWaiter}
        durationInFrames={VIDEO8_API_WAITER_CONFIG.totalFrames}
        fps={VIDEO8_API_WAITER_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id={VIDEO7_RESTAURANT_ARCH_CONFIG.id}
        component={Video07RestaurantArch}
        durationInFrames={VIDEO7_RESTAURANT_ARCH_CONFIG.totalFrames}
        fps={VIDEO7_RESTAURANT_ARCH_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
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
