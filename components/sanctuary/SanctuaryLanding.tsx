/* components/sanctuary/SanctuaryLanding.tsx */
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface Props { onEnter: () => void; }

const principles = [
  { icon: '🤍', text: 'No names, no profiles, no history' },
  { icon: '🔇', text: 'Listeners react with compassion — no advice, no fixing' },
  { icon: '⏳', text: '15 minutes together, then the room dissolves' },
  { icon: '🌿', text: 'No transcripts. Nothing is saved. Ever.' },
];

export default function SanctuaryLanding({ onEnter }: Props) {
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEnter = async () => {
    if (!agreed) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    onEnter();
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden"
      style={{ background: '#1C1208' }}>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(196,113,74,0.08), transparent)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(138,158,128,0.07), transparent)', filter: 'blur(70px)' }} />
      </div>

      <div className="relative z-10 max-w-lg w-full text-center">

        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-6xl mb-8 select-none"
          style={{ filter: 'drop-shadow(0 0 24px rgba(196,113,74,0.3))' }}>
          🕯️
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xs font-body font-medium tracking-[0.22em] uppercase mb-4"
          style={{ color: '#E8A882' }}>
          The Sanctuary Space
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="font-display text-4xl md:text-5xl font-light leading-tight mb-4"
          style={{ color: '#FDF8F0' }}>
          A room where you are{' '}
          <em className="italic" style={{ color: '#E8A882' }}>simply held.</em>
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="font-body text-sm leading-relaxed mb-10"
          style={{ color: '#A08060' }}>
          Step into an anonymous listening room with 3–5 strangers.
          Share what's on your heart — or simply witness someone else being heard.
          No judgment. No advice. Just presence.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 gap-3 mb-10 text-left">
          {principles.map((p, i) => (
            <div key={i} className="rounded-2xl p-4 flex items-start gap-3"
              style={{ background: 'rgba(253,250,245,0.04)', border: '1px solid rgba(232,168,130,0.1)' }}>
              <span className="text-xl flex-shrink-0">{p.icon}</span>
              <p className="font-body text-xs leading-relaxed" style={{ color: '#C9B89F' }}>{p.text}</p>
            </div>
          ))}
        </motion.div>

        {/* Consent */}
        <motion.label initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="flex items-start gap-3 mb-8 cursor-pointer text-left">
          <div className="relative mt-0.5 flex-shrink-0">
            <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="sr-only" />
            <div onClick={() => setAgreed(v => !v)}
              className="w-5 h-5 rounded flex items-center justify-center transition-all duration-200"
              style={{
                background: agreed ? '#C4714A' : 'transparent',
                border: `1.5px solid ${agreed ? '#C4714A' : 'rgba(232,168,130,0.3)'}`,
                cursor: 'pointer',
              }}>
              {agreed && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
          </div>
          <span className="font-body text-xs leading-relaxed" style={{ color: '#A08060' }}>
            I understand this is a peer listening space, not therapy. I will be compassionate
            and will not share harmful or abusive content. I accept that the session ends
            automatically and nothing is saved.
          </span>
        </motion.label>

        <motion.button initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          onClick={handleEnter} disabled={!agreed || loading}
          className="w-full py-4 rounded-2xl font-body font-medium text-base transition-all duration-300"
          style={{
            background: agreed ? '#C4714A' : 'rgba(196,113,74,0.15)',
            color: agreed ? '#FDF8F0' : '#6B5040',
            border: `1px solid ${agreed ? '#C4714A' : 'rgba(196,113,74,0.15)'}`,
            cursor: agreed ? 'pointer' : 'default',
          }}>
          {loading ? 'Finding your room…' : 'Enter the Sanctuary →'}
        </motion.button>

        <p className="mt-5 font-body text-xs" style={{ color: '#5C3D2E' }}>
          If you are in crisis, please call{' '}
          <a href="tel:988" style={{ color: '#E8A882' }}>988</a> or visit your nearest emergency service.
        </p>
      </div>
    </section>
  );
}