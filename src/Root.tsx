import React from "react";
import { Composition } from "remotion";
import Stickman, { SACHAI_KO_JIT_SCENES } from "./Stickman";

const FPS = 30;
const TOTAL_FRAMES = SACHAI_KO_JIT_SCENES.reduce(
  (sum, item) => sum + item.durationInFrames,
  0
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BrozToonSachaiKoJit"
        component={Stickman}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          scenes: SACHAI_KO_JIT_SCENES,
        }}
      />
    </>
  );
};
