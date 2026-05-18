"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MonitorPlay, Download, Ban, Sparkles } from "lucide-react";

const features = [
  {
    title: "Watch Anywhere",
    description: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and Smart TV without paying more.",
    icon: <MonitorPlay className="w-8 h-8 text-primary" />,
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=2670&auto=format&fit=crop",
    reverse: false,
  },
  {
    title: "Download Offline",
    description: "Save your favorites easily and always have something to watch, even without an internet connection.",
    icon: <Download className="w-8 h-8 text-primary" />,
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2574&auto=format&fit=crop",
    reverse: true,
  },
  {
    title: "No Ads",
    description: "Enjoy uninterrupted entertainment. No hidden fees, no commercials, just your favorite stories.",
    icon: <Ban className="w-8 h-8 text-primary" />,
    image: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=2669&auto=format&fit=crop",
    reverse: false,
  },
  {
    title: "Personalized Recommendations",
    description: "Discover new favorites tailored just for you. Create profiles for everyone in the family.",
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=2670&auto=format&fit=crop",
    reverse: true,
  },
];

export default function Features() {
  return (
    <section className="bg-[#0B0B0F] py-24 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 space-y-32">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`flex flex-col items-center gap-12 lg:gap-20 ${feature.reverse ? "lg:flex-row-reverse" : "lg:flex-row"
              }`}
          >
            {/* Text Content: Slide in from Left or Right */}
            <motion.div
              initial={{ opacity: 0, x: feature.reverse ? 80 : -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full lg:w-1/2 text-center lg:text-left z-10 space-y-6"
            >
              <div className={`flex items-center gap-4 justify-center lg:justify-start ${feature.reverse ? "lg:flex-row-reverse" : ""}`}>
                <div className="p-3 bg-white/[0.05] rounded-xl border border-white/10 shadow-[0_0_20px_rgba(229,9,20,0.15)]">
                  {feature.icon}
                </div>
                <h2 className={`text-4xl md:text-5xl font-heading font-extrabold text-white ${feature.reverse ? "lg:text-right" : "lg:text-left"}`}>
                  {feature.title}
                </h2>
              </div>
              <p className={`text-xl md:text-2xl text-gray-400 font-light leading-relaxed max-w-xl mx-auto lg:mx-0 ${feature.reverse ? "lg:text-right" : "lg:text-left"}`}>
                {feature.description}
              </p>
            </motion.div>

            {/* Media Content: Slide in from opposite direction */}
            <motion.div
              initial={{ opacity: 0, x: feature.reverse ? -80 : 80, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="w-full lg:w-1/2 relative z-0 flex justify-center"
            >
              <div className="relative w-full max-w-lg aspect-video lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                {/* Image Glow */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen mix-blend-overlay z-10" />

                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
