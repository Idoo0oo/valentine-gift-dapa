import React from 'react';
import { motion } from 'framer-motion';
import { Check, CircleDashed, Plane, Sparkles, Trophy } from 'lucide-react';

const BucketList = ({ items }) => {
  const completedCount = items.filter(item => item.done).length;
  const percent = Math.round((completedCount / items.length) * 100);

  return (
    <section className="py-24 px-6 relative overflow-hidden bg-rose-50/30">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-rose-200/20 rounded-full blur-[80px]" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-purple-200/20 rounded-full blur-[80px]" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* HEADER & PROGRESS */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl md:text-5xl text-rose-900 mb-6 italic"
          >
            Our Adventures
          </motion.h2>

          {/* Progress Bar Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="inline-flex flex-col items-center bg-white/60 backdrop-blur-md px-8 py-4 rounded-2xl border border-white shadow-sm"
          >
            <div className="flex items-center gap-3 mb-2">
              <Trophy size={20} className="text-yellow-500 fill-yellow-500" />
              <span className="text-rose-900 font-bold tracking-wider text-sm uppercase">
                Journey Progress: {percent}%
              </span>
            </div>
            
            {/* The Bar */}
            <div className="w-64 h-2 bg-rose-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: `${percent}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                className="h-full bg-gradient-to-r from-rose-400 to-rose-600 rounded-full relative"
              >
                {/* Shimmer effect on progress bar */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
              </motion.div>
            </div>
            <p className="text-xs text-rose-400 mt-2 font-medium">
              {completedCount} of {items.length} dreams unlocked
            </p>
          </motion.div>
        </div>

        {/* GRID ITEMS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <BucketItem key={index} item={item} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

// Sub Component: Kartu Satuan
const BucketItem = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="group relative"
    >
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`
          relative h-full p-6 rounded-3xl transition-all duration-300 overflow-hidden
          flex flex-col gap-4 min-h-[160px] justify-between
          ${item.done 
            ? "bg-white border border-rose-100 shadow-lg shadow-rose-100/50 hover:shadow-xl hover:shadow-rose-200/60" 
            : "bg-white/40 backdrop-blur-sm border-2 border-dashed border-rose-200/60 hover:border-rose-300 hover:bg-white/60 hover:shadow-md"
          }
        `}
      >
        
        {/* Icon Status */}
        <div className="flex justify-between items-start">
          <motion.div 
            className={`
              w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
              ${item.done 
                ? "bg-green-100 text-green-600" 
                : "bg-rose-50 text-rose-300 group-hover:text-rose-500 group-hover:bg-rose-100"
              }
            `}
            whileHover={item.done ? { rotate: 360, scale: 1.1 } : { scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            {item.done ? (
              <Check size={20} strokeWidth={3} />
            ) : (
              <CircleDashed size={20} className="group-hover:animate-spin" style={{ animationDuration: '3s' }} />
            )}
          </motion.div>

          {/* Sticker 'Completed' */}
          {item.done && (
            <motion.div 
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: -12 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.08, type: "spring" }}
              className="opacity-80 border-2 border-green-200 px-2 py-0.5 rounded text-[10px] font-bold text-green-600 uppercase tracking-widest bg-green-50/50"
            >
              Achieved
            </motion.div>
          )}
        </div>

        {/* Text */}
        <div className="relative z-10">
          <h3 className={`
            text-lg font-medium leading-snug transition-colors duration-300
            ${item.done ? "text-rose-900" : "text-rose-900/60 group-hover:text-rose-900"}
          `}>
            {item.text}
          </h3>
        </div>

        {/* Decoration (Plane Icon for pending) */}
        {!item.done && (
          <div className="absolute bottom-4 right-4 text-rose-200 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:translate-x-2 group-hover:-translate-y-2">
            <Plane size={24} />
          </div>
        )}

        {/* Sparkles for DONE items */}
        {item.done && (
          <div className="absolute top-2 left-2 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Sparkles size={16} className="animate-pulse" />
          </div>
        )}

        {/* Shine Effect for DONE items */}
        {item.done && (
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        )}

      </motion.div>
    </motion.div>
  );
};

export default BucketList;