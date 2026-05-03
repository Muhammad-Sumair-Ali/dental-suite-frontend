import { Star } from "lucide-react";

const reviews = [
  {
    name: "Tahir S. Attarwala",
    role: "Local Guide",
    text: "Had a great experience getting rid of a troublesome wisdom tooth. Felt neither pain nor much discomfort.",
    time: "2 years ago",
  },
  {
    name: "Filza Butt",
    role: "Verified Patient",
    text: "My gums were heavily infected and seemed beyond repair, but after my visit I noticed a significant improvement in my dental health.",
    time: "1 year ago",
  },
  {
    name: "Zeeshan Ahmed",
    role: "Verified Patient",
    text: "Dr. Nazish's caring approach created a comforting experience, addressing concerns with patience and ensuring pain-free treatment.",
    time: "2 years ago",
  },
  {
    name: "Zara Younus",
    role: "Verified Patient",
    text: "She is very efficient. My toothache made me cry for many days — after treatment, completely resolved.",
    time: "1 year ago",
  },
  {
    name: "Nasira Hoori",
    role: "Verified Patient",
    text: "Excellent services. Dr. Nazish, keep up the good work!",
    time: "1 year ago",
  },
  {
    name: "Saqib Yousuf",
    role: "Verified Patient",
    text: "Highly recommend 👍 100% — the care and professionalism here is unmatched.",
    time: "1 year ago",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={12} fill="#B8973A" className="text-[#B8973A]" />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="w-full py-28 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-[10px] tracking-[0.35em] text-[#B8973A] uppercase mb-4">What Patients Say</p>
            <h2 className="font-display text-5xl font-light text-[#1A1410] leading-tight">
              Patient Reviews
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-3 mb-2">
            <Stars />
            <span className="text-sm text-[#7A6E64]">5.0 · 13 Reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white border border-[#E8E0D5] p-7 hover:border-[#B8973A] transition-colors duration-300 group"
            >
              <Stars />
              <p className="mt-4 text-sm text-[#4A4039] leading-relaxed italic font-display text-base">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-5 pt-5 border-t border-[#F0EBE3] flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-[#1A1410]">{review.name}</p>
                  <p className="text-[10px] text-[#7A6E64] tracking-wide mt-0.5">{review.role}</p>
                </div>
                <p className="text-[10px] text-[#C9B99A]">{review.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.3em] text-[#B8973A] uppercase hover:text-[#1A1410] transition-colors border-b border-[#B8973A] pb-0.5"
          >
            Read all reviews on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
