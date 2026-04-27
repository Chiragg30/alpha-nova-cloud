import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio();
    audio.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;

    const handleCanPlay = () => {};
    audio.addEventListener('canplaythrough', handleCanPlay);

    const tryAutoplay = () => {
      audio.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    };

    audio.load();
    tryAutoplay();

    return () => {
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audio.pause();
      audio.src = '';
    };
  }, []);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const PlayIcon = Icons?.Play || Icons.HelpCircle;
  const PauseIcon = Icons?.Pause || Icons.HelpCircle;
  const MusicIcon = Icons?.Music2 || Icons.HelpCircle;

  return (
    <motion.button
      onClick={handleToggle}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      aria-pressed={isPlaying}
      className={
        [
          'fixed bottom-6 right-6 z-40',
          'flex items-center justify-center gap-2',
          'px-5 py-4 rounded-[48px]',
          'font-nunito font-bold text-sm',
          'border-2 border-white/60',
          'transition-all duration-500',
          isPlaying
            ? [
                'bg-gradient-to-br from-pink-200 via-pink-300 to-rose-300',
                'text-rose-600',
                'shadow-[0_8px_32px_0_rgba(244,114,182,0.55),0_2px_8px_0_rgba(244,114,182,0.3),inset_0_2px_4px_rgba(255,255,255,0.6)]',
              ].join(' ')
            : [
                'bg-white/90',
                'text-slate-400',
                'shadow-[0_8px_24px_0_rgba(200,200,220,0.35),0_2px_8px_0_rgba(200,200,220,0.2),inset_0_2px_4px_rgba(255,255,255,0.8)]',
              ].join(' '),
        ].join(' ')
      }
      whileHover={{ scale: 1.12, y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 340, damping: 22 }}
      initial={{ opacity: 0, y: 24, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
    >
      <motion.span
        key={isPlaying ? 'playing' : 'paused'}
        initial={{ scale: 0.6, opacity: 0, rotate: -15 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        exit={{ scale: 0.6, opacity: 0, rotate: 15 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="flex items-center justify-center"
      >
        {isPlaying ? (
          <PauseIcon size={20} strokeWidth={2.5} />
        ) : (
          <PlayIcon size={20} strokeWidth={2.5} />
        )}
      </motion.span>

      <span className="flex items-center gap-1">
        <MusicIcon size={14} strokeWidth={2} />
        <span className="hidden sm:inline tracking-wide text-xs">
          {isPlaying ? 'Pause' : 'Play'}
        </span>
      </span>

      {isPlaying && (
        <motion.span
          className="absolute inset-0 rounded-[48px] bg-pink-300/30"
          animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0.15, 0.5] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
      )}
    </motion.button>
  );
}