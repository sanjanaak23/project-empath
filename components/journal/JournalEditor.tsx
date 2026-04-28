'use client';
import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useJournalStore } from '@/store/journalStore';
import InsightPanel from './InsightPanel';
import DistortionRadar from './DistortionRadar';
import { averageDistortionScores, getDominantDistortion, getEmptyScores } from '@/lib/journal/distortionDetector';
import type { DistortionAnalysis, DistortionScores } from '@/lib/journal/types';

const PROMPTS = [
  'What\'s been sitting with you today?',
  'What does your body feel right now, if it could speak?',
  'What are you carrying that you haven\'t said out loud?',
  'What would you want someone to truly understand about today?',
  'If today had a colour, what would it be — and why?',
];

export default function JournalEditor() {
  const {
    sessionToken, setSessionToken,
    entries, addEntry,
    linguisticProfile, setLinguisticProfile,
    weeklyDistortions, addDistortionAnalysis,
    isAnalysing, setIsAnalysing,
    currentAiResponse, setCurrentAiResponse,
  } = useJournalStore();

  const [text, setText] = useState('');
  const [prompt, setPrompt] = useState(PROMPTS[0]);

useEffect(() => {
  setPrompt(PROMPTS[Math.floor(Math.random() * PROMPTS.length)]);
}, []);
  const [lastDistortion, setLastDistortion] = useState<DistortionAnalysis | null>(null);
  const [saved, setSaved] = useState(false);

  // Create anonymous session token on first use
  useEffect(() => {
    if (!sessionToken) {
      const token = crypto.randomUUID();
      setSessionToken(token);
    }
  }, [sessionToken, setSessionToken]);

  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  // Build a distortion context string for the combined prompt
  const buildDistortionContext = useCallback(() => {
    if (weeklyDistortions.length === 0) return '';
    const recent = weeklyDistortions.slice(0, 7); // last 7 entries
    const averaged = averageDistortionScores(recent.map(d => d.scores));
    const dominant = getDominantDistortion(averaged);
    const count = weeklyDistortions.filter(d => d.dominantDistortion === dominant).length;
    if (dominant === 'none' || count < 2) return '';
    return `${dominant} (appeared ${count} times this week)`;
  }, [weeklyDistortions]);

  const handleSave = async () => {
    if (text.trim().length < 20 || isAnalysing) return;

    setIsAnalysing(true);
    setCurrentAiResponse('');
    setSaved(false);

    try {
      const allEntryTexts = entries.map(e => e.content);

      // Run both analyses in parallel — faster
      const [distortionRes, analyzeRes] = await Promise.all([
        fetch('/api/journal/distortions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content: text, sessionToken }), // ✅ added sessionToken
        }),
        fetch('/api/journal/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: text,
            allEntries: [...allEntryTexts, text],
            existingProfile: linguisticProfile,
            distortionContext: buildDistortionContext(),
            sessionToken, // ✅ added sessionToken
          }),
        }),
      ]);

      const distortionData: DistortionAnalysis = await distortionRes.json();
      const analyzeData = await analyzeRes.json();

      // Update stores
      setLinguisticProfile(analyzeData.profile);
      setCurrentAiResponse(analyzeData.aiResponse);
      addDistortionAnalysis(distortionData);
      setLastDistortion(distortionData);

      // Save the entry
      addEntry({
        content: text,
        wordCount,
        charCount: text.length,
        createdAt: new Date().toISOString(),
        distortionAnalysis: distortionData,
        aiResponse: analyzeData.aiResponse,
      });

      setSaved(true);
      setText('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalysing(false);
    }
  };

  const weeklyAvg = weeklyDistortions.length > 0
  ? averageDistortionScores(
      weeklyDistortions.slice(0, 7)
        .map(d => d?.scores)
        .filter(Boolean) as DistortionScores[]
    )
  : getEmptyScores();

  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      <div className="grid lg:grid-cols-3 gap-6">

        {/* ── Left: Editor ── */}
        <div className="lg:col-span-2 flex flex-col gap-4">

          {/* Prompt */}
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            <p className="font-display text-xl font-light italic" style={{ color: '#5C3D2E' }}>
              {prompt}
            </p>
          </motion.div>

          {/* Textarea */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative">
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Begin writing — this is your space, without judgement…"
              rows={12}
              className="w-full rounded-3xl p-6 font-body text-sm leading-relaxed resize-none outline-none transition-all duration-300"
              style={{
                background: '#FDFAF5',
                border: '1.5px solid #EDE0C8',
                color: '#2A1A12',
                fontFamily: "'Jost', sans-serif",
              }}
              onFocus={e => { e.currentTarget.style.borderColor = '#C4714A'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(196,113,74,0.08)'; }}
              onBlur={e => { e.currentTarget.style.borderColor = '#EDE0C8'; e.currentTarget.style.boxShadow = 'none'; }}
            />
            {/* Word count */}
            <div className="absolute bottom-4 right-4 flex items-center gap-3">
              <span className="text-xs font-body" style={{ color: '#C9B89F' }}>
                {wordCount} words
              </span>
            </div>
          </motion.div>

          {/* Save button */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {linguisticProfile && linguisticProfile.entriesAnalysed > 0 && (
                <span className="text-xs font-body px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(138,158,128,0.15)', color: '#8A9E80' }}>
                  🌿 Style: {linguisticProfile.toneLabel.replace('-', ' ')}
                </span>
              )}
              {saved && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  className="text-xs font-body px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(138,158,128,0.15)', color: '#8A9E80' }}>
                  ✓ Saved
                </motion.span>
              )}
            </div>
            <button
              onClick={handleSave}
              disabled={text.trim().length < 20 || isAnalysing}
              className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
            >
              <span>{isAnalysing ? 'Reflecting…' : 'Save & Reflect'}</span>
              {!isAnalysing && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              )}
            </button>
          </motion.div>

          {/* Past entries count */}
          {entries.length > 0 && (
            <p className="text-xs font-body" style={{ color: '#C9B89F' }}>
              {entries.length} {entries.length === 1 ? 'entry' : 'entries'} in your journal
            </p>
          )}
        </div>

        {/* ── Right: Insight + Radar ── */}
        <div className="flex flex-col gap-4">
          <InsightPanel
            response={currentAiResponse}
            isLoading={isAnalysing}
            flaggedPhrase={lastDistortion?.flaggedPhrase}
            reframeSuggestion={lastDistortion?.reframeSuggestion}
            dominantDistortion={lastDistortion?.dominantDistortion}
            distressLevel={lastDistortion?.distressLevel}
          />

          {/* Radar — shows after first entry */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl p-6"
            style={{ background: '#FDFAF5', border: '1px solid #EDE0C8' }}>
            <DistortionRadar
              scores={weeklyAvg}
              label={weeklyDistortions.length > 0 ? `This week · ${Math.min(weeklyDistortions.length, 7)} entries` : 'Weekly pattern'}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}