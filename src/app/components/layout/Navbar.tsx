"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#FCF9EE] shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-gray-800">
          🌷LoremGarden
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-6 text-gray-700 font-medium">
          <li>
            <Link href="/" className="hover:text-gray-900 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/galeri" className="hover:text-gray-900 transition-colors">
              Galeri Foto
            </Link>
          </li>
          <li>
            <Link href="/paket-harga" className="hover:text-gray-900 transition-colors">
              Paket & Harga
            </Link>
          </li>
          <li>
            <Link href="/kontak" className="hover:text-gray-900 transition-colors">
              Kontak
            </Link>
          </li>
          <li>
            <Link
              href="/pesan"
              className="bg-[#E08B8C] text-white px-5 py-2 rounded-[50px] hover:opacity-90 transition"
            >
              Pesan Sekarang
            </Link>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-gray-800 text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-cream px-6 pb-4">
          <ul className="flex flex-col space-y-4 text-gray-700 font-medium">
            <li>
              <Link href="/" onClick={() => setIsOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/galeri" onClick={() => setIsOpen(false)}>
                Galeri Foto
              </Link>
            </li>
            <li>
              <Link href="/paket-harga" onClick={() => setIsOpen(false)}>
                Paket & Harga
              </Link>
            </li>
            <li>
              <Link href="/kontak" onClick={() => setIsOpen(false)}>
                Kontak
              </Link>
            </li>
            <li>
              <Link
                href="/pesan"
                onClick={() => setIsOpen(false)}
                className="bg-[#E08B8C] text-white px-5 py-2 rounded-[50px] hover:opacity-90 transition block text-center"
              >
                Pesan Sekarang
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
