"use client";
import { motion } from "framer-motion";
import { Camera, Mountain, Heart } from "lucide-react";

const services = [
  {
    icon: <Camera size={40} className="text-pink-500" />,
    title: "Fotografi Indoor",
    desc: "Sesi foto di dalam studio atau lokasi tertutup dengan pencahayaan artistik untuk hasil elegan & intim.",
  },
  {
    icon: <Mountain size={40} className="text-pink-500" />,
    title: "Fotografi Outdoor",
    desc: "Abadikan momen di alam terbuka dengan cahaya alami yang memukau, penuh keindahan natural.",
  },
  {
    icon: <Heart size={40} className="text-pink-500" />,
    title: "Undangan Online",
    desc: "Desain undangan digital kreatif & interaktif, termasuk RSVP digital dan buku tamu online.",
  },
];

const Services = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">Layanan Kami</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-md p-8 flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
