"use client";
import Image from "next/image";

const DigitalInvitation = () => {
  return (
    <section className="w-full py-20">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Kolom kiri - preview undangan */}
        <div className="flex justify-center">
          <div className="w-[280px] h-[500px] bg-gray-200 rounded-3xl overflow-hidden shadow-lg flex items-center justify-center">
            {/* Contoh mockup undangan */}
            <Image 
              src="/sample.png" 
              alt="Contoh Undangan Digital" 
              width={300} 
              height={500} 
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        {/* Kolom kanan - judul + teks + tombol */}
        <div className="flex flex-col space-y-6">
          <h2 className="text-3xl font-bold text-gray-800">
            Undangan Digital Modern
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Setiap kisah cinta adalah mahakarya yang unik, 
            dan momen sakral Anda layak dibingkai dalam keindahan yang abadi.
            Hadirkan esensi dari perayaan Anda melalui undangan digital yang elegan, 
            memastikan setiap orang yang Anda cintai dapat berbagi sukacita 
            dalam narasi yang tak terlupakan.
          </p>

          {/* Tombol ajakan */}
          <div className="flex">
            <button className="bg-[#E08B8C] text-white font-semibold px-8 py-3 rounded-[50px] shadow-md hover:opacity-90 transition">
              Pesan Sekarang
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalInvitation;
