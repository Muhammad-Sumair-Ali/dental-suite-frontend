"use client";
import { useState, useEffect } from "react";
import { Phone } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF8F5]/95 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <div>
          <p className="font-display text-[10px] tracking-[0.3em] text-[#B8973A] uppercase mb-0.5">The</p>
          <h1 className="font-display text-xl font-semibold text-[#1A1410] leading-none">Dental Suite</h1>
          <p className="font-display text-[10px] italic tracking-widest text-[#7A6E64]">by Dr. Nazish Butt</p>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["About", "Services", "Gallery", "Reviews", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm tracking-wide text-[#7A6E64] hover:text-[#1A1410] transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="tel:03222702789"
          className="flex items-center gap-2 bg-[#1A1410] text-[#FAF8F5] px-4 py-2.5 text-xs tracking-widest hover:bg-[#B8973A] transition-colors duration-300"
        >
          <Phone size={12} />
          Book Now
        </a>
      </div>
    </nav>
  );
}
