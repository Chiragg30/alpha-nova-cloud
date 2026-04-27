import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const FULL_MESSAGE =
  "It's been 21 months, and every single day with you has been a blessing. You've made my life more meaningful, more beautiful, and more alive. I don't just love you, I choose you every day.";

const TYPING_SPEED_MS = 28;

export default function LoveMessageSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const [displayedText, setDisplayedText] = useState('');
  const [typingStarted, setTypingStarted] = useState(false);
  const intervalRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    if (isInView && !typingStarted) {
      setTypingStarted(true);
    }
  }, [isInView, typingStarted]);

  useEffect(() => {
    if (!typingStarted) return;

    intervalRef.current = setInterval(() => {
      indexRef.current += 1;
      setDisplayedText(FULL_MESSAGE.slice(0, indexRef.current));
      if (indexRef.current >= FULL_MESSAGE.length) {
        clearInterval(intervalRef.current);
      }
    }, TYPING_SPEED_MS);

    return () => clearInterval(intervalRef.current);
  }, [typingStarted]);

  const HeartIcon = Icons?.Heart || Icons.HelpCircle;

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 px-4 md:py-28 md:px-8 flex items-center justify-center overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#fce0ef] via-[#f5e8ff] to-[#e3e5ff]" />

      <div className="pointer-events-none absolute -top-16 -left-16 w-72 h-72 rounded-full bg-[#fce0ef]/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[#e3e5ff]/70 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#d495ef]/10 blur-2xl" />

      <motion.div
        initial={{ opacity: 0, y: 48, scale: 0.96 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.75, ease: 'easeOut', delay: 0.1 }}
        className="relative z-10 w-full max-w-xl"
      >
        <div
          className="
            relative
            rounded-[48px]
            bg-white/60
            backdrop-blur-xl
            p-10 md:p-14
            shadow-[0_8px_40px_0_rgba(212,149,239,0.18),0_2px_12px_0_rgba(252,224,239,0.35),0_1px_2px_0_rgba(255,255,255,0.7)]
            border border-white/70
            overflow-hidden
          "
        >
          <div className="pointer-events-none absolute inset-0 rounded-[48px] border-2 border-transparent
            [background:linear-gradient(white,white)_padding-box,linear-gradient(135deg,#fce0ef,#d495ef,#e3e5ff)_border-box]
          " />

          <div className="pointer-events-none absolute top-0 left-0 right-0 h-1.5 rounded-t-[48px] bg-gradient-to-r from-[#fce0ef] via-[#d495ef] to-[#e3e5ff] opacity-80" />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.35 }}
            className="flex flex-col items-center gap-4 mb-8"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1], rotate: [0, 8, -8, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#fce0ef] to-[#d495ef] shadow-[0_4px_16px_rgba(212,149,239,0.35)]"
            >
              <HeartIcon className="w-6 h-6 text-[#c4609e]" strokeWidth={2} />
            </motion.div>

            <h2
              className="text-center text-2xl md:text-3xl font-bold tracking-tight text-[#b05090] leading-snug"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              A Note From My Heart
            </h2>

            <div className="w-16 h-0.5 rounded-full bg-gradient-to-r from-[#fce0ef] via-[#d495ef] to-[#e3e5ff]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="relative min-h-[200px]"
          >
            <p
              className="text-base md:text-lg leading-relaxed md:leading-loose text-[#5c3d5c]/85 font-nunito tracking-wide"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              {displayedText}
              {displayedText.length < FULL_MESSAGE.length && typingStarted && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block w-0.5 h-5 ml-0.5 align-middle bg-[#d495ef] rounded-full"
                />
              )}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 1.0 }}
            className="mt-10 flex items-center justify-center gap-2"
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.35,
                  ease: 'easeInOut',
                }}
                className="w-2 h-2 rounded-full bg-gradient-to-br from-[#fce0ef] to-[#d495ef]"
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
