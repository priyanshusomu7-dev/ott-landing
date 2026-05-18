"use client";

import { motion, Variants } from "framer-motion";
import { Play, Info, Star } from "lucide-react";
import SafeImage from "./SafeImage";

// Stable placeholder data for the cinematic experience
const trendingFeatured = {
  title: "Cyber Neon",
  description: "In a dystopian future, a rogue hacker uncovers a conspiracy that threatens the remaining digital frontier. Can humanity survive the true cost of progress?",
  image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2940&auto=format&fit=crop",
  tags: ["Trending #1", "Sci-Fi", "Action"],
};

const trendingList = [
  { id: 1, title: "The Martian Deep", tag: "New", image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=1000&auto=format&fit=crop" },
  { id: 2, title: "Velocity", tag: "Exclusive", image: "https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1000&auto=format&fit=crop" },
  { id: 3, title: "Phantom Shadows", tag: "Thriller", image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?q=80&w=1000&auto=format&fit=crop" },
  { id: 4, title: "Neon Nights", tag: "Crime", image: "https://images.unsplash.com/photo-1604999565976-8913ad2ddb7c?q=80&w=1000&auto=format&fit=crop" },
  { id: 5, title: "The Last Horizon", tag: "Epic", image: "https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=1000&auto=format&fit=crop" },
  { id: 6, title: "Echoes", tag: "Mystery", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop" },
];

const originalsFeatured = {
  title: "Crown of Embers",
  description: "A fallen king must forge alliances in the darkest corners of the realm to reclaim his throne before the eternal winter consumes them all.",
  image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2940&auto=format&fit=crop",
  tags: ["Epic Fantasy", "Original", "Season Finale"],
};

const originalsList = [
  { id: 1, title: "Dark Matter", tag: "Sci-Fi", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop" },
  { id: 2, title: "The Sovereign", tag: "Drama", image: "https://images.unsplash.com/photo-1618666012174-83b441c0bc76?q=80&w=1000&auto=format&fit=crop" },
  { id: 3, title: "Whispers", tag: "Horror", image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1000&auto=format&fit=crop" },
  { id: 4, title: "Lost City", tag: "Adventure", image: "https://images.unsplash.com/photo-1518599904199-0ca897819ddb?q=80&w=1000&auto=format&fit=crop" },
  { id: 5, title: "Mind Games", tag: "Psychological", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop" },
  { id: 6, title: "Apex", tag: "Action", image: "https://images.unsplash.com/photo-1618519764620-7403abdbdf9e?q=80&w=1000&auto=format&fit=crop" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

function FeaturedSection({ featured, list, title }: { featured: typeof trendingFeatured, list: typeof trendingList, title: string }) {
  return (
    <div className="space-y-8 relative">
      {/* Ambient Backlight Glow behind the whole section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[600px] bg-primary/10 blur-[180px] rounded-full pointer-events-none mix-blend-screen" />

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="px-6 md:px-12 max-w-7xl mx-auto relative z-10"
      >
        <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white flex items-center gap-3 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
          {title}
        </h2>
      </motion.div>

      {/* Hero Banner Component */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="px-4 md:px-12 max-w-7xl mx-auto relative z-10"
      >
        <div className="relative w-full aspect-[21/9] min-h-[400px] md:min-h-[500px] rounded-3xl overflow-hidden group shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] border border-white/5 bg-black">
          
          {/* Internal Colored Rim Light */}
          <div className="absolute inset-0 rounded-3xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20" />
          
          {/* Parallax / Ken Burns Background with SafeImage handles */}
          <motion.div
            className="absolute inset-0 w-full h-full"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <SafeImage
              src={featured.image}
              alt={featured.title}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="opacity-60 mix-blend-lighten"
              fallbackText={featured.title}
            />
          </motion.div>

          {/* Epic Multi-Layered Gradients for Depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none z-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none z-0 w-[80%]" />
          
          {/* Intense Glow on the bottom left text area */}
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(circle_at_bottom_left,rgba(229,9,20,0.15),transparent_70%)] pointer-events-none z-0" />

          {/* Floating Content */}
          <div className="absolute inset-0 p-8 md:p-14 flex flex-col justify-end z-10 w-full md:w-2/3">
            <div className="flex flex-wrap gap-2 mb-4">
              {featured.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1.5 bg-white/5 backdrop-blur-xl rounded-full text-xs font-bold tracking-widest uppercase border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.5)] text-gray-200">
                  {tag}
                </span>
              ))}
            </div>
            
            <h3 className="text-5xl md:text-7xl font-heading font-black text-white mb-4 drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)] leading-[1.1]">
              {featured.title}
            </h3>
            
            <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed mb-8 max-w-2xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              {featured.description}
            </p>

            <div className="flex items-center gap-4">
              <button className="flex items-center gap-3 px-8 py-4 bg-white hover:bg-gray-200 text-black rounded-lg text-lg font-bold transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)]">
                <Play className="w-5 h-5 fill-black" />
                Play Now
              </button>
              <button className="flex items-center gap-3 px-8 py-4 bg-black/40 hover:bg-black/60 text-white backdrop-blur-xl border border-white/20 hover:border-white/40 rounded-lg text-lg font-bold transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-lg">
                <Info className="w-5 h-5" />
                More Info
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Horizontal Layered Cards */}
      <div className="pl-6 md:pl-12 pb-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex gap-4 md:gap-6 overflow-x-auto pb-8 pt-4 snap-x snap-mandatory scrollbar-hide pr-12 w-full"
          style={{ scrollbarWidth: "none" }} // Firefox hide scrollbar
        >
          {list.map((item, i) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ duration: 0.3 }}
              className={`relative flex-shrink-0 w-48 md:w-64 aspect-[2/3] rounded-2xl overflow-hidden snap-start cursor-pointer group shadow-2xl border border-white/5 bg-[#111]`}
            >
              {/* Card Image */}
              <SafeImage
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 192px, 256px"
                className="group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                fallbackText={item.title}
              />

              {/* Tag Overhang */}
              <div className="absolute top-3 right-3 z-20">
                <span className="px-2 py-1 bg-red-600/90 backdrop-blur-md rounded text-[10px] font-bold uppercase tracking-wider shadow-lg text-white">
                  {item.tag}
                </span>
              </div>

              {/* Heavy Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Reveal Info */}
              <div className="absolute inset-x-0 bottom-0 p-5 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="text-xl font-heading font-bold text-white mb-1 drop-shadow-md">
                  {item.title}
                </h4>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <div className="flex text-primary">
                    <Star className="w-3 h-3 fill-primary" />
                    <Star className="w-3 h-3 fill-primary" />
                    <Star className="w-3 h-3 fill-primary" />
                    <Star className="w-3 h-3 fill-primary" />
                    <Star className="w-3 h-3 fill-primary" />
                  </div>
                  <span className="text-xs text-gray-300 font-semibold">98% Match</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default function ContentPreview() {
  return (
    <section className="bg-[#0B0B0F] py-32 overflow-hidden border-t border-white/[0.02]">
      <div className="space-y-32">
        <FeaturedSection title="🔥 Trending Now" featured={trendingFeatured} list={trendingList} />
        <FeaturedSection title="⭐ Top Originals" featured={originalsFeatured} list={originalsList} />
      </div>
    </section>
  );
}
