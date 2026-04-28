/* components/sanctuary/SanctuaryRoom.tsx
 * Live anonymous listening room using Supabase Realtime broadcast channels.
 * No DB rows are created. All messages are ephemeral — broadcast only.
 * Session auto-ends after SESSION_MS (15 minutes).
 *
 * FIXES vs original:
 *  1. broadcast: { self: true }  — so your own reactions animate for you
 *  2. Unique presence key per session — fixes presence count always showing 1
 *  3. Channel error/close handling — shows reconnect notice instead of silent failure
 *  4. textarea placeholder colour via inline style (Tailwind can't reach ::placeholder)
 */
'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/sanctuary/supabaseClient';
import {
  REACTIONS, SESSION_MS, SESSION_MINUTES,
  type SanctuaryMessage, type ReactionId,
} from '@/lib/sanctuary/roomUtils';

interface Props { roomId: string; alias: string; sessionId: string; }
interface Burst { id: string; emoji: string; label: string; x: number; }

function formatTime(ms: number) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60).toString().padStart(2, '0');
  const s = (totalSec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function SanctuaryRoom({ roomId, alias, sessionId }: Props) {
  const [messages,     setMessages]     = useState<SanctuaryMessage[]>([]);
  const [shareText,    setShareText]    = useState('');
  const [bursts,       setBursts]       = useState<Burst[]>([]);
  const [timeLeft,     setTimeLeft]     = useState(SESSION_MS);
  const [ended,        setEnded]        = useState(false);
  const [presence,     setPresence]     = useState(1); // at minimum you are here
  const [sending,      setSending]      = useState(false);
  const [channelError, setChannelError] = useState(false);

  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const bottomRef  = useRef<HTMLDivElement>(null);
  const startedAt  = useRef(Date.now());

  // ── Timer ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    const t = setInterval(() => {
      const left = SESSION_MS - (Date.now() - startedAt.current);
      setTimeLeft(left);
      if (left <= 0) { setEnded(true); clearInterval(t); }
    }, 1000);
    return () => clearInterval(t);
  }, []);

  // ── Supabase channel ──────────────────────────────────────────────────────
  useEffect(() => {
    const channel = supabase.channel(roomId, {
      config: {
        broadcast: { self: true },   // FIX: your own messages come back so reactions animate for you
        presence:  { key: sessionId }, // FIX: unique key per session → correct headcount
      },
    });
    channelRef.current = channel;

    // Presence: count unique keys in state
    const syncPresence = () =>
      setPresence(Object.keys(channel.presenceState()).length);

    channel
      .on('presence', { event: 'sync'  }, syncPresence)
      .on('presence', { event: 'join'  }, syncPresence)
      .on('presence', { event: 'leave' }, syncPresence)
      .on('broadcast', { event: 'message' }, ({ payload }) => {
        const msg = payload as SanctuaryMessage;
        setMessages(prev => [...prev, msg]);

        // Trigger floating burst for reactions
        if (msg.type === 'reaction') {
          const reaction = REACTIONS.find(r => r.id === msg.content);
          if (reaction) {
            const burst: Burst = {
              id:    crypto.randomUUID(),
              emoji: reaction.emoji,
              label: reaction.label,
              x:     20 + Math.random() * 60,
            };
            setBursts(prev => [...prev, burst]);
            setTimeout(() => setBursts(prev => prev.filter(b => b.id !== burst.id)), 2800);
          }
        }
      });

    // ✅ Updated subscribe callback: CLOSED is handled separately, does NOT set channelError
    channel.subscribe(async (status, err) => {
      if (status === 'SUBSCRIBED') {
        setChannelError(false);
        await channel.track({ alias, sessionId });
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        // Real errors — show the banner
        console.error('[Sanctuary] Channel error:', status, err);
        setChannelError(true);
      } else if (status === 'CLOSED') {
        // CLOSED fires normally on unmount (cleanup) — not a real error
        console.warn('[Sanctuary] Channel closed (expected on unmount)');
      }
    });

    setMessages([{
      type:      'system',
      alias:     'Sanctuary',
      sessionId: 'system',
      ts:        Date.now(),
      content:   `The room is open. ${SESSION_MINUTES} minutes of presence await. No pressure to share — witnessing is enough.`,
    }]);

    return () => { channel.unsubscribe(); };
  }, [roomId, alias, sessionId]);

  // ── Auto-scroll ────────────────────────────────────────────────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // ── Send share ─────────────────────────────────────────────────────────────
  const handleShare = useCallback(async () => {
    if (!shareText.trim() || sending || ended) return;
    setSending(true);
    const msg: SanctuaryMessage = {
      type: 'share', alias, content: shareText.trim(), sessionId, ts: Date.now(),
    };
    // With self:true the channel echoes it back, so we DON'T add locally
    setShareText('');
    await channelRef.current?.send({ type: 'broadcast', event: 'message', payload: msg });
    setSending(false);
  }, [shareText, sending, ended, alias, sessionId]);

  // ── Send reaction ──────────────────────────────────────────────────────────
  const handleReaction = useCallback(async (reactionId: ReactionId) => {
    if (ended) return;
    const msg: SanctuaryMessage = {
      type: 'reaction', alias, content: reactionId, sessionId, ts: Date.now(),
    };
    // With self:true the channel echoes it back — no local add needed
    await channelRef.current?.send({ type: 'broadcast', event: 'message', payload: msg });
  }, [ended, alias, sessionId]);

  // ── Session ended ──────────────────────────────────────────────────────────
  if (ended) return (
    <section
      className="min-h-screen flex flex-col items-center justify-center px-4 text-center"
      style={{ background: '#1C1208' }}
    >
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
        <div className="text-7xl mb-8">🌿</div>
        <h2 className="font-display text-4xl font-light mb-4" style={{ color: '#FDF8F0' }}>
          The room has closed.
        </h2>
        <p className="font-body text-base mb-3 max-w-sm mx-auto" style={{ color: '#C9B89F' }}>
          This moment existed. It was real. And now it's gone — like it never was, but the warmth remains.
        </p>
        <p className="font-body text-xs mb-10" style={{ color: '#5C3D2E' }}>
          No transcripts. No records. Only what you carry with you.
        </p>
        <button
          onClick={() => (window.location.href = '/')}
          className="px-8 py-3 rounded-2xl font-body text-sm transition-all"
          style={{
            background: 'rgba(253,250,245,0.08)',
            color: '#C9B89F',
            border: '1px solid rgba(232,168,130,0.2)',
            cursor: 'pointer',
          }}
        >
          Return home
        </button>
      </motion.div>
    </section>
  );

  const isNearEnd  = timeLeft < 120_000;
  const timerColor = isNearEnd ? '#C4714A' : '#6B5040';

  return (
    <section className="min-h-screen flex flex-col" style={{ background: '#1C1208' }}>

      {/* ── Reaction bursts ── */}
      <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
        <AnimatePresence>
          {bursts.map(burst => (
            <motion.div key={burst.id}
              initial={{ opacity: 0, y: 0, scale: 0.7 }}
              animate={{ opacity: 1, y: -120, scale: 1 }}
              exit={{ opacity: 0, y: -200, scale: 0.8 }}
              transition={{ duration: 2.6, ease: 'easeOut' }}
              className="absolute bottom-32 text-center"
              style={{ left: `${burst.x}%` }}
            >
              <div className="text-3xl mb-1">{burst.emoji}</div>
              <p className="font-body text-xs rounded-full px-3 py-1"
                style={{ background: 'rgba(62,39,35,0.85)', color: '#E8A882', whiteSpace: 'nowrap' }}>
                {burst.label}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ── Connection error banner ── */}
      <AnimatePresence>
        {channelError && (
          <motion.div
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-0 inset-x-0 z-40 text-center py-2 px-4 font-body text-xs"
            style={{ background: 'rgba(196,113,74,0.25)', color: '#E8A882', borderBottom: '1px solid rgba(196,113,74,0.3)' }}
          >
            Connection interrupted — trying to reconnect…
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Header ── */}
      <div
        className="flex items-center justify-between px-5 py-4 flex-shrink-0"
        style={{
          borderBottom: '1px solid rgba(232,168,130,0.08)',
          background: 'rgba(28,18,8,0.9)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">🕯️</span>
          <div>
            <p className="font-body text-xs font-medium tracking-widest uppercase" style={{ color: '#E8A882' }}>
              Sanctuary Space
            </p>
            <p className="font-body text-xs" style={{ color: '#5C3D2E' }}>
              {presence} {presence === 1 ? 'soul' : 'souls'} present · You are{' '}
              <em style={{ color: '#C9B89F' }}>{alias}</em>
            </p>
          </div>
        </div>
        <motion.div
          animate={isNearEnd ? { opacity: [1, 0.5, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-right"
        >
          <p className="font-display text-2xl font-light" style={{ color: timerColor }}>
            {formatTime(timeLeft)}
          </p>
          <p className="font-body text-xs" style={{ color: '#5C3D2E' }}>remaining</p>
        </motion.div>
      </div>

      {/* ── Messages ── */}
      <div
        className="flex-1 overflow-y-auto px-4 py-6 space-y-4"
        style={{ maxHeight: 'calc(100vh - 220px)' }}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => {
            if (msg.type === 'system') return (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-2">
                <p className="font-display italic text-sm" style={{ color: '#6B5040' }}>{msg.content}</p>
              </motion.div>
            );

            if (msg.type === 'reaction') {
              const reaction = REACTIONS.find(r => r.id === msg.content);
              const isOwn    = msg.sessionId === sessionId;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                    style={{ background: 'rgba(196,113,74,0.12)', border: '1px solid rgba(196,113,74,0.2)' }}>
                    <span className="text-base">{reaction?.emoji}</span>
                    <span className="font-body text-xs" style={{ color: '#E8A882' }}>
                      {isOwn ? 'You' : msg.alias} · {reaction?.label}
                    </span>
                  </div>
                </motion.div>
              );
            }

            const isOwn = msg.sessionId === sessionId;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
              >
                <div className="max-w-xs md:max-w-md">
                  <p className="font-body text-xs mb-1.5" style={{ color: '#6B5040' }}>
                    {isOwn ? 'You' : msg.alias}
                  </p>
                  <div className="rounded-3xl px-5 py-4"
                    style={{
                      background: isOwn ? 'rgba(196,113,74,0.15)' : 'rgba(253,250,245,0.05)',
                      border:     isOwn ? '1px solid rgba(196,113,74,0.3)' : '1px solid rgba(232,168,130,0.1)',
                    }}
                  >
                    <p className="font-display italic text-base font-light leading-relaxed" style={{ color: '#FDF8F0' }}>
                      {msg.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* ── Input area ── */}
      <div
        className="flex-shrink-0 px-4 py-4"
        style={{ borderTop: '1px solid rgba(232,168,130,0.08)', background: 'rgba(28,18,8,0.95)' }}
      >
        {/* Reactions */}
        <div className="flex flex-wrap gap-2 mb-3 justify-center">
          {REACTIONS.map(r => (
            <button key={r.id} onClick={() => handleReaction(r.id as ReactionId)} disabled={ended}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full font-body text-xs transition-all hover:scale-105 active:scale-95"
              style={{
                background: 'rgba(253,250,245,0.05)',
                border: '1px solid rgba(232,168,130,0.15)',
                color: '#C9B89F',
                cursor: ended ? 'default' : 'pointer',
              }}
            >
              <span>{r.emoji}</span><span>{r.label}</span>
            </button>
          ))}
        </div>

        {/* Share input */}
        <div className="flex gap-3 items-end">
          <div className="flex-1 relative">
            <p className="font-body text-xs mb-1.5" style={{ color: '#5C3D2E' }}>
              Share what's on your heart (optional)
            </p>
            <style>{`#sanctuary-input::placeholder { color: #3E2723; }`}</style>
            <textarea
              id="sanctuary-input"
              value={shareText}
              onChange={e => setShareText(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleShare(); }
              }}
              disabled={ended}
              placeholder="Speak, or simply be present…"
              rows={2}
              maxLength={400}
              className="w-full resize-none rounded-2xl px-4 py-3 font-body text-sm outline-none"
              style={{
                background:  'rgba(253,250,245,0.05)',
                border:      '1px solid rgba(232,168,130,0.15)',
                color:       '#FDF8F0',
                caretColor:  '#E8A882',
              }}
            />
            <p className="absolute bottom-3 right-3 font-body text-xs" style={{ color: '#3E2723' }}>
              {shareText.length}/400
            </p>
          </div>
          <button
            onClick={handleShare}
            disabled={!shareText.trim() || sending || ended}
            className="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            style={{
              background: shareText.trim() ? '#C4714A' : 'rgba(196,113,74,0.15)',
              border:     '1px solid rgba(196,113,74,0.3)',
              cursor:     shareText.trim() && !sending && !ended ? 'pointer' : 'default',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke={shareText.trim() ? '#fff' : '#6B5040'} strokeWidth="2">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}