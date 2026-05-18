"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#0B0B0F]/90 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center group-hover:scale-105 transition-transform">
            <Play className="w-5 h-5 text-white fill-white ml-1" />
          </div>
          <span className="text-2xl font-heading font-bold tracking-tight text-white">
            Stream<span className="text-primary">Box</span>
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="#signin"
            className="hidden sm:block text-sm font-medium text-gray-300 hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="#get-started"
            className="bg-primary hover:bg-[#c90812] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105 shadow-[0_0_15px_rgba(229,9,20,0.5)]"
          >
            Get Started
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
