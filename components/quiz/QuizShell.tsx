/* components/quiz/QuizShell.tsx
 * Orchestrates the full quiz flow:
 * 1. Intro → questions → instant rule-based result render
 * 2. Async: fetch AI insight from /api/quiz/analyze
 * 3. Async: save to Supabase via supabaseLogger
 * 4. Overlay AI content on results once loaded
 */
'use client';
import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { QUIZ_SECTIONS, CRISIS_QUESTION_ID, CRISIS_THRESHOLD } from '@/lib/quiz/questions';
import { computeResult, type Answers } from '@/lib/quiz/scoring';
import { saveQuizResult } from '@/lib/quiz/supabaseLogger';
import type { QuizResult, AIQuizInsight } from '@/lib/quiz/types';
import { QuizIntro }        from './QuizIntro';
import { QuizProgress }     from './QuizProgress';
import { QuizQuestionCard } from './QuizQuestionCard';
import { CrisisBanner }     from './CrisisBanner';
import { QuizResults }      from './QuizResults';

type Stage = 'intro' | 'quiz' | 'results';
const ALL_QUESTIONS = QUIZ_SECTIONS.flatMap(s => s.questions.map(q => ({ ...q, sectionTitle: s.title })));

export function QuizShell() {
  const [stage, setStage]               = useState<Stage>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers]           = useState<Answers>({});
  const [latestAnswers, setLatestAnswers] = useState<Answers>({});
  const [result, setResult]             = useState<QuizResult | null>(null);
  const [aiLoading, setAiLoading]       = useState(false);
  const [aiError, setAiError]           = useState(false);

  const currentQuestion = ALL_QUESTIONS[currentIndex];
  const totalQuestions  = ALL_QUESTIONS.length;
  const showCrisis =
    currentQuestion?.id === CRISIS_QUESTION_ID &&
    (latestAnswers[CRISIS_QUESTION_ID] ?? 0) >= CRISIS_THRESHOLD;

  // ── Step 1: answer selected ──────────────────────────────────────────────
  const handleAnswer = useCallback((value: number) => {
    const updated = { ...answers, [currentQuestion.id]: value };
    setAnswers(updated);
    setLatestAnswers(updated);

    setTimeout(() => {
      if (currentIndex < totalQuestions - 1) {
        setCurrentIndex(i => i + 1);
      } else {
        // Instantly compute rule-based result and show results screen
        const baseResult = computeResult(updated);
        setResult(baseResult);
        setStage('results');
      }
    }, 400);
  }, [answers, currentQuestion, currentIndex, totalQuestions]);

  // ── Step 2: once results screen mounts, fetch AI insight async ───────────
  useEffect(() => {
    if (stage !== 'results' || !result || result.aiInsight !== null) return;

    const finalAnswers = answers;

    async function fetchAI() {
      setAiLoading(true);
      setAiError(false);
      try {
        const res = await fetch('/api/quiz/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ answers: finalAnswers }),
        });

        if (!res.ok) throw new Error(`API error ${res.status}`);

        const data = await res.json();
        const aiInsight: AIQuizInsight = data.aiResult;

        // Overlay AI insight onto result
        setResult(prev => prev ? { ...prev, aiInsight } : prev);

        // ── Step 3: save to Supabase after AI insight arrives ──────────────
        const enrichedResult = { ...result!, aiInsight };
        const savedId = await saveQuizResult(enrichedResult, finalAnswers);
        if (savedId) {
          setResult(prev => prev ? { ...prev, savedId } : prev);
        }
      } catch (err) {
        console.error('[QuizShell] AI fetch failed:', err);
        setAiError(true);
        // Graceful fallback: save with rule-based result only
        await saveQuizResult(result!, finalAnswers);
      } finally {
        setAiLoading(false);
      }
    }

    fetchAI();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  const handleRetake = () => {
    setStage('intro');
    setCurrentIndex(0);
    setAnswers({});
    setLatestAnswers({});
    setResult(null);
    setAiLoading(false);
    setAiError(false);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start px-6 pt-20 pb-24"
      style={{ background: '#FAFAF8' }}
    >
      <div className="w-full max-w-xl">
        <AnimatePresence mode="wait">
          {stage === 'intro' && (
            <QuizIntro key="intro" onStart={() => setStage('quiz')} />
          )}

          {stage === 'quiz' && currentQuestion && (
            <div key={`q-${currentIndex}`} className="w-full">
              <QuizProgress
                current={currentIndex + 1}
                total={totalQuestions}
                sectionTitle={currentQuestion.sectionTitle}
              />
              <QuizQuestionCard
                question={currentQuestion}
                questionIndex={currentIndex + 1}
                selectedValue={answers[currentQuestion.id]}
                onSelect={handleAnswer}
              />
              {showCrisis && <CrisisBanner />}
              {currentIndex > 0 && (
                <button
                  onClick={() => setCurrentIndex(i => i - 1)}
                  className="mt-8 text-xs underline underline-offset-2"
                  style={{ color: '#6B5040', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  ← Back
                </button>
              )}
            </div>
          )}

          {stage === 'results' && result && (
            <QuizResults
              key="results"
              result={result}
              aiLoading={aiLoading}
              aiError={aiError}
              onRetake={handleRetake}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}