import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, RefreshCw, Stars } from 'lucide-react';
import confetti from 'canvas-confetti';

const Surprise = () => {
  const [isVisible, setIsVisible] = useState(false);

  const handleReveal = () => {
    setIsVisible(true);
    // Efek Confetti yang lebih elegan (Gold & Pink)
    const duration = 2000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#e11d48', '#fb7185', '#ffd700'] // Rose & Gold
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#e11d48', '#fb7185', '#ffd700']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  return (
    <section className="relative py-32 px-6 min-h-[60vh] flex flex-col items-center justify-center overflow-hidden bg-rose-50/50">
      
      {/* Background Pattern (Grid Halus) */}
      <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(#e11d48 0.5px, transparent 0.5px)', 
          backgroundSize: '24px 24px', 
          opacity: 0.05 
      }}></div>

      <div className="max-w-3xl w-full mx-auto relative z-10 text-center">
        
        <AnimatePresence mode="wait">
          {!isVisible ? (
            /* --- STATE 1: TOMBOL REVEAL (Minimalis) --- */
            <motion.div
              key="trigger"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="relative">
                 <div className="absolute inset-0 bg-rose-400 blur-2xl opacity-20 rounded-full animate-pulse" />
                 <motion.button
                    onClick={handleReveal}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative px-10 py-4 bg-white border border-rose-100 rounded-full shadow-xl text-rose-900 font-display text-xl tracking-wide hover:shadow-2xl hover:border-rose-200 transition-all flex items-center gap-3"
                  >
                    <Stars size={20} className="text-rose-400" />
                    <span>Open Final Surprise</span>
                    <Stars size={20} className="text-rose-400" />
                  </motion.button>
              </div>
              <p className="text-rose-400 text-xs tracking-[0.3em] uppercase opacity-70">
                Tap to complete our story
              </p>
            </motion.div>
          ) : (
            /* --- STATE 2: PESAN AKHIR (Clean Typography) --- */
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              {/* Ikon Hati Statis & Elegan */}
              <motion.div 
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="mb-8 p-6 bg-white rounded-full shadow-lg border border-rose-50"
              >
                <Heart size={48} className="text-rose-500 fill-rose-500" />
              </motion.div>

              {/* Teks Utama */}
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="font-display text-5xl md:text-7xl text-rose-900 mb-6 italic leading-tight"
              >
                I Love You, <br/> Always.
              </motion.h2>

              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100px" }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="h-1 bg-gradient-to-r from-rose-300 to-rose-500 rounded-full mb-8"
              />

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-rose-800/70 font-sans text-lg md:text-xl font-light max-w-lg leading-relaxed mb-12"
              >
                Terima kasih sudah menjadi alasan bahagiaku setiap hari. <br/>
                Happy Valentine's Day, Sayang. ❤️
              </motion.p>

              {/* Tombol Replay */}
              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                onClick={() => window.location.reload()}
                className="group flex items-center gap-2 px-6 py-2 bg-transparent border border-rose-200 rounded-full text-rose-400 text-sm hover:bg-rose-50 hover:text-rose-600 transition-all"
              >
                <RefreshCw size={14} className="group-hover:rotate-180 transition-transform duration-500" /> 
                Replay From Start
              </motion.button>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Surprise;