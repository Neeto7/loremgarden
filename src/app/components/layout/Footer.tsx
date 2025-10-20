"use client";

import { Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#FCF9EE] shadow-inner py-6">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        
        {/* Brand */}
        <h2 className="text-xl font-bold text-gray-800">Hikineeto</h2>

        {/* Instagram */}
        <a 
          href="https://instagram.com/hikineeto" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-gray-700 hover:text-[#E08B8C] transition"
        >
          <Instagram size={20} />
          <span>@hikineeto</span>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
