import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ content }) => {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="z-10 relative"
      >
        <span className="block text-rose-400 text-sm tracking-[0.3em] uppercase mb-4 animate-pulse">
          Valentine's Edition
        </span>
        
        <h1 className="font-display text-7xl md:text-9xl text-rose-900 mb-2 leading-tight mix-blend-multiply opacity-90">
          For You
        </h1>
        
        <div className="h-[1px] w-24 bg-rose-300 mx-auto my-6"></div>

        <p className="font-handwriting text-3xl md:text-4xl text-rose-500 transform -rotate-2">
          {content.hero.subtitle}
        </p>
      </motion.div>

      {/* Scroll Indicator yang aesthetic */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1, y: [0, 10, 0] }} 
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-rose-300 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;