/* components/breathing/BreathingModal.tsx */
'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BreathingTool from './BreathingTool';

interface Props {
  trigger?: React.ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function BreathingModal({ trigger, isOpen: controlledOpen, onClose: controlledClose }: Props) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen  = controlledOpen  ?? internalOpen;
  const onClose = controlledClose ?? (() => setInternalOpen(false));
  const onOpen  = () => setInternalOpen(true);

  return (
    <>
      {trigger && (
        <span onClick={onOpen} style={{ cursor: 'pointer', display: 'inline-block' }}>
          {trigger}
        </span>
      )}

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50" style={{ background: 'rgba(42,26,18,0.4)', backdropFilter: 'blur(4px)' }}
              onClick={onClose}
            />
            <motion.div key="panel"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="fixed z-50 overflow-y-auto rounded-t-3xl md:rounded-3xl shadow-2xl"
              style={{ bottom: 0, left: 0, right: 0, maxHeight: '92vh' }}
              onClick={e => e.stopPropagation()}>
              <div className="relative">
                <div className="flex justify-center pt-3 pb-1"
                  style={{ background: '#FDFAF5', borderRadius: '24px 24px 0 0' }}>
                  <div className="w-10 h-1 rounded-full" style={{ background: '#EDE0C8' }} />
                </div>
                <button onClick={onClose}
                  className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(196,113,74,0.1)', color: '#C4714A', fontSize: '18px', border: 'none', cursor: 'pointer' }}>
                  ×
                </button>
                <BreathingTool compact onClose={onClose} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}