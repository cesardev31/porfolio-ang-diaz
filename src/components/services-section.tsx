"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "MODA & ESTILO",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SBxUoSFQIvy8cukpAtl5ZWS8tHWsrf.png",
    description: "Contenido de moda y lifestyle que conecta con tu audiencia",
  },
  {
    title: "FOTOGRAFÍA BELLEZA",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-91aIVBFNHPzC4gYzvb1HvUvwAC5mmO.png",
    description: "Fotografías profesionales que resaltan la belleza natural",
  },
  {
    title: "FOTOGRAFÍA SKINCARE",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0uWHsHQOocposcoJmPmT454aTgou0V.png",
    description: "Contenido especializado en cuidado de la piel",
  },
  {
    title: "FRAGANCIAS & EXPERIENCIAS",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-qJgBWLxIOL1YZuHqbKPxsIaCE38Nsi.png",
    description: "Experiencias sensoriales que transmiten emociones",
  },
  {
    title: "MAQUILLAJE & CUIDADO PERSONAL",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-r5gfAiHUsbp8Ft2eXQU0oEtndQSzBR.png",
    description: "Tutoriales y contenido de belleza personalizada",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl lg:text-6xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-center mb-16"
        >
          MIS SERVICIOS
        </motion.h2>

        <div className="grid gap-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 hover:scale-105 transition-transform duration-300"
            >
              <h3 className="text-3xl lg:text-4xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-center mb-8">
                {service.title}
              </h3>
              <div className="flex justify-center mb-6">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  width={800}
                  height={400}
                  className="rounded-lg"
                />
              </div>
              <p className="text-white text-lg text-center max-w-2xl mx-auto">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
