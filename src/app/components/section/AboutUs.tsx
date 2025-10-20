"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
        {/* Left Image */}
        <motion.div
          className="w-full md:w-1/2 relative h-[400px] md:h-[500px]"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Image
            src="/about.jpeg" // ganti sesuai gambar kamu
            alt="Tentang Kami"
            fill
            className="object-cover rounded-lg shadow-md"
          />
        </motion.div>

        {/* Right Content */}
        <motion.div
          className="w-full md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">About Us</h2>
          <h3 className="text-xl text-gray-600 mb-6">Kisah di Balik Lensa</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Kisah Anda adalah satu-satunya, dan kami hadir untuk merayakannya melalui lensa yang penuh makna.
            Kami menggabungkan passion dalam fotografi dengan fokus pada detail personal, 
            menjadikan setiap momen dari yang termegah 
            hingga yang paling intim sebagai memori yang elegan dan tak terlupakan.
          </p>
          <div className="text-pink-500 text-3xl">💍</div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
