/* components/echo/EchoReport.tsx */
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEchoStore } from '@/store/echoStore';

interface Report { title: string; opening: string; emotionalNarrative: string; patterns: string; closing: string; }

export default function EchoReportGenerator() {
  const { entries, emailForReport, setEmailForReport } = useEchoStore();
  const [report, setReport]   = useState<Report | null>(null);
  const [loading, setLoading] = useState(false);
  const [emailInput, setEmailInput] = useState(emailForReport || '');
  const [emailSent, setEmailSent]   = useState(false);
  const [error, setError]     = useState('');

  const thisWeek = entries.filter(e => {
    const diff = (Date.now() - new Date(e.timestamp).getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  });

  const generateReport = async () => {
    if (thisWeek.length === 0) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/echo/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entries: thisWeek, email: emailInput || undefined }),
      });
      if (!res.ok) throw new Error('Report generation failed');
      const data = await res.json();
      setReport(data.report);
      if (emailInput) { setEmailSent(true); setEmailForReport(emailInput); }
    } catch {
      setError('Unable to generate your report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (thisWeek.length < 2) return (
    <div className="rounded-2xl p-6 text-center"
      style={{ background: 'rgba(253,250,245,0.04)', border: '1px solid rgba(237,192,155,0.1)' }}>
      <p className="font-body text-sm" style={{ color: '#6B5040' }}>
        Leave at least 2 echoes this week to unlock your Echo Report.
      </p>
      <p className="font-body text-xs mt-2" style={{ color: '#4A3020' }}>You have {thisWeek.length} this week.</p>
    </div>
  );

  return (
    <div className="max-w-lg mx-auto">
      <AnimatePresence mode="wait">
        {!report ? (
          <motion.div key="generate" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="rounded-3xl p-8"
            style={{ background: 'rgba(253,250,245,0.04)', border: '1px solid rgba(237,192,155,0.15)' }}>
            <p className="font-body text-xs uppercase tracking-[0.18em] mb-2" style={{ color: '#E8A882' }}>Weekly Echo Report</p>
            <h3 className="font-display text-2xl font-light mb-2" style={{ color: '#FDF8F0' }}>
              {thisWeek.length} echoes this week
            </h3>
            <p className="font-body text-sm mb-6" style={{ color: '#C9B89F' }}>
              Let the AI gently reflect your week's emotional journey back to you.
            </p>

            <div className="mb-6">
              <label className="font-body text-xs uppercase tracking-widest mb-2 block" style={{ color: '#6B5040' }}>
                Send to email (optional)
              </label>
              <input type="email" value={emailInput} onChange={e => setEmailInput(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-2.5 rounded-xl font-body text-sm outline-none"
                style={{ background: 'rgba(253,250,245,0.06)', border: '1px solid rgba(237,192,155,0.2)', color: '#FDF8F0' }} />
              <p className="font-body text-xs mt-1.5" style={{ color: '#4A3020' }}>
                Only the poetic report is sent — no raw data ever leaves your device.
              </p>
            </div>

            {error && <p className="font-body text-xs mb-4" style={{ color: '#E8A882' }}>{error}</p>}

            <button onClick={generateReport} disabled={loading}
              className="w-full py-3.5 rounded-xl font-body text-sm font-medium transition-all"
              style={{
                background: loading ? 'rgba(196,113,74,0.2)' : 'rgba(196,113,74,0.9)',
                color: '#FDF8F0', cursor: loading ? 'wait' : 'pointer', border: 'none',
              }}>
              {loading ? 'Generating your Echo…' : 'Generate Echo Report'}
            </button>
          </motion.div>
        ) : (
          <motion.div key="report" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden"
            style={{ background: 'rgba(253,250,245,0.04)', border: '1px solid rgba(237,192,155,0.15)' }}>
            <div className="p-8 pb-0 text-center">
              <p className="font-body text-xs uppercase tracking-[0.22em] mb-3" style={{ color: '#E8A882' }}>Your Echo Report</p>
              <h3 className="font-display text-3xl font-light italic mb-1" style={{ color: '#FDF8F0' }}>{report.title}</h3>
              <p className="font-body text-xs" style={{ color: '#4A3020' }}>
                {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <p className="font-body text-xs uppercase tracking-widest mb-2" style={{ color: '#6B5040' }}>Opening</p>
                <p className="font-display text-lg font-light italic leading-relaxed" style={{ color: '#DFC9A5' }}>{report.opening}</p>
              </div>
              <div className="pl-5" style={{ borderLeft: '2px solid rgba(196,113,74,0.3)' }}>
                <p className="font-body text-xs uppercase tracking-widest mb-2" style={{ color: '#6B5040' }}>What surfaced</p>
                <p className="font-body text-sm leading-relaxed" style={{ color: '#C9B89F' }}>{report.emotionalNarrative}</p>
              </div>
              <div>
                <p className="font-body text-xs uppercase tracking-widest mb-2" style={{ color: '#6B5040' }}>Patterns</p>
                <p className="font-body text-sm leading-relaxed" style={{ color: '#C9B89F' }}>{report.patterns}</p>
              </div>
              <div className="rounded-2xl p-6 text-center relative overflow-hidden"
                style={{ background: 'rgba(196,113,74,0.07)', border: '1px solid rgba(196,113,74,0.2)' }}>
                <p className="font-display text-lg font-light italic leading-relaxed relative z-10" style={{ color: '#FDF8F0' }}>
                  "{report.closing}"
                </p>
              </div>
              {emailSent && (
                <p className="text-center font-body text-xs" style={{ color: '#8A9E80' }}>✓ Also sent to {emailInput}</p>
              )}
              <button onClick={() => setReport(null)}
                className="w-full py-3 rounded-xl font-body text-sm transition-all"
                style={{ background: 'rgba(253,250,245,0.04)', border: '1px solid rgba(237,192,155,0.12)', color: '#6B5040', cursor: 'pointer' }}>
                Generate another report
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}