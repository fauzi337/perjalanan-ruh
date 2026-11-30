import React from 'react';
import { Composition } from 'remotion';
import { FPS, PerjalananRuh, TOTAL_FRAMES } from './PerjalananRuh';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PerjalananRuh"
      component={PerjalananRuh}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
