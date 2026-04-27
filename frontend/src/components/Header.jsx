import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Header() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-30 flex items-center justify-center px-6 py-4"
    >
      <div
        className="w-full max-w-screen-xl mx-auto flex items-center justify-center relative rounded-[48px] px-10 py-5 shadow-[0_8px_32px_rgba(212,149,239,0.18),0_2px_12px_rgba(252,224,239,0.25),0_1px_4px_rgba(227,229,255,0.2)] backdrop-blur-[20px] bg-gradient-to-r from-pink-100/70 via-purple-50/60 to-lavender-100/70 border border-pink-200/40"
        style={undefined}
      >
        <motion.div
          className="absolute left-0 top-0 w-full h-full rounded-[48px] bg-gradient-to-br from-[#fce0ef]/60 via-[#e3e5ff]/40 to-[#fce0ef]/30 pointer-events-none"
          aria-hidden="true"
        />

        <motion.div
          className="absolute -top-1 left-8 w-3 h-3 rounded-full bg-pink-300/50 blur-sm"
          animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
        <motion.div
          className="absolute -bottom-1 right-10 w-2 h-2 rounded-full bg-purple-300/50 blur-sm"
          animate={{ y: [0, -4, 0], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          aria-hidden="true"
        />
        <motion.div
          className="absolute top-2 right-24 w-1.5 h-1.5 rounded-full bg-[#d495ef]/40 blur-sm"
          animate={{ y: [0, -5, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center gap-1">
          <motion.span
            className="text-[10px] md:text-xs font-nunito font-semibold tracking-[0.25em] uppercase text-pink-400/80 select-none"
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.25em' }}
            transition={{ duration: 1.1, delay: 0.3, ease: 'easeOut' }}
          >
            our love story
          </motion.span>

          <motion.h1
            className="text-2xl md:text-3xl lg:text-4xl font-dancing-script font-bold text-center bg-gradient-to-r from-pink-500 via-[#d495ef] to-purple-500 bg-clip-text text-transparent leading-tight select-none"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          >
            Love Journey
          </motion.h1>

          <motion.div
            className="flex items-center gap-2 mt-0.5"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
          >
            <span className="block w-8 h-px bg-gradient-to-r from-transparent to-pink-300/60 rounded-full" />
            <Icons.Heart
              size={10}
              className="text-[#d495ef] fill-[#d495ef] flex-shrink-0"
              aria-hidden="true"
            />
            <span className="block w-8 h-px bg-gradient-to-l from-transparent to-purple-300/60 rounded-full" />
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
