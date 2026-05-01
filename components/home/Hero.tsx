"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const SLIDES = [
  {
    image: "/images/hero/hero-1.webp",
    label: "DROP SS25 — LIVE NOW",
    headline: "WEAR THE SILENCE.",
    sub: "The signature collection. 380 GSM heavy cotton. Built for the silence."
  },
  {
    image: "/images/hero/hero-2.webp",
    label: "NEW ARRIVAL — LIMITED",
    headline: "PINK DRAGON.",
    sub: "Intricate embroidery meets premium fleece. A statement in every stitch."
  },
  {
    image: "/images/hero/hero-3.webp",
    label: "BESTSELLER — RESTOCKED",
    headline: "BUILT DIFFERENT.",
    sub: "Nostalgic graphics on a boxy-fit silhouette. The ultimate streetwear staple."
  }
];

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStart = useRef<number | null>(null);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 3500);
    return () => clearInterval(interval);
  }, [next, isPaused]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart.current - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
    touchStart.current = null;
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "20%" : "-20%",
      opacity: 0,
      scale: 1.05
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      x: direction > 0 ? "-20%" : "20%",
      opacity: 0,
      scale: 0.95
    })
  };

  const textVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <section 
      className="relative h-screen w-full overflow-hidden bg-[#F2F1EF] flex flex-col pt-[56px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Editorial Image Space (65% Height on Laptop, 50% on Mobile) */}
      <div 
        className="relative h-[50vh] lg:h-[65vh] w-full overflow-hidden flex items-center justify-center p-4 lg:p-12"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.6 },
              scale: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
            }}
            className="absolute inset-0 flex items-center justify-center lg:p-12"
          >
            <div className="relative w-full h-full">
              <Image
                src={SLIDES[current].image}
                alt={SLIDES[current].headline}
                fill
                priority
                className="object-contain"
                sizes="100vw"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Floating Controls */}
        <div className="absolute inset-x-8 lg:inset-x-16 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-30">
          <button onClick={prev} className="w-12 h-12 flex items-center justify-center text-black/20 hover:text-black pointer-events-auto transition-colors">
            <span className="text-[10px] tracking-[4px] uppercase font-bold">&larr; PREV</span>
          </button>
          <button onClick={next} className="w-12 h-12 flex items-center justify-center text-black/20 hover:text-black pointer-events-auto transition-colors">
            <span className="text-[10px] tracking-[4px] uppercase font-bold">NEXT &rarr;</span>
          </button>
        </div>
      </div>

      {/* The Shop / Content Area (35% Height on Laptop, 50% on Mobile) */}
      <div className="flex-1 w-full flex flex-col justify-center items-center px-8 lg:px-16 text-center bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            variants={textVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <motion.span 
              initial={{ opacity: 0, letterSpacing: "1em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              transition={{ duration: 1 }}
              className="text-black text-[9px] lg:text-[10px] uppercase font-black mb-6 lg:mb-8 block opacity-40"
            >
              {SLIDES[current].label}
            </motion.span>
            
            <h1 className="font-display text-[36px] lg:text-[64px] text-black leading-[0.95] uppercase mb-6 lg:mb-8 tracking-[-0.04em]">
              {SLIDES[current].headline.split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.02, duration: 0.5 }}
                >
                  {char}
                </motion.span>
              ))}
            </h1>
            
            <p className="text-text-muted text-[13px] lg:text-[15px] leading-relaxed mb-8 lg:mb-12 font-body font-light tracking-wide max-w-[480px] mx-auto">
              {SLIDES[current].sub}
            </p>
            
            <div className="relative inline-block group">
              <Link 
                href="/#collection" 
                className="relative z-10 inline-flex items-center justify-center bg-black text-white text-[10px] font-bold uppercase tracking-[4px] px-14 lg:px-20 py-5 lg:py-6 overflow-hidden transition-all duration-500"
              >
                <span className="relative z-10">EXPLORE COLLECTION</span>
                <motion.div 
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  className="absolute inset-0 bg-neutral-800"
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </Link>
              <div className="absolute -bottom-2 -right-2 w-full h-full border border-black/10 -z-10 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Minimal Progress Footer */}
        <div className="absolute bottom-10 w-full px-8 lg:px-16 flex items-center justify-between opacity-30">
          <div className="flex gap-4 items-center">
             {SLIDES.map((_, i) => (
               <button 
                 key={i} 
                 onClick={() => setCurrent(i)}
                 className={`h-[1px] transition-all duration-500 ${i === current ? "w-12 bg-black" : "w-4 bg-black/20"}`}
               />
             ))}
          </div>
          
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-bold tracking-[3px]">0{current + 1}</span>
            <div className="w-24 h-[1px] bg-black/10 relative overflow-hidden">
               <motion.div 
                 key={current}
                 initial={{ x: "-100%" }}
                 animate={{ x: 0 }}
                 transition={{ duration: 3.5, ease: "linear" }}
                 className="absolute inset-0 bg-black"
               />
            </div>
            <span className="text-[10px] font-bold tracking-[3px]">0{SLIDES.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
