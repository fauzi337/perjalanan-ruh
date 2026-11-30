import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 75 },
  });

  const arabicOpacity = interpolate(frame, [16, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulse = 0.5 + 0.5 * Math.sin((frame / fps) * 2.2);

  const lineHeight = interpolate(
    frame,
    [durationInFrames - 40, durationInFrames - 8],
    [0, 140],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "Georgia, 'Times New Roman', serif",
        padding: '0 80px',
      }}
    >
      {/* Central spiritual light */}
      <div
        style={{
          position: 'absolute',
          width: 460 + pulse * 80,
          height: 460 + pulse * 80,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(240, 217, 138, 0.14) 0%, rgba(102, 85, 187, 0.08) 45%, rgba(5,4,15,0) 70%)',
        }}
      />

      <div
        style={{
          textAlign: 'center',
          transform: `translateY(${(1 - titleSpring) * 32}px)`,
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 400,
            color: '#f0d98a',
            letterSpacing: 10,
            textTransform: 'uppercase',
            marginBottom: 28,
          }}
        >
          Perjalanan Ruh
        </div>

        <div
          style={{
            fontSize: 40,
            color: '#b8ac92',
            letterSpacing: 3,
            opacity: arabicOpacity,
            marginBottom: 28,
          }}
        >
          من الله · إلى الله
        </div>

        <div
          style={{
            fontSize: 22,
            color: '#6e6556',
            letterSpacing: 4,
            textTransform: 'uppercase',
            fontFamily: "'Courier New', monospace",
            opacity: subOpacity,
          }}
        >
          Dari Urusan Rabb · Kembali Kepada Rabb
        </div>
      </div>

      {/* Descending connector leading to Stage I */}
      <div
        style={{
          position: 'absolute',
          bottom: 220,
          width: 3,
          height: lineHeight,
          background: 'linear-gradient(to bottom, #f0d98a, #6a56a0, transparent)',
        }}
      />
    </AbsoluteFill>
  );
};

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const quoteOpacity = interpolate(frame, [6, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const quoteSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 20, stiffness: 70 },
  });

  const refOpacity = interpolate(frame, [28, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulse = 0.5 + 0.5 * Math.sin((frame / fps) * 2);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "Georgia, 'Times New Roman', serif",
        padding: '0 90px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 500 + pulse * 60,
          height: 500 + pulse * 60,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(136, 152, 232, 0.16) 0%, rgba(5,4,15,0) 70%)',
        }}
      />

      <div
        style={{
          textAlign: 'center',
          opacity: quoteOpacity,
          transform: `translateY(${(1 - quoteSpring) * 26}px)`,
        }}
      >
        <div
          style={{
            fontSize: 38,
            color: '#9098e8',
            letterSpacing: 3,
            marginBottom: 40,
          }}
        >
          إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ
        </div>

        <div
          style={{
            fontSize: 36,
            lineHeight: 1.85,
            color: '#d8d0be',
            fontStyle: 'italic',
            marginBottom: 32,
          }}
        >
          "Sesungguhnya kami milik Allah
          <br />
          dan sesungguhnya kepada-Nya
          <br />
          kami kembali."
        </div>

        <div
          style={{
            fontSize: 24,
            color: '#7a7262',
            letterSpacing: 3,
            fontFamily: "'Courier New', monospace",
            opacity: refOpacity,
          }}
        >
          — QS. Al-Baqarah: 156 —
        </div>
      </div>
    </AbsoluteFill>
  );
};
