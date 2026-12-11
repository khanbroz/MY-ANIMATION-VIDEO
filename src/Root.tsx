import React from "react";
import { Composition, CalculateMetadataFunction, staticFile } from "remotion";
import FiveBahusStory, {
  FiveBahusStoryProps,
  VIDEO_FPS,
  FALLBACK_TOTAL_FRAMES,
  buildComputedBeats,
} from "./FiveBahusStory";

const calculateMetadata: CalculateMetadataFunction<FiveBahusStoryProps> = async ({
  props,
}) => {
  if (props.hasVoiceover === false) {
    return {
      durationInFrames: FALLBACK_TOTAL_FRAMES,
      fps: VIDEO_FPS,
    };
  }

  try {
    const res = await fetch(staticFile("audio-durations.json"));
    if (res.ok) {
      const durations = (await res.json()) as Record<string, number>;
      const { totalFrames } = buildComputedBeats(durations);
      return {
        durationInFrames: totalFrames,
        fps: VIDEO_FPS,
      };
    }
  } catch {
    // Fallback if audio-durations.json is not present yet
  }

  return {
    durationInFrames: FALLBACK_TOTAL_FRAMES,
    fps: VIDEO_FPS,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="FiveBahusStory10Min"
      component={FiveBahusStory}
      durationInFrames={FALLBACK_TOTAL_FRAMES}
      fps={VIDEO_FPS}
      width={1920}
      height={1080}
      defaultProps={{
        hasVoiceover: true,
      }}
      calculateMetadata={calculateMetadata}
    />
  );
};
