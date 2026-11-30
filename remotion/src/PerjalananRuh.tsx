import React from 'react';
import { AbsoluteFill, Audio } from 'remotion';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { AMBIENT_639HZ_DATA_URI } from './assets/ambient639Hz';
import { STAGES } from './data/stages';
import { Starfield } from './components/Starfield';
import { IntroScene, OutroScene } from './components/IntroOutro';
import { StageScene } from './components/StageScene';
import { verticalJourney } from './transitions/verticalJourney';

export const FPS = 30;
export const INTRO_FRAMES = 120; // 4.0s
export const STAGE_FRAMES = 210; // 7.0s per stage
export const OUTRO_FRAMES = 150; // 5.0s
export const TRANSITION_FRAMES = 24; // 0.8s smooth vertical flow

export const TOTAL_FRAMES =
  INTRO_FRAMES +
  STAGES.length * STAGE_FRAMES +
  OUTRO_FRAMES -
  (STAGES.length + 1) * TRANSITION_FRAMES; // 1734 frames = 57.8s

export const PerjalananRuh: React.FC = () => {
  const timing = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <AbsoluteFill>
      {/* 639 Hz serenade harmony background sound */}
      <Audio src={AMBIENT_639HZ_DATA_URI} volume={1} />

      {/* Persistent cosmic starfield across all scenes */}
      <Starfield />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={INTRO_FRAMES}>
          <IntroScene />
        </TransitionSeries.Sequence>

        {STAGES.map((stage, idx) => (
          <React.Fragment key={stage.id}>
            <TransitionSeries.Transition
              presentation={verticalJourney()}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={STAGE_FRAMES}>
              <StageScene stage={stage} index={idx} />
            </TransitionSeries.Sequence>
          </React.Fragment>
        ))}

        <TransitionSeries.Transition
          presentation={verticalJourney()}
          timing={timing}
        />
        <TransitionSeries.Sequence durationInFrames={OUTRO_FRAMES}>
          <OutroScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
