/* components/breathing/BreathingTool.tsx */
'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const T = {
  terracotta: '#C4714A', terracottaLt: '#E8A882',
  brown800: '#3E2723', beige50: '#FDFAF5', beige100: '#F7F0E3',
  beige200: '#EDE0C8', beige300: '#DFC9A5', sage: '#8A9E80',
  textDark: '#2A1A12', textSoft: '#6B5040', warmGold: '#C9943A',
};

interface Phase { label: string; instruction: string; dur: number; scaleTarget: number; }
interface Pattern { id: string; name: string; shortName: string; desc: string; benefit: string; phases: Phase[]; }

const PATTERNS: Pattern[] = [
  { id: 'box', name: 'Box Breathing', shortName: 'Box',
    desc: 'Equal phases create perfect symmetry for the nervous system.',
    benefit: 'Reduces stress · Improves focus · Used by Navy SEALs',
    phases: [
      { label: 'Inhale', instruction: 'breathe in slowly', dur: 4, scaleTarget: 1.3 },
      { label: 'Hold', instruction: 'hold gently', dur: 4, scaleTarget: 1.3 },
      { label: 'Exhale', instruction: 'release slowly', dur: 4, scaleTarget: 1.0 },
      { label: 'Hold', instruction: 'rest here', dur: 4, scaleTarget: 1.0 },
    ]},
  { id: '478', name: '4-7-8 Breathing', shortName: '4·7·8',
    desc: 'Extended exhale activates the parasympathetic nervous system deeply.',
    benefit: 'Calms anxiety · Aids sleep · Dr. Andrew Weil method',
    phases: [
      { label: 'Inhale', instruction: 'breathe in through your nose', dur: 4, scaleTarget: 1.3 },
      { label: 'Hold', instruction: 'hold the breath gently', dur: 7, scaleTarget: 1.3 },
      { label: 'Exhale', instruction: 'release through your mouth', dur: 8, scaleTarget: 1.0 },
    ]},
  { id: 'coherent', name: 'Coherent Breathing', shortName: 'Coherent',
    desc: '5 breaths per minute aligns heart rate variability for deep calm.',
    benefit: 'Meditative state · Heart coherence · Gentle & restorative',
    phases: [
      { label: 'Inhale', instruction: 'breathe in slowly and evenly', dur: 6, scaleTarget: 1.3 },
      { label: 'Exhale', instruction: 'release slowly and fully', dur: 6, scaleTarget: 1.0 },
    ]},
];

function ProgressRing({ progress, size = 280 }: { progress: number; size?: number }) {
  const radius = (size / 2) - 8;
  const circumference = 2 * Math.PI * radius;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
      className="absolute inset-0 -rotate-90" style={{ pointerEvents: 'none' }}>
      <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={T.beige200} strokeWidth="2.5" />
      <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={T.terracotta} strokeWidth="2.5"
        strokeLinecap="round" strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
        style={{ transition: 'stroke-dashoffset 1s linear' }} />
    </svg>
  );
}

interface BreathingToolProps { compact?: boolean; onClose?: () => void; }

export default function BreathingTool({ compact = false, onClose }: BreathingToolProps) {
  const [patternIdx, setPatternIdx] = useState(0);
  const [isPlaying, setIsPlaying]   = useState(false);
  const [phaseIdx, setPhaseIdx]     = useState(0);
  const [countdown, setCountdown]   = useState(0);
  const [cycleCount, setCycleCount] = useState(0);
  const [progress, setProgress]     = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const timerRef      = useRef<NodeJS.Timeout | null>(null);
  const phaseIdxRef   = useRef(0);
  const countdownRef  = useRef(0);
  const cycleRef      = useRef(0);
  const patternIdxRef = useRef(0);

  useEffect(() => { patternIdxRef.current = patternIdx; }, [patternIdx]);
  useEffect(() => { phaseIdxRef.current = phaseIdx; }, [phaseIdx]);

  const computeProgress = useCallback((pIdx: number, remaining: number) => {
    const p = PATTERNS[patternIdxRef.current];
    const total = p.phases.reduce((s, ph) => s + ph.dur, 0);
    const elapsed = p.phases.slice(0, pIdx).reduce((s, ph) => s + ph.dur, 0)
      + (p.phases[pIdx].dur - remaining);
    return elapsed / total;
  }, []);

  const tick = useCallback(() => {
    const current = countdownRef.current - 1;
    countdownRef.current = current;
    const p = PATTERNS[patternIdxRef.current];
    const pIdx = phaseIdxRef.current;
    setCountdown(current);
    setProgress(computeProgress(pIdx, current));
    if (current <= 0) {
      const nextPIdx = (pIdx + 1) % p.phases.length;
      if (nextPIdx === 0) { cycleRef.current += 1; setCycleCount(cycleRef.current); }
      phaseIdxRef.current = nextPIdx;
      setPhaseIdx(nextPIdx);
      countdownRef.current = p.phases[nextPIdx].dur;
      setCountdown(p.phases[nextPIdx].dur);
    }
    timerRef.current = setTimeout(tick, 1000);
  }, [computeProgress]);

  const play = useCallback(() => {
    if (!hasStarted) {
      const p = PATTERNS[patternIdxRef.current];
      phaseIdxRef.current = 0; setPhaseIdx(0);
      countdownRef.current = p.phases[0].dur; setCountdown(p.phases[0].dur);
      setHasStarted(true);
    }
    setIsPlaying(true);
    timerRef.current = setTimeout(tick, 1000);
  }, [hasStarted, tick]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const reset = useCallback(() => {
    pause();
    phaseIdxRef.current = 0; countdownRef.current = 0; cycleRef.current = 0;
    setPhaseIdx(0); setCountdown(0); setCycleCount(0); setProgress(0); setHasStarted(false);
  }, [pause]);

  const handlePatternChange = useCallback((idx: number) => {
    reset(); setPatternIdx(idx); patternIdxRef.current = idx;
  }, [reset]);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const pattern = PATTERNS[patternIdx];
  const currentPhase = pattern.phases[phaseIdx];
  const isInhale = currentPhase?.label === 'Inhale';
  const isExhale = currentPhase?.label === 'Exhale';
  const circleScale = hasStarted && isPlaying ? (isInhale ? 1.3 : isExhale ? 1.0 : currentPhase.scaleTarget) : 1.0;
  const phaseDuration = currentPhase?.dur ?? 4;

  return (
    <div className={`relative flex flex-col items-center ${compact ? 'py-6 px-4' : 'min-h-screen py-16 px-4'} overflow-hidden`}
      style={{ background: `linear-gradient(180deg, ${T.beige50} 0%, ${T.beige100} 50%, ${T.beige50} 100%)` }}>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(196,113,74,0.12), transparent)' }} />
        <div className="absolute -bottom-10 -right-10 w-60 h-60 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(138,158,128,0.1), transparent)' }} />
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        {/* Header */}
        <div className="text-center mb-8 relative">
          {onClose && (
            <button onClick={onClose} className="absolute top-0 right-0 w-8 h-8 flex items-center justify-center rounded-full"
              style={{ color: T.textSoft, background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '20px' }}>×</button>
          )}
          <p className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: T.terracotta }}>Breathe with me</p>
          <h1 className="font-display text-3xl font-light" style={{ color: T.textDark }}>
            Find your <em className="italic" style={{ color: T.terracotta }}>stillness</em>
          </h1>
        </div>

        {/* Pattern selector */}
        <div className="flex gap-2 mb-8">
          {PATTERNS.map((p, i) => (
            <button key={p.id} onClick={() => handlePatternChange(i)}
              className="px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-200"
              style={{
                background: i === patternIdx ? T.terracotta : 'transparent',
                color: i === patternIdx ? '#fff' : T.textSoft,
                borderColor: i === patternIdx ? T.terracotta : T.beige200,
                cursor: 'pointer',
              }}>
              {p.shortName}
            </button>
          ))}
        </div>

        {/* Circle */}
        <div className="relative w-[280px] h-[280px] flex items-center justify-center mb-6">
          <ProgressRing progress={progress} size={280} />
          {isPlaying && (
            <div className="absolute inset-0 rounded-full border animate-ping"
              style={{ borderColor: `${T.terracotta}33`, animationDuration: '3s' }} />
          )}
          <motion.div animate={{ scale: circleScale }}
            transition={{ duration: phaseDuration, ease: [0.45, 0.05, 0.55, 0.95] }}
            className="relative w-40 h-40 rounded-full flex flex-col items-center justify-center"
            style={{
              background: `radial-gradient(circle at 38% 38%, ${T.terracottaLt} 0%, ${T.terracotta} 55%, ${T.brown800} 100%)`,
              boxShadow: isPlaying ? `0 0 40px rgba(196,113,74,0.35), 0 0 80px rgba(196,113,74,0.1)` : `0 4px 24px rgba(196,113,74,0.2)`,
            }}>
            <AnimatePresence mode="wait">
              <motion.div key={`${phaseIdx}-${hasStarted}`}
                initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.35 }}
                className="text-center px-4">
                {hasStarted ? (
                  <>
                    <p className="text-white/90 text-base font-light mb-1 italic"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '17px' }}>
                      {currentPhase?.label}
                    </p>
                    <p className="text-white text-3xl font-light leading-none">{countdown}</p>
                  </>
                ) : (
                  <p className="text-white/80 text-sm font-light text-center leading-snug px-2 italic"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    tap to begin
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Phase dots */}
        <div className="flex gap-6 mb-6 items-center">
          {pattern.phases.map((ph, i) => (
            <div key={i} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${i === phaseIdx && hasStarted ? 'opacity-100' : 'opacity-35'}`}>
              <div className="rounded-full transition-all duration-300"
                style={{ width: i === phaseIdx && hasStarted ? '10px' : '6px', height: '6px',
                  background: i === phaseIdx && hasStarted ? T.terracotta : T.beige200 }} />
              <span className="text-[10px] uppercase tracking-wider" style={{ color: T.textSoft }}>{ph.label}</span>
            </div>
          ))}
        </div>

        {/* Instruction */}
        <AnimatePresence mode="wait">
          <motion.p key={`${phaseIdx}-${hasStarted}`}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="text-sm italic mb-6 h-5 text-center"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", color: T.textSoft }}>
            {hasStarted ? currentPhase?.instruction : ''}
          </motion.p>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center gap-4 mb-4">
          <button onClick={reset} className="w-10 h-10 rounded-full border flex items-center justify-center"
            style={{ borderColor: T.beige200, color: T.textSoft, background: 'transparent', cursor: 'pointer' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>
            </svg>
          </button>

          <button onClick={isPlaying ? pause : play}
            className="w-14 h-14 rounded-full flex items-center justify-center text-white transition-all hover:scale-105 active:scale-95"
            style={{
              background: `linear-gradient(135deg, ${T.terracottaLt} 0%, ${T.terracotta} 50%, ${T.brown800} 100%)`,
              boxShadow: `0 4px 20px rgba(196,113,74,0.4)`, border: 'none', cursor: 'pointer',
            }}>
            {isPlaying ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginLeft: '2px' }}>
                <polygon points="5,3 19,12 5,21"/>
              </svg>
            )}
          </button>

          <div className="w-10 h-10 flex items-center justify-center">
            {cycleCount > 0 && (
              <span className="flex flex-col items-center text-xs">
                <span className="font-medium text-sm" style={{ color: T.terracotta }}>{cycleCount}</span>
                <span style={{ fontSize: '9px', color: T.textSoft }}>cycles</span>
              </span>
            )}
          </div>
        </div>

        {/* Pattern info */}
        <motion.div key={patternIdx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className="w-full rounded-2xl border p-4 text-center"
          style={{ background: T.beige50, border: `1px solid ${T.beige200}` }}>
          <h3 className="text-base font-light mb-1"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", color: T.textDark }}>
            {pattern.name}
          </h3>
          <p className="text-xs mb-3 leading-relaxed" style={{ color: T.textSoft }}>{pattern.desc}</p>
          <div className="flex flex-wrap justify-center gap-1.5 mb-2">
            {pattern.phases.map((ph, i) => (
              <span key={i} className="text-xs px-3 py-0.5 rounded-full"
                style={{ background: T.beige200, color: T.brown800 }}>
                {ph.label} {ph.dur}s
              </span>
            ))}
          </div>
          <p className="text-[11px]" style={{ color: T.terracotta }}>{pattern.benefit}</p>
        </motion.div>
      </div>
    </div>
  );
}