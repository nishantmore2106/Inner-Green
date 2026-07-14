import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function LivingSystemSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll inside this specific section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Slowly rotate the sculptural environment on scroll (range: -15deg to 15deg)
  const rawRotate = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const rotate = useSpring(rawRotate, { stiffness: 90, damping: 25 });

  // Let's split the text into words for progressive scroll reveal
  const statementText = "Nature does not design in straight lines.";
  const words = statementText.split(" ");

  // Create individual hooks/transforms for each word's opacity
  // Each word highlights dynamically at different scroll progress brackets
  const wordTransforms = words.map((_, index) => {
    const totalWords = words.length;
    // Calculate scroll active zone for this specific word
    const start = (index / totalWords) * 0.4 + 0.1; // active between 10% and 50% section scroll
    const end = start + 0.12;
    return useTransform(scrollYProgress, [start, end], [0.18, 1]);
  });

  // Canvas for floating biological spores / pollen dust
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      radius: number;
      speedY: number;
      speedX: number;
      opacity: number;
      angle: number;
      spin: number;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize spore particles
    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        speedY: -(Math.random() * 0.5 + 0.2), // moving upwards
        speedX: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.4 + 0.1,
        angle: Math.random() * Math.PI * 2,
        spin: Math.random() * 0.02 - 0.01,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        // Move spores
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.angle) * 0.15;
        p.angle += p.spin;

        // Wrap around limits
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;

        // Draw spore
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(143, 174, 83, ${p.opacity})`; // fresh moss green spores
        ctx.shadowBlur = 4;
        ctx.shadowColor = "rgba(143, 174, 83, 0.4)";
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[120vh] bg-[#353831] py-32 px-[clamp(32px,3.4vw,68px)] overflow-hidden flex flex-col justify-between"
    >
      {/* Absolute canvas for spore particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-70" />

      {/* Top Section Label */}
      <div className="w-full text-left mb-16 relative z-20">
        <span className="font-mono text-[11px] tracking-[0.25em] text-white/50 uppercase">
          01 / OUR PHILOSOPHY
        </span>
      </div>

      {/* Progressive Word Opacity Statement */}
      <div className="w-full max-w-[1400px] text-left relative z-20 mb-20">
        <h2 className="font-display font-light text-[clamp(44px,7.8vw,140px)] leading-[0.88] tracking-[-0.055em] text-[#F2F2ED] flex flex-wrap gap-x-[0.25em] gap-y-[0.1em]">
          {words.map((word, idx) => {
            // Get transform for this specific word index
            const wordOpacity = wordTransforms[idx];
            return (
              <motion.span
                key={idx}
                style={{ opacity: wordOpacity }}
                className="inline-block transition-all duration-300"
              >
                {word}
              </motion.span>
            );
          })}
        </h2>
      </div>

      {/* Bottom Layout - Split into Sculptural Composition and Editorial Paragraph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end w-full relative z-20">
        
        {/* Left/Center - Floating Sculptural Ecosystem */}
        <div className="col-span-1 lg:col-span-7 flex justify-center items-center h-[380px] relative">
          <motion.div
            style={{ rotate }}
            className="relative w-full max-w-[550px] h-[340px] flex items-center justify-center"
          >
            {/* Concentric space indicators */}
            <div className="absolute w-[450px] h-[450px] rounded-full border border-white/5 border-dashed pointer-events-none" />
            <div className="absolute w-[300px] h-[300px] rounded-full border border-white/5 pointer-events-none" />

            {/* Simulated 3D Sculptural Environment Layers */}
            {/* Layer 01: Centered moss-stone */}
            <motion.div
              style={{
                y: useTransform(scrollYProgress, [0, 1], [-20, 20]),
                scale: 1.05
              }}
              className="absolute z-20 w-[240px] h-[180px] drop-shadow-[0_45px_70px_rgba(0,0,0,0.5)]"
            >
              <img
                src="/src/assets/images/card_moss_stone_1784049890208.jpg"
                alt="Sculptural stone fragment"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-[50px] grayscale brightness-75 border border-white/10"
              />
            </motion.div>

            {/* Layer 02: Floating plant fragments overlapping */}
            <motion.div
              style={{
                x: useTransform(scrollYProgress, [0, 1], [40, -40]),
                y: useTransform(scrollYProgress, [0, 1], [-60, 60]),
                rotate: useTransform(scrollYProgress, [0, 1], [15, -15]),
              }}
              className="absolute right-4 top-10 z-30 w-[110px] h-[140px]"
            >
              <img
                src="/src/assets/images/card_roots_1784049873459.jpg"
                alt="Botanical fragment"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-[28px] border border-white/10 shadow-2xl brightness-90"
              />
            </motion.div>

            {/* Layer 03: Secondary rock fragment drifting below */}
            <motion.div
              style={{
                x: useTransform(scrollYProgress, [0, 1], [-50, 50]),
                y: useTransform(scrollYProgress, [0, 1], [70, -70]),
                rotate: useTransform(scrollYProgress, [0, 1], [-10, 10]),
              }}
              className="absolute left-8 bottom-6 z-10 w-[140px] h-[100px]"
            >
              <img
                src="/src/assets/images/product_green_spaces_1784049907187.jpg"
                alt="Miniature moss hill"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-[32px] border border-white/10 shadow-xl brightness-50"
              />
            </motion.div>

            {/* Floating Technical labels */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#292D27]/90 px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8FAE53] animate-pulse" />
              <span className="font-mono text-[9px] tracking-widest text-[#F3F3EE]/80 uppercase">
                SYSTEM_01 / ACTIVE
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right - Editorial Paragraph */}
        <div className="col-span-1 lg:col-span-5 flex flex-col justify-end lg:pl-16">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[17px] md:text-[19px] leading-[1.48] text-[#F3F3EE]/72 font-light max-w-[360px]"
          >
            We build living systems that reconnect people, spaces, and the quiet intelligence of the natural world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 flex items-center"
          >
            <a
              href="#store"
              className="group inline-flex items-center gap-2 text-[12px] font-mono tracking-wider uppercase text-[#8FAE53] hover:text-[#F3F3EE] transition-colors duration-300"
            >
              <span>Discover our philosophy</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
