"use client";

import { motion } from "framer-motion";

export default function PerformanceSection() {
  return (
    <section id="performance" className="relative h-[150vh] flex items-center justify-end z-10 pointer-events-none px-6 md:px-24">
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        viewport={{ margin: "-20%" }}
        className="max-w-xl text-right"
      >
        <div className="w-12 h-1 bg-porsche-red mb-8 ml-auto"></div>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
          Power, refined.
        </h2>
        <ul className="space-y-4">
          <li className="text-lg text-white/80 font-light leading-relaxed">
            Twin-turbo performance engineered for instant response.
          </li>
          <li className="text-lg text-white/80 font-light leading-relaxed">
            Adaptive suspension delivers confidence at every corner.
          </li>
          <li className="text-lg text-white/80 font-light leading-relaxed">
            PDK transmission shifts with race-inspired precision.
          </li>
        </ul>
      </motion.div>
    </section>
  );
}
