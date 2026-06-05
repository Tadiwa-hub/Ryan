import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { ROOMS } from '../constants';

const Gallery = () => {
  const allImages = ROOMS.flatMap(r => r.images).filter(img => !img.startsWith('http'));
  const [currentPage, setCurrentPage] = useState(0);
  const [currentMobilePage, setCurrentMobilePage] = useState(0);

  const totalPages = Math.ceil(allImages.length / 2);
  const totalMobilePages = allImages.length;

  const playSound = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const now = ctx.currentTime;

      // 1. Friction sound (filtered white noise)
      const bufferSize = ctx.sampleRate * 0.35; // 350ms
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = buffer;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.Q.value = 4;
      noiseFilter.frequency.setValueAtTime(1000, now);
      noiseFilter.frequency.exponentialRampToValueAtTime(300, now + 0.3);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.08, now);
      noiseGain.gain.linearRampToValueAtTime(0.12, now + 0.08); // friction builds up slightly
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      noiseSource.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      // 2. Low-frequency landing thump (triangle wave)
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(90, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(35, now + 0.32);

      oscGain.gain.setValueAtTime(0.0, now);
      oscGain.gain.linearRampToValueAtTime(0.04, now + 0.15); // thud lands slightly delayed
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

      osc.connect(oscGain);
      oscGain.connect(ctx.destination);

      noiseSource.start(now);
      osc.start(now);
      osc.stop(now + 0.38);
    } catch (err) {
      console.warn("Failed to play synthesized sound:", err);
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      playSound();
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      playSound();
      setCurrentPage(currentPage - 1);
    }
  };

  const nextMobilePage = () => {
    if (currentMobilePage < totalMobilePages - 1) {
      playSound();
      setCurrentMobilePage(currentMobilePage + 1);
    }
  };

  const prevMobilePage = () => {
    if (currentMobilePage > 0) {
      playSound();
      setCurrentMobilePage(currentMobilePage - 1);
    }
  };

  // Drag & Swipe Gesture Handling
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const handleSwipeStart = (clientX: number) => {
    setTouchStart(clientX);
    setTouchEnd(null);
  };

  const handleSwipeMove = (clientX: number) => {
    if (touchStart !== null) {
      setTouchEnd(clientX);
    }
  };

  const handleSwipeEnd = () => {
    if (touchStart === null || touchEnd === null) {
      setTouchStart(null);
      setTouchEnd(null);
      return;
    }
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      // Swipe left -> Next Page
      if (window.innerWidth < 768) {
        nextMobilePage();
      } else {
        nextPage();
      }
    } else if (isRightSwipe) {
      // Swipe right -> Prev Page
      if (window.innerWidth < 768) {
        prevMobilePage();
      } else {
        prevPage();
      }
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <section id="gallery" className="py-24 bg-brand-surface overflow-hidden scroll-mt-16">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <p className="text-brand-accent text-[11px] uppercase tracking-[0.2em] font-body mb-4">
            GALLERY
          </p>
          <h2 className="font-headings text-[42px] text-brand-primary mb-4">Our Guest House Book</h2>
          <p className="text-brand-text-secondary text-[15px] font-body max-w-lg mx-auto">
            Flip through our digital guest book to see every corner of our boutique property.
          </p>
        </div>

        {/* Desktop Book Container (hidden on mobile, visible on md+) */}
        <div 
          className="hidden md:block relative max-w-5xl mx-auto h-[600px] perspective-1000 select-none cursor-grab active:cursor-grabbing"
          onTouchStart={(e) => handleSwipeStart(e.touches[0].clientX)}
          onTouchMove={(e) => handleSwipeMove(e.touches[0].clientX)}
          onTouchEnd={handleSwipeEnd}
          onMouseDown={(e) => handleSwipeStart(e.clientX)}
          onMouseMove={(e) => handleSwipeMove(e.clientX)}
          onMouseUp={handleSwipeEnd}
          onMouseLeave={() => { setTouchStart(null); setTouchEnd(null); }}
        >
          <div className="relative w-full h-full flex justify-center items-center">
            {/* The Book */}
            <div className="relative w-full h-full bg-white shadow-2xl rounded-r-lg border-l-4 border-brand-primary flex origin-left transform-style-3d">
              
              {/* Left Page (Previous) */}
              <div className="w-1/2 h-full border-r border-brand-border overflow-hidden relative bg-[#fdfdfd]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`left-${currentPage}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full"
                  >
                    {allImages[currentPage * 2] && (
                      <img
                        src={allImages[currentPage * 2]}
                        alt="Gallery page"
                        className="w-full h-full object-cover pointer-events-none"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
                <div className="absolute bottom-4 left-4 text-[10px] text-brand-text-light font-body uppercase tracking-widest">
                  Page {currentPage * 2 + 1}
                </div>
              </div>

              {/* Right Page (Next) */}
              <div className="w-1/2 h-full overflow-hidden relative bg-[#fdfdfd]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`right-${currentPage}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full"
                  >
                    {allImages[currentPage * 2 + 1] && (
                      <img
                        src={allImages[currentPage * 2 + 1]}
                        alt="Gallery page"
                        className="w-full h-full object-cover pointer-events-none"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
                <div className="absolute bottom-4 right-4 text-[10px] text-brand-text-light font-body uppercase tracking-widest">
                  Page {currentPage * 2 + 2}
                </div>
              </div>
            </div>

            {/* Navigation Buttons for Desktop */}
            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              className="absolute left-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-brand-primary disabled:opacity-30 z-35 transition-transform hover:scale-110 border-none cursor-pointer"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextPage}
              disabled={currentPage === totalPages - 1}
              className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-brand-primary disabled:opacity-30 z-35 transition-transform hover:scale-110 border-none cursor-pointer"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="text-center mt-8 flex items-center justify-center gap-2 text-brand-text-secondary font-body text-sm">
            <BookOpen size={16} className="text-brand-accent" />
            Drag pages or click arrows to flip
          </div>
        </div>

        {/* Mobile Gallery (Single Page Slider, visible on <md) */}
        <div 
          className="block md:hidden relative max-w-lg mx-auto select-none cursor-grab active:cursor-grabbing"
          onTouchStart={(e) => handleSwipeStart(e.touches[0].clientX)}
          onTouchMove={(e) => handleSwipeMove(e.touches[0].clientX)}
          onTouchEnd={handleSwipeEnd}
          onMouseDown={(e) => handleSwipeStart(e.clientX)}
          onMouseMove={(e) => handleSwipeMove(e.clientX)}
          onMouseUp={handleSwipeEnd}
          onMouseLeave={() => { setTouchStart(null); setTouchEnd(null); }}
        >
          <div className="relative w-full h-[320px] bg-white shadow-xl rounded-lg border-l-4 border-brand-primary overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`mobile-${currentMobilePage}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full"
              >
                {allImages[currentMobilePage] && (
                  <img
                    src={allImages[currentMobilePage]}
                    alt={`Gallery page ${currentMobilePage + 1}`}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons inside image boundaries for mobile */}
            <button
              onClick={prevMobilePage}
              disabled={currentMobilePage === 0}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center text-brand-primary disabled:opacity-30 z-35 transition-transform active:scale-95 border-none cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextMobilePage}
              disabled={currentMobilePage === totalMobilePages - 1}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center text-brand-primary disabled:opacity-30 z-35 transition-transform active:scale-95 border-none cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>

            {/* Mobile Page indicator */}
            <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-[10px] font-body uppercase tracking-widest font-semibold z-10">
              Page {currentMobilePage + 1} of {totalMobilePages}
            </div>
          </div>

          <div className="text-center mt-6 flex items-center justify-center gap-2 text-brand-text-secondary font-body text-sm">
            <BookOpen size={16} className="text-brand-accent" />
            Swipe or tap arrows to flip pages
          </div>
        </div>

      </div>
    </section>
  );
};

export default Gallery;
