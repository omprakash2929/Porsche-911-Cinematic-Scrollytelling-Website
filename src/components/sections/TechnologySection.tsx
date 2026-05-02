"use client";

import { motion } from "framer-motion";

export default function TechnologySection() {
  return (
    <section id="technology" className="relative h-[150vh] flex items-center z-10 pointer-events-none px-6 md:px-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
        viewport={{ margin: "-20%" }}
        className="max-w-2xl bg-gradient-to-br from-porsche-dark/90 to-black/90 p-8 md:p-12 backdrop-blur-xl border border-white/5 rounded-3xl"
      >
        <div className="w-12 h-1 bg-cyan-500 mb-8"></div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
          Driver-focused<br />technology.
        </h2>
        <p className="text-lg text-white/80 font-light mb-4 leading-relaxed">
          Every surface, interface, and control is crafted around the connection between driver and machine.
        </p>
        <p className="text-lg text-white/60 font-light leading-relaxed">
          Immersive digital systems meet handcrafted luxury.
        </p>
      </motion.div>
    </section>
  );
}
