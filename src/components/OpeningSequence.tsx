import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface OpeningSequenceProps {
  onComplete: () => void;
}

export const OpeningSequence = ({ onComplete }: OpeningSequenceProps) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Timeline of events
    const timers = [
      setTimeout(() => setStage(1), 500),   // Light dot appears
      setTimeout(() => setStage(2), 1500),  // Logo expands
      setTimeout(() => setStage(3), 5000),  // Fade out screen
      setTimeout(() => onComplete(), 6500)  // Complete sequence
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage < 3 && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          exit={{ opacity: 0, transition: { duration: 1.5, ease: 'easeInOut' } }}
        >
          {stage === 1 && (
            <motion.div
              initial={{ scale: 0, opacity: 0, filter: 'blur(20px)' }}
              animate={{ scale: 1, opacity: 1, filter: 'blur(2px)' }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="w-2 h-2 bg-white rounded-full shadow-[0_0_40px_10px_rgba(255,255,255,0.8)]"
            />
          )}

          {stage === 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }} // smooth apple-like ease
              className="relative flex flex-col items-center"
            >
              <motion.img
                src="/images/logo.png"
                alt="Logo SMK IT YASIBA"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-20 h-20 md:w-28 md:h-28 mb-6 drop-shadow-[0_0_20px_rgba(37,99,235,0.6)]"
              />
              <motion.h1
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl md:text-6xl font-bold tracking-[0.1em] md:tracking-[0.2em] text-white/90 uppercase light-sweep-mask"
              >
                SMK IT YASIBA
              </motion.h1>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 1.5 }}
                className="mt-4 text-sm md:text-lg tracking-[0.5em] text-white/50 uppercase"
              >
                Present
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
