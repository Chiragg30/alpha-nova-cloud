import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const NUM_PARTICLES = 18;

function generateParticles() {
  return Array.from({ length: NUM_PARTICLES }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 14 + Math.random() * 28,
    duration: 5 + Math.random() * 7,
    delay: Math.random() * 5,
    color: i % 2 === 0 ? '#f9a8d4' : '#c4b5fd',
    opacity: 0.12 + Math.random() * 0.18,
  }));
}

function generateBurstHearts(count = 16) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    angle: (360 / count) * i,
    distance: 80 + Math.random() * 120,
    size: 10 + Math.random() * 14,
    color: i % 3 === 0 ? '#f9a8d4' : i % 3 === 1 ? '#c4b5fd' : '#f0abfc',
  }));
}

function HeartSVG({ size = 20, color = '#f9a8d4', opacity = 1 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
    </svg>
  );
}

export default function HeroSection() {
  const [particles] = useState(() => generateParticles());
  const [burstActive, setBurstActive] = useState(false);
  const [burstHearts] = useState(() => generateBurstHearts(16));
  const nextSectionRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const next = document.getElementById('next-section');
    if (next) nextSectionRef.current = next;
  }, []);

  function handleButtonClick() {
    setBurstActive(true);
    setTimeout(() => {
      setBurstActive(false);
      const target = document.getElementById('next-section');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 900);
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-purple-100 to-fuchsia-50 z-0" />

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        aria-hidden="true"
      >
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: [0, -18, 8, -12, 0],
              x: [0, 6, -4, 8, 0],
              scale: [1, 1.08, 0.95, 1.05, 1],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <HeartSVG size={p.size} color={p.color} opacity={p.opacity} />
          </motion.div>
        ))}
      </div>

      <div className="relative z-20 flex flex-col items-center justify-center gap-8 px-6 py-20 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="flex flex-col items-center gap-4"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/40 backdrop-blur-md border border-pink-200 shadow-md"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          >
            <HeartSVG size={16} color="#e879a0" opacity={1} />
            <span className="text-pink-500 text-sm font-bold tracking-widest uppercase font-nunito">
              Our Story
            </span>
          </motion.div>

          <h1
            className="text-5xl md:text-7xl font-bold text-white drop-shadow-[0_4px_24px_rgba(244,114,182,0.45)] leading-tight"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            21 Months of Us ❤️
          </h1>

          <motion.p
            className="text-lg md:text-2xl text-pink-100 font-semibold font-nunito drop-shadow-[0_2px_12px_rgba(196,181,253,0.5)] max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
          >
            Every moment with you has been my favorite
          </motion.p>
        </motion.div>

        <motion.div
          className="relative flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.75, ease: 'easeOut' }}
        >
          <AnimatePresence>
            {burstActive &&
              burstHearts.map((h) => (
                <motion.div
                  key={h.id}
                  className="absolute pointer-events-none"
                  initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  animate={{
                    x: Math.cos((h.angle * Math.PI) / 180) * h.distance,
                    y: Math.sin((h.angle * Math.PI) / 180) * h.distance,
                    opacity: 0,
                    scale: 0.4,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: 'easeOut' }}
                >
                  <HeartSVG size={h.size} color={h.color} opacity={1} />
                </motion.div>
              ))}
          </AnimatePresence>

          <motion.button
            onClick={handleButtonClick}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            className="relative z-10 flex items-center gap-3 px-10 py-5 rounded-full font-nunito font-bold text-base md:text-lg text-white tracking-wide shadow-[0_8px_32px_rgba(244,114,182,0.38),0_2px_8px_rgba(196,181,253,0.3)] bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 hover:shadow-[0_12px_40px_rgba(244,114,182,0.52)] transition-shadow duration-300"
            aria-label="Scroll to next section"
          >
            <HeartSVG size={20} color="#fff" opacity={1} />
            Click to feel something special
            <HeartSVG size={20} color="#fff" opacity={1} />
          </motion.button>
        </motion.div>

        <motion.div
          className="flex flex-col items-center gap-2 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.2, ease: 'easeOut' }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Icons.ChevronDown className="text-pink-200 w-7 h-7 drop-shadow" aria-hidden="true" />
          </motion.div>
          <span className="text-pink-200 text-xs font-nunito tracking-widest uppercase opacity-70">
            Scroll to explore
          </span>
        </motion.div>
      </div>

      <div
        className="absolute inset-0 z-10 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-pink-200/20 blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-purple-200/25 blur-3xl translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/4 w-48 h-48 rounded-full bg-fuchsia-100/20 blur-2xl" />
      </div>
    </section>
  );
}