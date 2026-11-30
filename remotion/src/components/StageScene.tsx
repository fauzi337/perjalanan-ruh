import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { StageData, STAGES } from '../data/stages';
import { StageVisual } from './StageVisual';

interface StageSceneProps {
  stage: StageData;
  index: number;
}

export const StageScene: React.FC<StageSceneProps> = ({ stage, index }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 95 },
  });

  const fadeIn = (delay: number, len = 14) =>
    interpolate(frame, [delay, delay + len], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const slideUp = (delay: number, len = 16, dist = 24) =>
    interpolate(frame, [delay, delay + len], [dist, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  // Connector dot travels down at the tail end of the scene as a bridge to next stage
  const connectorProgress = interpolate(
    frame,
    [durationInFrames - 45, durationInFrames - 5],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const connectorOpacity = interpolate(
    frame,
    [durationInFrames - 48, durationInFrames - 34],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: '90px 64px',
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}
    >
      {/* Stage ambient glow behind card */}
      <div
        style={{
          position: 'absolute',
          width: 920,
          height: 920,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${stage.theme.glowColor} 0%, rgba(5,4,15,0) 68%)`,
          opacity: fadeIn(0, 20),
          pointerEvents: 'none',
        }}
      />

      {/* Top step indicator */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          opacity: fadeIn(4, 15),
        }}
      >
        {STAGES.map((s, idx) => {
          const isActive = idx === index;
          const isPast = idx < index;
          return (
            <div
              key={s.id}
              style={{
                width: isActive ? 34 : 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: isActive
                  ? stage.theme.titleColor
                  : isPast
                    ? 'rgba(240, 217, 138, 0.45)'
                    : 'rgba(255, 255, 255, 0.16)',
              }}
            />
          );
        })}
      </div>

      {/* Main Stage Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          borderRadius: 36,
          padding: '60px 52px 48px',
          background: `radial-gradient(ellipse at ${stage.theme.bgPos}, ${stage.theme.bgCenter} 0%, ${stage.theme.bgEdge} 100%)`,
          border: '1.5px solid rgba(255, 255, 255, 0.11)',
          boxShadow: '0 32px 90px rgba(0, 0, 0, 0.65)',
          transform: `translateY(${(1 - cardSpring) * 40}px) scale(${0.96 + 0.04 * cardSpring})`,
          opacity: fadeIn(0, 14),
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Stage Number */}
        <div
          style={{
            fontSize: 24,
            letterSpacing: 4.5,
            textTransform: 'uppercase',
            marginBottom: 18,
            fontFamily: "'Courier New', monospace",
            color: stage.theme.numColor,
            opacity: fadeIn(4, 12),
            transform: `translateY(${slideUp(4, 14, 16)}px)`,
          }}
        >
          {stage.num}
        </div>

        {/* Stage Title */}
        <div
          style={{
            fontSize: 48,
            lineHeight: 1.25,
            fontWeight: 400,
            marginBottom: 14,
            color: stage.theme.titleColor,
            opacity: fadeIn(8, 14),
            transform: `translateY(${slideUp(8, 16, 20)}px)`,
          }}
        >
          {stage.title}
        </div>

        {/* Subtitle / Surah Ref */}
        <div
          style={{
            fontSize: 24,
            letterSpacing: 2,
            marginBottom: 34,
            fontFamily: "'Courier New', monospace",
            color: stage.theme.subtitleColor,
            opacity: fadeIn(12, 14),
            transform: `translateY(${slideUp(12, 16, 18)}px)`,
          }}
        >
          {stage.subtitle}
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: 31,
            lineHeight: 1.72,
            color: '#c8c0a4',
            opacity: fadeIn(16, 16),
            transform: `translateY(${slideUp(16, 18, 18)}px)`,
          }}
        >
          {stage.desc}
        </div>

        {/* Ayat Reference */}
        <div
          style={{
            marginTop: 34,
            padding: '22px 28px',
            borderRadius: 18,
            backgroundColor: 'rgba(255, 255, 255, 0.045)',
            borderLeft: `4px solid ${stage.theme.ayatBorderColor}`,
            fontSize: 25,
            lineHeight: 1.62,
            color: '#a39b88',
            fontStyle: 'italic',
            opacity: fadeIn(22, 16),
            transform: `translateY(${slideUp(22, 18, 16)}px)`,
          }}
        >
          {stage.ayatRef}
        </div>

        {/* SVG Illustration */}
        <div style={{ marginTop: 42 }}>
          <StageVisual id={stage.id} />
        </div>
      </div>

      {/* Bottom Journey Connector Line (bridges toward next scene) */}
      <div
        style={{
          position: 'absolute',
          bottom: 72,
          display: 'flex',
          justifyContent: 'center',
          opacity: connectorOpacity,
        }}
      >
        <div
          style={{
            width: 3,
            height: 110,
            background:
              'linear-gradient(to bottom, #3a3060, #8a74c8, #3a3060)',
            position: 'relative',
            borderRadius: 2,
          }}
        >
          <div
            style={{
              position: 'absolute',
              width: 13,
              height: 13,
              borderRadius: '50%',
              backgroundColor: '#c4b0ff',
              boxShadow: '0 0 14px #a088e0',
              left: -5,
              top: connectorProgress * 98,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
