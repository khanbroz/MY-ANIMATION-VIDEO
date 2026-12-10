import {Composition} from 'remotion';
import {StickmanVideo} from './Stickman';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HelloWorld"
        component={StickmanVideo}
        durationInFrames={14400}
        fps={24}
        width={1280}
        height={720}
      />
    </>
  );
};
