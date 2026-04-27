import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Icons from "lucide-react";

const PHOTO_DATA = [
  {
    id: 'photo-1',
    src: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Our first adventure together',
    alt: 'Memory 1',
    span: 'tall',
  },
  {
    id: 'photo-2',
    src: 'https://images.pexels.com/photos/1415131/pexels-photo-1415131.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Sunset walks we never forgot',
    alt: 'Memory 2',
    span: 'normal',
  },
  {
    id: 'photo-3',
    src: 'https://images.pexels.com/photos/2253870/pexels-photo-2253870.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'The day everything felt perfect',
    alt: 'Memory 3',
    span: 'normal',
  },
  {
    id: 'photo-4',
    src: 'https://images.pexels.com/photos/3014019/pexels-photo-3014019.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Dancing in the kitchen at midnight',
    alt: 'Memory 4',
    span: 'normal',
  },
  {
    id: 'photo-5',
    src: 'https://images.pexels.com/photos/1730877/pexels-photo-1730877.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Your smile is my favorite view',
    alt: 'Memory 5',
    span: 'tall',
  },
  {
    id: 'photo-6',
    src: 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'That rainy afternoon in the café',
    alt: 'Memory 6',
    span: 'normal',
  },
  {
    id: 'photo-7',
    src: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Chasing golden hour together',
    alt: 'Memory 7',
    span: 'tall',
  },
  {
    id: 'photo-8',
    src: 'https://images.pexels.com/photos/2253842/pexels-photo-2253842.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'The trip that changed everything',
    alt: 'Memory 8',
    span: 'normal',
  },
  {
    id: 'photo-9',
    src: 'https://images.pexels.com/photos/1521305/pexels-photo-1521305.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Quiet mornings, just us two',
    alt: 'Memory 9',
    span: 'normal',
  },
];

const photos = PHOTO_DATA;

const pastelOverlays = [
  "from-[#fce0ef]/60 to-transparent",
  "from-[#e3e5ff]/60 to-transparent",
  "from-[#fce0ef]/50 to-[#e3e5ff]/30",
  "from-[#d495ef]/30 to-transparent",
  "from-[#e3e5ff]/60 to-[#fce0ef]/40",
  "from-[#fce0ef]/60 to-transparent",
  "from-[#d495ef]/25 to-[#e3e5ff]/40",
  "from-[#e3e5ff]/50 to-transparent",
  "from-[#fce0ef]/50 to-[#d495ef]/20",
];

const cornerDecorations = [
  { position: "top-3 left-3", color: "bg-[#fce0ef]/80" },
  { position: "top-3 right-3", color: "bg-[#e3e5ff]/80" },
  { position: "bottom-3 left-3", color: "bg-[#d495ef]/60" },
  { position: "bottom-3 right-3", color: "bg-[#fce0ef]/70" },
];

function PhotoCard({ photo, index }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  const isTall = photo.span === "tall";
  const overlayGradient = pastelOverlays[index % pastelOverlays.length];
  const corner = cornerDecorations[index % cornerDecorations.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 48, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.09, ease: "easeOut" }}
      className={`relative overflow-hidden rounded-[48px] cursor-pointer z-20 ${
        isTall ? "row-span-2" : "row-span-1"
      }`}
      style={{}}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`relative w-full overflow-hidden rounded-[48px] ${
          isTall ? "h-[520px]" : "h-[260px]"
        } shadow-[0_8px_32px_rgba(212,149,239,0.18),0_2px_8px_rgba(252,224,239,0.25),0_1px_2px_rgba(227,229,255,0.18)]`}
      >
        <motion.img
          src={
            imgError
              ? `https://placehold.co/600x800/fce0ef/d495ef?text=Memory+${index + 1}`
              : photo.src
          }
          alt={photo.alt}
          onError={(e) => {
            setImgError(true);
            e.currentTarget.src = `https://placehold.co/600x800/fce0ef/d495ef?text=Memory+${index + 1}`;
          }}
          className="w-full h-full object-cover"
          animate={{
            scale: hovered ? 1.09 : 1,
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />

        <div
          className={`absolute inset-0 bg-gradient-to-b ${overlayGradient} rounded-[48px] pointer-events-none`}
        />

        <div
          className={`absolute inset-0 rounded-[48px] pointer-events-none transition-opacity duration-400 ${
            hovered ? "opacity-100" : "opacity-0"
          } bg-gradient-to-t from-[#fce0ef]/70 via-transparent to-transparent`}
        />

        <div
          className={`absolute ${corner.position} w-12 h-12 rounded-full ${corner.color} blur-sm pointer-events-none`}
        />
        <div
          className={`absolute ${
            index % 2 === 0 ? "bottom-4 right-4" : "top-4 left-4"
          } w-8 h-8 rounded-full bg-[#e3e5ff]/70 blur-sm pointer-events-none`}
        />

        <AnimatePresence>
          {hovered && (
            <motion.div
              key="caption"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute bottom-0 left-0 right-0 px-6 py-5 rounded-b-[48px] bg-gradient-to-t from-white/80 to-transparent backdrop-blur-sm"
            >
              <p className="font-nunito text-sm font-700 text-[#b06abf] tracking-wide text-center leading-snug">
                {photo.caption}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="absolute top-4 right-4 pointer-events-none"
          animate={{
            scale: hovered ? 1.2 : 1,
            opacity: hovered ? 1 : 0.55,
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <Icons.Heart
            size={18}
            className="fill-[#d495ef]/80 text-[#d495ef]"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function PhotoGallery() {
  return (
    <section className="relative w-full max-w-screen-xl mx-auto py-16 px-6 md:px-10 lg:px-16 z-20">
      <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full bg-[#fce0ef]/40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-96 h-96 rounded-full bg-[#e3e5ff]/40 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#d495ef]/10 blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-center mb-12 space-y-3"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Icons.Heart
            size={20}
            className="fill-[#d495ef]/70 text-[#d495ef]"
          />
          <span className="font-nunito text-sm font-700 uppercase tracking-[0.18em] text-[#d495ef]"
          >
            Our Moments
          </span>
          <Icons.Heart
            size={20}
            className="fill-[#d495ef]/70 text-[#d495ef]"
          />
        </div>
        <h2
          className="font-dancing-script text-4xl md:text-5xl lg:text-6xl font-700 text-[#b06abf] leading-tight"
          style={{}}
        >
          A Gallery of Us
        </h2>
        <p className="font-nunito text-base text-[#c48ad4] max-w-md mx-auto leading-relaxed">
          Every picture holds a heartbeat, a laugh, a tender glance — our
          sweetest chapters.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-auto">
        {photos.map((photo, index) => (
          <PhotoCard key={photo.id} photo={photo} index={index} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        className="flex items-center justify-center gap-3 mt-14"
      >
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#d495ef]/50" />
        <Icons.Sparkles size={16} className="text-[#d495ef]/70" />
        <span className="font-nunito text-xs font-600 uppercase tracking-[0.2em] text-[#d495ef]/70">
          More to come
        </span>
        <Icons.Sparkles size={16} className="text-[#d495ef]/70" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#d495ef]/50" />
      </motion.div>
    </section>
  );
}
