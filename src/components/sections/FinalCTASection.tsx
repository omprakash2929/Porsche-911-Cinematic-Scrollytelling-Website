"use client";

import { motion } from "framer-motion";

export default function FinalCTASection() {
  return (
    <section className="relative h-[100vh] flex flex-col justify-center items-center z-10 bg-gradient-to-t from-black via-black/80 to-transparent pt-32 pb-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ margin: "-20%" }}
        className="text-center max-w-4xl px-6"
      >
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6">
          There is no substitute.
        </h2>
        <p className="text-xl md:text-2xl text-white/80 font-light mb-12">
          Porsche 911. Designed for emotion. Engineered for performance.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pointer-events-auto">
          <button className="px-8 py-4 bg-white text-black rounded-full font-medium text-lg hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            Experience the 911
          </button>
          <button className="px-8 py-4 bg-transparent text-white border border-white/30 rounded-full font-medium text-lg hover:bg-white/10 transition-colors duration-300">
            Explore Specifications
          </button>
        </div>
        
        <p className="mt-16 text-sm text-white/40 tracking-widest uppercase font-semibold">
          Crafted for the road. Inspired by motorsport.
        </p>
      </motion.div>
    </section>
  );
}
