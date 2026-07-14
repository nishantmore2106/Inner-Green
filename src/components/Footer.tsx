import { motion } from "motion/react";

export default function Footer() {
  const centerLinks = [
    { name: "Home", href: "#hero" },
    { name: "Store", href: "#store" },
    { name: "About", href: "#about" },
    { name: "Journal", href: "#journal" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { name: "Instagram", href: "https://instagram.com" },
    { name: "Pinterest", href: "https://pinterest.com" },
    { name: "LinkedIn", href: "https://linkedin.com" },
  ];

  return (
    <footer className="w-full bg-[#292D27] text-[#F3F3EE]/80 py-24 px-[clamp(32px,3.4vw,68px)] relative overflow-hidden">
      
      {/* Upper Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start max-w-[1400px] mx-auto relative z-10 mb-20">
        
        {/* Left Side: Sprout icon & bold minimal display tagline */}
        <div className="col-span-1 md:col-span-5 flex flex-col items-start text-left gap-6">
          <div className="text-[#8FAE53]">
            {/* Custom elegant abstract sprout symbol */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22V12" />
              <path d="M12 12c-3-2-4-5-4-8 4 0 7 2 8 5" />
              <path d="M12 14c2-1 4-2.5 4-5-2 0-3.5 1-4 2" />
            </svg>
          </div>
          <h2 className="font-display font-light text-[clamp(36px,3vw,54px)] leading-[1.0] tracking-[-0.04em] text-[#F3F3EE]">
            Stay close
            <br />
            to nature.
          </h2>
        </div>

        {/* Center: Main Nav Links */}
        <div className="col-span-1 md:col-span-4 flex flex-col items-start gap-4">
          <span className="font-mono text-[9px] tracking-widest text-[#F3F3EE]/30 uppercase mb-2">
            Index
          </span>
          <div className="flex flex-col gap-2">
            {centerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[14px] font-light text-white/64 hover:text-[#8FAE53] transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Right: Social Directory */}
        <div className="col-span-1 md:col-span-3 flex flex-col items-start gap-4">
          <span className="font-mono text-[9px] tracking-widest text-[#F3F3EE]/30 uppercase mb-2">
            Socials
          </span>
          <div className="flex flex-col gap-2">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-light text-white/64 hover:text-[#8FAE53] transition-colors duration-300 flex items-center gap-1.5"
              >
                <span>{link.name}</span>
                <span className="text-[10px] font-mono opacity-55">↗</span>
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Decorative Thin Hairline */}
      <div className="w-full h-[1px] bg-white/10 my-8 max-w-[1400px] mx-auto" />

      {/* Bottom Metadata Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 max-w-[1400px] mx-auto font-mono text-[10px] tracking-wider text-white/30 uppercase">
        
        {/* Copyright & Links */}
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          <span>© 2026 LIVING SYSTEMS</span>
          <a href="#privacy" className="hover:text-white transition-colors duration-200">
            Privacy Policy
          </a>
          <a href="#terms" className="hover:text-white transition-colors duration-200">
            Terms of Use
          </a>
        </div>

        {/* Location / Geotag */}
        <div className="flex items-center gap-2">
          <span className="w-1 h-1 rounded-full bg-[#8FAE53] animate-pulse" />
          <span>Location: Earth / 22.3193° N</span>
        </div>

      </div>

    </footer>
  );
}
