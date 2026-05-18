"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#0B0B0F] border-t border-white/5">
      {/* High Contrast Background Effects */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        {/* Deep red base glow */}
        <div className="absolute w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(229,9,20,0.15)_0%,rgba(11,11,15,0)_60%)] pointer-events-none mix-blend-screen" />
        {/* Core intense glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 max-w-lg h-64 bg-primary/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center w-full"
        >
          <h2 className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            Your Next Obsession <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-primary">Awaits.</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 font-light max-w-2xl drop-shadow-md">
            Join millions of streamers. Cancel anytime. Start your cinematic journey tonight.
          </p>

          <button className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-primary hover:bg-[#c90812] text-white rounded-full text-2xl font-bold transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(229,9,20,0.6)] hover:shadow-[0_0_60px_rgba(229,9,20,0.8)] outline-none overflow-hidden">
            {/* Inner button glare effect */}
            <div className="absolute top-0 left-[-100%] w-[50%] h-[100%] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] group-hover:left-[150%] transition-all duration-700 ease-in-out" />
            <Play className="w-6 h-6 fill-white" />
            <span className="relative z-10 tracking-wide">Start Watching Now</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
