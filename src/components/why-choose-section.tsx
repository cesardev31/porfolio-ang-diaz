"use client";

import { motion } from "framer-motion";

const benefits = [
  "Conexión auténtica con la audiencia",
  "Creatividad visual adaptada a la marca y tu estilo de marca",
  "Entregas rápidas y contenido listo para publicar",
  "Experiencia en edición y estética visual",
];

export function WhyChooseSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl lg:text-6xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text mb-16"
        >
          PORQUE ELEGIR UGC CONMIGO
        </motion.h2>

        <div className="glass-card p-12">
          <ul className="space-y-8">
            {benefits.map((benefit, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-white text-xl lg:text-2xl flex items-center justify-center"
              >
                <span className="w-3 h-3 bg-yellow-400 rounded-full mr-6 flex-shrink-0" />
                {benefit}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
