/* components/mindful/MindfulGames.tsx
 * Floating button that opens a modal with 3 mindfulness mini-games:
 *   1. Focus Dot  — follow a moving dot, breathe
 *   2. Gratitude Jar — collect tiny joys
 *   3. Calm Clouds  — write a worry, watch it drift away
 */
'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const T = {
  terracotta: '#C4714A', terracottaLt: '#E8A882', brown800: '#3E2723', brown900: '#2A1A12',
  beige50: '#FDFAF5', beige100: '#F7F0E3', beige200: '#EDE0C8', beige300: '#DFC9A5',
  sage: '#8A9E80', textDark: '#2A1A12', textSoft: '#6B5040', warmGold: '#C9943A',
};

/* ── Game 1: Focus Dot ─────────────────────────────────────────────────────── */
function FocusDotGame() {
  const [pos, setPos]       = useState({ x: 50, y: 50 });
  const [active, setActive] = useState(false);
  const [score, setScore]   = useState(0);
  const [hint, setHint]     = useState('Follow the dot with your eyes. Breathe slowly.');
  const animRef  = useRef<NodeJS.Timeout | null>(null);
  const scoreRef = useRef<NodeJS.Timeout | null>(null);

  const hints = ['Follow the dot. Breathe in as it rises.', 'Let your eyes be soft. No tension.', 'Breathe out as it drifts down.', 'Feel your shoulders drop.', 'You are here. Just here.', 'Notice the quiet in your body.'];

  const moveTarget = useCallback(() => {
    const m = 15;
    setPos({ x: m + Math.random() * (100 - 2 * m), y: m + Math.random() * (100 - 2 * m) });
    animRef.current = setTimeout(moveTarget, 2800 + Math.random() * 1400);
  }, []);

  useEffect(() => {
    if (!active) return;
    moveTarget();
    let idx = 0;
    scoreRef.current = setInterval(() => {
      setScore(s => s + 1);
      idx = (idx + 1) % hints.length;
      setHint(hints[idx]);
    }, 5000);
    return () => { if (animRef.current) clearTimeout(animRef.current); if (scoreRef.current) clearInterval(scoreRef.current); };
  }, [active, moveTarget]);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-xs text-center font-body italic" style={{ color: T.textSoft }}>{hint}</p>
      <div className="relative w-full rounded-2xl overflow-hidden" style={{ height: '220px', background: T.beige100, border: `1px solid ${T.beige200}` }}>
        {active ? (
          <motion.div animate={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            transition={{ duration: 2.5, ease: 'easeInOut' }}
            className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2" style={{ position: 'absolute' }}>
            <div className="absolute inset-0 rounded-full opacity-30 animate-ping" style={{ background: T.terracotta, animationDuration: '2s' }} />
            <div className="absolute inset-2 rounded-full" style={{ background: `radial-gradient(circle at 35% 35%, ${T.terracottaLt}, ${T.terracotta})` }} />
          </motion.div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-sm font-body" style={{ color: T.textSoft }}>Press start to begin</p>
          </div>
        )}
        {active && (
          <div className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-body" style={{ background: T.beige200, color: T.textSoft }}>
            {score * 5}s of calm
          </div>
        )}
      </div>
      <button onClick={() => { setActive(a => !a); if (active) setScore(0); setHint('Follow the dot with your eyes. Breathe slowly.'); }}
        className="btn-primary text-sm" style={{ fontSize: '14px', padding: '10px 24px' }}>
        <span>{active ? 'Stop' : 'Start'}</span>
      </button>
    </div>
  );
}

/* ── Game 2: Gratitude Jar ─────────────────────────────────────────────────── */
function GratitudeJarGame() {
  const [input, setInput] = useState('');
  const [items, setItems] = useState<{ id: number; text: string; x: number; color: string }[]>([]);
  const [hint, setHint]   = useState('a warm cup of tea…');
  const nextId = useRef(0);
  const hints = ['a warm cup of tea…', 'someone who made you smile…', 'a small win today…', 'something beautiful you noticed…', 'a moment of quiet…', 'your own resilience…'];

  useEffect(() => {
    let h = 0;
    const t = setInterval(() => { h = (h + 1) % hints.length; setHint(hints[h]); }, 3500);
    return () => clearInterval(t);
  }, []);

  const addItem = () => {
    if (!input.trim()) return;
    const colors = [T.terracotta, T.sage, T.warmGold, '#D4907A', '#8A9E80'];
    setItems(prev => [...prev.slice(-6), { id: nextId.current++, text: input.trim(), x: 15 + Math.random() * 70, color: colors[nextId.current % colors.length] }]);
    setInput('');
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-xs text-center font-body italic" style={{ color: T.textSoft }}>Name one thing you're grateful for right now.</p>
      <div className="relative w-48 mx-auto" style={{ height: '180px' }}>
        <svg viewBox="0 0 120 160" className="absolute inset-0 w-full h-full">
          <path d="M20 40 Q18 150 20 155 Q60 162 100 155 Q102 150 100 40 Z" fill={T.beige50} stroke={T.beige300} strokeWidth="1.5" />
          <rect x="32" y="28" width="56" height="16" rx="4" fill={T.beige100} stroke={T.beige300} strokeWidth="1.5" />
          <rect x="28" y="20" width="64" height="12" rx="3" fill={T.beige200} stroke={T.beige300} strokeWidth="1.5" />
          <path d="M28 50 Q26 100 28 130" stroke="rgba(255,255,255,0.4)" strokeWidth="3" fill="none" strokeLinecap="round"/>
        </svg>
        <div className="absolute" style={{ top: '45px', left: '16px', right: '16px', bottom: '10px', overflow: 'hidden' }}>
          <AnimatePresence>
            {items.map((item, idx) => (
              <motion.div key={item.id}
                initial={{ opacity: 0, y: 40, scale: 0.7 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="absolute text-[9px] font-body px-1.5 py-0.5 rounded-full whitespace-nowrap"
                style={{ left: `${item.x}%`, bottom: `${10 + idx * 18}%`, transform: 'translateX(-50%)', background: item.color + '33', color: item.color, border: `1px solid ${item.color}44`, maxWidth: '90px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {item.text}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      <div className="flex w-full gap-2">
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && addItem()}
          placeholder={hint} maxLength={32}
          className="flex-1 px-3 py-2 text-sm rounded-xl border font-body outline-none"
          style={{ background: T.beige50, borderColor: T.beige200, color: T.textDark, fontSize: '13px' }} />
        <button onClick={addItem} className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
          <span>Add</span>
        </button>
      </div>
      {items.length > 0 && <p className="text-xs font-body" style={{ color: T.textSoft }}>{items.length} {items.length === 1 ? 'gratitude' : 'gratitudes'} in your jar ✦</p>}
    </div>
  );
}

/* ── Game 3: Calm Clouds ───────────────────────────────────────────────────── */
function CalmCloudsGame() {
  const [input, setInput] = useState('');
  const [clouds, setClouds] = useState<{ id: number; text: string }[]>([]);
  const nextId = useRef(0);

  const release = () => {
    if (!input.trim()) return;
    const id = nextId.current++;
    setClouds(prev => [...prev, { id, text: input.trim() }]);
    setInput('');
    setTimeout(() => setClouds(prev => prev.filter(c => c.id !== id)), 4500);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-xs text-center font-body italic" style={{ color: T.textSoft }}>Write a worry. Let it go. Watch it drift away.</p>
      <div className="relative w-full rounded-2xl overflow-hidden" style={{ height: '180px', background: `linear-gradient(180deg, ${T.beige100}, ${T.beige50})`, border: `1px solid ${T.beige200}` }}>
        <AnimatePresence>
          {clouds.map((cloud, i) => (
            <motion.div key={cloud.id}
              initial={{ opacity: 0, x: '10%', y: '60%', scale: 0.8 }}
              animate={{ opacity: [0, 1, 1, 0], x: '80%', y: `${10 + (i % 3) * 25}%`, scale: [0.8, 1, 1, 0.5] }}
              transition={{ duration: 4.5, ease: 'easeInOut' }}
              className="absolute flex items-center justify-center px-4 py-2 rounded-full text-xs font-body"
              style={{ background: 'rgba(253,250,245,0.9)', border: `1px solid ${T.beige200}`, color: T.textSoft, whiteSpace: 'nowrap', maxWidth: '60%', overflow: 'hidden', textOverflow: 'ellipsis', boxShadow: '0 2px 12px rgba(196,113,74,0.08)' }}>
              {cloud.text}
            </motion.div>
          ))}
        </AnimatePresence>
        {clouds.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <p className="text-sm font-body" style={{ color: T.textSoft, opacity: 0.6 }}>Your sky is clear ✦</p>
          </div>
        )}
      </div>
      <div className="flex w-full gap-2">
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && release()}
          placeholder="Type a worry to release…" maxLength={40}
          className="flex-1 px-3 py-2 text-sm rounded-xl border font-body outline-none"
          style={{ background: T.beige50, borderColor: T.beige200, color: T.textDark, fontSize: '13px' }} />
        <button onClick={release}
          className="px-4 py-2 rounded-full font-body text-sm font-medium transition-all"
          style={{ background: T.beige200, color: T.brown800, border: `1.5px solid ${T.beige200}`, cursor: 'pointer' }}>
          Release
        </button>
      </div>
    </div>
  );
}

/* ── Main MindfulGames modal ───────────────────────────────────────────────── */
const GAMES = [
  { id: 'focus',     label: 'Focus Dot',     icon: '◉', desc: 'Follow & breathe',   Component: FocusDotGame },
  { id: 'gratitude', label: 'Gratitude Jar', icon: '✦', desc: 'Collect tiny joys',  Component: GratitudeJarGame },
  { id: 'clouds',    label: 'Calm Clouds',   icon: '◌', desc: 'Release a worry',    Component: CalmCloudsGame },
];

export default function MindfulGames() {
  const [isOpen, setIsOpen]       = useState(false);
  const [activeGame, setActiveGame] = useState(0);

  return (
    <>
      {/* Floating trigger */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.4, type: 'spring' }}
        whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)} title="Mindful Games"
        className="fixed z-50 flex items-center justify-center rounded-full shadow-lg"
        style={{ bottom: '68px', right: '16px', width: '52px', height: '52px', background: T.beige100, border: `1.5px solid ${T.beige200}`, color: T.terracotta, fontSize: '20px', cursor: 'pointer' }}>
        ✦
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50"
              style={{ background: 'rgba(42,26,18,0.35)', backdropFilter: 'blur(4px)' }}
              onClick={() => setIsOpen(false)} />

            <motion.div key="modal"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={e => e.stopPropagation()}
              className="fixed z-50 rounded-t-3xl md:rounded-3xl overflow-hidden"
              style={{ bottom: 0, left: 0, right: 0, maxHeight: '85vh', background: T.beige50, boxShadow: '0 -8px 40px rgba(42,26,18,0.2)' }}>

              <div className="flex justify-center pt-3 pb-2">
                <div className="w-10 h-1 rounded-full" style={{ background: T.beige200 }} />
              </div>

              <div className="flex items-center justify-between px-6 pb-4" style={{ borderBottom: `1px solid ${T.beige200}` }}>
                <div>
                  <p className="text-xs tracking-widest uppercase font-body font-medium" style={{ color: T.terracotta }}>Mindful moments</p>
                  <h2 className="font-display text-2xl font-light" style={{ color: T.textDark }}>Games for calm</h2>
                </div>
                <button onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: T.beige200, color: T.textSoft, fontSize: '18px', border: 'none', cursor: 'pointer' }}>
                  ×
                </button>
              </div>

              <div className="flex gap-2 px-6 pt-4 pb-2 overflow-x-auto">
                {GAMES.map((g, i) => (
                  <button key={g.id} onClick={() => setActiveGame(i)}
                    className="flex-shrink-0 flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all border font-body"
                    style={{ background: activeGame === i ? T.terracotta : T.beige100, borderColor: activeGame === i ? T.terracotta : T.beige200, color: activeGame === i ? '#fff' : T.textSoft, cursor: 'pointer' }}>
                    <span style={{ fontSize: '18px' }}>{g.icon}</span>
                    <span style={{ fontSize: '11px', fontWeight: 500 }}>{g.label}</span>
                    <span style={{ fontSize: '10px', opacity: 0.8 }}>{g.desc}</span>
                  </button>
                ))}
              </div>

              <div className="px-6 py-4 overflow-y-auto" style={{ maxHeight: '50vh' }}>
                <AnimatePresence mode="wait">
                  <motion.div key={activeGame}
                    initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }}>
                    {(() => { const { Component } = GAMES[activeGame]; return <Component />; })()}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="px-6 py-3 text-center" style={{ borderTop: `1px solid ${T.beige200}` }}>
                <p className="text-xs font-body" style={{ color: T.textSoft }}>
                  These are mindfulness tools, not medical treatment. For support, speak with a therapist.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}