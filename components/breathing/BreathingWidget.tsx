/* components/breathing/BreathingWidget.tsx
 * Section 3 on homepage — improved UI.
 * Animated breathing preview orb + pattern pills + modal trigger.
 */
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BreathingModal from './BreathingModal';

const PATTERNS = [
  { id: 'box',      label: 'Box',      timing: '4-4-4-4', benefit: 'Focus & calm' },
  { id: '478',      label: '4 · 7 · 8', timing: '4-7-8',  benefit: 'Sleep & anxiety' },
  { id: 'coherent', label: 'Coherent', timing: '6-6',     benefit: 'Deep rest' },
];

export default function BreathingWidget() {
  const [active, setActive] = useState(0);
  const [phase, setPhase]   = useState<'in' | 'hold' | 'out'>('in');

  /* Animate the preview orb through inhale → hold → exhale */
  useEffect(() => {
    const seq: ['in', 'hold', 'out', 'hold'] = ['in', 'hold', 'out', 'hold'];
    const durations = [1800, 900, 1800, 900];
    let step = 0;
    const run = () => {
      setPhase(seq[step % seq.length] as 'in' | 'hold' | 'out');
      step++;
    };
    run();
    let elapsed = 0;
    let idx = 0;
    const interval = setInterval(() => {
      elapsed += 100;
      if (elapsed >= durations[idx % durations.length]) {
        elapsed = 0;
        idx++;
        run();
      }
    }, 100);
    return () => clearInterval(interval);
  }, [active]);

  const scaleTarget = phase === 'in' ? 1.25 : phase === 'out' ? 0.85 : 1.05;
  const phaseLabel  = phase === 'in' ? 'inhale' : phase === 'out' ? 'exhale' : 'hold';

  return (
    <section className="relative py-24 overflow-hidden" style={{ background: '#F7F0E3' }}>
      {/* Bg orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle,rgba(196,113,74,0.09),transparent)' }} />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle,rgba(138,158,128,0.09),transparent)' }} />
      </div>

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="rounded-3xl overflow-hidden"
          style={{ background: '#FDFAF5', border: '1px solid #EDE0C8',
                   boxShadow: '0 12px 48px rgba(196,113,74,0.08)' }}>
          <div className="grid md:grid-cols-2">

            {/* Left — animated preview */}
            <div className="flex flex-col items-center justify-center p-10 md:p-12 relative overflow-hidden"
              style={{ background: 'linear-gradient(145deg,#3E2723,#2A1A12)', minHeight: '360px' }}>

              {/* Orb rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {[200, 240, 280].map((size, i) => (
                  <motion.div key={i}
                    className="absolute rounded-full border"
                    style={{ width: size, height: size, borderColor: `rgba(232,168,130,${0.06 - i * 0.018})` }}
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.6, ease: 'easeInOut' }} />
                ))}
              </div>

              {/* Main animated orb */}
              <motion.div
                animate={{ scale: scaleTarget }}
                transition={{ duration: phase === 'in' ? 1.8 : phase === 'out' ? 1.8 : 0.9, ease: 'easeInOut' }}
                className="relative w-28 h-28 rounded-full flex flex-col items-center justify-center z-10"
                style={{
                  background: 'radial-gradient(circle at 35% 35%, #E8A882 0%, #C4714A 50%, #3E2723 100%)',
                  boxShadow: '0 0 40px rgba(196,113,74,0.3), 0 0 80px rgba(196,113,74,0.1)',
                }}>
                <AnimatePresence mode="wait">
                  <motion.span key={phaseLabel}
                    initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.35 }}
                    className="font-display italic text-sm font-light"
                    style={{ color: 'rgba(253,248,240,0.9)' }}>
                    {phaseLabel}
                  </motion.span>
                </AnimatePresence>
              </motion.div>

              <p className="mt-6 font-body text-xs tracking-widest uppercase z-10"
                style={{ color: 'rgba(232,168,130,0.5)' }}>
                live preview
              </p>
            </div>

            {/* Right — text + controls */}
            <div className="flex flex-col justify-center p-10 md:p-12">
              <p className="text-xs font-body font-medium tracking-[0.2em] uppercase mb-3"
                style={{ color: 'rgba(196,113,74,0.7)' }}>
                A moment for you
              </p>

              <h2 className="font-display text-3xl md:text-4xl font-light mb-4"
                style={{ color: '#2A1A12' }}>
                Take a{' '}
                <em className="italic" style={{ color: '#C4714A' }}>breath</em>
              </h2>

              <p className="font-body text-sm leading-relaxed mb-7" style={{ color: '#6B5040' }}>
                Anxiety lives in the body. A few conscious breaths can reset your nervous
                system — try a guided exercise right now, no account needed.
              </p>

              {/* Pattern selector */}
              <div className="flex flex-wrap gap-2 mb-7">
                {PATTERNS.map((p, i) => (
                  <button key={p.id} onClick={() => setActive(i)}
                    className="px-3 py-1.5 rounded-full font-body text-xs font-medium transition-all duration-200 border"
                    style={{
                      background: active === i ? '#C4714A' : 'transparent',
                      borderColor: active === i ? '#C4714A' : '#DFC9A5',
                      color: active === i ? '#fff' : '#6B5040',
                    }}>
                    {p.label}
                    <span className="ml-1.5 opacity-60">{p.timing}</span>
                  </button>
                ))}
              </div>

              {/* Benefit line */}
              <AnimatePresence mode="wait">
                <motion.p key={active}
                  initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
                  className="font-body text-xs mb-6"
                  style={{ color: '#C4714A' }}>
                  ✦ {PATTERNS[active].benefit}
                </motion.p>
              </AnimatePresence>

              <BreathingModal
                trigger={
                  <button className="btn-primary animate-breathe w-full justify-center">
                    <span>Start guided breathing</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                }
              />

              <p className="text-xs mt-4 font-body text-center" style={{ color: '#6B5040' }}>
                Free · No sign-up · Works on mobile
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}