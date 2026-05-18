"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "What is StreamBox?",
    answer:
      "StreamBox is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want without a single commercial – all for one low monthly price.",
  },
  {
    question: "How much does StreamBox cost?",
    answer:
      "Watch StreamBox on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.",
  },
  {
    question: "Where can I watch?",
    answer:
      "Watch anywhere, anytime. Sign in with your StreamBox account to watch instantly on the web at streambox.com from your personal computer or on any internet-connected device that offers the StreamBox app, including smart TVs, smartphones, tablets, streaming media players and game consoles.",
  },
  {
    question: "How do I cancel?",
    answer:
      "StreamBox is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.",
  },
  {
    question: "Is StreamBox good for kids?",
    answer:
      "The StreamBox Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space. Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#0B0B0F] py-24 text-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-2">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="bg-[#1f1f26] rounded-md overflow-hidden">
                <button
                  onClick={() => toggleOpen(index)}
                  className="w-full flex justify-between items-center p-6 text-xl md:text-2xl font-medium bg-[#1a1a21] hover:bg-[#252530] transition-colors"
                >
                  <span className="text-left font-heading">{faq.question}</span>
                  {isOpen ? (
                    <X className="w-8 h-8 flex-shrink-0" />
                  ) : (
                    <Plus className="w-8 h-8 flex-shrink-0" />
                  )}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-6 text-lg md:text-xl font-light text-gray-300 leading-relaxed border-t border-[#0B0B0F]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
