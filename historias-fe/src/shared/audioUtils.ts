import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { type CalculateMetadataFunction, staticFile } from "remotion";
import { SERIES_SPECS } from "./theme";
import type { BaseVideoProps } from "./types";

/**
 * Checks whether a static asset in `public/` exists before rendering/loading it.
 */
export const checkAssetExists = async (
  url: string,
  signal?: AbortSignal,
): Promise<boolean> => {
  try {
    const res = await fetch(url, { method: "HEAD", signal });
    return res.ok;
  } catch {
    return false;
  }
};

/**
 * Computes audio duration in seconds via Mediabunny.
 * Returns null if the file is missing or unreadable.
 */
export const getAudioDurationInSeconds = async (
  src: string,
): Promise<number | null> => {
  const input = new Input({
    formats: ALL_FORMATS,
    source: new UrlSource(src),
  });

  try {
    const duration = await input.computeDuration();
    if (!Number.isFinite(duration) || duration <= 0) {
      return null;
    }
    return duration;
  } catch {
    return null;
  } finally {
    input.dispose();
  }
};

/**
 * Reusable calculateMetadata factory for every video in the "Historias de Fe" series.
 * Automatically measures `voiceoverSrc` duration and falls back safely to `fallbackDurationSec`
 * if the audio file has not been copied to `public/videos/videoN/` yet.
 */
export const createVideoCalculateMetadata = <T extends BaseVideoProps>(
  fallbackDurationSec: number,
  sfxPaths?: Record<string, string>,
): CalculateMetadataFunction<T> => {
  return async ({ props, abortSignal }) => {
    const voiceoverUrl = staticFile(props.voiceoverSrc);
    const musicUrl = staticFile(props.musicSrc);

    const sfxEntries = sfxPaths ? Object.entries(sfxPaths) : [];

    const [hasVoiceover, hasMusic, ...sfxResults] = await Promise.all([
      checkAssetExists(voiceoverUrl, abortSignal),
      checkAssetExists(musicUrl, abortSignal),
      ...sfxEntries.map(([, path]) =>
        checkAssetExists(staticFile(path), abortSignal),
      ),
    ]);

    const sfxAvailability: Record<string, boolean> | undefined =
      sfxEntries.length > 0
        ? Object.fromEntries(
            sfxEntries.map(([key], idx) => [key, sfxResults[idx] ?? false]),
          )
        : undefined;

    let durationInSeconds = fallbackDurationSec;
    if (hasVoiceover) {
      const measured = await getAudioDurationInSeconds(voiceoverUrl);
      if (measured !== null) {
        durationInSeconds = measured;
      }
    }

    return {
      durationInFrames: Math.max(
        SERIES_SPECS.fps,
        Math.ceil(durationInSeconds * SERIES_SPECS.fps),
      ),
      props: {
        ...props,
        availableAssets: {
          voiceover: hasVoiceover,
          music: hasMusic,
          ...(sfxAvailability ? { sfx: sfxAvailability } : {}),
        },
      },
    };
  };
};
