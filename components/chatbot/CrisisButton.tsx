/* components/chatbot/CrisisButton.tsx */
'use client';

interface Props { onSpeakToProfessional?: () => void; }

export default function CrisisButton({ onSpeakToProfessional }: Props) {
  return (
    <div className="rounded-2xl p-4" style={{ background: '#FFF5F5', border: '1px solid #FED7D7' }}>
      <div className="flex items-start gap-2 mb-3">
        <span className="text-xl flex-shrink-0">🤍</span>
        <div>
          <p className="font-body font-medium text-sm" style={{ color: '#C53030' }}>
            You're not alone. Help is here.
          </p>
          <a href="tel:988"
            className="inline-flex items-center gap-1 mt-1 font-body text-sm font-medium"
            style={{ color: '#9B2C2C' }}>
            📞 988 · Suicide & Crisis Lifeline (24/7)
          </a>
        </div>
      </div>
      {onSpeakToProfessional && (
        <button onClick={onSpeakToProfessional}
          className="w-full py-2.5 rounded-xl font-body text-sm font-medium transition-all"
          style={{ background: '#3E2723', color: '#FDF8F0', border: 'none', cursor: 'pointer' }}>
          Speak to Dr. Reynolds →
        </button>
      )}
    </div>
  );
}