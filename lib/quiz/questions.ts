/* lib/quiz/questions.ts */
import type { QuizSection } from './types';

export const ANSWER_OPTIONS = [
  { label: 'Not at all', value: 0 },
  { label: 'Some days', value: 1 },
  { label: 'More than half the time', value: 2 },
  { label: 'Nearly every day', value: 3 },
];

export const QUIZ_SECTIONS: QuizSection[] = [
  {
    id: 'mood', title: 'Your mood & energy',
    description: 'Over the past two weeks, how often have you felt…',
    questions: [
      { id: 'q1', text: 'Little interest or pleasure in things you usually enjoy', options: ANSWER_OPTIONS },
      { id: 'q2', text: 'Feeling down, hopeless, or like things won\'t get better', options: ANSWER_OPTIONS },
      { id: 'q3', text: 'Low energy or like getting through the day takes everything you have', options: ANSWER_OPTIONS },
    ],
  },
  {
    id: 'anxiety', title: 'Your inner calm',
    description: 'In the past two weeks, how often have you felt…',
    questions: [
      { id: 'q4', text: 'Nervousness, anxiousness, or on edge', options: ANSWER_OPTIONS },
      { id: 'q5', text: 'Unable to stop or control worrying', options: ANSWER_OPTIONS },
      { id: 'q6', text: 'Feeling like something bad might happen, even when things seem fine', options: ANSWER_OPTIONS },
    ],
  },
  {
    id: 'stress', title: 'Stress & overwhelm',
    description: 'How often lately have you noticed…',
    questions: [
      { id: 'q7', text: 'Difficulty concentrating or feeling scattered', options: ANSWER_OPTIONS },
      { id: 'q8', text: 'Trouble sleeping — too much, too little, or restlessly', options: ANSWER_OPTIONS },
      { id: 'q9', text: 'Irritability or being short with people you care about', options: ANSWER_OPTIONS },
    ],
  },
  {
    id: 'connection', title: 'Connection & self',
    description: 'These last few weeks, have you noticed…',
    questions: [
      { id: 'q10', text: 'Pulling away from friends, family, or activities', options: ANSWER_OPTIONS },
      {
        id: 'q11',
        text: 'Feeling like a burden, or that others would be better off without you',
        subtext: 'You don\'t have to share this if you\'re not comfortable — but it helps us understand what kind of support might help most.',
        options: ANSWER_OPTIONS,
      },
      { id: 'q12', text: 'Being hard on yourself, or feeling like you can never do enough', options: ANSWER_OPTIONS },
    ],
  },
];

export const CRISIS_QUESTION_ID = 'q11';
export const CRISIS_THRESHOLD   = 2;