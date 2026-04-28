/* components/ui/Sanctuary.tsx
 * Section 2 on homepage.
 * Background: soft morning mist / nature scene (Pexels #1287075)
 * Left: image with quote overlay
 * Right: rotating affirmation card
 */
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const affirmations = [
  "Your feelings are welcome here.",
  "You are allowed to rest.",
  "Healing happens in moments of stillness.",
  "You don't have to earn peace.",
  "This space is yours, just as you are.",
  "Slow down. You are enough.",
];

export default function Sanctuary() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % affirmations.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative py-28 overflow-hidden" style={{ background: '#3E2723' }}>

      {/* ── Background image — soft misty forest / morning light ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/*
          IMAGE LOCATION TO CUSTOMISE:
          Currently using Pexels photo #1287075 (misty morning forest path).
          To replace with your own image, swap the src below with either:
            - A local file:  src="/images/sanctuary-bg.jpg"
              (place the file at public/images/sanctuary-bg.jpg)
            - Any Pexels URL you prefer — just change the photo ID in the URL.
          The image sits at opacity-25 behind the dark gradient overlay,
          so a moody nature/indoor/texture image works best.
        */}
        <img
          src="https://images.pexels.com/photos/1287075/pexels-photo-1287075.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          aria-hidden
          className="w-full h-full object-cover opacity-25"
          style={{ filter: 'sepia(20%) saturate(0.7) brightness(0.7)' }}
        />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(145deg, rgba(62,39,35,0.92) 0%, rgba(42,26,18,0.85) 100%)' }} />
      </div>

      {/* Ambient orbs */}
      <div className="absolute top-16 right-20 w-56 h-56 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle,rgba(196,113,74,0.14),transparent)', filter: 'blur(45px)' }} />
      <div className="absolute bottom-16 left-16 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle,rgba(138,158,128,0.1),transparent)', filter: 'blur(50px)' }} />

      <div className="container mx-auto px-4 relative z-10">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.7 }}
          className="text-center mb-16">
          <p className="text-xs font-body font-medium tracking-[0.22em] uppercase mb-4"
            style={{ color: '#E8A882' }}>
            A moment for you
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light" style={{ color: '#FDF8F0' }}>
            A space that{' '}
            <em className="italic" style={{ color: '#E8A882' }}>breathes</em>{' '}
            with you
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">

          {/* Left: image */}
          <motion.div initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.8 }}
            className="relative h-[420px] lg:h-[500px] rounded-3xl overflow-hidden"
            style={{ boxShadow: '0 28px 70px rgba(0,0,0,0.45)' }}>

            {/*
              LEFT PANEL IMAGE:
              Currently Pexels #3771836 (warm indoor scene).
              Replace src with /images/your-photo.jpg to use a local image.
            */}
            <img
              src="https://images.pexels.com/photos/3771836/pexels-photo-3771836.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="A warm, calm therapy room"
              className="w-full h-full object-cover"
              style={{ filter: 'sepia(12%) saturate(0.85) brightness(0.8)' }}
            />
            <div className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, rgba(42,26,18,0.75) 0%, rgba(42,26,18,0.1) 55%)' }} />

            {/* Quote overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-7">
              <div className="w-8 h-px mb-4 rounded-full" style={{ background: 'rgba(232,168,130,0.5)' }} />
              <p className="font-display text-base md:text-lg italic font-light leading-snug"
                style={{ color: '#FDF8F0' }}>
                "Every session is a step toward yourself."
              </p>
            </div>
          </motion.div>

          {/* Right: affirmation card */}
          <motion.div initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col items-center">

            <div className="w-full max-w-sm rounded-3xl p-8 md:p-10 text-center relative overflow-hidden"
              style={{
                background: 'rgba(253,250,245,0.055)',
                border: '1px solid rgba(237,192,155,0.18)',
                backdropFilter: 'blur(24px)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
              }}>

              {/* Subtle top glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-16 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse,rgba(232,168,130,0.12),transparent)', filter: 'blur(20px)' }} />

              <p className="text-xs font-body font-medium tracking-[0.22em] uppercase mb-7 relative z-10"
                style={{ color: 'rgba(232,168,130,0.75)' }}>
                Today's affirmation
              </p>

              <AnimatePresence mode="wait">
                <motion.p key={index}
                  initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.6, ease: 'easeInOut' }}
                  className="font-display text-2xl md:text-3xl font-light italic leading-snug relative z-10"
                  style={{ color: '#FDF8F0' }}>
                  "{affirmations[index]}"
                </motion.p>
              </AnimatePresence>

              {/* Dot indicators */}
              <div className="flex justify-center gap-2 mt-8 relative z-10">
                {affirmations.map((_, i) => (
                  <button key={i} onClick={() => setIndex(i)}
                    className="rounded-full transition-all duration-400"
                    style={{
                      width: i === index ? '22px' : '6px',
                      height: '6px',
                      background: i === index ? '#E8A882' : 'rgba(232,168,130,0.25)',
                    }} />
                ))}
              </div>
            </div>

            <p className="mt-7 text-sm italic font-body text-center px-4"
              style={{ color: 'rgba(201,184,159,0.65)' }}>
              "This space is yours. No rush, no expectation."
            </p>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 md:h-20 block">
          <path fill="#F7F0E3" d="M0,40 C480,80 960,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}