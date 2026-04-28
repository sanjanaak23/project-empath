/* app/sanctuary-room/page.tsx */
'use client';
import { useState, useCallback } from 'react';
import SanctuaryLanding from '@/components/sanctuary/SanctuaryLanding';
import SanctuaryWaiting from '@/components/sanctuary/SanctuaryWaiting';
import SanctuaryRoom    from '@/components/sanctuary/SanctuaryRoom';
import { generateAlias, generateSessionId } from '@/lib/sanctuary/roomUtils';

type Stage = 'landing' | 'waiting' | 'room';

export default function SanctuaryPage() {
  const [stage,   setStage]   = useState<Stage>('landing');
  const [alias]               = useState(generateAlias);
  const [sessionId]           = useState(generateSessionId);
  const [roomId, setRoomId]   = useState('');

  const handleEnter     = useCallback(() => setStage('waiting'), []);
  const handleRoomReady = useCallback((id: string) => { setRoomId(id); setStage('room'); }, []);

  if (stage === 'landing') return <SanctuaryLanding onEnter={handleEnter} />;
  if (stage === 'waiting') return <SanctuaryWaiting alias={alias} onRoomReady={handleRoomReady} />;
  return <SanctuaryRoom roomId={roomId} alias={alias} sessionId={sessionId} />;
}