"use client";
import { useState } from "react";
import Image from "next/image";

const photos = [
  { src: "/photo1.jpeg", alt: "Photo 1" },
  { src: "/photo2.jpeg", alt: "Photo 2" },
  { src: "/photo3.jpeg", alt: "Photo 3" },
  { src: "/photo4.jpeg", alt: "Photo 4" },
  { src: "/photo5.jpeg", alt: "Photo 5" },
  { src: "/photo6.jpeg", alt: "Photo 6" },
  { src: "/photo7.jpeg", alt: "Photo 7" },
  { src: "/photo8.jpeg", alt: "Photo 8" },
];

const GalleryPhoto = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <h2 className="text-3xl font-bold text-center mb-8">Galeri Foto</h2>

        {/* Grid looping, tinggi fleksibel sesuai layar */}
        <div className="relative overflow-hidden h-[60vh] w-full">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 h-full">

            {/* Kolom 1 - scroll up */}
            <div className="relative overflow-hidden">
              <div className="animate-scrollUp flex flex-col space-y-4">
                {[...photos, ...photos].map((p, i) => (
                  <Image
                    key={`col1-${i}`}
                    src={p.src}
                    alt={p.alt}
                    width={200}
                    height={200}
                    className="w-full h-40 object-cover rounded-lg cursor-pointer"
                    onClick={() => setSelectedImage(p.src)}
                  />
                ))}
              </div>
            </div>

            {/* Kolom 2 - scroll down */}
            <div className="relative overflow-hidden">
              <div className="animate-scrollDown flex flex-col space-y-4">
                {[...photos, ...photos].map((p, i) => (
                  <Image
                    key={`col2-${i}`}
                    src={p.src}
                    alt={p.alt}
                    width={200}
                    height={200}
                    className="w-full h-40 object-cover rounded-lg cursor-pointer"
                    onClick={() => setSelectedImage(p.src)}
                  />
                ))}
              </div>
            </div>

            {/* Kolom 3 - scroll up */}
            <div className="relative overflow-hidden hidden md:block">
              <div className="animate-scrollUp flex flex-col space-y-4">
                {[...photos, ...photos].map((p, i) => (
                  <Image
                    key={`col3-${i}`}
                    src={p.src}
                    alt={p.alt}
                    width={200}
                    height={200}
                    className="w-full h-40 object-cover rounded-lg cursor-pointer"
                    onClick={() => setSelectedImage(p.src)}
                  />
                ))}
              </div>
            </div>

            {/* Kolom 4 - scroll down */}
            <div className="relative overflow-hidden hidden lg:block">
              <div className="animate-scrollDown flex flex-col space-y-4">
                {[...photos, ...photos].map((p, i) => (
                  <Image
                    key={`col4-${i}`}
                    src={p.src}
                    alt={p.alt}
                    width={200}
                    height={200}
                    className="w-full h-40 object-cover rounded-lg cursor-pointer"
                    onClick={() => setSelectedImage(p.src)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal full image */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <Image
            src={selectedImage}
            alt="Full"
            width={1000}
            height={1000}
            className="max-w-[90%] max-h-[90%] object-contain rounded-xl shadow-lg"
          />
        </div>
      )}
    </section>
  );
};

export default GalleryPhoto;
