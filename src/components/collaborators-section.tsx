"use client";

import { motion } from "framer-motion";

export function CollaboratorsSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl lg:text-6xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text mb-16"
        >
          COLABORADORES
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {Array.from({ length: 8 }).map((_, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 aspect-square flex items-center justify-center hover:scale-105 transition-transform duration-300"
            >
              <div className="text-yellow-400 text-center">
                <div className="text-2xl font-bold mb-2">LOGO</div>
                <div className="text-lg">AQUÍ</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
