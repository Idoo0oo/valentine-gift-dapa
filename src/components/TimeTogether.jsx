import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const TimeTogether = ({ startDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const start = new Date(startDate);
      const now = new Date();

      let years = now.getFullYear() - start.getFullYear();
      let months = now.getMonth() - start.getMonth();
      let days = now.getDate() - start.getDate();
      let hours = now.getHours() - start.getHours();
      let minutes = now.getMinutes() - start.getMinutes();
      let seconds = now.getSeconds() - start.getSeconds();

      if (seconds < 0) {
        seconds += 60;
        minutes--;
      }
      if (minutes < 0) {
        minutes += 60;
        hours--;
      }
      if (hours < 0) {
        hours += 24;
        days--;
      }
      if (days < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
      }
      if (months < 0) {
        months += 12;
        years--;
      }

      setTimeLeft({ years, months, days, hours, minutes, seconds });
    };

    const timer = setInterval(calculateTime, 1000);
    calculateTime();

    return () => clearInterval(timer);
  }, [startDate]);

  const timeUnits = [
    { label: "Years", value: timeLeft.years },
    { label: "Months", value: timeLeft.months },
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds, isHeartbeat: true },
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-300/20 blur-[120px] rounded-full -z-10" />

      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 space-y-4"
        >
          <h2 className="font-display text-5xl md:text-6xl text-rose-900 italic drop-shadow-sm">
            Time We've Spent Together
          </h2>
          <div className="flex items-center justify-center gap-3 text-rose-500 font-light tracking-widest uppercase text-sm">
             <span className="w-8 h-[1px] bg-rose-400/50"></span>
             <span>Since {new Date(startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
             <span className="w-8 h-[1px] bg-rose-400/50"></span>
          </div>
        </motion.div>

        {/* Premium Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 px-4">
          {timeUnits.map((item, index) => (
            <TimeUnitCard key={index} item={item} index={index} />
          ))}
        </div>
        
        <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-12 text-rose-800/60 italic font-display text-xl"
        >
            ...and counting every heartbeat.
        </motion.p>
      </div>
    </section>
  );
};

// Sub-component untuk Kartu Kaca
const TimeUnitCard = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, boxShadow: "0 20px 40px -10px rgba(244, 63, 94, 0.2)" }}
      className="relative group"
    >
      <div className="
        relative z-10 
        bg-white/40 backdrop-blur-xl 
        border border-white/60 
        rounded-2xl md:rounded-3xl 
        p-6 md:p-8 
        shadow-lg hover:shadow-xl hover:shadow-rose-100/50
        transition-all duration-500
        flex flex-col items-center justify-center gap-2
      ">
        
        {/* Animated Number */}
        <div className="relative flex items-baseline justify-center">
          <AnimatePresence mode='popLayout'>
            <motion.span
              key={item.value} // Key berubah = animasi trigger ulang
              initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -20, opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 20 }}
              className={`font-display text-5xl md:text-7xl ${item.isHeartbeat ? "text-rose-600" : "text-rose-900"}`}
            >
              {String(item.value).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>

          {/* Heartbeat Icon khusus untuk detik */}
          {item.isHeartbeat && (
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
              className="absolute -top-2 -right-6 hidden md:block"
            >
                <Heart size={20} className="fill-rose-500 text-rose-500" />
            </motion.div>
          )}
        </div>

        {/* Label */}
        <span className="text-rose-500 font-medium tracking-[0.2em] uppercase text-xs md:text-sm mt-2">
          {item.label}
        </span>
        
        {/* Shine Effect */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default TimeTogether;