import React from "react";
import { Composition } from "remotion";
import FiveBahusStory, {
  FiveBahusStoryProps,
  VIDEO_FPS,
  FALLBACK_TOTAL_FRAMES,
  buildComputedBeats,
} from "./FiveBahusStory";

const { totalFrames } = buildComputedBeats(null);
const initialDuration = totalFrames > 0 ? totalFrames : FALLBACK_TOTAL_FRAMES;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition<FiveBahusStoryProps>
      id="FiveBahusStory10Min"
      component={FiveBahusStory}
      durationInFrames={initialDuration}
      fps={VIDEO_FPS}
      width={1920}
      height={1080}
      defaultProps={{
        hasVoiceover: true,
      }}
    />
  );
};
