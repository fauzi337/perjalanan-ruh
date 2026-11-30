import React, { useMemo } from 'react';
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from 'remotion';

interface Star {
  x: number;
  y: number;
  size: number;
  durationSec: number;
  minOpacity: number;
  maxOpacity: number;
  phase: number;
  driftSpeed: number;
}

export const Starfield: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: 140 }, (_, i) => ({
      x: random(`star-x-${i}`) * 100,
      y: random(`star-y-${i}`) * 100,
      size: random(`star-s-${i}`) * 3.2 + 1.2,
      durationSec: 2 + random(`star-d-${i}`) * 4,
      minOpacity: 0.12 + random(`star-min-${i}`) * 0.2,
      maxOpacity: 0.6 + random(`star-max-${i}`) * 0.4,
      phase: random(`star-p-${i}`) * Math.PI * 2,
      driftSpeed: 0.15 + random(`star-v-${i}`) * 0.35,
    }));
  }, []);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#05040f',
        overflow: 'hidden',
      }}
    >
      {/* Subtle deep-space ambient nebula */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 35%, rgba(65, 45, 130, 0.14) 0%, rgba(5, 4, 15, 0) 70%)',
        }}
      />

      {stars.map((star, idx) => {
        const wave =
          0.5 +
          0.5 * Math.sin((timeSec / star.durationSec) * Math.PI * 2 + star.phase);
        const opacity =
          star.minOpacity + (star.maxOpacity - star.minOpacity) * wave;
        // Very slow upward parallax drift so the cosmos feels alive
        const yPos = ((star.y - timeSec * star.driftSpeed) % 100 + 100) % 100;

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: `${star.x}%`,
              top: `${yPos}%`,
              width: star.size,
              height: star.size,
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              opacity,
              boxShadow:
                star.size > 3
                  ? '0 0 8px rgba(220, 210, 255, 0.55)'
                  : undefined,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
