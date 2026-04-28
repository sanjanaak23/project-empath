/* app/contact/page.tsx */
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Footer from '@/components/ui/Footer';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.2 as const },
  transition: { duration: 0.6, delay },
});

export default function ContactPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: '#3E2723' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(62,39,35,0.97), rgba(42,26,18,0.9))' }} />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <motion.p {...fade(0.2)} className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-4" style={{ color: '#E8A882' }}>
            Reach out
          </motion.p>
          <motion.h1 {...fade(0.35)} className="font-display text-5xl md:text-6xl font-light leading-tight" style={{ color: '#FDF8F0' }}>
            Let's <em className="italic" style={{ color: '#E8A882' }}>connect</em>
          </motion.h1>
          <motion.p {...fade(0.5)} className="mt-4 font-body text-base leading-relaxed" style={{ color: '#C9B89F' }}>
            Starting therapy is courageous. Get in touch with questions, or to book a free 15-minute consultation.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 w-full pointer-events-none">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block">
            <path fill="#F7F0E3" d="M0,20 C480,60 960,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* Content */}
      <section className="relative py-24 overflow-hidden" style={{ background: '#F7F0E3' }}>
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-16">

            {/* Left: info */}
            <motion.div {...fade()}>
              <p className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-6" style={{ color: '#C4714A' }}>
                Get in touch
              </p>
              <h2 className="font-display text-3xl font-light mb-8" style={{ color: '#2A1A12' }}>
                I'd love to hear from you.
              </h2>

              <div className="space-y-6 mb-10">
                {[
                  { label: 'Email', value: 'maya@drmayatherapy.com', href: 'mailto:maya@drmayatherapy.com' },
                  { label: 'Phone', value: '(555) 123-4567', href: 'tel:5551234567' },
                  { label: 'Address', value: '123 Serenity Street\nSanta Monica, CA 90401', href: null },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: 'rgba(196,113,74,0.1)' }}>
                      <span style={{ color: '#C4714A', fontSize: '12px' }}>✦</span>
                    </div>
                    <div>
                      <p className="font-body text-xs uppercase tracking-widest mb-1" style={{ color: '#C4714A' }}>{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="font-body text-sm leading-relaxed hover:opacity-70 transition-opacity"
                          style={{ color: '#6B5040', whiteSpace: 'pre-line' }}>
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-body text-sm leading-relaxed" style={{ color: '#6B5040', whiteSpace: 'pre-line' }}>
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Office hours */}
              <div className="rounded-3xl p-6" style={{ background: '#FDFAF5', border: '1px solid #EDE0C8' }}>
                <p className="font-body text-xs uppercase tracking-widest mb-3" style={{ color: '#C4714A' }}>Office Hours</p>
                <p className="font-body text-sm mb-1" style={{ color: '#2A1A12' }}>Monday – Friday</p>
                <p className="font-body text-sm" style={{ color: '#6B5040' }}>10:00 am – 6:00 pm PST</p>
                <p className="font-body text-xs mt-3" style={{ color: '#6B5040' }}>
                  Telehealth sessions available across California.
                </p>
              </div>

              {/* HIPAA notice */}
              <div className="mt-6 p-4 rounded-2xl"
                style={{ background: 'rgba(196,113,74,0.06)', border: '1px solid rgba(196,113,74,0.15)' }}>
                <p className="font-body text-xs leading-relaxed" style={{ color: '#6B5040' }}>
                  <strong>Privacy note:</strong> Standard email is not fully encrypted. Please do not include
                  confidential health information in regular email. Use the intake form or call the office directly
                  for clinical matters.
                </p>
              </div>
            </motion.div>

            {/* Right: booking CTA */}
            <motion.div {...fade(0.15)}>
              <div className="rounded-3xl p-8" style={{ background: '#FDFAF5', border: '1px solid #EDE0C8' }}>
                <p className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-3" style={{ color: '#C4714A' }}>
                  Ready to begin?
                </p>
                <h3 className="font-display text-2xl font-light mb-4" style={{ color: '#2A1A12' }}>
                  Book an Appointment
                </h3>
                <p className="font-body text-sm leading-relaxed mb-6" style={{ color: '#6B5040' }}>
                  Complete our secure intake form and Dr. Reynolds will reach out within 48 hours
                  to schedule your free consultation.
                </p>

                <Link href="/intake">
                  <button className="btn-primary w-full justify-center mb-6">
                    <span>Complete Secure Intake Form</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </Link>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full" style={{ borderTop: '1px solid #EDE0C8' }} />
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-3 font-body text-xs" style={{ background: '#FDFAF5', color: '#6B5040' }}>or</span>
                  </div>
                </div>

                <div className="rounded-2xl p-5" style={{ background: '#F7F0E3', border: '1px solid #EDE0C8' }}>
                  <h4 className="font-body font-medium text-sm mb-2" style={{ color: '#2A1A12' }}>Prefer to talk first?</h4>
                  <p className="font-body text-xs mb-3 leading-relaxed" style={{ color: '#6B5040' }}>
                    Call or email to schedule a free 15-minute consultation:
                  </p>
                  <div className="space-y-1">
                    <p className="font-body text-sm">
                      <a href="tel:5551234567" className="hover:opacity-70 transition-opacity" style={{ color: '#C4714A' }}>
                        📞 (555) 123-4567
                      </a>
                    </p>
                    <p className="font-body text-sm">
                      <a href="mailto:maya@drmayatherapy.com" className="hover:opacity-70 transition-opacity" style={{ color: '#C4714A' }}>
                        ✉ maya@drmayatherapy.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust signals */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  { icon: '🔒', text: 'HIPAA-compliant and confidential' },
                  { icon: '⏱️', text: 'Response within 48 hours' },
                  { icon: '🌿', text: 'No-pressure consultation' },
                  { icon: '📍', text: 'In-person & telehealth' },
                ].map(item => (
                  <div key={item.text} className="flex items-start gap-2 p-3 rounded-2xl"
                    style={{ background: '#FDFAF5', border: '1px solid #EDE0C8' }}>
                    <span className="text-lg flex-shrink-0">{item.icon}</span>
                    <p className="font-body text-xs leading-relaxed" style={{ color: '#6B5040' }}>{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full pointer-events-none">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block">
            <path fill="#2A1A12" d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      <Footer />
    </main>
  );
}