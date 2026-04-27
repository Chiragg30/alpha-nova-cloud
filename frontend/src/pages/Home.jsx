import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import HeroSection from '../components/HeroSection.jsx';
import LoveMessageSection from '../components/LoveMessageSection.jsx';
import MemoryTimeline from '../components/MemoryTimeline.jsx';
import PhotoGallery from '../components/PhotoGallery.jsx';
import ReasonsIloveYou from '../components/ReasonsIloveYou.jsx';
import SurpriseSection from '../components/SurpriseSection.jsx';
import MusicToggle from '../components/MusicToggle.jsx';
import Footer from '../components/Footer.jsx';

function FloatingHeart({ x, y, size, duration, delay, color, opacity }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, zIndex: 2 }}
      animate={{
        y: [0, -22, 10, -16, 0],
        x: [0, 8, -5, 10, 0],
        scale: [1, 1.1, 0.93, 1.07, 1],
        rotate: [0, 8, -6, 4, 0],
      }}
      transition={{
        duration: duration,
        delay: delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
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
    </motion.div>
  );
}

const HEARTS = [
  { x: 5, y: 10, size: 16, duration: 6.2, delay: 0, color: '#f9a8d4', opacity: 0.18 },
  { x: 15, y: 35, size: 22, duration: 8.1, delay: 1.2, color: '#c4b5fd', opacity: 0.14 },
  { x: 25, y: 65, size: 12, duration: 5.7, delay: 0.5, color: '#f0abfc', opacity: 0.16 },
  { x: 38, y: 20, size: 18, duration: 7.4, delay: 2.1, color: '#f9a8d4', opacity: 0.12 },
  { x: 50, y: 80, size: 24, duration: 9.0, delay: 0.8, color: '#c4b5fd', opacity: 0.13 },
  { x: 62, y: 45, size: 14, duration: 6.8, delay: 1.7, color: '#f0abfc', opacity: 0.17 },
  { x: 72, y: 15, size: 20, duration: 7.9, delay: 0.3, color: '#f9a8d4', opacity: 0.15 },
  { x: 82, y: 58, size: 10, duration: 5.5, delay: 2.5, color: '#c4b5fd', opacity: 0.20 },
  { x: 90, y: 30, size: 26, duration: 8.6, delay: 1.0, color: '#f0abfc', opacity: 0.11 },
  { x: 8, y: 75, size: 18, duration: 7.2, delay: 3.0, color: '#f9a8d4', opacity: 0.13 },
  { x: 44, y: 50, size: 13, duration: 6.4, delay: 0.7, color: '#c4b5fd', opacity: 0.16 },
  { x: 95, y: 70, size: 16, duration: 5.9, delay: 1.5, color: '#f0abfc', opacity: 0.14 },
  { x: 30, y: 88, size: 20, duration: 8.3, delay: 2.8, color: '#f9a8d4', opacity: 0.12 },
  { x: 68, y: 92, size: 12, duration: 6.7, delay: 0.2, color: '#c4b5fd', opacity: 0.18 },
  { x: 55, y: 5,  size: 22, duration: 7.6, delay: 1.9, color: '#f0abfc', opacity: 0.13 },
  { x: 78, y: 85, size: 15, duration: 9.2, delay: 0.6, color: '#f9a8d4', opacity: 0.15 },
];

function HeartParticleBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-fuchsia-50" />
      <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-purple-100/30" />
      {HEARTS.map((h, i) => (
        <FloatingHeart key={i} {...h} />
      ))}
    </div>
  );
}

function SectionDivider({ variant }) {
  if (variant === 'wave') {
    return (
      <div className="relative w-full overflow-hidden" style={{ height: 60 }} aria-hidden="true">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 30 C360 60 720 0 1080 30 C1260 45 1380 20 1440 30 L1440 60 L0 60 Z"
            fill="#fce0ef"
            fillOpacity="0.35"
          />
          <path
            d="M0 40 C480 20 960 60 1440 40 L1440 60 L0 60 Z"
            fill="#e3e5ff"
            fillOpacity="0.25"
          />
        </svg>
      </div>
    );
  }
  if (variant === 'hearts') {
    return (
      <div className="flex items-center justify-center py-6 gap-3" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 2.2, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width={i === 2 ? 16 : 10} height={i === 2 ? 16 : 10} viewBox="0 0 24 24" fill={i % 2 === 0 ? '#f9a8d4' : '#c4b5fd'}>
              <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
            </svg>
          </motion.div>
        ))}
      </div>
    );
  }
  return (
    <div className="w-full flex items-center gap-4 px-8 py-4" aria-hidden="true">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-pink-200 to-transparent" />
      <div className="w-2 h-2 rounded-full bg-pink-300" />
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
    </div>
  );
}

function SectionWrapper({ children, className }) {
  return (
    <div
      className={`relative w-full ${className ?? ''}`}
      style={{ zIndex: 10 }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen w-full font-nunito overflow-x-hidden">
      <HeartParticleBackground />

      <div className="relative" style={{ zIndex: 10 }}>
        <Header />
      </div>

      <main className="relative flex flex-col" style={{ zIndex: 10 }}>
        <SectionWrapper>
          <HeroSection />
        </SectionWrapper>

        <SectionDivider variant="wave" />

        <SectionWrapper className="bg-gradient-to-br from-[#fce0ef]/60 via-[#f5e8ff]/50 to-[#e3e5ff]/60">
          <div id="next-section">
            <LoveMessageSection />
          </div>
        </SectionWrapper>

        <SectionDivider variant="hearts" />

        <SectionWrapper className="bg-gradient-to-br from-white/70 via-pink-50/50 to-purple-50/60">
          <MemoryTimeline />
        </SectionWrapper>

        <SectionDivider variant="wave" />

        <SectionWrapper className="bg-gradient-to-br from-[#fce0ef]/40 via-white/60 to-[#e3e5ff]/40">
          <PhotoGallery />
        </SectionWrapper>

        <SectionDivider variant="line" />

        <SectionWrapper className="bg-gradient-to-br from-white/60 via-[#f5e8ff]/50 to-[#fce0ef]/60">
          <ReasonsIloveYou />
        </SectionWrapper>

        <SectionDivider variant="hearts" />

        <SectionWrapper className="bg-gradient-to-br from-[#fce0ef]/50 via-pink-50/40 to-[#e3e5ff]/50">
          <SurpriseSection />
        </SectionWrapper>

        <div className="pb-28" aria-hidden="true" />
      </main>

      <div style={{ zIndex: 50, position: 'relative' }}>
        <MusicToggle />
      </div>

      <div style={{ zIndex: 30, position: 'relative' }}>
        <Footer />
      </div>
    </div>
  );
}
