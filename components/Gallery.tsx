import Image from "next/image";

export default function Gallery() {
  return (
    <section id="gallery" className="w-full py-28 bg-[#F0EBE3]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <p className="text-[10px] tracking-[0.35em] text-[#B8973A] uppercase mb-4">Inside the Suite</p>
          <h2 className="font-display text-5xl font-light text-[#1A1410] leading-tight">Gallery</h2>
        </div>

        <div className="grid grid-cols-12 gap-4">
          {/* Large left image */}
          <div className="col-span-12 md:col-span-7 h-[420px] overflow-hidden relative group">
            <Image
              src="/dr-nazish.png"
              alt="Dr. Nazish Butt at The Dental Suite"
              fill
              className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-[#1A1410]/10 group-hover:bg-[#1A1410]/0 transition-colors duration-500" />
            <div className="absolute bottom-4 left-4 bg-[#FAF8F5]/90 px-4 py-2">
              <p className="text-xs text-[#1A1410] tracking-wider">Dr. Nazish Butt · BDS</p>
            </div>
          </div>

          {/* Right column */}
          <div className="col-span-12 md:col-span-5 flex flex-col gap-4">
            <div className="h-[200px] overflow-hidden relative group">
              <Image
                src="/patient.png"
                alt="Patient consultation"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#1A1410]/10 group-hover:bg-[#1A1410]/0 transition-colors duration-500" />
              <div className="absolute bottom-4 left-4 bg-[#FAF8F5]/90 px-4 py-2">
                <p className="text-xs text-[#1A1410] tracking-wider">Patient Care</p>
              </div>
            </div>

            {/* Dark card */}
            <div className="h-[200px] bg-[#1A1410] flex flex-col items-center justify-center text-center p-8 relative">
              <div className="absolute top-4 right-4 text-[#B8973A] text-xl">✦</div>
              <p className="font-display text-4xl font-light text-[#B8973A]">5.0 ★</p>
              <p className="text-xs tracking-[0.25em] text-[#C9B99A] uppercase mt-2">Perfect Rating</p>
              <p className="text-[#7A6E64] text-xs mt-4 max-w-[180px] leading-relaxed">
                "Great service by Dr. Nazish — consistently 5 stars."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
