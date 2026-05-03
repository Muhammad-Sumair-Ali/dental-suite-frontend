export default function Footer() {
  return (
    <footer className="w-full bg-[#111009] text-[#7A6E64] py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-display text-[#C9B99A] text-sm">The Dental Suite</p>
          <p className="text-[10px] tracking-widest mt-0.5">by Dr. Nazish Butt · Karachi</p>
        </div>
        <p className="text-[10px] tracking-wider text-center">
          Badar Commercial St 1, DHA Phase 5 · 0322 2702789
        </p>
        <p className="text-[10px]">© {new Date().getFullYear()} The Dental Suite</p>
      </div>
    </footer>
  );
}
