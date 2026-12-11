import React from "react";
import { Composition } from "remotion";
import { Stickman } from "./Stickman";
import {
  Section1ShopScene,
  SECTION_1_DURATION,
  SECTION_1_FPS,
} from "./section1/Section1ShopScene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Section1Test"
        component={Section1ShopScene}
        durationInFrames={SECTION_1_DURATION}
        fps={SECTION_1_FPS}
        width={1920}
        height={1080}
        defaultProps={{
          hasVoiceover: true,
        }}
      />
      <Composition
        id="BrozToonSachaiKoJit"
        component={Stickman}
        durationInFrames={18000}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          hasVoiceover: true,
        }}
      />
    </>
  );
};
