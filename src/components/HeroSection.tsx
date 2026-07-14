import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ASSETS } from "../types";
import { Sprout, Fingerprint, Compass, ArrowRight, Play } from "lucide-react";
import heroBg from "../assets/images/hero_bg.png";

export default function HeroSection() {
  // Mouse coordinates tracking
  const mouseRef = useRef({ x: 0, y: 0 });
  const [lerped, setLerped] = useState({ x: 0, y: 0 });



  // Initialize mouse listener
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to range -1 to 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mouseRef.current = { x, y };
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Smooth interpolation frame loop (lerp factor 0.065)
  useEffect(() => {
    let animFrameId: number;
    const current = { x: 0, y: 0 };

    const tick = () => {
      const target = mouseRef.current;
      current.x += (target.x - current.x) * 0.065;
      current.y += (target.y - current.y) * 0.065;

      setLerped({ x: current.x, y: current.y });
      animFrameId = requestAnimationFrame(tick);
    };

    animFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameId);
  }, []);

  // Formatted statistics data
  const stat1X = lerped.x * 8;
  const stat1Y = lerped.y * 6;

  return (
    <section
      id="hero"
      className="relative w-full h-[100svh] min-h-[760px] bg-[#3D4039] overflow-hidden select-none bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* --------------------------------------------------
          NAVBAR — EXACT REFERENCE ALIGNMENT
          -------------------------------------------------- */}
      <motion.nav
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 w-full h-[108px] px-[44px] z-50 flex items-center justify-between"
      >
        {/* Left Logo */}
        <div className="flex items-center">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 15 }}
            className="text-[#F7F7F2] cursor-pointer"
          >
            {/* Custom elegant abstract sprout symbol */}
            <svg
              width="22"
              height="22"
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
          </motion.div>
        </div>

        {/* Primary Navigation starting ~11% from left edge */}
        <div className="hidden md:flex items-center ml-[11%] mr-auto gap-[110px] lg:gap-[145px]">
          {["Home", "Store", "Contact"].map((item, idx) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-[13px] tracking-wider uppercase transition-all duration-[450ms] ease-out hover:-translate-y-[1px] hover:text-white ${
                idx === 0 ? "text-white font-medium" : "text-white/72"
              }`}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right Navigation */}
        <div className="flex items-center gap-[40px]">
          <a
            href="#login"
            className="text-[13px] tracking-wider uppercase text-white/72 hover:text-white transition-colors duration-300"
          >
            Login
          </a>
          
          {/* Menu icon: two thin horizontal lines, top line slightly longer */}
          <button
            aria-label="Menu"
            className="flex flex-col items-end gap-[6px] group py-2"
          >
            <span className="w-7 h-[1px] bg-white/90 group-hover:w-5 transition-all duration-300" />
            <span className="w-5 h-[1px] bg-white/90 group-hover:w-7 transition-all duration-300" />
          </button>
        </div>
      </motion.nav>

      {/* --------------------------------------------------
          HERO HEADLINE — EXACT ALIGNMENT (LEFT portion, top 28vh)
          -------------------------------------------------- */}
      <div
        className="absolute left-[3.8vw] top-[28vh] z-30 pointer-events-none"
        style={{
          transform: `translate3d(${lerped.x * 2}px, ${lerped.y * 1}px, 0)`,
        }}
      >
        <h1 className="font-display font-light text-[clamp(54px,5.4vw,84px)] leading-[0.98] letter-spacing-[-0.045em] text-[#F5F5F0] flex flex-col">
          {/* Staggered text reveal inside overflow hidden container */}
          <span className="block overflow-hidden h-[1.1em]">
            <motion.span
              initial={{ y: "115%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="block"
            >
              Find your
            </motion.span>
          </span>
          <span className="block overflow-hidden h-[1.1em]">
            <motion.span
              initial={{ y: "115%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
              className="block text-[#8FAE53]" // Soft fresh moss highlight accent
            >
              inner green
            </motion.span>
          </span>
        </h1>
      </div>

      {/* --------------------------------------------------
          SUPPORTING COPY — EXACT REFERENCE POSITION (RIGHT of headline, top 27vh)
          -------------------------------------------------- */}
      <div
        className="absolute left-[32.5vw] top-[27vh] z-30"
        style={{
          transform: `translate3d(${lerped.x * 5}px, ${lerped.y * 3}px, 0)`,
        }}
      >
        {/* Narow editorial paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
          className="w-[250px] text-[15px] md:text-[16px] font-normal leading-[1.48] tracking-[-0.01em] text-[#F5F5F0]/72 flex flex-col gap-1"
        >
          <span>Nurturing green spaces,</span>
          <span>cultivating sustainable</span>
          <span>solutions, and inspiring a</span>
          <span>greener tomorrow for all.</span>
        </motion.p>

        {/* --------------------------------------------------
            OUR PRODUCTS BUTTON — BELOW SUPPORTING COPY
            -------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
          className="mt-[48px] md:mt-[56px]"
        >
          <motion.button
            whileHover={{
              y: -2,
              backgroundColor: "rgba(255, 255, 255, 0.07)",
              borderColor: "rgba(255, 255, 255, 0.48)",
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-[54px] pl-[18px] pr-[24px] rounded-full border border-white/28 bg-transparent flex items-center gap-[15px] group text-[#F4F4EF]"
          >
            {/* Grid icon: 3 x 3 miniature dots that rotate on hover */}
            <motion.div
              variants={{
                hover: { rotate: 45 },
              }}
              className="grid grid-cols-3 gap-[3px] w-3 h-3 transition-transform duration-600 ease-out group-hover:rotate-45"
            >
              {[...Array(9)].map((_, i) => (
                <span key={i} className="w-[2px] h-[2px] bg-white rounded-full" />
              ))}
            </motion.div>
            <span className="text-[14px] font-normal tracking-wide">Our Products</span>
          </motion.button>
        </motion.div>
      </div>

      {/* --------------------------------------------------
          PLAY BUTTON — FLOATING ABOVE LEFT PORTION OF MOSS
          -------------------------------------------------- */}
      <div
        className="absolute left-[17.5vw] top-[51vh] z-40 hidden md:block"
        style={{
          transform: `translate3d(${lerped.x * 10}px, ${lerped.y * 7}px, 0)`,
        }}
      >
        <div className="relative flex items-center justify-center">
          {/* Concentric Decorative Rings with subtle continuous animation */}
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.12, 0.05, 0.12],
            }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[108px] h-[108px] rounded-full border border-white/12 pointer-events-none"
          />
          <motion.div
            animate={{
              scale: [1, 1.04, 1],
              opacity: [0.18, 0.08, 0.18],
            }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="absolute w-[82px] h-[82px] rounded-full border border-white/18 pointer-events-none"
          />

          {/* Main button */}
          <motion.button
            data-cursor="PLAY"
            whileHover={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-[68px] h-[68px] bg-[#F5F5F0] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl active:scale-95 group"
          >
            {/* Dark centered triangle play icon with 2px optical offset right */}
            <Play className="w-5 h-5 fill-[#282B26] text-[#282B26] translate-x-[2px] transition-transform duration-300 group-hover:scale-110" />
          </motion.button>
        </div>
      </div>

      {/* --------------------------------------------------
          FLOATING CARD 01 — NATURE'S BEAUTY (Upper right-middle)
          -------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, y: 100, rotateZ: -9 }}
        animate={{ opacity: 1, y: 0, rotateZ: -4 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
        style={{
          perspective: 1200,
          transformStyle: "preserve-3d",
        }}
        className="absolute left-[56vw] top-[24vh] z-40 hidden md:block"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          style={{ transformStyle: "preserve-3d" }}
          className="w-[280px] h-[360px] bg-[#F1F1EC] rounded-[34px] overflow-hidden flex flex-col justify-between shadow-[0_30px_80px_rgba(0,0,0,0.18)] border border-white/20 relative"
        >
          {/* Card Image 52% */}
          <div className="w-full h-[52%] overflow-hidden relative">
            <img
              src={ASSETS.CARD_ROOTS}
              alt="Hanging botanical roots"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* Card Text Area */}
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono tracking-widest uppercase text-black/68">
                About
              </span>
              <h3 className="font-sans font-normal text-[26px] leading-[0.98] tracking-[-0.04em] text-[#252823] mt-2">
                Nature's
                <br />
                beauty is
                <br />
                boundless.
              </h3>
            </div>
          </div>

          {/* Grid Action Button */}
          <div className="absolute right-4 bottom-4">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              className="w-[50px] h-[50px] bg-white rounded-full flex items-center justify-center shadow-md active:scale-95"
            >
              <div className="grid grid-cols-2 gap-[3px] w-3 h-3">
                {[...Array(4)].map((_, i) => (
                  <span key={i} className="w-[3px] h-[3px] bg-[#252823] rounded-full" />
                ))}
              </div>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* --------------------------------------------------
          FLOATING CARD 02 — HEAT FOR LIFE (Lower-right area)
          -------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, y: 130, rotateZ: 7 }}
        animate={{ opacity: 1, y: 0, rotateZ: 2 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.95 }}
        style={{
          perspective: 1200,
          transformStyle: "preserve-3d",
        }}
        className="absolute left-[78vw] top-[48vh] z-40 hidden md:block"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          style={{ transformStyle: "preserve-3d" }}
          className="w-[285px] h-[370px] bg-[#F1F1EC] rounded-[36px] overflow-hidden flex flex-col justify-between shadow-[0_30px_80px_rgba(0,0,0,0.22)] border border-white/20 relative"
        >
          {/* Top text padding 24 */}
          <div className="p-6">
            <span className="text-[11px] font-mono tracking-widest uppercase text-black/62">
              EcoStove
            </span>
            <h3 className="font-sans font-normal text-[25px] leading-tight tracking-[-0.035em] text-[#252823] mt-1">
              Heat for Life
            </h3>
          </div>

          {/* Bottom 58% image */}
          <div className="w-full h-[58%] overflow-hidden relative">
            <img
              src={ASSETS.CARD_MOSS_STONE}
              alt="Moss volcanic stone"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* Action button */}
          <div className="absolute right-4 top-[18px]">
            <motion.button
              whileHover={{ scale: 1.1, rotate: -90 }}
              className="w-[44px] h-[44px] bg-white rounded-full flex items-center justify-center shadow-md active:scale-95"
            >
              <div className="grid grid-cols-2 gap-[3px] w-[10px] h-[10px]">
                {[...Array(4)].map((_, i) => (
                  <span key={i} className="w-[2px] h-[2px] bg-[#252823] rounded-full" />
                ))}
              </div>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* --------------------------------------------------
          RIGHT SIDE ECO STATISTICS — MINIMAL FLOATING ANNOTATIONS
          -------------------------------------------------- */}
      {/* Stat 01: left: 79vw, top: 26vh */}
      <div
        className="absolute left-[79vw] top-[26vh] z-30 hidden lg:flex items-start gap-3 pointer-events-none"
        style={{
          transform: `translate3d(${stat1X}px, ${stat1Y}px, 0)`,
        }}
      >
        <div className="w-5 h-5 flex items-center justify-center text-white/60">
          <Fingerprint className="w-4 h-4 stroke-[1.2]" />
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] font-mono tracking-wider text-white/62 uppercase">
            Titanium Forest
          </span>
          <span className="text-[11px] font-mono font-medium text-white">282 G</span>
        </div>
      </div>

      {/* Stat 02: left: 87vw, top: 36vh */}
      <div
        className="absolute left-[87vw] top-[36vh] z-30 hidden lg:flex items-start gap-3 pointer-events-none"
        style={{
          transform: `translate3d(${lerped.x * 8}px, ${lerped.y * 6}px, 0)`,
        }}
      >
        <div className="w-5 h-5 flex items-center justify-center text-white/60">
          <Compass className="w-4 h-4 stroke-[1.2] animate-spin-slow" />
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] font-mono tracking-wider text-white/62 uppercase">
            Phytotherapy
          </span>
          <span className="text-[11px] font-mono font-medium text-white">43%</span>
        </div>
      </div>

      {/* Mobile background overlay and labels (visible only on mobile) */}
      <div className="absolute inset-0 z-10 bg-radial-gradient from-transparent to-[#3D4039]/60 pointer-events-none md:hidden" />
    </section>
  );
}
