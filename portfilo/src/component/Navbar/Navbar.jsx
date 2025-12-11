import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoMenu, IoClose } from "react-icons/io5";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);
  const location = useLocation();

  const menuRef = useRef(null); // <--- مهم

  // Sticky effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Project", path: "/project" },
    { name: "Skills", path: "/skills" },
  ];

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 w-full z-50
          transition-all duration-300
          ${
            scroll
              ? "bg-[#080a0f]/90 shadow-lg backdrop-blur-md"
              : "bg-transparent"
          }
          px-6 py-4
        `}
      >
        <div className="flex justify-between items-center text-white max-w-7xl mx-auto">
          {/* Logo */}
          <Link to="/">
            <h2 className="text-3xl font-bold bg-gradient-logo bg-clip-text text-transparent">
              Mhamad
            </h2>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <li
                key={item.path}
                className={`
                  font-semibold cursor-pointer transition-all
                  hover:bg-gradient-logo hover:bg-clip-text hover:text-transparent
                  ${
                    location.pathname === item.path
                      ? "text-purple-400 scale-105"
                      : ""
                  }
                `}
              >
                <Link to={item.path}>{item.name}</Link>
              </li>
            ))}

            {/* CONTACT BUTTON — DESKTOP */}
            <li>
              <Link
                to="/contact"
                className="
                  relative px-8 py-2.5 rounded-full font-semibold
                  text-white
                  bg-[#0c0f17]/40 backdrop-blur-md
                  border border-[#7b4bff]/20
                  shadow-[0_0_10px_#7b4bff33]
                  overflow-hidden
                  transition-all duration-300
                  hover:shadow-[0_0_20px_#7b4bff66]
                "
              >
                <span className="relative z-10">Contact</span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#7b4bff33] to-[#b18dff33] opacity-0 hover:opacity-100 transition-all"></span>
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <div
            className="text-3xl md:hidden cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            {open ? <IoClose /> : <IoMenu />}
          </div>
        </div>

        {/* Mobile Menu */}
        <ul
          ref={menuRef}
          className={`
            fixed top-0 right-0 w-2/3 h-screen bg-[#0a0c11] text-white 
            shadow-2xl flex flex-col gap-10 text-lg p-10 pt-24
            transition-all duration-500 md:hidden
            ${open ? "translate-x-0" : "translate-x-full"}
          `}
        >
          {navItems.map((item) => (
            <li
              key={item.path}
              onClick={() => setOpen(false)}
              className={`
                font-semibold transition-all
                hover:bg-gradient-logo hover:bg-clip-text hover:text-transparent
                ${location.pathname === item.path ? "text-purple-400" : ""}
              `}
            >
              <Link to={item.path}>{item.name}</Link>
            </li>
          ))}

          {/* CONTACT BUTTON — MOBILE */}
          <li onClick={() => setOpen(false)}>
            <Link
              to="/contact"
              className="
                relative px-8 py-2.5 rounded-full font-semibold
                text-white
                bg-[#0c0f17]/40 backdrop-blur-md
                border border-[#7b4bff]/20
                shadow-[0_0_10px_#7b4bff33]
                overflow-hidden
                transition-all duration-300
                -ml-3
                hover:shadow-[0_0_20px_#7b4bff66]
              "
            >
              <span className="relative z-10">Contact</span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#7b4bff33] to-[#b18dff33] opacity-0 hover:opacity-100 transition-all"></span>
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
