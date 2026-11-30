import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { VisualId } from '../data/stages';

interface StageVisualProps {
  id: VisualId;
}

export const StageVisual: React.FC<StageVisualProps> = ({ id }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const entryScale = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  const wrap = (svg: React.ReactNode) => (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transform: `scale(${0.85 + 0.15 * entryScale})`,
        opacity: interpolate(frame, [18, 34], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
      }}
    >
      {svg}
    </div>
  );

  switch (id) {
    case 's1': {
      // Orb pulse (2.5s cycle)
      const pulse = 0.5 + 0.5 * Math.sin((t / 2.5) * Math.PI * 2);
      const coreR = 18 + pulse * 4;
      const coreOpacity = 0.5 + pulse * 0.5;
      const outerR = 32 + pulse * 6;
      const outerOpacity = 0.1 + pulse * 0.25;

      return wrap(
        <svg viewBox="0 0 100 100" width={240} height={240}>
          <circle
            cx={50}
            cy={50}
            r={outerR}
            fill="none"
            stroke="#6655bb"
            strokeWidth={1.2}
            opacity={outerOpacity}
          />
          <circle
            cx={50}
            cy={50}
            r={coreR}
            fill="#3322aa"
            opacity={coreOpacity * 0.7}
          />
          <circle cx={50} cy={50} r={10} fill="#9988ff" opacity={0.9} />
          <circle cx={50} cy={50} r={4} fill="#ffffff" />
        </svg>,
      );
    }

    case 's1b': {
      // Breath descending into vessel
      const dashOffset = -(t * 14);
      const breathGlow = 0.65 + 0.35 * Math.sin(t * 2.5);
      return wrap(
        <svg viewBox="0 0 120 90" width={290} height={218}>
          <ellipse
            cx={60}
            cy={60}
            rx={28}
            ry={18}
            fill="#12080a"
            stroke="#8a3050"
            strokeWidth={1.1}
          />
          <ellipse
            cx={60}
            cy={60}
            rx={18}
            ry={10}
            fill="#200c12"
            stroke="#c05070"
            strokeWidth={0.9}
          />
          <circle cx={60} cy={60} r={6} fill="#e07090" opacity={breathGlow} />
          <path
            d="M60,10 Q55,30 60,50"
            fill="none"
            stroke="#f0a0b8"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeDasharray="2,2"
            strokeDashoffset={dashOffset}
          />
          <circle cx={60} cy={8} r={4} fill="#c06080" opacity={0.9} />
          <circle cx={60} cy={8} r={2} fill="#ffffff" opacity={0.85} />
          <line
            x1={54}
            y1={12}
            x2={50}
            y2={20}
            stroke="#c06080"
            strokeWidth={0.9}
            opacity={0.55}
          />
          <line
            x1={66}
            y1={12}
            x2={70}
            y2={20}
            stroke="#c06080"
            strokeWidth={0.9}
            opacity={0.55}
          />
          <text
            x={60}
            y={84}
            textAnchor="middle"
            fill="#9a4060"
            fontSize={9}
            fontFamily="Georgia, serif"
          >
            من روحي
          </text>
        </svg>,
      );
    }

    case 's2': {
      // Witnessing rays staggered glow (1.8s cycle)
      const rayOp = (delaySec: number) =>
        0.35 + 0.65 * (0.5 + 0.5 * Math.sin(((t - delaySec) / 1.8) * Math.PI * 2));

      return wrap(
        <svg viewBox="0 0 120 80" width={290} height={194}>
          <circle
            cx={60}
            cy={30}
            r={12}
            fill="#2a4a20"
            stroke="#5a9a40"
            strokeWidth={1.1}
          />
          <circle cx={60} cy={30} r={6} fill="#80cc60" opacity={0.9} />
          <line
            x1={60}
            y1={18}
            x2={60}
            y2={8}
            stroke="#6aaa50"
            strokeWidth={1.6}
            strokeLinecap="round"
            opacity={rayOp(0)}
          />
          <line
            x1={72}
            y1={22}
            x2={80}
            y2={14}
            stroke="#6aaa50"
            strokeWidth={1.6}
            strokeLinecap="round"
            opacity={rayOp(0.3)}
          />
          <line
            x1={48}
            y1={22}
            x2={40}
            y2={14}
            stroke="#6aaa50"
            strokeWidth={1.6}
            strokeLinecap="round"
            opacity={rayOp(0.6)}
          />
          <line
            x1={72}
            y1={38}
            x2={80}
            y2={46}
            stroke="#6aaa50"
            strokeWidth={1.6}
            strokeLinecap="round"
            opacity={rayOp(0.9)}
          />
          <line
            x1={48}
            y1={38}
            x2={40}
            y2={46}
            stroke="#6aaa50"
            strokeWidth={1.6}
            strokeLinecap="round"
            opacity={rayOp(1.2)}
          />
          <text
            x={60}
            y={66}
            textAnchor="middle"
            fill="#6aa04e"
            fontSize={10}
            fontFamily="Georgia, serif"
            fontStyle="italic"
          >
            بَلَىٰ شَهِدْنَا
          </text>
        </svg>,
      );
    }

    case 's3': {
      // Amanah gentle sway (-3deg to +3deg over 3s)
      const angle = Math.sin((t / 3) * Math.PI * 2) * 3;
      return wrap(
        <svg viewBox="0 0 120 90" width={290} height={218}>
          <g transform={`rotate(${angle}, 50, 50)`}>
            <polygon
              points="60,15 80,55 40,55"
              fill="none"
              stroke="#f0c060"
              strokeWidth={1.6}
            />
          </g>
          <circle cx={60} cy={38} r={7} fill="#c09030" opacity={0.85} />
          <text
            x={30}
            y={72}
            textAnchor="middle"
            fill="#7a623c"
            fontSize={9}
            fontFamily="Georgia, serif"
          >
            Langit
          </text>
          <text
            x={60}
            y={72}
            textAnchor="middle"
            fill="#7a623c"
            fontSize={9}
            fontFamily="Georgia, serif"
          >
            Bumi
          </text>
          <text
            x={90}
            y={72}
            textAnchor="middle"
            fill="#7a623c"
            fontSize={9}
            fontFamily="Georgia, serif"
          >
            Gunung
          </text>
          <line
            x1={30}
            y1={62}
            x2={45}
            y2={52}
            stroke="#584a30"
            strokeWidth={0.9}
            strokeDasharray="2,2"
          />
          <line
            x1={90}
            y1={62}
            x2={75}
            y2={52}
            stroke="#584a30"
            strokeWidth={0.9}
            strokeDasharray="2,2"
          />
          <text
            x={60}
            y={85}
            textAnchor="middle"
            fill="#d0a040"
            fontSize={10}
            fontFamily="Georgia, serif"
          >
            Manusia ✓
          </text>
        </svg>,
      );
    }

    case 's4': {
      // Khalifah Earth orbit
      const orbitOffset = -(t * 12);
      const p1 = 0.65 + 0.35 * Math.sin(t * 2);
      const p2 = 0.55 + 0.35 * Math.sin(t * 2 + 1.5);
      const p3 = 0.45 + 0.35 * Math.sin(t * 2 + 3.0);

      return wrap(
        <svg viewBox="0 0 100 100" width={240} height={240}>
          <circle
            cx={50}
            cy={50}
            r={30}
            fill="#0a2a3a"
            stroke="#2a6888"
            strokeWidth={1.6}
          />
          <ellipse
            cx={50}
            cy={50}
            rx={30}
            ry={10}
            fill="none"
            stroke="#1a5878"
            strokeWidth={0.9}
            strokeDasharray="3,2"
            strokeDashoffset={orbitOffset}
          />
          <circle cx={50} cy={28} r={3} fill="#60b8d8" opacity={p1} />
          <circle cx={68} cy={58} r={3} fill="#60b8d8" opacity={p2} />
          <circle cx={35} cy={62} r={3} fill="#60b8d8" opacity={p3} />
          <text
            x={50}
            y={90}
            textAnchor="middle"
            fill="#3a88a8"
            fontSize={8.5}
            fontFamily="Courier New, monospace"
          >
            Bumi Khalifah
          </text>
        </svg>,
      );
    }

    case 's5': {
      // Two directions of Nafs
      const upPulse = 0.7 + 0.3 * Math.sin(t * 2.4);
      const downPulse = 0.5 + 0.3 * Math.sin(t * 2.4 + Math.PI);
      return wrap(
        <svg viewBox="0 0 120 100" width={290} height={242}>
          <circle
            cx={60}
            cy={50}
            r={12}
            fill="#3a1848"
            stroke="#8a40a8"
            strokeWidth={1.6}
          />
          <circle cx={60} cy={50} r={6} fill="#c070e0" opacity={0.9} />
          <line
            x1={60}
            y1={38}
            x2={60}
            y2={15}
            stroke="#8a40c0"
            strokeWidth={1.2}
            strokeDasharray="2,2"
            strokeDashoffset={t * 10}
          />
          <text
            x={60}
            y={10}
            textAnchor="middle"
            fill="#c078e0"
            fontSize={10}
            fontFamily="Georgia, serif"
            opacity={upPulse}
          >
            Muthmainnah ↑
          </text>
          <line
            x1={60}
            y1={62}
            x2={60}
            y2={82}
            stroke="#5a2878"
            strokeWidth={1.2}
            strokeDasharray="2,2"
            strokeDashoffset={-(t * 10)}
          />
          <text
            x={60}
            y={94}
            textAnchor="middle"
            fill="#8a48a0"
            fontSize={10}
            fontFamily="Georgia, serif"
            opacity={downPulse}
          >
            Ammarah ↓
          </text>
          <line
            x1={10}
            y1={50}
            x2={108}
            y2={50}
            stroke="#3a1848"
            strokeWidth={0.6}
            strokeDasharray="1,3"
          />
        </svg>,
      );
    }

    case 's6': {
      // Building / Memakmurkan
      const beaconGlow = 0.65 + 0.35 * Math.sin(t * 3);
      return wrap(
        <svg viewBox="0 0 120 80" width={290} height={194}>
          <rect
            x={30}
            y={40}
            width={60}
            height={30}
            rx={4}
            fill="#2a1808"
            stroke="#c07838"
            strokeWidth={1.1}
          />
          <polygon
            points="60,15 90,40 30,40"
            fill="#381e08"
            stroke="#d08840"
            strokeWidth={1.3}
          />
          <line
            x1={60}
            y1={10}
            x2={60}
            y2={15}
            stroke="#f0a840"
            strokeWidth={2}
            strokeLinecap="round"
          />
          <circle cx={60} cy={8} r={3.5} fill="#f0c860" opacity={beaconGlow} />
          <circle
            cx={60}
            cy={8}
            r={7}
            fill="none"
            stroke="#f0c860"
            strokeWidth={0.7}
            opacity={beaconGlow * 0.4}
          />
          <text
            x={60}
            y={59}
            textAnchor="middle"
            fill="#c08038"
            fontSize={9}
            fontFamily="Courier New, monospace"
          >
            Memakmurkan
          </text>
        </svg>,
      );
    }

    case 's7': {
      // Return rise (3s cycle)
      const rise1 = Math.sin((t / 3) * Math.PI * 2);
      const rise2 = Math.sin(((t - 0.5) / 3) * Math.PI * 2);
      const y1 = -3 + rise1 * -3;
      const y2 = -3 + rise2 * -3;
      const op1 = 0.55 + 0.45 * (0.5 + 0.5 * rise1);
      const op2 = 0.55 + 0.45 * (0.5 + 0.5 * rise2);

      return wrap(
        <svg viewBox="0 0 100 100" width={240} height={240}>
          <circle
            cx={50}
            cy={50 + y1}
            r={28}
            fill="none"
            stroke="#4a5aa8"
            strokeWidth={1}
            strokeDasharray="4,3"
            opacity={op1}
          />
          <circle
            cx={50}
            cy={50 + y2}
            r={18}
            fill="#0d1030"
            stroke="#6070c8"
            strokeWidth={1.1}
            opacity={op2}
          />
          <circle cx={50} cy={50} r={10} fill="#2a3480" opacity={0.9} />
          <circle cx={50} cy={50} r={5} fill="#8898e8" />
          <circle cx={50} cy={50} r={2} fill="#ffffff" />
        </svg>,
      );
    }
  }
};
