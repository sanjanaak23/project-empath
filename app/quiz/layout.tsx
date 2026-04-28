/* app/quiz/layout.tsx
 * Server layout for the quiz — handles metadata export.
 * The quiz itself (QuizShell) is a client component.
 */
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How Are You Feeling? | Dr. Maya Reynolds',
  description:
    'A gentle, private self-assessment to help you understand what you\'re experiencing — and what kind of support might help most.',
};

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}