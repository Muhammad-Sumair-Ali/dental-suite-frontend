import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="w-full py-28 bg-[#1A1410] text-[#FAF8F5] relative overflow-hidden">
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #FAF8F5 1px, transparent 0)`,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Gold vertical accent */}
      <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#B8973A] to-transparent opacity-40" />

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        {/* Image */}
        <div className="relative h-[480px]">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/hero-clinic.png"
              alt="The Dental Suite clinic"
              fill
              className="object-cover opacity-80"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#B8973A] opacity-20 pointer-events-none" />
          <div className="absolute bottom-6 left-6 bg-[#B8973A] px-6 py-4">
            <p className="font-display text-2xl font-light text-[#1A1410]">Dr. Nazish Butt</p>
            <p className="text-[10px] tracking-[0.25em] text-[#1A1410]/80 uppercase mt-1">BDS · Dental Surgeon & Aesthetician</p>
          </div>
        </div>

        {/* Text */}
        <div>
          <p className="text-[10px] tracking-[0.35em] text-[#B8973A] uppercase mb-4">About the Practice</p>
          <h2 className="font-display text-5xl font-light leading-tight mb-6">
            Dental Care
            <br />
            <em className="italic">Redefined</em>
          </h2>
          <div className="w-12 h-[1px] bg-[#B8973A] mb-8" />
          <p className="text-[#C9B99A] leading-relaxed text-sm mb-5">
            The Dental Suite is a boutique dental practice where clinical precision meets 
            a warm, reassuring environment. Dr. Nazish Butt combines her expertise as a 
            dental surgeon and aesthetician to offer comprehensive care — from routine 
            cleanings to advanced aesthetic treatments.
          </p>
          <p className="text-[#C9B99A] leading-relaxed text-sm mb-10">
            Every patient is welcomed into a space designed to ease anxiety and instill 
            confidence. Because great dental health is the foundation of a great smile.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#FAF8F5]/10">
            {[
              { num: "5.0", label: "Google Rating" },
              { num: "13+", label: "Happy Patients" },
              { num: "DHA", label: "Phase 5, Karachi" },
            ].map(({ num, label }) => (
              <div key={label}>
                <p className="font-display text-3xl font-light text-[#B8973A]">{num}</p>
                <p className="text-[10px] tracking-widest text-[#7A6E64] uppercase mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
