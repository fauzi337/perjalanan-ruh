import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from '@remotion/transitions';

const VerticalJourneyPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, never>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isExiting = presentationDirection === 'exiting';

  const translateY = isExiting
    ? interpolate(presentationProgress, [0, 1], [0, -140])
    : interpolate(presentationProgress, [0, 1], [140, 0]);

  const opacity = isExiting
    ? interpolate(presentationProgress, [0, 0.85], [1, 0], {
        extrapolateRight: 'clamp',
      })
    : interpolate(presentationProgress, [0.15, 1], [0, 1], {
        extrapolateLeft: 'clamp',
      });

  const scale = isExiting
    ? interpolate(presentationProgress, [0, 1], [1, 0.96])
    : interpolate(presentationProgress, [0, 1], [0.97, 1]);

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const verticalJourney = (): TransitionPresentation<
  Record<string, never>
> => {
  return {
    component: VerticalJourneyPresentation,
    props: {},
  };
};
