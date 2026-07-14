import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ASSETS } from "../types";
import bgImage from "../assets/images/image.png";

export default function ImpactMetricsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll inside this specific metrics section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Slow rotation of the central organic root asset on scroll (0deg to 45deg)
  const rawRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const rotate = useSpring(rawRotate, { stiffness: 60, damping: 20 });

  // Subtle Y translation drift on scroll
  const rawRootY = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const rootY = useSpring(rawRootY, { stiffness: 60, damping: 20 });

  const metrics = [
    {
      id: "metric-1",
      value: "282 G",
      label: "Living biomass supported",
      position: "left-6 md:left-[10%] top-[25%] lg:top-[20%]",
      lineDir: "right-top",
    },
    {
      id: "metric-2",
      value: "43%",
      label: "Plant-based systems",
      position: "right-6 md:right-[10%] top-[30%] lg:top-[25%]",
      lineDir: "left-top",
    },
    {
      id: "metric-3",
      value: "82%",
      label: "Material recovery",
      position: "left-6 md:left-[12%] bottom-[20%]",
      lineDir: "right-bottom",
    },
    {
      id: "metric-4",
      value: "12.4K",
      label: "Regenerative interactions",
      position: "right-6 md:right-[12%] bottom-[15%]",
      lineDir: "left-bottom",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[110vh] bg-[#1A1D18] text-[#F3F3EE] py-28 px-[clamp(32px,3.4vw,68px)] flex flex-col justify-between overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/60 pointer-events-none z-0" />
      {/* Top section label */}
      <div className="w-full text-left relative z-10 mb-8">
        <span className="font-mono text-[11px] tracking-[0.25em] text-[#F3F3EE]/60 uppercase block">
          04 / OUR IMPACT
        </span>
      </div>

      {/* Headline */}
      <div className="w-full text-left relative z-10 mb-16 max-w-[600px]">
        <h2 className="font-display font-light text-[clamp(44px,5.8vw,88px)] leading-[0.95] tracking-[-0.04em] text-[#F3F3EE]">
          Small systems.
          <br />
          Living impact.
        </h2>
      </div>

      {/* Central Interactive Metrics Stage */}
      <div className="relative w-full h-[620px] md:h-[650px] flex items-center justify-center my-auto">
        
        {/* The Central Organic 3D Root */}
        <motion.div
          style={{ rotate, y: rootY }}
          className="relative w-[280px] md:w-[350px] h-[280px] md:h-[350px] rounded-full z-10"
        >
          {/* Subtle concentric circles behind root */}
          <div className="absolute inset-[-40px] rounded-full border border-white/20 pointer-events-none" />
          <div className="absolute inset-[-80px] rounded-full border border-white/10 pointer-events-none" />
          
          <div className="w-full h-full rounded-full overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.5)] border-4 border-[#353831]">
            <img
              src={ASSETS.CARD_ROOTS}
              alt="Central biological root sculpture"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#252823] px-4 py-1.5 rounded-full shadow-lg border border-white/10">
            <span className="font-mono text-[9px] tracking-widest text-[#F3F3EE] uppercase">
              ROOT_SYS_SEC_04
            </span>
          </div>
        </motion.div>

        {/* --------------------------------------------------
            METRIC LABELS — FLOATING ASYMMETRICALLY
            -------------------------------------------------- */}
        {metrics.map((m) => (
          <div
            key={m.id}
            className={`absolute z-20 flex flex-col pointer-events-none ${m.position}`}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col"
            >
              {/* Massive Metric Number */}
              <span className="font-display font-light text-[clamp(48px,5.8vw,110px)] leading-[0.85] tracking-[-0.05em] text-[#F3F3EE]">
                {m.value}
              </span>
              {/* Description */}
              <span className="text-[13px] md:text-[14px] font-normal text-[#F3F3EE]/72 mt-2 max-w-[180px]">
                {m.label}
              </span>
            </motion.div>

            {/* Connecting Hairline Line to center (Decorative thin svg in CSS/HTML overlay) */}
            <div
              className={`hidden md:block absolute w-[100px] lg:w-[150px] h-[1px] bg-white/20 pointer-events-none ${
                m.lineDir === "right-top"
                  ? "left-[105%] top-[40%] origin-left rotate-[15deg]"
                  : m.lineDir === "left-top"
                  ? "right-[105%] top-[40%] origin-right -rotate-[15deg]"
                  : m.lineDir === "right-bottom"
                  ? "left-[105%] bottom-[40%] origin-left -rotate-[15deg]"
                  : "right-[105%] bottom-[40%] origin-right rotate-[15deg]"
              }`}
            />
          </div>
        ))}

      </div>

    </section>
  );
}
