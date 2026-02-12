import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Image as ImageIcon, Camera } from 'lucide-react';

const Memories = ({ memories }) => {
  const containerRef = useRef(null);
  
  // STATE BARU: Untuk melacak kartu mana yang sedang diklik di HP
  const [activeIndex, setActiveIndex] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -30]);

  // Fungsi untuk menangani klik
  const handleCardClick = (index) => {
    // Jika kartu yang sama diklik lagi, tutup (toggle). Jika beda, buka yang baru.
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section ref={containerRef} className="py-24 px-6 bg-white/30 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
                  <motion.div
                     initial={{ opacity: 0, scale: 0.5 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     className="inline-block p-3 bg-white rounded-full shadow-md mb-4"
                  >
                    <Camera className="w-8 h-8 text-yellow-400 fill-yellow-400" />
                  </motion.div>
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="font-display text-4xl md:text-5xl text-rose-900 mb-4 italic"
                  >
                    Our Memories
                  </motion.h2>
                  <p className="text-rose-500 font-light text-sm tracking-widest uppercase">
                    Foto-foto kita yang penuh cerita
                  </p>
                </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {memories.map((memory, index) => {
            const imgUrl = typeof memory === 'string' ? memory : memory.url;
            const caption = typeof memory === 'string' ? `Memory #${index + 1}` : memory.caption;
            const desc = typeof memory === 'string' ? "" : memory.desc;
            
            const isLarge = index === 0 || index === 3 || index === 6; 
            const colSpan = isLarge ? "md:col-span-2" : "md:col-span-1";

            // Cek apakah kartu ini sedang aktif (diklik)
            const isActive = activeIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                onClick={() => handleCardClick(index)} // Tambahkan event Click disini
                className={`relative group rounded-3xl overflow-hidden shadow-xl border border-white/40 ${colSpan} bg-rose-100 cursor-pointer`}
              >
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src={imgUrl}
                    alt={caption}
                    loading="lazy"
                    decoding="async"
                    // LOGIC BARU: Scale jika (Active) ATAU (Hover)
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      isActive ? 'scale-110' : 'group-hover:scale-110'
                    }`}
                  />
                </div>

                {/* Overlay Gradient & Text */}
                {/* LOGIC BARU: Opacity 100 jika (Active) ATAU (Hover) */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-t from-rose-900/90 via-rose-900/40 to-transparent transition-opacity duration-300 flex flex-col justify-end p-6 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                >
                   <div 
                     className={`transition-transform duration-300 ${
                       isActive ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'
                     }`}
                   >
                      <div className="flex items-center gap-2 text-rose-200 mb-2">
                        <ImageIcon size={16} />
                        <span className="text-xs font-bold tracking-widest uppercase">Moment</span>
                      </div>
                      <h3 className="text-2xl font-display text-white italic mb-1">{caption}</h3>
                      {desc && <p className="text-rose-100 text-sm font-light opacity-90 line-clamp-2">{desc}</p>}
                   </div>
                </div>

                {/* Efek Kilau (Shining) */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Memories;