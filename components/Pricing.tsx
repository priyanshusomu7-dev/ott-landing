"use client";

import { motion, Variants } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "₹149",
    period: "/mo",
    description: "A great way to start watching.",
    features: ["Good video quality (720p)", "Watch on 1 device", "Downloads for offline", "Ad-free experience"],
    isPopular: false,
  },
  {
    name: "Standard",
    price: "₹349",
    period: "/mo",
    description: "The most robust TV experience.",
    features: ["Better video quality (1080p)", "Watch on 2 devices at once", "Downloads on 2 devices", "Ad-free experience"],
    isPopular: true,
  },
  {
    name: "Premium",
    price: "₹649",
    period: "/mo",
    description: "Max out your entertainment.",
    features: ["Best video quality (4K+HDR)", "Watch on 4 devices at once", "Downloads on 6 devices", "Spatial audio included"],
    isPopular: false,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Pricing() {
  return (
    <section className="bg-[#0B0B0F] py-24 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-64 bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-4"
          >
            Choose the plan that's right for you
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-400 font-light max-w-2xl mx-auto"
          >
            Downgrade or upgrade at any time. No hidden fees or contracts.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className={`relative bg-[#13131A] rounded-2xl p-8 lg:p-10 flex flex-col h-full border ${
                plan.isPopular
                  ? "border-primary shadow-[0_0_30px_rgba(229,9,20,0.15)] md:scale-105 z-10"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-heading font-semibold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-6 min-h-[40px]">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl lg:text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 text-lg">{plan.period}</span>
                </div>
              </div>

              <div className="flex-1">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className={`w-full py-4 rounded-lg text-lg font-semibold transition-all ${
                  plan.isPopular
                    ? "bg-primary hover:bg-[#c90812] text-white shadow-[0_0_20px_rgba(229,9,20,0.4)]"
                    : "bg-white/10 hover:bg-white/20 text-white"
                }`}
              >
                Choose {plan.name}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
