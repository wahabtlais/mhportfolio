import React from "react";
import HeroImage from "../../assets/hero-image.webp";
import { Link } from "react-router-dom";
import About from "../About/About";
import Contact from "../Contact/Contact";
import Skills from "../Skills/Skills";
import Project from "../Project/Project";
import Scroll from "../Scroll/Scroll";

export default function Home() {
  return (
    <div className="bg-black text-white">
      {/* ======================== HERO SECTION ======================== */}
      <div
        className="relative flex flex-col items-center justify-center text-center 
        min-h-[90vh] px-6 pt-24 md:pt-32 overflow-hidden"
        data-aos="zoom-in-up"
      >
        {/* Orb Image – stays visible exactly like before */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <img
            src={HeroImage}
            alt="Hero Orb"
            className="w-[360px] sm:w-[420px] md:w-[500px] opacity-100"
          />
        </div>

        {/* Glow background behind the orb */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[550px] h-[550px] rounded-full bg-purple-500/20 blur-[130px]"></div>
        </div>

        {/* Soft Overlay (light, does NOT cover the orb) */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* TEXT CONTENT */}
        <div className="relative z-20 max-w-3xl mx-auto mt-[-20px]">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            I'm{" "}
            <span className="text-transparent bg-gradient-logo bg-clip-text">
              Mhamad Alkak
            </span>
          </h1>

          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold text-transparent bg-gradient-logo bg-clip-text">
            Full Stack Developer
          </h2>

          <p className="mt-5 text-gray-300 text-sm sm:text-lg max-w-xl mx-auto">
            I specialize in building modern and full stack applications.
          </p>

          {/* Button */}
          <div className="mt-8">
            <Link to="/project">
              <button
                className="px-7 py-3 text-lg font-medium rounded-xl 
  bg-transparent border border-white/30 
  hover:bg-gradient-logo hover:text-white
  transition-all duration-300 shadow-lg
  backdrop-blur-sm"
              >
                View Projects
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* ======================== OTHER SECTIONS ======================== */}
      <About />
      <Skills />
      <Project />
      <Contact />
      <Scroll />
    </div>
  );
}
