import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import customImage from "../assets/images/image.png";

export default function BoundlessBeautySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Track scroll within this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scale of the moss landscape based on scroll progress:
  // Starts at 0.78 at the top, reaches 1.0 at center, and expands to 1.15 at the end
  const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.78, 1.0, 1.15]);
  const mossScale = useSpring(rawScale, { stiffness: 90, damping: 20 });

  // Vertical drift of the moss landscape for parallax
  const rawY = useTransform(scrollYProgress, [0, 1], [100, -50]);
  const mossY = useSpring(rawY, { stiffness: 90, damping: 20 });

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[140vh] bg-[#3D4039] overflow-hidden flex flex-col justify-between"
    >
      {/* Background radial atmosphere */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#292D27]/30 pointer-events-none" />

      {/* --------------------------------------------------
          1. TEXT BACK LAYER ("Nature's beauty")
          -------------------------------------------------- */}
      <div className="absolute top-[20vh] left-0 w-full px-[clamp(32px,3.4vw,68px)] z-10 flex flex-col pointer-events-none">
        <h2 className="font-display font-light text-[clamp(64px,11vw,210px)] leading-[0.82] tracking-[-0.06em] text-[#56684A]/35 uppercase select-none">
          Nature's
          <br />
          beauty
        </h2>
      </div>

      {/* --------------------------------------------------
          2. THE GIGANTIC 3D MOSS LANDSCAPE (The Sandwich Layer)
          -------------------------------------------------- */}
      <motion.div
        style={{
          scale: mossScale,
          y: mossY,
        }}
        className="absolute bottom-[-10vh] left-0 w-full h-[85vh] z-20 flex items-end justify-center pointer-events-none"
      >
        <img
          src={customImage}
          alt="Macro 3D Moss Landscape"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover select-none"
        />
      </motion.div>

      {/* --------------------------------------------------
          3. TEXT FRONT DETAIL LAYER ("is boundless.")
          -------------------------------------------------- */}
      <div className="absolute bottom-[22vh] left-0 w-full px-[clamp(32px,3.4vw,68px)] z-30 flex flex-col pointer-events-none">
        <h2 className="font-display font-light text-[clamp(64px,11vw,210px)] leading-[0.82] tracking-[-0.06em] text-[#F3F3EE] uppercase select-none text-right">
          is
          <br />
          boundless.
        </h2>
      </div>

      {/* Fine scientific coordinates labeling the section in margins */}
      <div className="absolute left-[clamp(32px,3.4vw,68px)] bottom-12 z-40 hidden md:flex flex-col font-mono text-[9px] tracking-widest text-[#F3F3EE]/42 uppercase">
        <span>GRID_COORD // 45.9238° N</span>
        <span>INDEX_REF_05</span>
      </div>
      
      <div className="absolute right-[clamp(32px,3.4vw,68px)] top-12 z-40 hidden md:flex flex-col font-mono text-[9px] tracking-widest text-[#F3F3EE]/42 uppercase text-right">
        <span>MACRO_PHOTOGRAPHY_STUDY</span>
        <span>MOSS_LANDSCAPE_DEPTH_ACTIVE</span>
      </div>
    </section>
  );
}
