/* app/intake/page.tsx */
'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

type StepData = Record<string, string>;

function StepOne({ onNext, data }: { onNext: (d: StepData) => void; data: StepData }) {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', preferredContact: 'email', ...data });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) e.fullName = 'Full name is required';
    if (!form.email.trim() || !form.email.includes('@')) e.email = 'Valid email is required';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) e.phone = 'Phone number must be at least 10 digits';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onNext(form);
  };

  // 🔧 FIX: define the shape of each field, with key as a union of the allowed form keys
  const fields: { label: string; key: keyof typeof form; type: string; placeholder: string }[] = [
    { label: 'Full Name *', key: 'fullName', type: 'text', placeholder: 'Your full name' },
    { label: 'Email *', key: 'email', type: 'email', placeholder: 'your@email.com' },
    { label: 'Phone Number *', key: 'phone', type: 'tel', placeholder: '(555) 123-4567' },
  ];

  return (
    <motion.form key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
      onSubmit={handleSubmit} className="rounded-3xl p-8 space-y-5"
      style={{ background: '#FDFAF5', border: '1px solid #EDE0C8', boxShadow: '0 8px 32px rgba(62,39,35,0.1)' }}>
      <h2 className="font-display text-2xl font-light" style={{ color: '#2A1A12' }}>Personal Information</h2>
      {fields.map(f => (
        <div key={f.key}>
          <label className="block font-body text-sm font-medium mb-1" style={{ color: '#2A1A12' }}>{f.label}</label>
          <input type={f.type} value={form[f.key]} placeholder={f.placeholder}
            onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
            className="w-full px-4 py-2.5 rounded-xl font-body text-sm outline-none transition-all"
            style={{ background: '#F7F0E3', border: `1px solid ${errors[f.key] ? '#C53030' : '#EDE0C8'}`, color: '#2A1A12' }} />
          {errors[f.key] && <p className="text-red-500 text-xs mt-1">{errors[f.key]}</p>}
        </div>
      ))}
      <div>
        <label className="block font-body text-sm font-medium mb-2" style={{ color: '#2A1A12' }}>Preferred Contact *</label>
        <div className="flex gap-4">
          {['email', 'phone'].map(opt => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="preferredContact" value={opt} checked={form.preferredContact === opt}
                onChange={() => setForm(p => ({ ...p, preferredContact: opt }))} />
              <span className="font-body text-sm capitalize" style={{ color: '#6B5040' }}>{opt}</span>
            </label>
          ))}
        </div>
      </div>
      <button type="submit" className="btn-primary w-full justify-center"><span>Continue</span></button>
    </motion.form>
  );
}

function StepTwo({ onNext, onBack, data }: { onNext: (d: StepData) => void; onBack: () => void; data: StepData }) {
  const [form, setForm] = useState({ concerns: '', previousTherapy: 'no', goals: '', ...data });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.concerns.trim() || form.concerns.trim().length < 10) {
      setErrors({ concerns: 'Please describe your concerns (min. 10 characters)' }); return;
    }
    onNext(form);
  };

  return (
    <motion.form key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
      onSubmit={handleSubmit} className="rounded-3xl p-8 space-y-5"
      style={{ background: '#FDFAF5', border: '1px solid #EDE0C8', boxShadow: '0 8px 32px rgba(62,39,35,0.1)' }}>
      <h2 className="font-display text-2xl font-light" style={{ color: '#2A1A12' }}>Your Concerns</h2>
      <div>
        <label className="block font-body text-sm font-medium mb-1" style={{ color: '#2A1A12' }}>What brings you to therapy? *</label>
        <textarea rows={4} value={form.concerns} placeholder="Please describe what you'd like to work on…"
          onChange={e => setForm(p => ({ ...p, concerns: e.target.value }))}
          className="w-full px-4 py-2.5 rounded-xl font-body text-sm outline-none resize-none transition-all"
          style={{ background: '#F7F0E3', border: `1px solid ${errors.concerns ? '#C53030' : '#EDE0C8'}`, color: '#2A1A12' }} />
        {errors.concerns && <p className="text-red-500 text-xs mt-1">{errors.concerns}</p>}
      </div>
      <div>
        <label className="block font-body text-sm font-medium mb-2" style={{ color: '#2A1A12' }}>Have you been in therapy before? *</label>
        <div className="flex gap-4">
          {['yes', 'no'].map(opt => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="previousTherapy" value={opt} checked={form.previousTherapy === opt}
                onChange={() => setForm(p => ({ ...p, previousTherapy: opt }))} />
              <span className="font-body text-sm capitalize" style={{ color: '#6B5040' }}>{opt === 'yes' ? 'Yes' : 'No'}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className="block font-body text-sm font-medium mb-1" style={{ color: '#2A1A12' }}>Goals for therapy (optional)</label>
        <textarea rows={3} value={form.goals} placeholder="What would you like to achieve?"
          onChange={e => setForm(p => ({ ...p, goals: e.target.value }))}
          className="w-full px-4 py-2.5 rounded-xl font-body text-sm outline-none resize-none"
          style={{ background: '#F7F0E3', border: '1px solid #EDE0C8', color: '#2A1A12' }} />
      </div>
      <div className="flex gap-4">
        <button type="button" onClick={onBack} className="flex-1 py-3 rounded-full font-body text-sm transition-all"
          style={{ background: '#EDE0C8', color: '#6B5040', border: 'none', cursor: 'pointer' }}>Back</button>
        <button type="submit" className="flex-1 btn-primary justify-center"><span>Continue</span></button>
      </div>
    </motion.form>
  );
}

function StepThree({ onSubmit, onBack, isSubmitting, data }: { onSubmit: (d: StepData) => void; onBack: () => void; isSubmitting: boolean; data: StepData }) {
  const [form, setForm] = useState({ availability: '', timezone: '', urgent: 'no', ...data });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.availability.trim() || form.availability.trim().length < 5) {
      setErrors({ availability: 'Please share your general availability' }); return;
    }
    onSubmit(form);
  };

  return (
    <motion.form key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
      onSubmit={handleSubmit} className="rounded-3xl p-8 space-y-5"
      style={{ background: '#FDFAF5', border: '1px solid #EDE0C8', boxShadow: '0 8px 32px rgba(62,39,35,0.1)' }}>
      <h2 className="font-display text-2xl font-light" style={{ color: '#2A1A12' }}>Schedule & Availability</h2>
      <div>
        <label className="block font-body text-sm font-medium mb-1" style={{ color: '#2A1A12' }}>When are you generally available? *</label>
        <textarea rows={3} value={form.availability} placeholder="e.g., Weekday evenings after 5pm, weekends anytime…"
          onChange={e => setForm(p => ({ ...p, availability: e.target.value }))}
          className="w-full px-4 py-2.5 rounded-xl font-body text-sm outline-none resize-none"
          style={{ background: '#F7F0E3', border: `1px solid ${errors.availability ? '#C53030' : '#EDE0C8'}`, color: '#2A1A12' }} />
        {errors.availability && <p className="text-red-500 text-xs mt-1">{errors.availability}</p>}
      </div>
      <div>
        <label className="block font-body text-sm font-medium mb-1" style={{ color: '#2A1A12' }}>Your Timezone (optional)</label>
        <input type="text" value={form.timezone} placeholder="e.g., EST, PST, GMT"
          onChange={e => setForm(p => ({ ...p, timezone: e.target.value }))}
          className="w-full px-4 py-2.5 rounded-xl font-body text-sm outline-none"
          style={{ background: '#F7F0E3', border: '1px solid #EDE0C8', color: '#2A1A12' }} />
      </div>
      <div>
        <label className="block font-body text-sm font-medium mb-2" style={{ color: '#2A1A12' }}>Is this urgent? *</label>
        <div className="flex flex-col gap-2">
          {[{ v: 'yes', l: 'Yes, I need help soon' }, { v: 'no', l: 'No, I can wait for regular scheduling' }].map(opt => (
            <label key={opt.v} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="urgent" value={opt.v} checked={form.urgent === opt.v}
                onChange={() => setForm(p => ({ ...p, urgent: opt.v }))} />
              <span className="font-body text-sm" style={{ color: '#6B5040' }}>{opt.l}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="flex gap-4">
        <button type="button" onClick={onBack} disabled={isSubmitting}
          className="flex-1 py-3 rounded-full font-body text-sm transition-all"
          style={{ background: '#EDE0C8', color: '#6B5040', border: 'none', cursor: 'pointer' }}>Back</button>
        <button type="submit" disabled={isSubmitting} className="flex-1 btn-primary justify-center">
          <span>{isSubmitting ? 'Submitting…' : 'Submit'}</span>
        </button>
      </div>
    </motion.form>
  );
}

export default function IntakePage() {
  const [step, setStep]           = useState<1 | 2 | 3>(1);
  const [formData, setFormData]   = useState<StepData>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg]   = useState('');

  const merge = (d: StepData) => setFormData(p => ({ ...p, ...d }));

  const handleFinal = async (data: StepData) => {
    const completeData = { ...formData, ...data };
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/send-intake', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(completeData),
      });
      if (!res.ok) throw new Error((await res.json()).message || 'Submission failed');
      setSubmitStatus('success');
    } catch (err: any) {
      setSubmitStatus('error');
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#F7F0E3' }}>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="text-center rounded-3xl p-12 max-w-md w-full"
        style={{ background: '#FDFAF5', border: '1px solid #EDE0C8', boxShadow: '0 20px 60px rgba(62,39,35,0.1)' }}>
        <div className="text-5xl mb-6">🌿</div>
        <h2 className="font-display text-2xl font-light mb-3" style={{ color: '#2A1A12' }}>Thank You</h2>
        <p className="font-body text-sm leading-relaxed mb-8" style={{ color: '#6B5040' }}>
          Your intake form has been received. Dr. Reynolds will reach out within 48 hours to schedule your initial consultation.
        </p>
        <Link href="/"><button className="btn-primary"><span>Return home</span></button></Link>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen py-12 px-4" style={{ background: '#F7F0E3' }}>
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-10">
          <p className="font-body text-xs uppercase tracking-widest mb-2" style={{ color: '#C4714A' }}>Reach out</p>
          <h1 className="font-display text-3xl font-light" style={{ color: '#2A1A12' }}>Start your journey</h1>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-1.5 rounded-full transition-all duration-500"
              style={{ width: step >= i ? '48px' : '16px', background: step >= i ? '#C4714A' : '#DFC9A5' }} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && <StepOne key="s1" onNext={d => { merge(d); setStep(2); }} data={formData} />}
          {step === 2 && <StepTwo key="s2" onNext={d => { merge(d); setStep(3); }} onBack={() => setStep(1)} data={formData} />}
          {step === 3 && <StepThree key="s3" onSubmit={handleFinal} onBack={() => setStep(2)} isSubmitting={isSubmitting} data={formData} />}
        </AnimatePresence>

        {submitStatus === 'error' && (
          <div className="mt-6 p-4 rounded-xl" style={{ background: '#FFF5F5', border: '1px solid #FED7D7' }}>
            <p className="font-body text-sm" style={{ color: '#C53030' }}>{errorMsg}</p>
          </div>
        )}

        <p className="text-center font-body text-xs mt-6" style={{ color: '#6B5040' }}>
          For urgent mental health emergencies, please call{' '}
          <a href="tel:988" style={{ color: '#C4714A' }}>988</a> or your local emergency services.
        </p>
      </div>
    </div>
  );
}