import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Sparkles, Lock, LockOpen } from 'lucide-react';

const SecretNotes = ({ notes }) => {
  const [activeNote, setActiveNote] = useState(null);
  const [unlockedNotes, setUnlockedNotes] = useState(new Set());

  useEffect(() => {
    if (activeNote) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [activeNote]);

  const handleNoteClick = (note) => {
    setActiveNote(note);
    setUnlockedNotes(prev => new Set([...prev, note.id]));
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-rose-500 via-pink-400 to-orange-300 py-16 px-4">
      
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{
               backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
               backgroundSize: '50px 50px'
             }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-white" />
            <span className="text-white text-sm font-medium tracking-wider uppercase">
              {unlockedNotes.size} / {notes.length} Unlocked
            </span>
          </div>
          
          <h2 className="font-display text-5xl md:text-7xl text-white mb-4 drop-shadow-lg">
            Secret Love Notes
          </h2>
          <p className="text-white/90 text-base md:text-lg font-light max-w-md mx-auto">
            Tap each bubble to reveal a hidden message 💕
          </p>
        </motion.div>

        {/* Grid Layout - Responsive & Structured */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {notes.map((note, index) => (
            <NoteBubble 
              key={note.id} 
              note={note}
              index={index}
              isUnlocked={unlockedNotes.has(note.id)}
              onClick={() => handleNoteClick(note)} 
            />
          ))}
        </div>

        {/* Progress Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="inline-flex flex-col items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-4 rounded-2xl">
            <div className="flex gap-1.5">
              {notes.map((note) => (
                <motion.div
                  key={note.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: note.id * 0.05 }}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    unlockedNotes.has(note.id) ? 'bg-white' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
            <p className="text-white/70 text-xs">
              {unlockedNotes.size === notes.length ? '✨ All messages discovered!' : 'Keep exploring...'}
            </p>
          </div>
        </motion.div>

      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
            onClick={() => setActiveNote(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotateY: -90 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              exit={{ scale: 0.8, opacity: 0, rotateY: 90 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-lg bg-gradient-to-br from-white to-rose-50 rounded-3xl p-8 md:p-12 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setActiveNote(null)}
                className="absolute top-4 right-4 text-rose-400 hover:text-rose-600 hover:rotate-90 transition-all duration-300 p-2 hover:bg-rose-100 rounded-full"
              >
                <X size={24} />
              </button>

              {/* Unlocked Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
              >
                <LockOpen className="w-8 h-8 text-white" />
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-3xl md:text-4xl font-handwriting text-rose-900 mb-6 leading-relaxed text-center">
                  "{activeNote.text}"
                </h3>

                <div className="flex justify-center items-center gap-3 mt-8">
                  <Heart className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" />
                  <span className="text-rose-400 text-sm tracking-widest uppercase">Message #{activeNote.id}</span>
                  <Heart className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" />
                </div>
              </motion.div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-rose-300/30 to-pink-300/30 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-orange-300/30 to-rose-300/30 rounded-full blur-2xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// Note Bubble Component
const NoteBubble = ({ note, index, isUnlocked, onClick }) => {
  const colors = [
    'from-rose-400 to-rose-500',
    'from-pink-400 to-pink-500',
    'from-orange-400 to-orange-500',
    'from-rose-500 to-pink-500',
  ];

  const colorClass = colors[index % colors.length];

  return (
    <motion.button
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ 
        delay: index * 0.05,
        type: 'spring',
        stiffness: 200
      }}
      whileHover={{ scale: 1.05, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="relative aspect-square w-full group"
    >
      {/* Main Bubble */}
      <div className={`
        absolute inset-0
        bg-gradient-to-br ${colorClass}
        rounded-3xl
        shadow-xl shadow-black/20
        group-hover:shadow-2xl group-hover:shadow-black/30
        transition-all duration-300
        flex flex-col items-center justify-center
        p-4
        ${isUnlocked ? 'ring-4 ring-white/50' : ''}
      `}>
        {/* Icon */}
        {isUnlocked ? (
          <LockOpen className="w-8 h-8 md:w-10 md:h-10 text-white mb-2" />
        ) : (
          <Lock className="w-8 h-8 md:w-10 md:h-10 text-white mb-2 group-hover:animate-bounce" />
        )}
        
        {/* Number */}
        <span className="text-white font-bold text-lg md:text-xl">
          #{note.id}
        </span>

        {/* Unlocked Badge */}
        {isUnlocked && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-2 -right-2 bg-white rounded-full p-1.5 shadow-lg"
          >
            <Sparkles className="w-3 h-3 text-rose-500" />
          </motion.div>
        )}

        {/* Pulsing Ring */}
        {!isUnlocked && (
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute inset-0 rounded-3xl border-2 border-white/50"
          />
        )}
      </div>

      {/* Glow Effect */}
      <div className={`
        absolute inset-0 rounded-3xl
        bg-gradient-to-br ${colorClass}
        opacity-0 group-hover:opacity-50
        blur-xl
        transition-opacity duration-300
        -z-10
      `} />
    </motion.button>
  );
};

export default SecretNotes;