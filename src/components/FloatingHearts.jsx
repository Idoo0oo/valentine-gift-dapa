import React, { useMemo } from 'react';
import { Heart } from 'lucide-react';

const FloatingHearts = () => {
  // Gunakan useMemo agar kalkulasi hanya terjadi sekali saat mount
  const hearts = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      size: Math.random() * 20 + 10,
      left: Math.random() * 100,
      duration: Math.random() * 15 + 10, // 10s - 25s
      delay: Math.random() * 10,
      color: Math.random() > 0.5 ? "text-pink-300" : "text-rose-200",
      blur: Math.random() > 0.6 ? "2px" : "0px"
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className={`heart-particle ${heart.color}`}
          style={{
            left: `${heart.left}%`,
            width: heart.size,
            height: heart.size,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            filter: `blur(${heart.blur})`
          }}
        >
          <Heart size={heart.size} fill="currentColor" strokeWidth={0} />
        </div>
      ))}
    </div>
  );
};

// React.memo mencegah re-render jika parent berubah tapi props tidak
export default React.memo(FloatingHearts);