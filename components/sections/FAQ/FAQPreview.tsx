/* components/sections/FAQ/FAQPreview.tsx */
'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const topFaqs = [
  { q: 'Do you accept insurance?', a: 'I am an out-of-network provider. I can provide a superbill you may submit to your insurance for possible reimbursement.' },
  { q: 'What are your session rates?', a: 'My rate is $250 per 50-minute session. A limited number of sliding-scale spots are available — please reach out to inquire.' },
  { q: 'Do you offer telehealth?', a: 'Yes. I offer secure telehealth sessions for clients anywhere in California, as well as in-person appointments in Santa Monica.' },
];

export default function FAQPreview() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative py-20 overflow-hidden" style={{ background: '#2A1A12' }}>
      <div className="absolute right-0 top-0 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(196,113,74,0.08), transparent)', filter: 'blur(60px)' }} />

      <div className="container mx-auto px-4 relative z-10 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }} className="text-center mb-12">
          <p className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-4" style={{ color: '#E8A882' }}>
            Common questions
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-light" style={{ color: '#FDF8F0' }}>
            Quick answers
          </h2>
        </motion.div>

        <div className="space-y-3 mb-10">
          {topFaqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }} transition={{ delay: i * 0.07 }}
              className="rounded-2xl overflow-hidden"
              style={{ background: 'rgba(253,250,245,0.06)', border: '1px solid rgba(237,192,155,0.15)' }}>
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center p-5 text-left">
                <span className="font-body font-medium text-sm pr-4" style={{ color: '#FDF8F0' }}>{faq.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.25 }}
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ background: open === i ? '#C4714A' : 'rgba(196,113,74,0.15)', color: open === i ? '#fff' : '#E8A882' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                </motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <p className="px-5 pb-5 font-body text-sm leading-relaxed" style={{ color: '#C9B89F' }}>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/faqs">
            <button className="btn-soft">
              <span>See all FAQs</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block">
          <path fill="#3E2723" d="M0,20 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}