"use client";

import { motion, Variants } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Movie Enthusiast",
    content: "The best streaming quality I've ever experienced. Highly recommend!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop",
  },
  {
    name: "David Chen",
    role: "Binge Watcher",
    content: "StreamBox originals completely changed my weekends. The app is incredibly fast.",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=256&auto=format&fit=crop",
  },
  {
    name: "Emily Rodriguez",
    role: "Verified User",
    content: "Finally a platform with a UI that makes sense. Worth every penny.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=256&auto=format&fit=crop",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function SocialProof() {
  return (
    <section className="bg-[#0B0B0F] py-16 relative overflow-hidden border-b border-white/5">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-32 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-3">
            Loved by <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-primary">1M+ Users</span> Worldwide
          </h2>
          <div className="flex items-center justify-center gap-1.5 text-primary">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-5 h-5 fill-primary" />
            ))}
            <span className="text-gray-400 text-sm ml-2 font-light">4.9/5 Rating</span>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="bg-white/[0.03] backdrop-blur-lg border border-white/10 hover:border-white/20 hover:bg-white/[0.05] rounded-2xl p-6 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(229,9,20,0.1)] flex flex-col justify-between"
            >
              <div className="mb-6">
                <p className="text-gray-300 font-light leading-relaxed text-lg">"{testimonial.content}"</p>
              </div>

              <div className="flex items-center gap-4 mt-auto">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/20 group-hover:border-primary/50 transition-colors">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <h4 className="text-white font-medium font-heading">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
