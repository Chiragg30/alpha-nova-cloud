import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const reasons = [
  {
    id: 1,
    phrase: 'Your Smile',
    detail: 'Your smile is the most beautiful thing I have ever seen — it lights up every room and my entire world.',
    gradient: 'from-[#fce0ef] to-[#f9c6e0]',
    accent: '#e879a0',
    iconName: 'Smile',
  },
  {
    id: 2,
    phrase: 'The Way You Care',
    detail: 'You love with everything you have, and that kind of love is rare and irreplaceable.',
    gradient: 'from-[#e3e5ff] to-[#cfd2ff]',
    accent: '#7c83f7',
    iconName: 'Heart',
  },
  {
    id: 3,
    phrase: 'How You Understand Me',
    detail: 'You just ‘get me’ — even when I can’t find the words, you already know.',
    gradient: 'from-[#fce0ef] to-[#eed6ff]',
    accent: '#d495ef',
    iconName: 'Sparkles',
  },
  {
    id: 4,
    phrase: 'You Make Everything Better',
    detail: 'The dullest days become adventures and the hardest moments become bearable — with you.',
    gradient: 'from-[#eed6ff] to-[#e3e5ff]',
    accent: '#b06de8',
    iconName: 'Star',
  },
  {
    id: 5,
    phrase: 'Your Laugh',
    detail: 'Your laugh is the sound I want to hear for the rest of my life — genuine, contagious, and pure joy.',
    gradient: 'from-[#f9c6e0] to-[#fce0ef]',
    accent: '#e879a0',
    iconName: 'Sun',
  },
  {
    id: 6,
    phrase: 'Being My Home',
    detail: 'Home is not a place anymore — home is wherever you are, wherever we are together.',
    gradient: 'from-[#cfd2ff] to-[#fce0ef]',
    accent: '#7c83f7',
    iconName: 'Home',
  },
];

function HeartParticle({ delay, x, size }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, bottom: '10%' }}
      initial={{ opacity: 0, y: 0, scale: 0.4 }}
      animate={{
        opacity: [0, 0.7, 0],
        y: [-10, -80, -140],
        scale: [0.4, 1, 0.6],
        x: [0, 12, -8],
      }}
      transition={{
        duration: 3.2,
        delay,
        repeat: Infinity,
        repeatDelay: 2.5,
        ease: 'easeOut',
      }}
    >
      <Icons.Heart
        size={size}
        fill="#e879a0"
        stroke="#e879a0"
        className="opacity-60"
      />
    </motion.div>
  );
}

function ReasonCard({ reason, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [hovered, setHovered] = useState(false);

  const IconComponent = Icons[reason.iconName] || Icons.Heart;

  return (
    <motion.div
      ref={ref}
      className="relative flex-shrink-0 w-72 md:w-80"
      initial={{ opacity: 0, y: 48, scale: 0.92 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 48, scale: 0.92 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -10, scale: 1.03 }}
    >
      <div
        className={`relative bg-gradient-to-br ${reason.gradient} rounded-[48px] p-8 overflow-hidden z-20`}
        style={{
          boxShadow:
            '0 2px 0 rgba(255,255,255,0.9) inset, 0 8px 32px rgba(232,121,160,0.18), 0 16px 40px rgba(180,120,230,0.13), 0 32px 60px rgba(124,131,247,0.09)',
        }}
      >
        <div
          className="absolute inset-0 rounded-[48px] pointer-events-none"
          style={{
            boxShadow: '0 1.5px 0 rgba(255,255,255,0.85) inset',
          }}
        />

        {hovered && (
          <>
            <HeartParticle delay={0} x={18} size={10} />
            <HeartParticle delay={0.4} x={55} size={7} />
            <HeartParticle delay={0.8} x={80} size={9} />
          </>
        )}

        <motion.div
          className="flex items-center justify-center w-16 h-16 rounded-[28px] mb-6"
          style={{ backgroundColor: `${reason.accent}22` }}
          animate={hovered ? { scale: [1, 1.18, 1] } : { scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <motion.div
            animate={hovered ? { scale: [1, 1.22, 1] } : { scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
          >
            <IconComponent size={30} color={reason.accent} strokeWidth={1.8} />
          </motion.div>
        </motion.div>

        <p
          className="font-bold text-xl leading-snug mb-3 text-gray-800"
          style={{ fontFamily: '"Dancing Script", cursive' }}
        >
          {reason.phrase}
        </p>

        <p className="font-nunito text-sm text-gray-500 leading-relaxed">
          {reason.detail}
        </p>

        <div
          className="absolute bottom-5 right-6 opacity-10"
          aria-hidden="true"
        >
          <Icons.Heart size={52} fill={reason.accent} stroke={reason.accent} />
        </div>
      </div>
    </motion.div>
  );
}

function ReasonsIloveYou() {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollButtons);
    updateScrollButtons();
    return () => el.removeEventListener('scroll', updateScrollButtons);
  }, []);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' });
  };

  return (
    <section
      className="relative w-full overflow-hidden py-16 px-0"
      aria-label="Reasons I Love You"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 20% 0%, #fce0ef55 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 100%, #e3e5ff55 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-screen-xl mx-auto px-6 md:px-10 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Icons.Heart size={28} fill="#e879a0" stroke="#e879a0" />
            </motion.div>
            <span
              className="text-sm font-semibold uppercase tracking-widest text-pink-400 font-nunito"
            >
              With All My Heart
            </span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            >
              <Icons.Heart size={28} fill="#e879a0" stroke="#e879a0" />
            </motion.div>
          </div>

          <h2
            className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight"
            style={{ fontFamily: '"Dancing Script", cursive' }}
          >
            Reasons I Love You
          </h2>

          <p className="mt-4 text-base text-gray-400 font-nunito max-w-md mx-auto leading-relaxed">
            A few of the countless reasons you make every day feel like a gift.
          </p>
        </motion.div>
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        {canScrollLeft && (
          <motion.button
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg border border-pink-100 text-pink-400 hover:bg-white transition-colors"
            onClick={() => scroll('left')}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Scroll left"
          >
            <Icons.ChevronLeft size={22} />
          </motion.button>
        )}

        {canScrollRight && (
          <motion.button
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg border border-pink-100 text-pink-400 hover:bg-white transition-colors"
            onClick={() => scroll('right')}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Scroll right"
          >
            <Icons.ChevronRight size={22} />
          </motion.button>
        )}

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth px-6 md:px-10 pb-8 pt-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          aria-label="Scrollable reasons list"
        >
          {reasons.map((reason, index) => (
            <ReasonCard key={reason.id} reason={reason} index={index} />
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-2" aria-hidden="true">
        {reasons.map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-pink-200"
          />
        ))}
      </div>
    </section>
  );
}

export default ReasonsIloveYou;
