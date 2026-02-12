import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, Sparkles } from 'lucide-react';

const Letter = ({ content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const letterText = content?.letter?.text || 
    "Hai sayang,\n\nAku cuma mau bilang terima kasih. Terima kasih sudah jadi bagian terbaik di hidupku. Aku bersyukur banget bisa kenal kamu, ketawa bareng kamu, dan lewatin hari-hari sama kamu.\n\nHappy Valentine's Day! Semoga kita bisa terus sama-sama ya. I love you more than words can say. ❤️";

  const paragraphs = letterText.split('\n\n');

  return (
    <section className="py-12 px-4 min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-[#fff5f7]">
      
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 opacity-40">
        <div className="absolute top-10 left-10 w-32 h-32 bg-rose-200 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-pink-200 rounded-full blur-3xl" />
      </div>

      <div className="max-w-2xl w-full mx-auto flex flex-col items-center">
        
        {/* --- DYNAMIC HEADER --- */}
        <div className="text-center z-20 transition-all duration-1000">
            <AnimatePresence mode="wait">
                {!isOpen ? (
                    <motion.div
                        key="header-closed"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="mb-8"
                    >
                        <h2 className="text-3xl md:text-4xl font-serif italic text-rose-900 mb-3">
                            A Secret Letter
                        </h2>
                        <p className="text-rose-400 text-[10px] tracking-[0.4em] uppercase font-medium">
                            Click the seal to reveal
                        </p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="header-open"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mb-6"
                    >
                        <div className="flex items-center justify-center gap-2 mb-1">
                             <Sparkles className="w-3 h-3 text-rose-300" />
                             <span className="text-[10px] font-bold tracking-[0.3em] text-rose-400 uppercase">My Confession</span>
                             <Sparkles className="w-3 h-3 text-rose-300" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-serif italic text-rose-900">
                            Words from the Heart
                        </h2>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* --- ENVELOPE & PAPER AREA --- */}
        <div className="relative w-full flex justify-center items-start min-h-[400px]">
          
          {/* Envelope (Hanya muncul saat tertutup) */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div
                initial={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                whileHover={{ y: -5 }}
                className="absolute w-full max-w-sm aspect-[4/3] bg-white rounded-lg shadow-[0_20px_50px_rgba(225,190,202,0.5)] flex items-center justify-center border border-rose-50 cursor-pointer z-30"
                onClick={() => setIsOpen(true)}
              >
                <div className="absolute inset-4 border border-dashed border-rose-100 rounded-md" />
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 rounded-full bg-rose-500 shadow-inner flex items-center justify-center border-4 border-white z-10"
                >
                  <Heart size={28} className="text-white fill-white" />
                </motion.div>
                <div className="absolute bottom-6 text-[10px] text-rose-300 tracking-tighter italic">Personal & Confidential</div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* The Paper (Surat) */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 100 }}
                className="relative bg-[#fffdfa] w-full p-8 md:p-12 rounded-sm shadow-xl border border-stone-100 flex flex-col z-20 overflow-hidden"
              >
                {/* Texture Kertas */}
                <div className="absolute inset-0 opacity-40 pointer-events-none" 
                     style={{ backgroundImage: 'radial-gradient(#e5e7eb 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }} />
                
                <div className="relative z-10">
                    <div className="flex justify-between items-center mb-10 border-b border-rose-50 pb-4">
                        <span className="text-[10px] uppercase tracking-widest text-rose-300 font-sans font-semibold">Dear You,</span>
                        <span className="text-[10px] font-sans text-stone-400">
                            {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                    </div>

                    {/* Body Text: Diperkecil & diperjelas */}
                    <div className="text-stone-700 font-serif leading-relaxed text-base md:text-[17px] space-y-5 antialiased">
                        {paragraphs.map((para, idx) => (
                            <motion.p
                                key={idx}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 + (idx * 0.15) }}
                            >
                                {para}
                            </motion.p>
                        ))}
                    </div>

                    {/* Signature */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="mt-12 pt-6 border-t border-rose-50 text-right"
                    >
                        <p className="text-[9px] text-rose-300 uppercase tracking-[0.3em] mb-2">Sincerely Yours,</p>
                        <p className="text-2xl font-serif italic text-rose-700">{content?.couple?.boy || "Your Love"}</p>
                    </motion.div>
                </div>

                <button 
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 text-stone-300 hover:text-rose-400 transition-colors"
                >
                  <X size={18} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
};

export default Letter;