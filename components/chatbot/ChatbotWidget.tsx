/* components/chatbot/ChatbotWidget.tsx */
'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '@/store/chatStore';
import ChatDrawer from './ChatDrawer';
import { containsCrisisKeywords } from '@/lib/chatbot/crisisKeywords';

export default function ChatbotWidget() {
  const { addMessage, setIsTyping, setCrisisDetected } = useChatStore();
  // Use a ref to always read the latest messages without stale closure
  const messagesRef = useRef(useChatStore.getState().messages);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Keep ref in sync with store
  useChatStore.subscribe((state) => {
    messagesRef.current = state.messages;
  });

  const sendMessageToAPI = async (userMessage: string) => {
    // Add user message first
    addMessage({ role: 'user', content: userMessage });

    // Crisis detection — single source of truth (widget owns this, drawer does NOT)
    if (containsCrisisKeywords(userMessage)) {
      setCrisisDetected(true);
    }

    setIsTyping(true);

    try {
      // Use ref to get up-to-date messages (avoids stale closure)
      // Grab the last 6 messages BEFORE the new one was added (i.e. history)
      const currentMessages = messagesRef.current;
      const historyForAPI = currentMessages
        .slice(-7, -1) // last 6 before the just-added user message
        .map(({ role, content }) => ({ role, content }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, history: historyForAPI }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorMessage =
          data.error ||
          "I'm having trouble responding right now. Please try again in a moment.";
        addMessage({ role: 'assistant', content: errorMessage });
        return;
      }

      addMessage({ role: 'assistant', content: data.reply });
    } catch {
      addMessage({
        role: 'assistant',
        content:
          "I'm having trouble connecting right now. Please check your internet and try again.",
      });
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating trigger button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsDrawerOpen(true)}
        title="Open wellness companion"
        className="fixed bottom-4 right-20 z-50 flex items-center gap-2 rounded-full shadow-xl"
        style={{
          background: 'linear-gradient(135deg, #E8A882, #C4714A)',
          padding: '14px 18px',
          border: '1.5px solid rgba(196,113,74,0.3)',
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1.8"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <span className="font-body text-xs text-white font-medium hidden sm:inline">
          Chat
        </span>
      </motion.button>

      <AnimatePresence>
        {isDrawerOpen && (
          <ChatDrawer
            onClose={() => setIsDrawerOpen(false)}
            onSendMessage={sendMessageToAPI}
          />
        )}
      </AnimatePresence>
    </>
  );
}