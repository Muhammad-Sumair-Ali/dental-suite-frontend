const services = [
  {
    icon: "✦",
    title: "General Dentistry",
    description:
      "Comprehensive check-ups, fillings, and preventative care to keep your teeth healthy and strong.",
  },
  {
    icon: "◈",
    title: "Scaling & Polishing",
    description:
      "Professional cleaning to remove tartar, treat gum infections, and restore your gum health.",
  },
  {
    icon: "◇",
    title: "Tooth Whitening",
    description:
      "Advanced whitening treatments for a noticeably brighter, more confident smile.",
  },
  {
    icon: "○",
    title: "Wisdom Tooth Removal",
    description:
      "Pain-free extractions performed with care and precision for your comfort and recovery.",
  },
  {
    icon: "◉",
    title: "Dental Aesthetics",
    description:
      "Cosmetic treatments tailored to enhance your smile's shape, symmetry, and overall appearance.",
  },
  {
    icon: "✧",
    title: "Emergency Care",
    description:
      "Prompt, compassionate treatment for toothaches and urgent dental concerns.",
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full py-28 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-[10px] tracking-[0.35em] text-[#B8973A] uppercase mb-4">What We Offer</p>
            <h2 className="font-display text-5xl font-light text-[#1A1410] leading-tight">
              Our Services
            </h2>
          </div>
          <div className="hidden md:block w-24 h-[1px] bg-[#C9B99A] mb-2" />
        </div>

        <div className="grid md:grid-cols-3 gap-0 border border-[#E8E0D5]">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`p-8 group hover:bg-[#1A1410] transition-all duration-400 cursor-default
                ${i < 3 ? "border-b border-[#E8E0D5]" : ""}
                ${i % 3 !== 2 ? "border-r border-[#E8E0D5]" : ""}
              `}
            >
              <span className="text-[#B8973A] text-2xl block mb-5 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </span>
              <h3 className="font-display text-xl font-medium text-[#1A1410] group-hover:text-[#FAF8F5] mb-3 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-sm text-[#7A6E64] group-hover:text-[#C9B99A] leading-relaxed transition-colors duration-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-[#7A6E64]">
            Consultation fee from{" "}
            <span className="text-[#1A1410] font-medium">PKR 1,000</span>
          </p>
          <a
            href="tel:03222702789"
            className="inline-block mt-4 text-xs tracking-[0.3em] text-[#B8973A] uppercase hover:text-[#1A1410] transition-colors border-b border-[#B8973A] pb-0.5"
          >
            Call to inquire → 0322 2702789
          </a>
        </div>
      </div>
    </section>
  );
}
