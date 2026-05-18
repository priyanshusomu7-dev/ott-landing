"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight, Play } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const { scrollY } = useScroll();
  
  // High-performance Parallax and Fade Effects
  const y = useTransform(scrollY, [0, 1000], ["0%", "40%"]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const blur = useTransform(scrollY, [0, 600], ["blur(0px)", "blur(12px)"]);

  return (
    <section className="relative min-h-[100dvh] lg:min-h-[800px] flex items-center justify-center overflow-hidden bg-[#0B0B0F]">
      {/* Background with Ken Burns zoom effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          className="relative w-full h-full"
        >
          <Image
            src="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=2656&auto=format&fit=crop"
            alt="Cinematic movies background"
            fill
            priority
            className="object-cover object-center opacity-60 mix-blend-overlay"
          />
        </motion.div>

        {/* Dark cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-[#0B0B0F]/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0F] via-[#0B0B0F]/40 to-[#0B0B0F] z-10" />

        {/* Subtle red accent glow behind text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 max-w-2xl bg-primary/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none z-10" />
      </div>

      <div className="relative z-20 w-full max-w-5xl mx-auto px-6 pt-20 text-center flex flex-col items-center">
        {/* Emotion-driven headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
          className="text-6xl md:text-8xl font-heading font-extrabold text-white mb-6 leading-[1.1] tracking-tighter drop-shadow-2xl"
        >
          Escape Reality.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-primary drop-shadow-[0_0_15px_rgba(229,9,20,0.5)]">
            Enter Extraordinary.
          </span>
        </motion.h1>

        {/* Short value proposition */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="text-xl md:text-3xl text-gray-200 mb-12 max-w-3xl font-light drop-shadow-lg"
        >
          Stream thousands of movies, exclusive originals, and epic stories. Watch anywhere. Cancel anytime.
        </motion.p>

        {/* Conversion CTA Group */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
          className="w-full flex justify-center"
        >
          <form
            className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="relative flex-1 group">
              <input
                type="email"
                placeholder="Email address"
                className="w-full h-full bg-white/5 backdrop-blur-lg border border-white/10 text-white placeholder-gray-400 rounded-xl px-6 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-white/5 focus:shadow-[0_0_15px_rgba(229,9,20,0.3)] transition-all duration-300 text-lg font-light"
                required
              />
            </div>
            <button
              type="submit"
              className="group flex-shrink-0 bg-primary hover:bg-[#c90812] text-white px-8 py-4 rounded-lg text-xl font-bold transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-[0_0_30px_rgba(229,9,20,0.5)] flex items-center justify-center gap-3 backdrop-blur-md"
            >
              <Play className="w-5 h-5 fill-white" />
              Start Watching
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>

      {/* Subtle Scroll Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <span className="text-gray-400 text-sm font-light tracking-widest mb-2 uppercase">Discover More</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>
    </section>
  );
}
