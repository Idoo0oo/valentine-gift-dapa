import React, { useState, useRef, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, Loader2 } from 'lucide-react';
import Opening from './components/Opening'; // Opening tetap di-import langsung agar cepat muncul

// --- LAZY LOAD SEMUA KOMPONEN BERAT ---
// Kode ini tidak akan didownload sampai user klik "Open"
const FloatingHearts = lazy(() => import('./components/FloatingHearts'));
const Hero = lazy(() => import('./components/Hero'));
const TimeTogether = lazy(() => import('./components/TimeTogether'));
const Memories = lazy(() => import('./components/Memories'));
const FunnySection = lazy(() => import('./components/FunnySection'));
const Quiz = lazy(() => import('./components/Quiz'));
const SecretNotes = lazy(() => import('./components/SecretNotes'));
const Reasons = lazy(() => import('./components/Reasons'));
const Letter = lazy(() => import('./components/Letter'));
const BucketList = lazy(() => import('./components/BucketList'));
const Surprise = lazy(() => import('./components/Surprise'));

import { content } from './data/content';

// Komponen Loading Sederhana
const LoadingFallback = () => (
  <div className="w-full h-40 flex items-center justify-center text-rose-400">
    <Loader2 className="animate-spin" size={32} />
  </div>
);

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Inisialisasi Audio hanya saat diperlukan (hemat memori)
  const handleOpen = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/music.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }
    
    setIsOpened(true);
    setIsPlaying(true);
    
    audioRef.current.play().catch(e => console.warn("Audio autoplay blocked", e));
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen relative bg-[#fdf2f8] text-rose-900 overflow-hidden font-sans selection:bg-rose-200 selection:text-rose-900">
      
      {/* Background Noise (Pure CSS implementation is better if possible, but keep simple for now) */}
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      <AnimatePresence mode="wait">
        {!isOpened && (
          <Opening key="opening" onOpen={handleOpen} />
        )}
      </AnimatePresence>

      {isOpened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }} // Kurangi durasi agar terasa lebih snappy
          className="relative z-10"
        >
          {/* Suspense menangani loading state saat komponen lazy di-download */}
          <Suspense fallback={null}>
             <FloatingHearts />
          </Suspense>

          <button 
            onClick={toggleMusic}
            className="fixed top-6 right-6 z-50 p-3 bg-white/40 backdrop-blur-md rounded-full shadow-lg border border-white/50 text-rose-600 active:scale-95 transition-all duration-300"
            aria-label="Toggle Music"
          >
            {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>

          <main className="space-y-12 md:space-y-20 pb-20">
            <Suspense fallback={<LoadingFallback />}>
              <Hero content={content} />
            </Suspense>
            
            <Suspense fallback={<LoadingFallback />}>
              <TimeTogether startDate={content.startDate} />
            </Suspense>

            {/* Render komponen berat lain secara bertahap atau sekaligus di dalam Suspense */}
            <Suspense fallback={<LoadingFallback />}>
              <Memories memories={content.memories} timeline={content.timeline} />
              <FunnySection items={content.funnyMoments} />
              <Quiz questions={content.quiz} />
              <Reasons reasons={content.reasons} />
              <SecretNotes notes={content.secretNotes} />
              <Letter content={content} />
              <BucketList items={content.bucketList} />
              <Surprise />
            </Suspense>

          </main>
          
          <footer className="py-12 text-center text-rose-400 font-light text-sm tracking-widest uppercase opacity-80">
            Made with ❤️ for {content.couple.girl}
          </footer>

        </motion.div>
      )}
    </div>
  );
}

export default App;