// components/journal/DistortionRadar.tsx
'use client';
import { motion } from 'framer-motion';
import type { DistortionScores } from '@/lib/journal/types';
import { DISTORTION_LABELS } from '@/lib/journal/distortionDetector';

interface Props {
  scores: DistortionScores;
  label?: string;
}

export default function DistortionRadar({ scores, label }: Props) {
  const keys = Object.keys(scores) as (keyof DistortionScores)[];
  const size = 260;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 100;
  const levels = [0.25, 0.5, 0.75, 1.0];

  // Convert index + value → x,y on the radar
  function point(index: number, value: number) {
    const angle = (Math.PI * 2 * index) / keys.length - Math.PI / 2;
    const r = value * maxR;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  }

  function labelPoint(index: number) {
    const angle = (Math.PI * 2 * index) / keys.length - Math.PI / 2;
    const r = maxR + 22;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  }

  // Build the filled polygon path
  const dataPoints = keys.map((k, i) => point(i, scores[k]));
  const pathD = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  // Build the axis lines
  const axisLines = keys.map((_, i) => {
    const end = point(i, 1);
    return `M ${cx} ${cy} L ${end.x} ${end.y}`;
  });

  // Build the concentric level polygons
  const levelPolygons = levels.map((level) => {
    const pts = keys.map((_, i) => point(i, level));
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
  });

  const hasData = Object.values(scores).some(v => v > 0);

  return (
    <div className="flex flex-col items-center">
      {label && (
        <p className="text-xs font-body font-medium tracking-[0.15em] uppercase mb-3"
          style={{ color: '#C4714A' }}>{label}</p>
      )}
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Level rings */}
        {levelPolygons.map((d, i) => (
          <path key={i} d={d} fill="none"
            stroke="#EDE0C8" strokeWidth={i === 3 ? 1.5 : 1} />
        ))}
        {/* Axis lines */}
        {axisLines.map((d, i) => (
          <path key={i} d={d} stroke="#DFC9A5" strokeWidth={1} />
        ))}
        {/* Data polygon */}
        {hasData && (
          <motion.path
            d={pathD}
            fill="rgba(196,113,74,0.18)"
            stroke="#C4714A"
            strokeWidth={2}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
        )}
        {/* Data point dots */}
        {hasData && dataPoints.map((p, i) => (
          scores[keys[i]] > 0.05 && (
            <motion.circle
              key={i} cx={p.x} cy={p.y} r={3}
              fill="#C4714A"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.1 * i, duration: 0.3 }}
            />
          )
        ))}
        {/* Labels */}
        {keys.map((k, i) => {
          const lp = labelPoint(i);
          const shortLabel = DISTORTION_LABELS[k].split(' ')[0]; // first word only for brevity
          return (
            <text key={k} x={lp.x} y={lp.y}
              textAnchor="middle" dominantBaseline="middle"
              fontSize={9} fill="#6B5040"
              fontFamily="'Jost', sans-serif">
              {shortLabel}
            </text>
          );
        })}
        {/* Centre dot */}
        <circle cx={cx} cy={cy} r={2.5} fill="#DFC9A5" />
      </svg>
      {!hasData && (
        <p className="text-xs font-body mt-1" style={{ color: '#C9B89F' }}>
          Write your first entry to see your pattern
        </p>
      )}
    </div>
  );
}