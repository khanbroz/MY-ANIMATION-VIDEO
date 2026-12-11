import React from "react";
import { Composition } from "remotion";
import {
  FiveBahusStory,
  TOTAL_DURATION_FRAMES,
  VIDEO_FPS,
} from "./FiveBahusStory";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="FiveBahusStory10Min"
      component={FiveBahusStory}
      durationInFrames={TOTAL_DURATION_FRAMES}
      fps={VIDEO_FPS}
      width={1920}
      height={1080}
      defaultProps={{
        hasVoiceover: true,
      }}
    />
  );
};
