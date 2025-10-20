"use client";

const PackageSection = () => {
  return (
    <section className="w-full py-20">
      <div className="container mx-auto px-6 text-center">
        {/* Judul */}
        <h2 className="text-3xl font-bold text-gray-800 mb-12">
          Pilih Paket Layanan Kami
        </h2>

        {/* Grid Paket */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Paket Basic */}
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-between h-full hover:scale-105 transition">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Basic</h3>
              <ul className="text-gray-600 space-y-3 mb-8">
                <li>📸 3 Jam Sesi Foto</li>
                <li>✨ 30 Foto Edit Profesional</li>
                <li>💌 1 Undangan Online</li>
              </ul>
            </div>
            <button className="bg-[#E08B8C] text-white px-6 py-2 rounded-full hover:opacity-90 transition">
              Pesan Sekarang
            </button>
          </div>

          {/* Paket Premium */}
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-between h-full hover:scale-105 transition border-2 border-[#E08B8C]">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Premium</h3>
              <ul className="text-gray-600 space-y-3 mb-6">
                <li>📸 6 Jam Sesi Foto</li>
                <li>✨ 70 Foto Edit Profesional</li>
                <li>🎬 Video Cinematic Pendek</li>
                <li>💌 1 Undangan Online Custom</li>
              </ul>
            </div>
            <button className="bg-[#E08B8C] text-white px-6 py-2 rounded-full hover:opacity-90 transition">
              Pesan Sekarang
            </button>
          </div>

          {/* Paket Luxury */}
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-between h-full hover:scale-105 transition">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Luxury</h3>
              <ul className="text-gray-600 space-y-3 mb-6">
                <li>📸 Full Day Sesi Foto & Video</li>
                <li>✨ 150 Foto Edit Profesional</li>
                <li>🎬 Video Dokumentasi Full</li>
                <li>💌 Undangan Online + Fitur Eksklusif</li>
                <li>📀 Album & Cetak Premium</li>
              </ul>
            </div>
            <button className="bg-[#E08B8C] text-white px-6 py-2 rounded-full hover:opacity-90 transition">
              Pesan Sekarang
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PackageSection;
