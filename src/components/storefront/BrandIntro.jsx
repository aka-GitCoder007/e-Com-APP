import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../../data/storeConfig';

const INTRO_SESSION_KEY = 'atelier_intro_seen';

export default function BrandIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    try {
      return !window.sessionStorage.getItem(INTRO_SESSION_KEY);
    } catch {
      return false;
    }
  });

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // ignore sessionStorage errors
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(dismiss, prefersReducedMotion ? 1200 : 2800);
    return () => clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8F5F0] px-6 text-center"
          role="dialog"
          aria-label="Welcome to our shop"
        >
          {/* Subtle decorative border frame */}
          <div className="absolute inset-4 sm:inset-8 border border-[#E8DED0] pointer-events-none" />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-sm bg-[#242321] text-[#F8F5F0] flex items-center justify-center font-serif text-2xl sm:text-3xl tracking-[0.2em] font-semibold shadow-sm">
              {STORE_CONFIG.shortName}
            </div>

            <motion.h1
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mt-6 font-serif text-2xl sm:text-4xl tracking-[0.22em] font-medium text-[#242321]"
            >
              {STORE_CONFIG.storeName}
            </motion.h1>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="w-16 h-[1px] bg-[#9A8065] my-5"
            />

            <motion.p
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="text-xs sm:text-sm tracking-[0.35em] uppercase text-[#9A8065] font-medium"
            >
              {STORE_CONFIG.welcomeMessage}
            </motion.p>
          </motion.div>

          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.4 }}
            onClick={dismiss}
            className="mt-12 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#242321]/70 hover:text-[#242321] border-b border-transparent hover:border-[#242321] pb-0.5 transition-all cursor-pointer"
          >
            Skip Intro <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

