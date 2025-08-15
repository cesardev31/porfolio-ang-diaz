"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export function WhatsAppButton() {
  const phoneNumber = "573011713509";
  const message =
    "¡Hola Angélica! Me interesa conocer más sobre tus servicios de contenido UGC y fotografía.";

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  return (
    <motion.button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500/20 backdrop-blur-md border border-green-400/30 rounded-full flex items-center justify-center shadow-lg hover:shadow-green-500/25 transition-all duration-300 group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <MessageCircle className="w-6 h-6 text-green-400 group-hover:text-green-300 transition-colors" />

      {/* Pulse animation */}
      <motion.div
        className="absolute inset-0 rounded-full bg-green-500/20 border border-green-400/30"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
    </motion.button>
  );
}
