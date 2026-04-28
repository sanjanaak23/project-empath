/* app/echo/page.tsx */
'use client';
import EchoRecorder    from '@/components/echo/EchoRecorder';
import EchoDashboard   from '@/components/echo/EchoDashboard';
import EchoReportGenerator from '@/components/echo/EchoReport';
import { useEchoStore } from '@/store/echoStore';
import { motion }      from 'framer-motion';
import Link            from 'next/link';

export default function EchoPage() {
  const { entries } = useEchoStore();

  return (
    <main className="min-h-screen relative overflow-hidden" style={{ background: '#2A1A12' }}>
      <div className="absolute inset-0 pointer-events-none">
        <img src="https://images.pexels.com/photos/6480714/pexels-photo-6480714.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="" aria-hidden className="w-full h-full object-cover opacity-10" style={{ filter: 'sepia(40%) saturate(0.5)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #2A1A12f5, #3E2723ee)' }} />
      </div>
      <div className="absolute top-20 left-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(196,113,74,0.07), transparent)', filter: 'blur(80px)' }} />

      <div className="relative z-10 container mx-auto px-4 pt-28 pb-20 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <p className="text-xs font-body font-medium tracking-[0.22em] uppercase mb-5" style={{ color: '#E8A882' }}>
            A space just for you
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-light mb-5" style={{ color: '#FDF8F0' }}>
            The <em className="italic" style={{ color: '#E8A882' }}>Echo</em>
          </h1>
          <p className="font-body text-base leading-relaxed max-w-lg mx-auto" style={{ color: '#C9B89F' }}>
            Speak your truth into the quiet. Your voice is heard, reflected back gently —
            and your privacy is always protected.
          </p>
          <div className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-full"
            style={{ background: 'rgba(138,158,128,0.12)', border: '1px solid rgba(138,158,128,0.25)' }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#8A9E80' }} />
            <span className="font-body text-xs" style={{ color: '#8A9E80' }}>
              Audio is never stored · Only emotional patterns are saved · Fully anonymous
            </span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }}>
          <EchoRecorder />
        </motion.div>

        {entries.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }} className="mt-16">
            <EchoDashboard />
          </motion.div>
        )}

        {entries.length >= 2 && (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }} className="mt-16">
            <EchoReportGenerator />
          </motion.div>
        )}

        <div className="text-center mt-16">
          <Link href="/" className="font-body text-sm transition-colors" style={{ color: '#6B5040' }}>← Back to home</Link>
        </div>
      </div>
    </main>
  );
}