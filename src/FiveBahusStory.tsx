import React from "react";
import { StoryScene, DialogueLine } from "./StoryScene";

export const VIDEO_FPS = 30;
export const FALLBACK_TOTAL_FRAMES = 360;

export interface FiveBahusStoryProps {
  hasVoiceover?: boolean;
}

const storyLines: DialogueLine[] = [
  {
    speaker: "mukul",
    name: "Mukul",
    text: "Papa, subah se sirf do chhote orders mile hain...",
    startFrame: 60,
    endFrame: 165,
  },
  {
    speaker: "mohan",
    name: "Mohan Ji",
    text: "Beta, himmat mat haro. Sahi jadi-booti aur mehnat ka phal zaroor milta hai.",
    startFrame: 170,
    endFrame: 310,
  },
];

export function buildComputedBeats(_: unknown) {
  return { totalFrames: FALLBACK_TOTAL_FRAMES };
}

export const FiveBahusStory: React.FC<FiveBahusStoryProps> = () => {
  return <StoryScene lines={storyLines} />;
};

export default FiveBahusStory;
