/* components/quiz/QuizResults.tsx
 * Renders:
 *  - Instant rule-based scores (score bar, 4 dimension cards)
 *  - AI insight section: headline, narrative, dimension insights,
 *    strengths, focus areas, affirmation, next step
 *  - Animated shimmer skeleton while AI loads
 *  - Graceful fallback if AI fails
 *  - Specialty links + CTA
 */
'use client';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import type { QuizResult } from '@/lib/quiz/types';

type Props = {
  result: QuizResult;
  aiLoading: boolean;
  aiError: boolean;
  onRetake: () => void;
};

const LEVEL_META = {
  minimal:     { label: 'Gentle ripples',    color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200', bar: 'bg-emerald-400' },
  mild:        { label: 'Noticeable weight',  color: 'text-amber-700',   bg: 'bg-amber-50 border-amber-200',    bar: 'bg-amber-400' },
  moderate:    { label: 'Significant strain', color: 'text-orange-700',  bg: 'bg-orange-50 border-orange-200',  bar: 'bg-orange-400' },
  significant: { label: 'A lot to carry',     color: 'text-rose-700',    bg: 'bg-rose-50 border-rose-200',      bar: 'bg-rose-400' },
};

// ── Shimmer skeleton for loading state ────────────────────────────────────
function Shimmer({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`rounded-lg overflow-hidden ${className}`}
      style={{ background: 'linear-gradient(90deg, #EDE0C8 25%, #F7F0E3 50%, #EDE0C8 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.6s infinite', ...style }}
    />
  );
}

// ── Radar / spider chart — pure SVG, no library needed ───────────────────
function RadarChart({ scores }: { scores: { label: string; value: number; max: number }[] }) {
  const cx = 120, cy = 120, r = 85;
  const n = scores.length;

  const point = (angle: number, radius: number) => ({
    x: cx + radius * Math.sin(angle),
    y: cy - radius * Math.cos(angle),
  });

  const axes = scores.map((_, i) => {
    const angle = (2 * Math.PI * i) / n;
    return point(angle, r);
  });

  const dataPoints = scores.map((s, i) => {
    const angle = (2 * Math.PI * i) / n;
    return point(angle, r * (s.value / s.max));
  });

  const polygonPath = (pts: { x: number; y: number }[]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ' Z';

  // Background rings
  const rings = [0.25, 0.5, 0.75, 1].map(scale =>
    scores.map((_, i) => point((2 * Math.PI * i) / n, r * scale))
  );

  return (
    <svg viewBox="0 0 240 240" className="w-full max-w-[220px] mx-auto" aria-hidden="true">
      <style>{`@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>

      {/* Ring guides */}
      {rings.map((ring, ri) => (
        <polygon key={ri} points={ring.map(p => `${p.x},${p.y}`).join(' ')}
          fill="none" stroke="rgba(107,80,64,0.12)" strokeWidth="1" />
      ))}

      {/* Axis lines */}
      {axes.map((pt, i) => (
        <line key={i} x1={cx} y1={cy} x2={pt.x} y2={pt.y}
          stroke="rgba(107,80,64,0.15)" strokeWidth="1" />
      ))}

      {/* Data polygon */}
      <motion.path
        d={polygonPath(dataPoints)}
        fill="rgba(196,113,74,0.18)"
        stroke="#C4714A"
        strokeWidth="2"
        strokeLinejoin="round"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />

      {/* Data dots */}
      {dataPoints.map((pt, i) => (
        <motion.circle key={i} cx={pt.x} cy={pt.y} r="4"
          fill="#C4714A"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.6 + i * 0.08 }} />
      ))}

      {/* Labels */}
      {axes.map((pt, i) => {
        const angle = (2 * Math.PI * i) / n;
        const lx = cx + (r + 20) * Math.sin(angle);
        const ly = cy - (r + 20) * Math.cos(angle);
        return (
          <text key={i} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle"
            fontSize="10" fill="#6B5040" fontFamily="Georgia, serif">
            {scores[i].label}
          </text>
        );
      })}
    </svg>
  );
}

// ── Main component ─────────────────────────────────────────────────────────
export function QuizResults({ result, aiLoading, aiError, onRetake }: Props) {
  const meta = LEVEL_META[result.level];
  const scorePercent = Math.round((result.totalScore / 36) * 100);
  const ai = result.aiInsight;

  const radarScores = [
    { label: 'Mood',       value: result.depressionScore,  max: 9 },
    { label: 'Anxiety',    value: result.anxietyScore,      max: 9 },
    { label: 'Stress',     value: result.stressScore,       max: 9 },
    { label: 'Connection', value: result.connectionScore,   max: 9 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }} className="w-full max-w-2xl mx-auto"
    >
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>

      {/* ── Header ── */}
      <div className="text-center mb-10">
        <p className="text-xs tracking-[0.18em] uppercase mb-4" style={{ color: '#6B5040' }}>Your results</p>

        {/* AI headline or fallback level label */}
        <AnimatePresence mode="wait">
          {ai ? (
            <motion.h1 key="ai-headline"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-light mb-2"
              style={{ color: '#2A1A12', fontFamily: 'Georgia, serif' }}
            >
              {ai.headline}
            </motion.h1>
          ) : (
            <h1 key="fallback-headline" className="text-3xl md:text-4xl font-light mb-2"
              style={{ color: '#2A1A12', fontFamily: 'Georgia, serif' }}>
              {meta.label}
            </h1>
          )}
        </AnimatePresence>

        <p className="text-sm" style={{ color: '#6B5040' }}>This is a gentle self-check — not a diagnosis.</p>
      </div>

      {/* ── Score bar ── */}
      <div className={`rounded-2xl border px-6 py-5 mb-6 ${meta.bg}`}>
        <div className="flex justify-between items-center mb-3">
          <span className={`text-sm font-medium ${meta.color}`}>Overall wellbeing score</span>
          <span className={`text-sm font-semibold tabular-nums ${meta.color}`}>{result.totalScore} / 36</span>
        </div>
        <div className="h-2 w-full rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.6)' }}>
          <motion.div className={`h-full rounded-full ${meta.bar}`}
            initial={{ width: 0 }} animate={{ width: `${scorePercent}%` }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }} />
        </div>
      </div>

      {/* ── Radar chart + dimension cards ── */}
      <div className="grid md:grid-cols-2 gap-6 mb-8 items-center">
        <RadarChart scores={radarScores} />

        <div className="grid grid-cols-2 gap-3">
          {radarScores.map(d => (
            <div key={d.label} className="rounded-xl px-4 py-4"
              style={{ background: '#F7F0E3', border: '1px solid #EDE0C8' }}>
              <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#6B5040' }}>{d.label}</p>
              <p className="text-2xl font-light tabular-nums" style={{ color: '#2A1A12', fontFamily: 'Georgia, serif' }}>
                {d.value}<span className="text-xs ml-1" style={{ color: '#6B5040' }}>/ {d.max}</span>
              </p>
              {/* AI dimension insight below score */}
              {ai && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                  className="text-[11px] mt-2 leading-relaxed" style={{ color: '#8B6A52' }}>
                  {ai.dimensionInsights[d.label.toLowerCase() as keyof typeof ai.dimensionInsights]}
                </motion.p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── AI Narrative section ── */}
      <div className="mb-8 rounded-2xl px-6 py-6" style={{ background: '#F7F0E3', border: '1px solid #EDE0C8' }}>
        <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#6B5040' }}>What your answers reveal</p>

        <AnimatePresence mode="wait">
          {aiLoading && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="space-y-3">
              <Shimmer style={{ height: '14px', width: '100%' }} />
              <Shimmer style={{ height: '14px', width: '88%' }} />
              <Shimmer style={{ height: '14px', width: '94%' }} />
              <Shimmer style={{ height: '14px', width: '75%' }} />
              <p className="text-xs mt-3 italic" style={{ color: '#A08060' }}>Analysing your responses…</p>
            </motion.div>
          )}

          {!aiLoading && ai && (
            <motion.div key="ai-content" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}>
              <p className="leading-relaxed text-[15px]" style={{ color: '#4A2E20', fontFamily: 'Georgia, serif' }}>
                {ai.narrative}
              </p>
            </motion.div>
          )}

          {!aiLoading && aiError && !ai && (
            <motion.div key="fallback" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="leading-relaxed text-[15px] italic" style={{ color: '#6B5040' }}>
                {result.affirmation}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Strengths + Focus Areas (AI only) ── */}
      <AnimatePresence>
        {ai && (
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-4 mb-8"
          >
            {/* Strengths */}
            <div className="rounded-2xl px-5 py-5" style={{ background: 'rgba(138,158,128,0.08)', border: '1px solid rgba(138,158,128,0.2)' }}>
              <p className="text-xs uppercase tracking-widest mb-3" style={{ color: '#8A9E80' }}>Signs of resilience</p>
              <ul className="space-y-2">
                {ai.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#4A3728' }}>
                    <span style={{ color: '#8A9E80', marginTop: '2px' }}>◦</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Focus areas */}
            <div className="rounded-2xl px-5 py-5" style={{ background: 'rgba(196,113,74,0.06)', border: '1px solid rgba(196,113,74,0.18)' }}>
              <p className="text-xs uppercase tracking-widest mb-3" style={{ color: '#C4714A' }}>Gentle focus areas</p>
              <ul className="space-y-2">
                {ai.focusAreas.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#4A3728' }}>
                    <span style={{ color: '#C4714A', marginTop: '2px' }}>◦</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Affirmation ── */}
      <div className="pl-5 mb-8" style={{ borderLeft: '2px solid rgba(196,113,74,0.3)' }}>
        <AnimatePresence mode="wait">
          {ai ? (
            <motion.p key="ai-affirmation"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              className="leading-relaxed text-[15px] italic" style={{ color: '#6B5040', fontFamily: 'Georgia, serif' }}>
              {ai.affirmation}
            </motion.p>
          ) : (
            <p key="fallback-affirmation" className="leading-relaxed text-[15px] italic" style={{ color: '#6B5040' }}>
              {result.affirmation}
            </p>
          )}
        </AnimatePresence>
      </div>

      {/* ── Specialties ── */}
      <div className="mb-8">
        <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#6B5040' }}>Areas where support could help</p>
        <div className="flex flex-col gap-3">
          {result.specialties.map(sp => (
            <Link key={sp.slug + sp.label} href={`/specialties/${sp.slug}`}
              className="flex items-start justify-between rounded-2xl border px-5 py-4 transition-all duration-200"
              style={{
                background:  sp.relevance === 'primary' ? 'rgba(196,113,74,0.05)' : '#FDFAF5',
                borderColor: sp.relevance === 'primary' ? 'rgba(196,113,74,0.3)'  : '#EDE0C8',
              }}>
              <div>
                <p className="text-sm font-medium mb-0.5" style={{ color: '#2A1A12' }}>{sp.label}</p>
                <p className="text-xs" style={{ color: '#6B5040' }}>{sp.tagline}</p>
              </div>
              {sp.relevance === 'primary' && (
                <span className="text-[10px] uppercase tracking-widest rounded-full px-2.5 py-1 mt-0.5 ml-3 whitespace-nowrap"
                  style={{ background: '#3E2723', color: '#FDF8F0' }}>Best match</span>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* ── Next step CTA ── */}
      <div className="rounded-2xl px-6 py-6 mb-6" style={{ background: '#3E2723' }}>
        <p className="text-xs tracking-widest uppercase mb-2" style={{ color: 'rgba(201,184,159,0.6)' }}>What next?</p>
        <AnimatePresence mode="wait">
          {ai ? (
            <motion.p key="ai-next" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
              className="text-sm leading-relaxed mb-5" style={{ color: '#C9B89F', fontFamily: 'Georgia, serif' }}>
              {ai.nextStep}
            </motion.p>
          ) : (
            <p key="fallback-next" className="text-sm leading-relaxed mb-5" style={{ color: '#C9B89F' }}>
              {result.nextStep}
            </p>
          )}
        </AnimatePresence>
        <Link href="/intake"
          className="inline-block text-sm font-medium px-6 py-3 rounded-full transition-colors"
          style={{ background: '#FDF8F0', color: '#2A1A12' }}>
          Book a free consultation
        </Link>
      </div>

      {/* ── Footer ── */}
      <div className="text-center">
        {result.savedId && (
          <p className="text-[10px] mb-3 tabular-nums" style={{ color: 'rgba(107,80,64,0.35)' }}>
            Result saved · {result.savedId.slice(0, 8)}
          </p>
        )}
        <p className="text-xs mb-4 leading-relaxed max-w-md mx-auto" style={{ color: '#6B5040' }}>
          This tool is for reflection only and does not constitute a clinical diagnosis.
        </p>
        <button onClick={onRetake}
          className="text-xs underline underline-offset-2"
          style={{ color: '#6B5040', background: 'none', border: 'none', cursor: 'pointer' }}>
          Retake the quiz
        </button>
      </div>
    </motion.div>
  );
}