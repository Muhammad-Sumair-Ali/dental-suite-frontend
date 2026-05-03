import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";

const hours = [
  { day: "Monday – Friday", time: "12:30 – 6:00 pm" },
  { day: "Saturday", time: "12:30 – 6:00 pm" },
  { day: "Sunday", time: "12:30 – 6:30 pm" },
];

export default function Contact() {
  return (
    <section id="contact" className="w-full py-28 bg-[#1A1410] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #FAF8F5 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        {/* Left */}
        <div>
          <p className="text-[10px] tracking-[0.35em] text-[#B8973A] uppercase mb-4">Get in Touch</p>
          <h2 className="font-display text-5xl font-light text-[#FAF8F5] leading-tight mb-8">
            Visit Us
            <br />
            <em className="italic text-[#B8973A]">Today</em>
          </h2>
          <div className="w-12 h-[1px] bg-[#B8973A] mb-10" />

          <div className="space-y-7">
            <div className="flex items-start gap-4">
              <Phone size={16} className="text-[#B8973A] mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] tracking-[0.25em] text-[#7A6E64] uppercase mb-1">Phone</p>
                <a
                  href="tel:03222702789"
                  className="text-[#FAF8F5] text-sm hover:text-[#B8973A] transition-colors"
                >
                  0322 2702789
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin size={16} className="text-[#B8973A] mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] tracking-[0.25em] text-[#7A6E64] uppercase mb-1">Address</p>
                <p className="text-[#FAF8F5] text-sm leading-relaxed">
                  Badar Commercial Street 1<br />
                  DHA Phase 5, Defence Housing Authority<br />
                  Karachi, 75500
                </p>
                <a
                  href="https://maps.google.com/?q=The+Dental+Suite+Dr+Nazish+Butt+DHA+Karachi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-2 text-[10px] tracking-widest text-[#B8973A] uppercase hover:text-[#FAF8F5] transition-colors"
                >
                  Get Directions <ExternalLink size={10} />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock size={16} className="text-[#B8973A] mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] tracking-[0.25em] text-[#7A6E64] uppercase mb-2">Hours</p>
                <div className="space-y-1.5">
                  {hours.map(({ day, time }) => (
                    <div key={day} className="flex items-center gap-4 text-sm">
                      <span className="text-[#C9B99A] w-36">{day}</span>
                      <span className="text-[#FAF8F5]">{time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: CTA card */}
        <div className="flex flex-col justify-center">
          <div className="border border-[#FAF8F5]/10 p-10 relative">
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#B8973A]" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#B8973A]" />

            <p className="font-display text-3xl font-light text-[#FAF8F5] mb-2">
              Ready for your
            </p>
            <p className="font-display text-3xl font-light text-[#B8973A] italic mb-6">
              best smile?
            </p>
            <p className="text-sm text-[#7A6E64] leading-relaxed mb-8">
              Book your appointment today. Dr. Nazish and her team are ready to 
              welcome you and provide the care you deserve — pain-free, professional, 
              and personal.
            </p>
            <a
              href="tel:03222702789"
              className="block text-center bg-[#B8973A] text-[#1A1410] px-8 py-4 text-xs tracking-[0.3em] uppercase font-medium hover:bg-[#FAF8F5] transition-colors duration-300"
            >
              Call 0322 2702789
            </a>
            <a
              href="https://www.marham.pk/hospitals/karachi/the-dental-suite-by-dr-nazish-butt/defence-housing-authority"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center mt-3 border border-[#FAF8F5]/20 text-[#FAF8F5] px-8 py-4 text-xs tracking-[0.3em] uppercase hover:border-[#B8973A] hover:text-[#B8973A] transition-colors duration-300"
            >
              Book on Marham
            </a>

            <div className="mt-8 pt-8 border-t border-[#FAF8F5]/10 text-center">
              <p className="text-[10px] tracking-widest text-[#7A6E64] uppercase">Walk-ins Welcome</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
