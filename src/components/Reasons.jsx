import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sun } from 'lucide-react';

const Reasons = ({ reasons }) => {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-rose-300/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-block p-3 bg-white rounded-full shadow-md mb-4"
          >
            <Sun className="w-8 h-8 text-yellow-400 fill-yellow-400" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl text-rose-950 mb-6 italic"
          >
            Why I Love You
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-px w-24 bg-rose-400 mx-auto"
          />
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-6 text-rose-500 font-light text-sm tracking-[0.2em] uppercase"
          >
            Alasannya infinity, ini beberapa di antaranya bb
          </motion.p>
        </div>

        {/* Mosaic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <ReasonCard key={index} reason={reason} index={index} />
          ))}
        </div>

        {/* Footer Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-rose-400/60 font-handwriting text-2xl">
            ...and a million more reasons ❤️
          </p>
        </motion.div>

      </div>
    </section>
  );
};

const ReasonCard = ({ reason, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`
        group relative 
        bg-white/40 backdrop-blur-md 
        border border-white/50 
        rounded-3xl p-8 
        shadow-lg hover:shadow-xl hover:shadow-rose-100/50 
        transition-all duration-300 ease-out
        overflow-hidden
        flex flex-col justify-between
        min-h-[220px]
        hover:-translate-y-1
        ${index % 4 === 0 || index % 5 === 0 ? "lg:col-span-2" : "lg:col-span-1"} 
      `}
    >
      {/* Subtle Background on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50/0 to-rose-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Numbering */}
      <div className="absolute top-2 right-4 text-8xl font-display text-rose-900/5 font-bold select-none">
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Icon */}
      <div className="relative z-10 mb-6">
        <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center shadow-sm text-rose-400 group-hover:text-rose-500 transition-colors duration-200">
          <Heart size={20} className="fill-current" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <p className="text-rose-900 font-medium text-lg md:text-xl leading-relaxed">
          "{reason}"
        </p>
      </div>
    </motion.div>
  );
};

export default Reasons;