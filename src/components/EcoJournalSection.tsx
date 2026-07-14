import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ASSETS } from "../types";

export default function EcoJournalSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll on the journal section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Dynamic horizontal displacement for each card to create the layered speed offset (3D depth)
  const rawX1 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const rawX2 = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const rawX3 = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  const x1 = useSpring(rawX1, { stiffness: 80, damping: 20 });
  const x2 = useSpring(rawX2, { stiffness: 80, damping: 20 });
  const x3 = useSpring(rawX3, { stiffness: 80, damping: 20 });

  const stories = [
    {
      id: "story-1",
      title: "THE QUIET ARCHITECTURE OF MOSS",
      category: "ECOSYSTEMS",
      image: ASSETS.CARD_MOSS_STONE,
      baseRotation: -3,
      parallaxX: x1,
    },
    {
      id: "story-2",
      title: "WHY GREEN SPACES CHANGE US",
      category: "BIOPHILIA",
      image: ASSETS.PRODUCT_GREEN_SPACES,
      baseRotation: 2,
      parallaxX: x2,
    },
    {
      id: "story-3",
      title: "DESIGNING HEAT FOR LIFE",
      category: "ORGANIC TECH",
      image: ASSETS.PRODUCT_ECOSTOVE,
      baseRotation: -1,
      parallaxX: x3,
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[120vh] bg-[#353831] py-32 px-[clamp(32px,3.4vw,68px)] overflow-hidden flex flex-col justify-between"
    >
      {/* Top section label */}
      <div className="w-full text-left relative z-10 mb-12">
        <span className="font-mono text-[11px] tracking-[0.25em] text-white/50 uppercase block">
          05 / JOURNAL
        </span>
      </div>

      {/* Headline */}
      <div className="w-full text-left relative z-10 mb-20 max-w-[500px]">
        <h2 className="font-display font-light text-[clamp(44px,6.2vw,92px)] leading-[0.92] tracking-[-0.04em] text-[#F3F3EE]">
          Notes from
          <br />
          the living world.
        </h2>
      </div>

      {/* Horizontal Story Cards container */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative z-10 my-auto items-start max-w-[1400px] mx-auto py-8">
        {stories.map((story) => (
          <JournalCard key={story.id} story={story} />
        ))}
      </div>
    </section>
  );
}

// Sub-component to isolate mouse position tracking and tilt states per card
function JournalCard({ story }: { story: any; key?: any }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Handle local card tilt based on pointer coordinates
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    // Normalize mouse coords (-1 to 1) relative to card center
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  // Normalizing standard tilt range
  const rotateY = hovered ? tilt.x * 12 : 0;
  const rotateX = hovered ? tilt.y * -10 : 0;

  return (
    <motion.div
      ref={cardRef}
      style={{
        x: story.parallaxX,
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className="w-full flex justify-center"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        animate={{
          rotateZ: hovered ? story.baseRotation * 1.2 : story.baseRotation,
          rotateY,
          rotateX,
          scale: hovered ? 1.02 : 1,
        }}
        transition={{ type: "spring", stiffness: 180, damping: 22 }}
        className="w-full max-w-[380px] h-[480px] bg-[#292D27] rounded-[38px] p-4 flex flex-col justify-between shadow-[0_30px_70px_rgba(0,0,0,0.35)] border border-white/5 relative overflow-hidden group cursor-pointer"
        data-cursor="VIEW"
      >
        {/* Story Card Image */}
        <div className="w-full h-[62%] rounded-[28px] overflow-hidden relative">
          <motion.img
            src={story.image}
            alt={story.title}
            referrerPolicy="no-referrer"
            animate={{ scale: hovered ? 1.04 : 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full h-full object-cover rounded-[28px]"
          />
          {/* Subtle category tag */}
          <div className="absolute top-4 left-4 bg-black/60 px-3 py-1 rounded-full border border-white/10">
            <span className="font-mono text-[8px] tracking-widest text-[#F3F3EE] uppercase">
              {story.category}
            </span>
          </div>
        </div>

        {/* Card Metadata and Titles */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <motion.div
            animate={{ y: hovered ? -6 : 0 }} // Moves upward approximately 6px on hover
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col gap-2"
          >
            <h3 className="font-display font-light text-[18px] lg:text-[20px] leading-[1.3] text-[#F3F3EE] tracking-tight group-hover:text-[#8FAE53] transition-colors duration-300">
              {story.title}
            </h3>
          </motion.div>

          <div className="flex justify-between items-center pt-2 border-t border-white/5">
            <span className="font-mono text-[9px] tracking-widest text-white/42 uppercase">
              READ STORY
            </span>
            <motion.span
              animate={{ x: hovered ? 4 : 0 }}
              className="text-[#8FAE53] text-[12px] font-mono"
            >
              →
            </motion.span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
