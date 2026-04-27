import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function SurpriseSection() {
  const [isOpen, setIsOpen] = useState(false);

  const HeartIcon = Icons.Heart;
  const SparklesIcon = Icons.Sparkles;
  const XIcon = Icons.X;

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.6, y: 80 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
    },
    exit: { opacity: 0, scale: 0.7, y: 60 },
  };

  const heartFloatVariants = {
    hidden: { opacity: 0, y: 0 },
    visible: { opacity: [0, 1, 0], y: -60 },
  };

  return (
    <section className="flex flex-col items-center justify-center py-16 px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="flex flex-col items-center gap-4 text-center"
      >
        <div className="flex items-center gap-2 mb-2">
          <SparklesIcon className="text-pink-400" size={22} />
          <span className="font-nunito text-sm font-semibold tracking-widest text-pink-400 uppercase">
            A Little Surprise
          </span>
          <SparklesIcon className="text-pink-400" size={22} />
        </div>

        <h2
          className="font-[Dancing_Script,cursive] text-4xl md:text-5xl font-bold text-pink-500 leading-tight"
          style={{}}
        >
          Something Just for You
        </h2>

        <p className="font-nunito text-base text-pink-300 max-w-xs">
          I have been saving this one. Press below when you are ready.
        </p>

        <motion.button
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          className="mt-4 flex items-center gap-3 bg-pink-200 hover:bg-pink-300 text-pink-700 font-nunito font-bold text-base px-10 py-4 rounded-full shadow-[0_8px_30px_rgba(252,160,196,0.45)] transition-colors duration-300"
        >
          <HeartIcon size={20} className="fill-pink-500 text-pink-500" />
          Open My Surprise
          <HeartIcon size={20} className="fill-pink-500 text-pink-500" />
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.35, ease: 'easeOut' }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-30 flex items-center justify-center px-4 bg-pink-100/40 backdrop-blur-sm"
          >
            <motion.div
              key="card"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.55, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-40 w-full max-w-md bg-white rounded-[48px] p-10 md:p-14 flex flex-col items-center gap-6 shadow-[0_20px_80px_rgba(212,149,239,0.35),0_8px_32px_rgba(252,160,196,0.3),0_2px_8px_rgba(212,149,239,0.2)]"
            >
              <div className="absolute inset-0 rounded-[48px] border-2 border-pink-200/70 pointer-events-none" />

              <div className="relative flex items-center justify-center w-16 h-16">
                <div className="absolute inset-0 rounded-full bg-pink-100" />
                <HeartIcon
                  size={34}
                  className="relative fill-pink-400 text-pink-400 z-10"
                />

                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    variants={heartFloatVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{
                      delay: 0.4 + i * 0.25,
                      duration: 1.2,
                      ease: 'easeOut',
                      repeat: Infinity,
                      repeatDelay: 1.2,
                    }}
                    className={`absolute ${
                      i === 0
                        ? '-left-4 top-0'
                        : i === 1
                        ? 'left-1/2 -top-2'
                        : '-right-4 top-0'
                    }`}
                  >
                    <HeartIcon
                      size={i === 1 ? 14 : 10}
                      className="fill-pink-300 text-pink-300"
                    />
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col items-center gap-4 text-center">
                <h3 className="font-[Dancing_Script,cursive] text-3xl md:text-4xl font-bold text-pink-500 leading-snug">
                  To My Dearest Love,
                </h3>

                <div className="w-16 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent" />

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
                  className="font-nunito text-base md:text-lg text-pink-700 leading-relaxed max-w-sm"
                >
                  I want forever with you 💍 even when it turns out to be a long
                  distance relationship I will still be there with you.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.6, ease: 'easeOut' }}
                  className="font-nunito text-sm text-pink-400 italic"
                >
                  Always and forever, no matter the distance. ❤️
                </motion.p>

                <div className="w-16 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
              </div>

              <motion.button
                onClick={() => setIsOpen(false)}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                className="flex items-center gap-2 bg-gradient-to-r from-pink-200 to-purple-200 hover:from-pink-300 hover:to-purple-300 text-pink-700 font-nunito font-bold text-sm px-8 py-3 rounded-full shadow-[0_4px_20px_rgba(212,149,239,0.3)] transition-colors duration-300"
              >
                <XIcon size={16} />
                Close
              </motion.button>

              <div className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-pink-100 shadow-[0_4px_14px_rgba(252,160,196,0.4)] pointer-events-none" />
              <div className="absolute -bottom-3 -left-5 w-7 h-7 rounded-full bg-purple-100 shadow-[0_4px_14px_rgba(212,149,239,0.35)] pointer-events-none" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
