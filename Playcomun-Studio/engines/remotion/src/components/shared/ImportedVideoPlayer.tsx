import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import { COLORS, useLocalBrandFonts } from "../branding";

export interface ImportedVideoPlayerProps {
  videoPath: string;
}

/**
 * Reproduce un video renderizado desde HyperFrames dentro de Remotion Studio
 * sin modificar ni destruir el proyecto fuente original.
 */
export const ImportedVideoPlayer: React.FC<ImportedVideoPlayerProps> = ({
  videoPath,
}) => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      <OffthreadVideo
        src={staticFile(videoPath)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </AbsoluteFill>
  );
};
