"use client";

import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-5xl lg:text-6xl font-serif font-bold text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text mb-8">
              ¿QUIÉN SOY?
            </h2>
            <div className="glass-card p-8 space-y-6">
              <p className="text-white text-lg leading-relaxed font-sans">
                Soy creadora de contenido UGC apasionada por transmitir
                experiencias reales que conecten con el cliente ideal de tu
                marca.
              </p>
              <p className="text-white text-lg leading-relaxed font-sans">
                Mi estilo combina frescura, autenticidad y estética visual para
                crear contenido que inspire confianza y deseo de comprar.
              </p>
              <p className="text-white text-lg leading-relaxed font-sans">
                Creo en el poder de contar historias que enamoren y generen
                ventas.
              </p>
              <div className="text-yellow-400 text-xl font-serif font-medium italic">
                "Tu marca merece brillar, yo puedo ayudarte a lograrlo"
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-card p-6">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-DX79tr247GUGK1o9JDvB288xSUgtBf.png"
                alt="Sobre Angelica"
                width={500}
                height={600}
                className="rounded-lg"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
