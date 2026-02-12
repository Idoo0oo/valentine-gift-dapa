import React from 'react';
import { motion } from 'framer-motion';
import { 
  Star, 
  Film, 
  MapPin, 
  Utensils, 
  Camera, 
  Music, 
  Laugh,
  Sparkles
} from 'lucide-react';

// Mapping string dari content.js ke Component Lucide
const iconMap = {
  movie: Film,
  map: MapPin,
  food: Utensils,
  camera: Camera,
  music: Music,
  default: Laugh
};

const FunnySection = ({ items }) => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background Blobs (Decoration) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-yellow-200/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-rose-200/30 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
             initial={{ opacity: 0, scale: 0.5 }}
             whileInView={{ opacity: 1, scale: 1 }}
             className="inline-block p-3 bg-white rounded-full shadow-md mb-4"
          >
            <Sparkles className="w-8 h-8 text-yellow-400 fill-yellow-400" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl text-rose-900 mb-4 italic"
          >
            Your Cutest Quirks
          </motion.h2>
          <p className="text-rose-500 font-light text-sm tracking-widest uppercase">
            Hal-hal kecil yang bikin aku jatuh cinta
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <FunnyCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FunnyCard = ({ item, index }) => {
  const randomRotate = Math.random() * 6 - 3;
  
  // Ambil icon dari map, kalau tidak ada pakai default
  const IconComponent = iconMap[item.icon] || iconMap.default;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        scale: 1.05, 
        rotate: 0,
        y: -10,
        transition: { type: "spring", stiffness: 300 } 
      }}
      className="relative group"
    >
      <div 
        className="
          relative bg-white/60 backdrop-blur-xl 
          border border-white/80 
          p-8 rounded-3xl 
          shadow-lg hover:shadow-2xl hover:shadow-rose-200/40 
          transition-all duration-300
          flex flex-col items-center text-center gap-6
          overflow-hidden
        "
        style={{ transform: `rotate(${randomRotate}deg)` }}
      >
        {/* Animated Background Gradient inside card */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-rose-50/50 to-rose-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Lucide Icon with Premium Style */}
        <motion.div 
          className="
            w-24 h-24 rounded-full bg-rose-50 border border-rose-100 
            flex items-center justify-center
            text-rose-400 group-hover:text-rose-600
            shadow-inner
          "
          whileHover={{ 
            scale: 1.1, 
            rotate: [0, -10, 10, 0],
          }}
        >
          {/* Render Icon Dinamis di sini */}
          <IconComponent 
            size={48} 
            strokeWidth={1.5} // Garis tipis biar premium
            className="transition-colors duration-300"
          />
        </motion.div>

        <div className="relative z-10">
          <p className="text-rose-900 font-medium text-lg leading-relaxed mb-4">
            "{item.text}"
          </p>
          
          {/* Cuteness Rating */}
          <div className="inline-flex items-center gap-1 bg-white/80 px-4 py-1.5 rounded-full border border-rose-100 shadow-sm">
            <span className="text-[10px] text-rose-400 font-bold uppercase tracking-wider mr-1">Cuteness</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star 
                key={star} 
                size={10} 
                className="fill-rose-400 text-rose-400" 
              />
            ))}
          </div>
        </div>

        {/* Decorative Tape */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-rose-200/30 backdrop-blur-sm border border-white/40 rotate-1 shadow-sm opacity-80" />
      </div>
    </motion.div>
  );
};

export default FunnySection;