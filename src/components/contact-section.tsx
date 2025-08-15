"use client";

import { motion } from "framer-motion";
import { Instagram, Mail, Phone } from "lucide-react";
import { ContactForm } from "./contact-form";

export function ContactSection() {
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
          CONECTEMONOS
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="glass-card p-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4 text-white text-lg"
            >
              <a
                href="https://instagram.com/arevaloangelicadiadiaz"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 hover:text-yellow-400 transition-colors"
              >
                <Instagram className="w-6 h-6 text-yellow-400" />
                <span>@AREVALOANGELICADIADIAZ</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4 text-white text-lg"
            >
              <a
                href="https://tiktok.com/@angelicadiaz0724"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 hover:text-yellow-400 transition-colors"
              >
                <div className="w-6 h-6 bg-yellow-400 rounded flex items-center justify-center text-black font-bold text-sm">
                  T
                </div>
                <span>@angelicadiaz0724</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4 text-white text-lg"
            >
              <a
                href="mailto:diazarevaloangelica20@gmail.com"
                className="flex items-center space-x-4 hover:text-yellow-400 transition-colors"
              >
                <Mail className="w-6 h-6 text-yellow-400" />
                <span>diazarevaloangelica20@gmail.com</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4 text-white text-lg"
            >
              <a
                href="tel:3011713509"
                className="flex items-center space-x-4 hover:text-yellow-400 transition-colors"
              >
                <Phone className="w-6 h-6 text-yellow-400" />
                <span>3011713509</span>
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <ContactForm />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-yellow-400 text-2xl font-bold"
        >
          HAGAMOS QUE TU MARCA SEA INOLVIDABLE
        </motion.div>
      </div>
    </section>
  );
}
