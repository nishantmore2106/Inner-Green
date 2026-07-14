import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ASSETS } from "../types";

export default function FinalCTASection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Mouse coords relative to screen for magnetic push effect
  const [magneticOffset, setMagneticOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    const dx = e.clientX - btnCenterX;
    const dy = e.clientY - btnCenterY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Apply magnetic force if pointer is within 300px of center CTA
    if (dist < 300) {
      // Move moss root in opposite direction to create an organic repellent force
      const force = (300 - dist) / 300; // 0 to 1
      setMagneticOffset({
        x: -dx * 0.12 * force,
        y: -dy * 0.12 * force,
      });
    } else {
      setMagneticOffset({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setMagneticOffset({ x: 0, y: 0 });
  };

  // Track scroll for smooth root rotation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rawRotate = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const rotate = useSpring(rawRotate, { stiffness: 60, damping: 20 });

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[100vh] min-h-[720px] bg-[#3D4039] flex flex-col justify-between overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#292D27]/40 pointer-events-none" />

      {/* Top spacing label */}
      <div className="pt-16 px-[clamp(32px,3.4vw,68px)] z-10 w-full text-center">
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#F3F3EE]/42 uppercase">
          06 / INVITATION
        </span>
      </div>

      {/* --------------------------------------------------
          CENTER IMMERSIVE LAYER STACK
          -------------------------------------------------- */}
      <div className="relative flex-1 flex items-center justify-center w-full z-10">
        
        {/* TEXT LAYER BEHIND ROOT */}
        <div className="absolute inset-0 flex items-center justify-center text-center select-none pointer-events-none z-10">
          <h2 className="font-display font-light text-[clamp(68px,11vw,210px)] leading-[0.78] tracking-[-0.06em] text-[#F3F3EE] uppercase max-w-[1200px]">
            Find your
            <br />
            inner green.
          </h2>
        </div>

        {/* GIGANTIC ROTATING MOSS ROOT WITH MAGNETIC RESISTANCE */}
        <motion.div
          animate={{
            x: magneticOffset.x,
            y: magneticOffset.y,
          }}
          transition={{ type: "spring", stiffness: 120, damping: 24 }}
          style={{ rotate }}
          className="absolute w-[360px] md:w-[480px] h-[360px] md:h-[480px] rounded-full z-20 pointer-events-none select-none overflow-hidden border-8 border-[#3D4039] shadow-[0_50px_110px_rgba(0,0,0,0.55)]"
        >
          <img
            src={ASSETS.CARD_ROOTS}
            alt="Gigantic floating moss root sculpture"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full"
          />
        </motion.div>

        {/* THE CIRCULAR CTA BUTTON Floating directly on top of root */}
        <div className="z-30 relative">
          <motion.button
            ref={buttonRef}
            whileHover={{ scale: 1.12 }}
            transition={{ type: "spring", stiffness: 350, damping: 22 }}
            className="w-[135px] md:w-[150px] h-[135px] md:h-[150px] bg-[#F3F3EE] rounded-full flex flex-col items-center justify-center shadow-2xl active:scale-95 group transition-transform duration-300"
          >
            <span className="font-mono text-[10px] md:text-[11px] font-bold tracking-widest text-[#252823] group-hover:scale-105 transition-transform duration-300">
              ENTER STORE
            </span>
            <span className="text-[#66813B] text-[16px] font-mono mt-1 group-hover:translate-y-0.5 transition-transform duration-300">
              ↓
            </span>
          </motion.button>
        </div>

      </div>

      {/* Bottom copy */}
      <div className="pb-16 px-[clamp(32px,3.4vw,68px)] z-10 w-full text-center flex flex-col gap-2">
        <span className="font-sans text-[13px] tracking-wide text-[#F3F3EE]/64 font-light">
          Nature belongs closer.
        </span>
        <span className="font-mono text-[8px] tracking-[0.2em] text-[#F3F3EE]/24 uppercase">
          LIVING_SYSTEMS_INITIATIVE_2026
        </span>
      </div>
    </section>
  );
}
