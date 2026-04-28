/* components/echo/EchoRecorder.tsx
 * Voice recorder for The Echo journal.
 * Audio is captured via MediaRecorder but NEVER stored or uploaded.
 * Only the Web Speech API transcript is sent to the analyze endpoint.
 * If transcription is unavailable, a generic warm reflection is generated.
 */
'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEchoStore } from '@/store/echoStore';

type RecorderState = 'idle' | 'recording' | 'processing' | 'done' | 'error';
const MAX_DURATION_S = 180;

export default function EchoRecorder() {
  const { addEntry } = useEchoStore();

  const [state, setState]           = useState<RecorderState>('idle');
  const [elapsed, setElapsed]       = useState(0);
  const [transcript, setTranscript] = useState('');
  const [reflection, setReflection] = useState('');
  const [errorMsg, setErrorMsg]     = useState('');
  const [prompt, setPrompt]         = useState('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef         = useRef<NodeJS.Timeout | null>(null);
  const recognitionRef   = useRef<any>(null);
  const elapsedRef       = useRef(0);
  const transcriptRef    = useRef('');
  const accumulatedRef   = useRef('');
  const stateRef         = useRef<RecorderState>('idle');
  const stopRecordingRef = useRef<() => void>(() => {});

  useEffect(() => { stateRef.current = state; }, [state]);

  const prompts = [
    'What is weighing on your heart today?',
    'What feeling keeps showing up for you this week?',
    'If your body could speak right now, what would it say?',
    'What do you need to release before you sleep tonight?',
    'Where did you feel most yourself today?',
    "What are you carrying that you haven't told anyone?",
  ];

  useEffect(() => {
    setPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const stopRecording = useCallback(async () => {
    stopTimer();

    if (recognitionRef.current) {
      recognitionRef.current.onend = null;
      try { recognitionRef.current.stop(); } catch { /* already stopped */ }
      recognitionRef.current = null;
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }

    setState('processing');
    stateRef.current = 'processing';

    await new Promise(r => setTimeout(r, 700));

    const finalTranscript = transcriptRef.current.trim();
    const currentElapsed  = elapsedRef.current;

    const textToAnalyze = finalTranscript.length > 0
      ? finalTranscript
      : 'The user recorded a voice note but transcription was unavailable. Generate a warm, gentle reflection.';

    try {
      const res = await fetch('/api/echo/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: textToAnalyze }),
      });

      const data = await res.json();
      const fallbackReflection = 'Whatever you are carrying today, you took a moment to be with it — and that is enough.';

      addEntry({
        timestamp: new Date().toISOString(),
        durationSeconds: currentElapsed,
        emotions: data.emotions ?? [{ label: 'present', intensity: 0.5 }],
        themes: data.themes ?? ['reflection'],
        moodScore: data.moodScore ?? 0,
        reflection: data.reflection ?? fallbackReflection,
        wordCount: finalTranscript.split(/\s+/).filter(Boolean).length,
      });

      setReflection(data.reflection ?? fallbackReflection);
      setState('done');
    } catch {
      const fallback = 'Whatever you are carrying today, you took a moment to be with it — and that is enough.';
      addEntry({
        timestamp: new Date().toISOString(),
        durationSeconds: currentElapsed,
        emotions: [{ label: 'present', intensity: 0.5 }],
        themes: ['reflection'],
        moodScore: 0,
        reflection: fallback,
        wordCount: finalTranscript.split(/\s+/).filter(Boolean).length,
      });
      setReflection(fallback);
      setState('done');
    }
  }, [addEntry, stopTimer]);

  useEffect(() => { stopRecordingRef.current = stopRecording; }, [stopRecording]);

  const startRecording = useCallback(async () => {
    setErrorMsg('');
    setTranscript('');
    setReflection('');
    transcriptRef.current = '';
    accumulatedRef.current = '';
    elapsedRef.current = 0;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      let mediaRecorder: MediaRecorder;
      try { mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' }); }
      catch { mediaRecorder = new MediaRecorder(stream); }

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.ondataavailable = () => {}; // audio blobs discarded for privacy
      mediaRecorder.onstop = () => { stream.getTracks().forEach(t => t.stop()); };
      mediaRecorder.start(1000);

      // Web Speech API for live transcript
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        recognition.maxAlternatives = 1;

        recognition.onresult = (event: any) => {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const t = event.results[i][0].transcript;
            if (event.results[i].isFinal) accumulatedRef.current += t + ' ';
            else interim = t;
          }
          const combined = accumulatedRef.current + interim;
          transcriptRef.current = combined;
          setTranscript(combined);
        };

        recognition.onerror = (event: any) => {
          if (event.error === 'no-speech' || event.error === 'audio-capture') return;
          console.warn('Speech recognition error:', event.error);
        };

        recognition.onend = () => {
          if (stateRef.current === 'recording') {
            try { recognition.start(); } catch { /* already starting */ }
          }
        };

        recognition.start();
        recognitionRef.current = recognition;
      }

      setState('recording');
      stateRef.current = 'recording';

      timerRef.current = setInterval(() => {
        elapsedRef.current += 1;
        setElapsed(elapsedRef.current);
        if (elapsedRef.current >= MAX_DURATION_S) stopRecordingRef.current();
      }, 1000);

    } catch (err: any) {
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setErrorMsg('Microphone access was denied. Please allow it in your browser settings and try again.');
      } else {
        setErrorMsg('Could not access your microphone. Please check your browser settings.');
      }
      setState('error');
    }
  }, []);

  const reset = useCallback(() => {
    setState('idle');
    stateRef.current = 'idle';
    setElapsed(0);
    setTranscript('');
    setReflection('');
    setErrorMsg('');
    transcriptRef.current = '';
    accumulatedRef.current = '';
    elapsedRef.current = 0;
    setPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const circleC  = 2 * Math.PI * 92;
  const progress = Math.min(elapsed / MAX_DURATION_S, 1);

  return (
    <div className="flex flex-col items-center">

      {/* Prompt */}
      <AnimatePresence mode="wait">
        {state === 'idle' && (
          <motion.div key="prompt" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }} className="mb-10 text-center">
            <p className="font-body text-xs uppercase tracking-widest mb-3" style={{ color: '#6B5040' }}>
              A gentle prompt
            </p>
            <p className="font-display text-xl md:text-2xl font-light italic max-w-md mx-auto leading-relaxed"
              style={{ color: '#DFC9A5' }}>
              "{prompt}"
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Orb */}
      <div className="relative flex items-center justify-center mb-8">
        {state === 'recording' && (
          <>
            <motion.div className="absolute rounded-full"
              style={{ width: 220, height: 220, border: '1px solid rgba(196,113,74,0.2)' }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: 2.5, repeat: Infinity }} />
            <motion.div className="absolute rounded-full"
              style={{ width: 260, height: 260, border: '1px solid rgba(196,113,74,0.1)' }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0, 0.2] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} />
          </>
        )}

        {state === 'recording' && (
          <svg className="absolute" width="200" height="200" viewBox="0 0 200 200"
            style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="100" cy="100" r="92" fill="none" stroke="rgba(196,113,74,0.1)" strokeWidth="2" />
            <circle cx="100" cy="100" r="92" fill="none"
              stroke="#C4714A" strokeWidth="2" strokeLinecap="round"
              strokeDasharray={circleC} strokeDashoffset={circleC * (1 - progress)}
              style={{ transition: 'stroke-dashoffset 1s linear' }} />
          </svg>
        )}

        <motion.button
          onClick={state === 'idle' ? startRecording : state === 'recording' ? stopRecording : undefined}
          disabled={state === 'processing' || state === 'done'}
          className="relative w-40 h-40 rounded-full flex flex-col items-center justify-center"
          style={{
            background:
              state === 'recording' ? 'radial-gradient(circle at 38% 38%, #E8A882, #C4714A 55%, #8B4513 100%)' :
              state === 'done'      ? 'radial-gradient(circle at 38% 38%, #C5D4BE, #8A9E80 55%, #4A5E40 100%)' :
                                      'radial-gradient(circle at 38% 38%, #DFC9A5, #CBB07E 55%, #5C3D2E 100%)',
            boxShadow: state === 'recording'
              ? '0 0 50px rgba(196,113,74,0.35), 0 0 100px rgba(196,113,74,0.1)'
              : '0 8px 40px rgba(0,0,0,0.4)',
            cursor: (state === 'processing' || state === 'done') ? 'default' : 'pointer',
            border: 'none',
          }}
          whileHover={(state === 'idle' || state === 'recording') ? { scale: 1.04 } : {}}
          whileTap={(state === 'idle' || state === 'recording') ? { scale: 0.97 } : {}}
          animate={state === 'recording' ? { scale: [1, 1.02, 1] } : { scale: 1 }}
          transition={state === 'recording' ? { duration: 2.5, repeat: Infinity } : {}}>

          <AnimatePresence mode="wait">
            {state === 'idle' && (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-2">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
                  stroke="rgba(253,248,240,0.9)" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="9" y="2" width="6" height="11" rx="3"/>
                  <path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="19" x2="12" y2="22"/>
                  <line x1="8" y1="22" x2="16" y2="22"/>
                </svg>
                <span className="font-body text-xs font-medium" style={{ color: 'rgba(253,248,240,0.8)' }}>Leave an Echo</span>
              </motion.div>
            )}
            {state === 'recording' && (
              <motion.div key="rec" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-1">
                <span className="font-display text-3xl font-light" style={{ color: '#FDF8F0' }}>{formatTime(elapsed)}</span>
                <span className="font-body text-xs" style={{ color: 'rgba(253,248,240,0.7)' }}>tap to finish</span>
              </motion.div>
            )}
            {state === 'processing' && (
              <motion.div key="proc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-2">
                <motion.div className="w-8 h-8 rounded-full border-2"
                  style={{ borderColor: 'rgba(253,248,240,0.4)', borderTopColor: 'rgba(253,248,240,0.9)' }}
                  animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} />
                <span className="font-body text-xs" style={{ color: 'rgba(253,248,240,0.7)' }}>reflecting…</span>
              </motion.div>
            )}
            {state === 'done' && (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }} className="flex flex-col items-center gap-2">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
                  stroke="rgba(253,248,240,0.9)" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span className="font-body text-xs" style={{ color: 'rgba(253,248,240,0.8)' }}>received</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Live transcript */}
      <AnimatePresence>
        {state === 'recording' && transcript && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="w-full max-w-lg mb-6 rounded-2xl p-5"
            style={{ background: 'rgba(253,250,245,0.04)', border: '1px solid rgba(237,192,155,0.1)' }}>
            <p className="font-body text-xs uppercase tracking-widest mb-2" style={{ color: '#6B5040' }}>I hear you saying…</p>
            <p className="font-body text-sm leading-relaxed" style={{ color: '#C9B89F' }}>{transcript}</p>
          </motion.div>
        )}
        {state === 'recording' && !transcript && elapsed > 6 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="font-body text-xs mb-6 text-center" style={{ color: '#4A3020' }}>
            Live transcription unavailable in this browser — your echo is still being captured.
          </motion.p>
        )}
      </AnimatePresence>

      {/* Reflection */}
      <AnimatePresence>
        {state === 'done' && reflection && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="w-full max-w-lg rounded-3xl p-8 text-center relative overflow-hidden"
            style={{ background: 'rgba(253,250,245,0.05)', border: '1px solid rgba(232,168,130,0.2)', backdropFilter: 'blur(20px)' }}>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(196,113,74,0.15), transparent)', filter: 'blur(30px)' }} />
            <p className="font-body text-xs uppercase tracking-[0.18em] mb-5 relative z-10" style={{ color: '#E8A882' }}>
              Your Echo reflects
            </p>
            <p className="font-display text-lg md:text-xl font-light italic leading-relaxed relative z-10"
              style={{ color: '#FDF8F0' }}>
              "{reflection}"
            </p>
            <p className="mt-6 font-body text-xs relative z-10" style={{ color: '#4A3020' }}>
              Your audio has been discarded. Only emotional patterns were saved.
            </p>
            <button onClick={reset}
              className="mt-6 px-6 py-2.5 rounded-full font-body text-sm transition-all relative z-10"
              style={{ background: 'rgba(196,113,74,0.15)', border: '1px solid rgba(196,113,74,0.3)', color: '#E8A882', cursor: 'pointer' }}>
              Leave another Echo
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error */}
      <AnimatePresence>
        {state === 'error' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center mt-4">
            <p className="font-body text-sm mb-4" style={{ color: '#E8A882' }}>{errorMsg}</p>
            <button onClick={reset} className="font-body text-xs px-5 py-2 rounded-full"
              style={{ border: '1px solid rgba(196,113,74,0.3)', color: '#C9B89F', background: 'transparent', cursor: 'pointer' }}>
              Try again
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Idle footer */}
      <AnimatePresence>
        {state === 'idle' && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="mt-6 font-body text-xs text-center" style={{ color: '#4A3020' }}>
            Up to 3 minutes · Your voice stays private · No account needed
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}