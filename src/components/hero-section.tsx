"use client";

import { motion } from "framer-motion";
import { Instagram, Mail, Phone } from "lucide-react";

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <h1 className="text-6xl lg:text-8xl font-serif font-bold text-transparent bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text mb-6">
            ANGELICA DIAZ
          </h1>
          <div className="glass-card p-8 mb-8">
            <p className="text-white text-lg mb-4 tracking-wide font-sans">
              CREADORA DE CONTENIDO UGC
            </p>
            <p className="text-white text-lg tracking-wide font-sans">
              LIFESTYLE BELLEZA Y MODA
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex justify-center lg:justify-start space-x-6 mb-8"
          >
            <a
              href="https://instagram.com/arevaloangelicadiadiaz"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-4 hover:scale-110 transition-transform duration-300 group"
            >
              <Instagram className="w-8 h-8 text-yellow-400 group-hover:text-yellow-300" />
            </a>
            <a
              href="https://tiktok.com/@angelicadiaz0724"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-4 hover:scale-110 transition-transform duration-300 group"
            >
              <div className="w-8 h-8 bg-yellow-400 group-hover:bg-yellow-300 rounded flex items-center justify-center text-black font-bold text-lg">
                T
              </div>
            </a>
            <a
              href="mailto:diazarevaloangelica20@gmail.com"
              className="glass-card p-4 hover:scale-110 transition-transform duration-300 group"
            >
              <Mail className="w-8 h-8 text-yellow-400 group-hover:text-yellow-300" />
            </a>
            <a
              href="tel:3011713509"
              className="glass-card p-4 hover:scale-110 transition-transform duration-300 group"
            >
              <Phone className="w-8 h-8 text-yellow-400 group-hover:text-yellow-300" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-yellow-400 text-xl font-serif font-medium"
          >
            HAGAMOS QUE TU MARCA SEA INOLVIDABLE
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="glass-card p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20" />
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-TSj2boMDFGzLlHuIK6qdDiv2ydzrzP.png"
              alt="Angelica Diaz"
              width={400}
              height={500}
              className="relative z-10 rounded-lg mx-auto"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
