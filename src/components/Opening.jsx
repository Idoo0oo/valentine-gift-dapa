import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Opening = ({ onOpen }) => {
  return (
    <motion.div 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#fdf2f8]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-center relative z-10 p-8"
      >
        <div className="mb-8 relative flex justify-center">
          <div className="absolute inset-0 bg-rose-400 blur-3xl opacity-20 rounded-full w-24 h-24 mx-auto animate-pulse"></div>
          <Heart size={64} className="text-rose-400 drop-shadow-lg" strokeWidth={1} />
        </div>
        
        <h1 className="font-display text-4xl md:text-5xl text-rose-900 tracking-wide mb-2 italic">
          The Story of Us
        </h1>
        <p className="text-rose-400 text-xs md:text-sm tracking-[0.2em] uppercase mb-12 font-light">
          A visual journey
        </p>

        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.8)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpen}
          className="group relative px-10 py-4 bg-white/40 backdrop-blur-md border border-white/60 rounded-full text-rose-800 text-sm tracking-widest uppercase transition-all shadow-xl hover:shadow-rose-200/50"
        >
          <span className="relative z-10">Begin Experience</span>
          <div className="absolute inset-0 rounded-full bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default Opening;