import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let interval;
    if (progress < 100) {
      // Smoothly increment to 100 over ~2.5 - 3 seconds
      interval = setInterval(() => {
        setProgress(prev => {
          const increment = Math.floor(Math.random() * 3) + 1; // 1 to 3
          const next = prev + increment;
          if (next >= 100) {
            clearInterval(interval);
            // Pause at 100% before triggering exit zoom
            setTimeout(() => {
              setIsLoading(false);
              if (onComplete) onComplete();
            }, 300);
            return 100;
          }
          return next;
        });
      }, 40);
    }
    return () => clearInterval(interval);
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden pointer-events-none"
        >
          <style>{`
            @keyframes wave-slide-x {
              from { background-position-x: 0px; }
              to { background-position-x: 1000px; }
            }
            .wave-text-fill {
              background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 2000' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='0%25'%3E%3Cstop offset='0%25' stop-color='%23ec4899'/%3E%3Cstop offset='50%25' stop-color='%23a855f7'/%3E%3Cstop offset='100%25' stop-color='%2306b6d4'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M0,1000 Q250,800 500,1000 T1000,1000 L1000,2000 L0,2000 Z' fill='url(%23g)'/%3E%3C/svg%3E");
              background-size: 1000px 200%;
              background-repeat: repeat-x;
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              animation: wave-slide-x 3s linear infinite;
              transition: background-position-y 0.1s ease-out;
            }
          `}</style>

          {/* Background Layer - Updated to match website dark theme */}
          <motion.div 
            className="absolute inset-0 bg-slate-950"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Main Text Zoom Container */}
          <motion.div
            exit={{ scale: 80 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="relative z-10 text-5xl md:text-7xl lg:text-[9rem] font-black uppercase tracking-tighter leading-none"
          >
            {/* Background Text (Dimmed) */}
            <div className="text-white/10 whitespace-nowrap">
              ASIVIX UIUX
            </div>

            {/* Foreground Wavy Fill Text */}
            <div 
              className="absolute top-0 left-0 whitespace-nowrap wave-text-fill"
              style={{ backgroundPositionY: `${progress}%` }}
            >
              ASIVIX UIUX
            </div>
          </motion.div>

          {/* Minimalist Loading Counter */}
          <motion.div 
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute bottom-10 z-10 text-xs md:text-sm font-mono text-cyan-400/80 tracking-widest"
          >
            LOADING... {progress} %
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
