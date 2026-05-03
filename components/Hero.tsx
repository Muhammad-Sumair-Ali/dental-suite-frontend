import Image from "next/image";
import { Star, MapPin, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section className="w-full relative min-h-screen flex items-center overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-[#FAF8F5]">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #1A1410 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Gold accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-transparent via-[#B8973A] to-transparent opacity-60" />

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-16 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div>
          <div className="flex items-center gap-2 mb-8 opacity-0 animate-fade-up delay-100">
            <div className="w-8 h-[1px] bg-[#B8973A]" />
            <span className="text-[10px] tracking-[0.35em] text-[#B8973A] uppercase">
              DHA Phase 5 · Karachi
            </span>
          </div>

          <h2
            className="font-display text-6xl md:text-7xl font-light leading-[1.05] text-[#1A1410] opacity-0 animate-fade-up delay-200"
            style={{ animationFillMode: "forwards" }}
          >
            Where Your
            <br />
            <em className="italic text-[#B8973A]">Smile</em>
            <br />
            Begins
          </h2>

          <p
            className="mt-6 text-[#7A6E64] leading-relaxed max-w-sm text-sm opacity-0 animate-fade-up delay-300"
            style={{ animationFillMode: "forwards" }}
          >
            Premium dental care and aesthetics by Dr. Nazish Butt (BDS). 
            A space where expertise meets compassion — every visit, every smile.
          </p>

          <div
            className="flex items-center gap-4 mt-4 opacity-0 animate-fade-up delay-400"
            style={{ animationFillMode: "forwards" }}
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="#B8973A" className="text-[#B8973A]" />
              ))}
            </div>
            <span className="text-sm text-[#7A6E64]">
              <span className="text-[#1A1410] font-medium">5.0</span> · 13 Reviews on Google
            </span>
          </div>

          <div
            className="flex flex-col sm:flex-row gap-3 mt-10 opacity-0 animate-fade-up delay-500"
            style={{ animationFillMode: "forwards" }}
          >
            <a
              href="tel:03222702789"
              className="inline-flex items-center justify-center bg-[#1A1410] text-[#FAF8F5] px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-[#B8973A] transition-colors duration-300"
            >
              Book Appointment
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center border border-[#C9B99A] text-[#1A1410] px-8 py-4 text-xs tracking-[0.25em] uppercase hover:border-[#1A1410] transition-colors duration-300"
            >
              Learn More
            </a>
          </div>

          {/* Info pills */}
          <div className="flex flex-wrap gap-4 mt-12 pt-12 border-t border-[#E8E0D5]">
            <div className="flex items-center gap-2 text-xs text-[#7A6E64]">
              <Clock size={13} className="text-[#B8973A]" />
              <span>Mon–Sat 12:30–6 pm · Sun 12:30–6:30 pm</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#7A6E64]">
              <MapPin size={13} className="text-[#B8973A]" />
              <span>Badar Commercial St 1, DHA Phase 5</span>
            </div>
          </div>
        </div>

        {/* Right: Image collage */}
        <div className="relative h-[560px] hidden md:block">
          {/* Main portrait */}
          <div className="absolute right-0 top-0 w-72 h-[420px] overflow-hidden shadow-2xl">
            <Image
              src="/dr-nazish.png"
              alt="Dr. Nazish Butt"
              fill
              className="object-cover object-top"
              priority
            />
          </div>

          {/* Secondary image */}
          <div className="absolute left-0 bottom-0 w-52 h-64 overflow-hidden shadow-xl border-4 border-[#FAF8F5]">
            <Image
              src="/patient.png"
              alt="Patient at The Dental Suite"
              fill
              className="object-cover"
            />
          </div>

          {/* Decorative frame */}
          <div className="absolute right-2 top-2 w-72 h-[420px] border border-[#B8973A] opacity-30 translate-x-3 translate-y-3 pointer-events-none" />

          {/* Floating badge */}
          <div className="absolute left-16 top-8 bg-[#1A1410] text-[#FAF8F5] px-5 py-4 shadow-xl">
            <p className="font-display text-3xl font-light">5.0</p>
            <p className="text-[9px] tracking-[0.2em] text-[#B8973A] uppercase mt-0.5">Google Rating</p>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-[1px] h-10 bg-[#1A1410] animate-pulse" />
        <span className="text-[9px] tracking-[0.3em] text-[#1A1410] uppercase">Scroll</span>
      </div>
    </section>
  );
}
