import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const milestones = [
  {
    id: 1,
    number: '01',
    icon: 'Heart',
    label: 'The Day We Met',
    subtitle: 'The moment everything changed — you walked in and stole my world',
    date: 'Day One',
    gradient: 'from-pink-100 via-rose-50 to-fuchsia-100',
    accent: '#f9a8d4',
    shadowColor: 'shadow-pink-200',
  },
  {
    id: 2,
    number: '02',
    icon: 'Coffee',
    label: 'Our First Date',
    subtitle: 'Butterflies, laughter, and a feeling I never wanted to end',
    date: 'The Beginning',
    gradient: 'from-purple-100 via-fuchsia-50 to-violet-100',
    accent: '#c4b5fd',
    shadowColor: 'shadow-purple-200',
  },
  {
    id: 3,
    number: '03',
    icon: 'Shield',
    label: 'First Fight but Stronger After',
    subtitle: 'We stumbled, but we chose each other again — and that made us unbreakable',
    date: 'A Turning Point',
    gradient: 'from-rose-100 via-pink-50 to-fuchsia-100',
    accent: '#fda4af',
    shadowColor: 'shadow-rose-200',
  },
  {
    id: 4,
    number: '04',
    icon: 'Sparkles',
    label: 'Today – 21 Months of Love',
    subtitle: 'Every single day has been worth it — here’s to forever with you',
    date: 'Right Now ❤️',
    gradient: 'from-fuchsia-100 via-purple-50 to-pink-100',
    accent: '#d495ef',
    shadowColor: 'shadow-fuchsia-200',
  },
];

function ConnectorSvg({ vertical }) {
  if (vertical) {
    return (
      <div className="flex justify-center my-2">
        <svg width="24" height="48" viewBox="0 0 24 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 2 C18 10, 6 16, 12 24 C18 32, 6 38, 12 46"
            stroke="#f9a8d4"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="4 3"
            fill="none"
          />
        </svg>
      </div>
    );
  }
  return (
    <div className="flex items-center flex-1 mx-2">
      <svg width="100%" height="24" viewBox="0 0 120 24" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0 12 C20 4, 40 20, 60 12 C80 4, 100 20, 120 12"
          stroke="#d8b4fe"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="5 4"
          fill="none"
        />
      </svg>
    </div>
  );
}

function MilestoneCard({ milestone, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const isEven = index % 2 === 0;

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      x: isEven ? -20 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
    },
  };

  const IconComponent = Icons?.[milestone.icon] || Icons.HelpCircle;

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{
        duration: 0.65,
        delay: index * 0.15,
        ease: 'easeOut',
      }}
      whileHover={{
        scale: 1.04,
        y: -6,
        transition: { duration: 0.25, ease: 'easeOut' },
      }}
      className={`relative flex flex-col items-center text-center p-8 rounded-[48px] bg-gradient-to-br ${milestone.gradient} shadow-xl ${milestone.shadowColor} shadow-2xl cursor-default select-none min-w-0 flex-1 max-w-xs mx-auto w-full`}
      style={{}}
    >
      <div
        className={`absolute inset-0 rounded-[48px] pointer-events-none`}
        aria-hidden="true"
      />

      <div
        className={`w-16 h-16 rounded-[24px] flex items-center justify-center mb-5 shadow-lg`}
        style={{ background: milestone.accent + '55', boxShadow: `0 8px 24px 0 ${milestone.accent}66` }}
      >
        <IconComponent size={28} strokeWidth={2} style={{ color: milestone.accent.replace('55', '') }} className="opacity-90" />
      </div>

      <span
        className="font-nunito text-5xl font-extrabold leading-none mb-3 block"
        style={{ color: milestone.accent, textShadow: `0 2px 12px ${milestone.accent}55` }}
      >
        {milestone.number}
      </span>

      <h3 className="font-nunito text-xl font-extrabold text-gray-700 mb-2 leading-tight tracking-tight">
        {milestone.label}
      </h3>

      {milestone.subtitle && (
        <p className="font-nunito text-sm text-gray-500 leading-relaxed mb-4 px-2">
          {milestone.subtitle}
        </p>
      )}

      <div
        className="mt-auto px-5 py-2 rounded-full text-xs font-bold tracking-wide font-nunito"
        style={{ background: milestone.accent + '33', color: milestone.accent }}
      >
        {milestone.date}
      </div>

      <div
        className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-4 rounded-full blur-md opacity-40 pointer-events-none"
        style={{ background: milestone.accent }}
        aria-hidden="true"
      />
    </motion.div>
  );
}

function MemoryTimeline() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section
      className="relative w-full py-20 px-6 overflow-hidden"
      aria-label="Memory Timeline"
    >
      <div
        className="absolute inset-0 pointer-events-none z-0"
        aria-hidden="true"
      >
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-pink-100 opacity-50 blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-80 h-80 rounded-full bg-purple-100 opacity-40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-sky-100 opacity-30 blur-2xl" />
      </div>

      <div className="relative z-20 max-w-screen-xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-pink-100 mb-5">
            <Icons.Heart size={16} className="text-pink-400" />
            <span className="font-nunito text-sm font-bold text-pink-400 tracking-widest uppercase">
              Our Story
            </span>
          </div>
          <h2
            className="font-nunito text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-700 leading-tight mb-4"
          >
            Milestones That
            <span className="block" style={{ color: '#d495ef' }}>Matter Most</span>
          </h2>
          <p className="font-nunito text-base md:text-lg text-gray-400 max-w-xl mx-auto leading-relaxed">
            Every chapter of our love story, captured in the moments that took our breath away.
          </p>
        </motion.div>

        {isMobile ? (
          <div className="flex flex-col items-center gap-0">
            {milestones.map((milestone, index) => (
              <div key={milestone.id} className="flex flex-col items-center w-full max-w-xs">
                <MilestoneCard milestone={milestone} index={index} />
                {index < milestones.length - 1 && (
                  <ConnectorSvg vertical />
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-row items-center justify-between gap-0">
            {milestones.map((milestone, index) => (
              <div key={milestone.id} className="flex flex-row items-center flex-1 min-w-0">
                <MilestoneCard milestone={milestone} index={index} />
                {index < milestones.length - 1 && (
                  <ConnectorSvg vertical={false} />
                )}
              </div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="mt-16 flex justify-center"
        >
          <div className="flex items-center gap-3 px-8 py-4 rounded-[48px] bg-gradient-to-r from-pink-100 to-purple-100 shadow-lg shadow-pink-100">
            <Icons.Heart size={18} className="text-pink-400" fill="#f9a8d4" />
            <span className="font-nunito text-sm font-bold text-gray-500 tracking-wide">
              And many more memories yet to be made
            </span>
            <Icons.Sparkles size={18} className="text-purple-400" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default MemoryTimeline;
