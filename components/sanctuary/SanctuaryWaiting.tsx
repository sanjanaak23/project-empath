/* components/sanctuary/SanctuaryWaiting.tsx */
'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface Props {
  alias: string;
  onRoomReady: (roomId: string) => void;
}

type Status = 'joining' | 'error';

export default function SanctuaryWaiting({ alias, onRoomReady }: Props) {
  const [dots,   setDots]   = useState('');
  const [status, setStatus] = useState<Status>('joining');

  // Animated ellipsis
  useEffect(() => {
    const t = setInterval(() => {
      setDots(d => (d.length >= 3 ? '' : d + '.'));
    }, 600);
    return () => clearInterval(t);
  }, []);

  const join = useCallback(async () => {
    setStatus('joining');
    try {
      // 8-second timeout so the user isn't stuck forever
      const controller = new AbortController();
      const timeout    = setTimeout(() => controller.abort(), 8_000);

      const res = await fetch('/api/sanctuary/join', {
        method: 'POST',
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      if (!data.roomId) throw new Error('No roomId returned');

      // Brief breath-pause before entering
      await new Promise(r => setTimeout(r, 1800));
      onRoomReady(data.roomId);
    } catch (err) {
      console.error('[Sanctuary] Failed to join room:', err);
      setStatus('error');
    }
  }, [onRoomReady]);

  // Kick off on mount
  useEffect(() => { join(); }, [join]);

  return (
    <section
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: '#1C1208' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-24 h-24 rounded-full mx-auto mb-10 flex items-center justify-center"
          style={{
            background: 'radial-gradient(circle, rgba(196,113,74,0.2), rgba(196,113,74,0.04))',
            border: '1px solid rgba(232,168,130,0.2)',
          }}
        >
          <span className="text-4xl">{status === 'error' ? '🌿' : '🕯️'}</span>
        </motion.div>

        {status === 'joining' && (
          <>
            <p className="text-xs font-body font-medium tracking-[0.2em] uppercase mb-3" style={{ color: '#E8A882' }}>
              You are
            </p>
            <h2 className="font-display text-3xl font-light mb-2" style={{ color: '#FDF8F0' }}>
              {alias}
            </h2>
            <p className="font-body text-sm mb-8" style={{ color: '#6B5040' }}>
              your name for this session
            </p>
            <p className="font-body text-base" style={{ color: '#C9B89F' }}>
              Gathering your room{dots}
            </p>
            <p className="font-body text-xs mt-3" style={{ color: '#5C3D2E' }}>
              Take a slow breath while we find your space.
            </p>
          </>
        )}

        {status === 'error' && (
          <>
            <h2 className="font-display text-2xl font-light mb-3" style={{ color: '#FDF8F0' }}>
              Something got in the way.
            </h2>
            <p className="font-body text-sm mb-8 max-w-xs mx-auto" style={{ color: '#A08060' }}>
              We couldn't reach the sanctuary. Please check your connection and try again.
            </p>
            <button
              onClick={join}
              className="px-8 py-3 rounded-2xl font-body text-sm transition-all mb-4"
              style={{
                background: '#C4714A',
                color: '#FDF8F0',
                border: '1px solid #C4714A',
                cursor: 'pointer',
              }}
            >
              Try again
            </button>
            <br />
            <button
              onClick={() => (window.location.href = '/')}
              className="font-body text-xs underline"
              style={{ color: '#5C3D2E', cursor: 'pointer', background: 'none', border: 'none' }}
            >
              Return home
            </button>
          </>
        )}
      </motion.div>
    </section>
  );
}