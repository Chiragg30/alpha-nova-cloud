import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30 w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
        className="relative overflow-hidden bg-white/60 backdrop-blur-md border-t border-pink-100/60 shadow-[0_-8px_32px_rgba(212,149,239,0.12)] py-4 md:py-5"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          {[
            { top: '20%', left: '8%', size: 'text-[10px]', opacity: 'opacity-20' },
            { top: '50%', left: '18%', size: 'text-[7px]', opacity: 'opacity-15' },
            { top: '30%', left: '30%', size: 'text-[12px]', opacity: 'opacity-10' },
            { top: '60%', left: '50%', size: 'text-[8px]', opacity: 'opacity-20' },
            { top: '25%', left: '65%', size: 'text-[11px]', opacity: 'opacity-15' },
            { top: '55%', left: '78%', size: 'text-[9px]', opacity: 'opacity-10' },
            { top: '35%', left: '90%', size: 'text-[13px]', opacity: 'opacity-20' },
          ].map((heart, i) => (
            <motion.span
              key={i}
              className={`absolute ${heart.size} ${heart.opacity} text-pink-400 select-none`}
              style={{ top: heart.top, left: heart.left }}
              animate={{ y: [0, -6, 0], scale: [1, 1.15, 1] }}
              transition={{
                duration: 3 + i * 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.5,
              }}
            >
              ♥
            </motion.span>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-center px-4">
          <p
            className="font-['Dancing_Script'] text-sm md:text-base text-pink-400/90 italic tracking-wide select-none"
            aria-label="Made with love by Chirkut"
          >
            Made with love by Chirkut
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
