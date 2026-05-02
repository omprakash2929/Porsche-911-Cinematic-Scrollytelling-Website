"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section id="overview" className="relative h-[150vh] flex flex-col items-center pt-[20vh] z-10 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h1 className="text-7xl md:text-9xl font-bold tracking-tighter text-white mb-6 drop-shadow-2xl">
          Porsche <span className="text-porsche-red">911</span>
        </h1>
        <p className="text-xl md:text-3xl font-light text-white/90 mb-4 tracking-wide">
          Engineering, perfected.
        </p>
        <p className="text-md md:text-lg text-white/60 font-light max-w-xl mx-auto">
          A timeless performance machine reimagined for the modern era.
        </p>
      </motion.div>
    </section>
  );
}
