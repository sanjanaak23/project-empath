/* components/chatbot/ChatDrawer.tsx */
'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '@/store/chatStore';
import TypingIndicator from './TypingIndicator';
import CrisisButton from './CrisisButton';

interface Props {
  onClose: () => void;
  onSendMessage: (message: string) => Promise<void>;
}

export default function ChatDrawer({ onClose, onSendMessage }: Props) {
  const { messages, isTyping, crisisDetected, clearSession } = useChatStore();
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom on new messages or typing indicator
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, isTyping]);

  // Focus input on open
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;
    const msg = inputValue.trim();
    setInputValue('');
    // Crisis detection is handled exclusively in ChatbotWidget.sendMessageToAPI
    await onSendMessage(msg);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40"
        style={{ background: 'rgba(42,26,18,0.2)', backdropFilter: 'blur(2px)' }}
        onClick={onClose}
      />

      {/* Chat panel */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        className="fixed bottom-20 right-4 z-50 flex flex-col overflow-hidden rounded-3xl shadow-2xl"
        style={{
          width: '360px',
          height: '520px',
          background: '#FDFAF5',
          border: '1px solid #EDE0C8',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 flex-shrink-0"
          style={{
            background: '#3E2723',
            borderBottom: '1px solid rgba(237,192,155,0.15)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(232,168,130,0.15)' }}
            >
              <span style={{ fontSize: '16px' }}>✦</span>
            </div>
            <div>
              <h3
                className="font-body font-medium text-sm"
                style={{ color: '#FDF8F0' }}
              >
                Wellness Companion
              </h3>
              <p className="font-body text-xs" style={{ color: '#6B5040' }}>
                heal · held · heard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Clear session button */}
            {messages.length > 0 && (
              <button
                onClick={clearSession}
                title="Clear conversation"
                className="w-7 h-7 rounded-full flex items-center justify-center transition-all"
                style={{ color: '#6B5040' }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = 'rgba(253,250,245,0.1)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = 'transparent')
                }
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                </svg>
              </button>
            )}

            {/* Close button */}
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full flex items-center justify-center transition-all"
              style={{ color: '#6B5040' }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = 'rgba(253,250,245,0.1)')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = 'transparent')
              }
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-3">
              <div className="text-4xl">🌿</div>
              <p
                className="font-display italic text-base font-light"
                style={{ color: '#2A1A12' }}
              >
                I'm here to listen.
              </p>
              <p
                className="font-body text-xs leading-relaxed max-w-[220px]"
                style={{ color: '#6B5040' }}
              >
                How are you feeling today? You can share anything — I won't
                judge.
              </p>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className="max-w-[82%] px-4 py-2.5 rounded-2xl"
                  style={{
                    background:
                      msg.role === 'user' ? '#C4714A' : '#F7F0E3',
                    color: msg.role === 'user' ? '#fff' : '#2A1A12',
                    borderRadius:
                      msg.role === 'user'
                        ? '18px 18px 4px 18px'
                        : '18px 18px 18px 4px',
                  }}
                >
                  <p className="font-body text-sm leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </p>
                  <span
                    className="font-body text-[10px] opacity-60 mt-1 block text-right"
                  >
                    {msg.timestamp instanceof Date
                      ? msg.timestamp.toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : new Date(msg.timestamp).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                  </span>
                </div>
              </div>
            ))
          )}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <TypingIndicator />
            </div>
          )}

          {/* Crisis banner */}
          <AnimatePresence>
            {crisisDetected && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2"
              >
                <CrisisButton
                  onSpeakToProfessional={() => {
                    window.location.href = '/intake';
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input area */}
        <form
          onSubmit={handleSubmit}
          className="px-4 py-3 flex-shrink-0"
          style={{ borderTop: '1px solid #EDE0C8', background: '#FDFAF5' }}
        >
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Share what's on your mind…"
              disabled={isTyping}
              className="flex-1 px-4 py-2.5 text-sm rounded-xl outline-none font-body transition-all"
              style={{
                background: '#F7F0E3',
                border: '1px solid #EDE0C8',
                color: '#2A1A12',
                opacity: isTyping ? 0.6 : 1,
              }}
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all"
              style={{
                background: inputValue.trim() && !isTyping ? '#C4714A' : '#EDE0C8',
                color: inputValue.trim() && !isTyping ? '#fff' : '#6B5040',
                cursor: !inputValue.trim() || isTyping ? 'not-allowed' : 'pointer',
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </div>
          <p
            className="font-body text-[10px] text-center mt-2"
            style={{ color: '#6B5040' }}
          >
            AI companion — not a therapist. For emergencies, call{' '}
            <a href="tel:988" style={{ color: '#C4714A' }}>
              988
            </a>
            .
          </p>
        </form>
      </motion.div>
    </>
  );
}