import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ASSETS } from "../types";

export default function OrganicSolutionsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track global scroll within this entire solutions section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Track sub-scrolls for each of the 3 product scenes to feed isolated parallax
  const p1Ref = useRef<HTMLDivElement>(null);
  const p2Ref = useRef<HTMLDivElement>(null);
  const p3Ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress: scrollP1 } = useScroll({ target: p1Ref, offset: ["start end", "end start"] });
  const { scrollYProgress: scrollP2 } = useScroll({ target: p2Ref, offset: ["start end", "end start"] });
  const { scrollYProgress: scrollP3 } = useScroll({ target: p3Ref, offset: ["start end", "end start"] });

  // Spring-smoothed scroll metrics for rotations & scales
  const rotateP1 = useSpring(useTransform(scrollP1, [0, 1], [-12, 12]), { stiffness: 80, damping: 20 });
  const scaleP1 = useSpring(useTransform(scrollP1, [0, 0.5, 1], [0.95, 1.05, 0.95]), { stiffness: 80, damping: 20 });

  const rotateP2 = useSpring(useTransform(scrollP2, [0, 1], [12, -12]), { stiffness: 80, damping: 20 });
  const scaleP2 = useSpring(useTransform(scrollP2, [0, 0.5, 1], [0.93, 1.04, 0.93]), { stiffness: 80, damping: 20 });

  const rotateP3 = useSpring(useTransform(scrollP3, [0, 1], [-8, 10]), { stiffness: 80, damping: 20 });
  const scaleP3 = useSpring(useTransform(scrollP3, [0, 0.5, 1], [0.96, 1.05, 0.96]), { stiffness: 80, damping: 20 });

  return (
    <div ref={containerRef} className="relative w-full bg-[#F0F0EA] text-[#252823] z-30">
      
      {/* Organic top curved transition cap rising from previous dark section */}
      <div className="absolute top-0 left-0 w-full h-[120px] bg-[#353831] pointer-events-none">
        <div className="w-full h-full bg-[#F0F0EA] rounded-t-[100px] md:rounded-t-[160px]" />
      </div>

      {/* Intro Header */}
      <div className="pt-36 px-[clamp(32px,3.4vw,68px)] pb-12">
        <span className="font-mono text-[11px] tracking-[0.25em] text-[#252823]/60 uppercase block mb-6">
          02 / SOLUTIONS
        </span>
        <h2 className="font-display font-light text-[clamp(44px,6.8vw,120px)] leading-[0.9] tracking-[-0.055em] text-[#252823] max-w-[900px]">
          Designed with nature.
          <br />
          Built for living.
        </h2>
      </div>

      {/* --------------------------------------------------
          PRODUCT 01: GREEN SPACES (asymmetrical layout)
          -------------------------------------------------- */}
      <div
        ref={p1Ref}
        className="w-full min-h-[95vh] md:min-h-[100vh] px-[clamp(32px,3.4vw,68px)] py-12 flex flex-col justify-center relative border-b border-[#252823]/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Huge 45vw moss floating rock (left portion) */}
          <div className="col-span-1 lg:col-span-7 flex justify-center items-center">
            <motion.div
              style={{ rotate: rotateP1, scale: scaleP1 }}
              className="w-full max-w-[550px] aspect-[4/3] rounded-[48px] overflow-hidden shadow-2xl relative bg-[#3D4039]/5"
            >
              <img
                src={ASSETS.PRODUCT_GREEN_SPACES}
                alt="Huge floating moss-covered rock"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-[48px]"
              />
              <div className="absolute top-6 left-6 font-mono text-[10px] tracking-widest text-[#F3F3EE] bg-black/40 px-3 py-1.5 rounded-full uppercase">
                SCENE_01 / MOSS_SPHERE
              </div>
            </motion.div>
          </div>

          {/* Text alignment to the upper-right relative of the visual frame */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-start lg:pl-12">
            <span className="font-mono text-[24px] font-light text-[#66813B] mb-2 block">
              01
            </span>
            <h3 className="font-display font-light text-[clamp(36px,4vw,64px)] tracking-tight text-[#252823] mb-6">
              Green Spaces
            </h3>
            <p className="text-[17px] md:text-[18px] leading-[1.48] text-[#252823]/80 font-light max-w-[380px]">
              Living environments shaped to restore calm, balance, and natural connection.
            </p>
          </div>

        </div>
      </div>

      {/* --------------------------------------------------
          PRODUCT 02: ECOSTOVE (Asymmetrical, image right, text left)
          -------------------------------------------------- */}
      <div
        ref={p2Ref}
        className="w-full min-h-[95vh] md:min-h-[100vh] px-[clamp(32px,3.4vw,68px)] py-12 flex flex-col justify-center relative border-b border-[#252823]/10 bg-[#E9EBE4]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Text placed to the left */}
          <div className="col-span-1 lg:col-span-5 order-2 lg:order-1 flex flex-col justify-start lg:pr-12">
            <span className="font-mono text-[24px] font-light text-[#66813B] mb-2 block">
              02
            </span>
            <h3 className="font-display font-light text-[clamp(36px,4vw,64px)] tracking-tight text-[#252823] mb-6">
              EcoStove
            </h3>
            <p className="text-[17px] md:text-[18px] leading-[1.48] text-[#252823]/80 font-light max-w-[380px]">
              Natural warmth designed around efficiency, material, and life.
            </p>
          </div>

          {/* Sculptural stone image placed to the right */}
          <div className="col-span-1 lg:col-span-7 order-1 lg:order-2 flex justify-center items-center">
            <motion.div
              style={{ rotate: rotateP2, scale: scaleP2 }}
              className="w-full max-w-[550px] aspect-[4/3] rounded-[48px] overflow-hidden shadow-2xl relative bg-[#3D4039]/5"
            >
              <img
                src={ASSETS.PRODUCT_ECOSTOVE}
                alt="Sculptural dark volcanic stone covered in moss"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-[48px]"
              />
              <div className="absolute top-6 left-6 font-mono text-[10px] tracking-widest text-[#F3F3EE] bg-black/40 px-3 py-1.5 rounded-full uppercase">
                SCENE_02 / THERMAL_MOSS
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* --------------------------------------------------
          PRODUCT 03: PHYTOTHERAPY (Centered layout)
          -------------------------------------------------- */}
      <div
        ref={p3Ref}
        className="w-full min-h-[95vh] md:min-h-[110vh] px-[clamp(32px,3.4vw,68px)] py-20 flex flex-col justify-center items-center relative text-center"
      >
        <div className="flex flex-col items-center max-w-[800px] w-full">
          
          <span className="font-mono text-[24px] font-light text-[#66813B] mb-2 block">
            03
          </span>
          <h3 className="font-display font-light text-[clamp(36px,4.5vw,68px)] tracking-tight text-[#252823] mb-8">
            Phytotherapy
          </h3>

          {/* Botanical root object centered */}
          <motion.div
            style={{ rotate: rotateP3, scale: scaleP3 }}
            className="w-full max-w-[500px] aspect-square rounded-[60px] overflow-hidden shadow-2xl my-8 relative bg-[#3D4039]/5"
          >
            <img
              src={ASSETS.CARD_ROOTS}
              alt="Botanical plant root system"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-[60px]"
            />
            <div className="absolute top-6 left-6 font-mono text-[10px] tracking-widest text-[#F3F3EE] bg-black/40 px-3 py-1.5 rounded-full uppercase">
              SCENE_03 / ROOT_NETWORK
            </div>
          </motion.div>

          <p className="text-[17px] md:text-[19px] leading-[1.48] text-[#252823]/80 font-light max-w-[480px] mt-6">
            Plant intelligence translated into restorative everyday rituals.
          </p>
        </div>
      </div>

    </div>
  );
}
