import { z } from "zod";

export const SubtitleCueSchema = z.object({
  /** Start time in seconds */
  startSec: z.number().nonnegative(),
  /** End time in seconds */
  endSec: z.number().positive(),
  /** Short 3-5 word phrase */
  text: z.string(),
});
export type SubtitleCue = z.infer<typeof SubtitleCueSchema>;

export const BaseVideoPropsSchema = z.object({
  /** Label shown in the top UI pill */
  seriesBadge: z.string().default("UN MINUTO CON DIOS"),
  /** Relative path under public/, e.g. "videos/video1/audio.mp3" */
  voiceoverSrc: z.string(),
  /** Relative path under public/, e.g. "videos/video1/musica.mp3" */
  musicSrc: z.string(),
  /** Background music volume (0 to 1). Default 0.12 (12%) */
  musicVolume: z.number().min(0).max(1).default(0.12),
  /** Fade-in duration in seconds */
  musicFadeInSec: z.number().nonnegative().default(1.8),
  /** Fade-out duration in seconds at the end */
  musicFadeOutSec: z.number().nonnegative().default(2.0),
  /** Timed subtitle cues */
  subtitles: z.array(SubtitleCueSchema),
  /** Emotional keywords highlighted in soft gold (#F5C26B) */
  highlightKeywords: z.array(z.string()),
  /** Bible verse reference for the closing scene */
  verseReference: z.string(),
  /** Optional short closing quote */
  verseQuote: z.string().optional(),
  /** Runtime availability flags populated by calculateMetadata */
  availableAssets: z
    .object({
      voiceover: z.boolean(),
      music: z.boolean(),
      sfx: z.record(z.string(), z.boolean()).optional(),
    })
    .optional(),
});

export type BaseVideoProps = z.infer<typeof BaseVideoPropsSchema>;
