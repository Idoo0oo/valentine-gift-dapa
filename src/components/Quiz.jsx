import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Trophy, ArrowRight, RefreshCcw, Heart, ClipboardList } from 'lucide-react';
import confetti from 'canvas-confetti'; // Opsional: Kalau tidak ada, efek confetti visual tetap jalan via motion

const Quiz = ({ questions }) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const handleAnswer = (optionIndex) => {
    const correct = optionIndex === questions[currentQ].answer;
    setSelectedOption(optionIndex);
    setIsCorrect(correct);

    if (correct) {
      setScore(score + 1);
      // Efek getar kecil jika benar
      if (navigator.vibrate) navigator.vibrate(50);
    } else {
       // Efek getar panjang jika salah
       if (navigator.vibrate) navigator.vibrate([50, 100, 50]);
    }

    // Delay sebelum lanjut ke pertanyaan berikutnya
    setTimeout(() => {
      setSelectedOption(null);
      setIsCorrect(null);
      if (currentQ < questions.length - 1) {
        setCurrentQ(currentQ + 1);
      } else {
        setShowResult(true);
        // Trigger confetti jika skor sempurna (perlu install canvas-confetti, atau hapus baris ini)
        if (score + (correct ? 1 : 0) === questions.length) triggerConfetti(); 
      }
    }, 1500);
  };

  const triggerConfetti = () => {
    // Basic confetti effect if package exists, otherwise safe to ignore
    try {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        window.confetti && window.confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        window.confetti && window.confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    } catch (e) {}
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-2xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center mb-12">
          <motion.div
                               initial={{ opacity: 0, scale: 0.5 }}
                               whileInView={{ opacity: 1, scale: 1 }}
                               className="inline-block p-3 bg-white rounded-full shadow-md mb-4"
                            >
                              <ClipboardList className="w-8 h-8 text-yellow-400 fill-yellow-400" />
                            </motion.div>
          <h2 className="font-display text-4xl text-rose-900 mb-2 italic">
            How Well Do You Know Us?
          </h2>
          <p className="text-rose-500 text-sm tracking-widest uppercase">
            Coba kamu jawab beberapa quiz ini bb
          </p>
        </div>

        {/* Main Card Container */}
        <div className="relative bg-white/40 backdrop-blur-xl border border-white/60 rounded-3xl shadow-2xl overflow-hidden min-h-[400px]">
          
          {/* Progress Bar */}
          {!showResult && (
            <div className="absolute top-0 left-0 w-full h-1.5 bg-rose-100">
              <motion.div 
                className="h-full bg-rose-500"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          )}

          <div className="p-8 md:p-10">
            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.div
                  key={currentQ}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Question Number */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-bold text-rose-400 tracking-widest uppercase">
                      Question {currentQ + 1} of {questions.length}
                    </span>
                    <Heart size={16} className="text-rose-300 fill-rose-300 animate-pulse" />
                  </div>

                  {/* Question Text */}
                  <h3 className="text-2xl md:text-3xl font-medium text-rose-950 mb-8 leading-snug">
                    {questions[currentQ].question}
                  </h3>

                  {/* Options Grid */}
                  <div className="grid gap-4">
                    {questions[currentQ].options.map((option, idx) => {
                        // Logic coloring
                        const isSelected = selectedOption === idx;
                        const isCorrectAnswer = idx === questions[currentQ].answer;
                        
                        let buttonStyle = "bg-white/80 hover:bg-white border-white"; // Default
                        let icon = <ArrowRight size={18} className="opacity-0 group-hover:opacity-50 transition-opacity" />;

                        // Jika user sudah memilih
                        if (selectedOption !== null) {
                            if (isSelected) {
                                if (isCorrect) {
                                    buttonStyle = "bg-green-100 border-green-300 text-green-800";
                                    icon = <CheckCircle2 size={20} className="text-green-600" />;
                                } else {
                                    buttonStyle = "bg-red-100 border-red-300 text-red-800";
                                    icon = <XCircle size={20} className="text-red-600" />;
                                }
                            } else if (isCorrectAnswer) {
                                // Tunjukkan jawaban yang benar jika user salah
                                buttonStyle = "bg-green-50 border-green-200 text-green-800 opacity-60";
                                icon = <CheckCircle2 size={20} className="text-green-600" />;
                            } else {
                                buttonStyle = "opacity-50 grayscale";
                            }
                        }

                        return (
                            <motion.button
                                key={idx}
                                disabled={selectedOption !== null}
                                onClick={() => handleAnswer(idx)}
                                whileHover={selectedOption === null ? { scale: 1.02, x: 4 } : {}}
                                whileTap={selectedOption === null ? { scale: 0.98 } : {}}
                                className={`
                                    group relative w-full p-4 md:p-5 rounded-2xl border-2 
                                    text-left font-medium transition-all duration-300
                                    flex justify-between items-center shadow-sm
                                    ${buttonStyle}
                                `}
                            >
                                <span className="text-base md:text-lg">{option}</span>
                                {icon}
                            </motion.button>
                        );
                    })}
                  </div>
                </motion.div>
              ) : (
                /* RESULT SCREEN */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div 
                    initial={{ rotate: -10, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="inline-flex items-center justify-center w-24 h-24 bg-yellow-100 rounded-full mb-6 border-4 border-yellow-200 shadow-xl"
                  >
                    <Trophy size={48} className="text-yellow-500 fill-yellow-500" />
                  </motion.div>

                  <h3 className="font-display text-4xl text-rose-900 mb-2">Quiz Completed!</h3>
                  <p className="text-rose-500 mb-8">
                    Kamu menjawab benar <span className="font-bold text-rose-700 text-xl">{score}</span> dari {questions.length} pertanyaan.
                  </p>

                  <div className="bg-white/50 p-6 rounded-2xl border border-rose-100 mb-8 max-w-sm mx-auto">
                    <p className="italic text-rose-800 text-lg">
                        "{score === questions.length 
                            ? "Gokilll, I Love Youu adikk ❤️" 
                            : score > questions.length / 2 
                            ? "Not bad! Tapi kita butuh deep talk lagi nih 😋"
                            : "Waduh... hukumannya peluk aku 5 menit! 😤"
                        }"
                    </p>
                  </div>

                  <button
                    onClick={resetQuiz}
                    className="inline-flex items-center gap-2 px-8 py-3 bg-rose-500 text-white rounded-full font-medium shadow-lg hover:bg-rose-600 hover:shadow-rose-300/50 transition-all hover:-translate-y-1"
                  >
                    <RefreshCcw size={18} />
                    Main Lagi
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quiz;