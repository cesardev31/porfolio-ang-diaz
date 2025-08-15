"use client";

import type React from "react";

import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, CheckCircle } from "lucide-react";

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brand: "",
    message: "",
    service: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el formulario
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="glass-card p-8"
    >
      <h3 className="text-2xl font-serif font-bold text-yellow-400 mb-6 text-center">
        TRABAJEMOS JUNTOS
      </h3>
      <p className="text-white text-center mb-8 font-sans">
        ¿Listo para hacer que tu marca brille? Cuéntame sobre tu proyecto
      </p>

      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
          <h3 className="text-2xl font-serif font-bold text-white mb-2">
            ¡Mensaje Enviado!
          </h3>
          <p className="text-white font-sans">
            Te contactaré pronto para discutir tu proyecto
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6">
            <div>
              <label className="block text-yellow-400 font-serif font-medium mb-2">
                Nombre *
              </label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-yellow-400 font-sans"
                placeholder="Tu nombre completo"
              />
            </div>
            <div>
              <label className="block text-yellow-400 font-serif font-medium mb-2">
                Email *
              </label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-yellow-400 font-sans"
                placeholder="tu@email.com"
              />
            </div>
          </div>

          <div className="grid gap-6">
            <div>
              <label className="block text-yellow-400 font-serif font-medium mb-2">
                Marca/Empresa
              </label>
              <Input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-yellow-400 font-sans"
                placeholder="Nombre de tu marca"
              />
            </div>
            <div>
              <label className="block text-yellow-400 font-serif font-medium mb-2">
                Servicio de Interés
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white focus:border-yellow-400 focus:outline-none font-sans"
              >
                <option value="" className="bg-black">
                  Selecciona un servicio
                </option>
                <option value="moda" className="bg-black">
                  Moda & Estilo
                </option>
                <option value="belleza" className="bg-black">
                  Fotografía Belleza
                </option>
                <option value="skincare" className="bg-black">
                  Fotografía Skincare
                </option>
                <option value="fragancias" className="bg-black">
                  Fragancias & Experiencias
                </option>
                <option value="maquillaje" className="bg-black">
                  Maquillaje & Cuidado Personal
                </option>
                <option value="otro" className="bg-black">
                  Otro
                </option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-yellow-400 font-serif font-medium mb-2">
              Mensaje *
            </label>
            <Textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-yellow-400 resize-none font-sans"
              placeholder="Cuéntame sobre tu proyecto, objetivos y cómo puedo ayudarte a hacer que tu marca sea inolvidable..."
            />
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-center"
          >
            <Button
              type="submit"
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-serif font-bold px-8 py-3 text-lg"
            >
              <Send className="w-5 h-5 mr-2" />
              Enviar Mensaje
            </Button>
          </motion.div>
        </form>
      )}
    </motion.div>
    // </CHANGE>
  );
}
