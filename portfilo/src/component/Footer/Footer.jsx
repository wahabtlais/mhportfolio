import React from "react";
import { FaInstagram, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0a0f] text-gray-300 pt-16 pb-10 overflow-hidden">
      {/* Soft Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#7b4bff22] to-transparent blur-2xl opacity-40"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          {/* BRAND */}
          <div className="text-center md:text-left">
            <h3 className="text-4xl font-extrabold bg-gradient-to-r from-[#7b4bff] to-[#b18dff] text-transparent bg-clip-text">
              Mohamad
            </h3>
            <p className="text-gray-400 mt-2 text-sm">Full Stack Developer</p>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex space-x-4 mt-6 md:mt-0">
            <a
              href="https://www.instagram.com/alkak_mhamad/"
              className="p-3 rounded-xl bg-white/5 border border-white/10 
              hover:bg-white/10 hover:border-[#7b4bff] text-gray-300 
              hover:text-white transition-all duration-300 backdrop-blur-md"
            >
              <FaInstagram size={20} />
            </a>

            <a
              href="https://github.com/mhamadalkak22/"
              className="p-3 rounded-xl bg-white/5 border border-white/10 
              hover:bg-white/10 hover:border-[#7b4bff] text-gray-300 
              hover:text-white transition-all duration-300 backdrop-blur-md"
            >
              <FaGithub size={20} />
            </a>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/10 my-6"></div>

        {/* BOTTOM SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm">
          {/* COPYRIGHT */}
          <p className="text-gray-500">
            © {new Date().getFullYear()} Mohamad — All Rights Reserved.
          </p>

          {/* LINKS */}
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
