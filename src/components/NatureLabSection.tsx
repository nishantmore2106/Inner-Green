import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ASSETS } from "../types";

export default function NatureLabSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [lerpedMouse, setLerpedMouse] = useState({ x: 0, y: 0 });

  // Mouse tilt tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Normalize relative to this section bounding box (-1 to 1)
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Smooth mouse lerp
  useEffect(() => {
    let frameId: number;
    const current = { x: 0, y: 0 };
    const tick = () => {
      current.x += (mousePos.x - current.x) * 0.08;
      current.y += (mousePos.y - current.y) * 0.08;
      setLerpedMouse({ x: current.x, y: current.y });
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [mousePos]);

  // Scroll tracking to simulate "camera zoom" approaching the object
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rawZoom = useTransform(scrollYProgress, [0.1, 0.7], [0.82, 1.15]);
  const zoom = useSpring(rawZoom, { stiffness: 90, damping: 22 });

  const rawRotate = useTransform(scrollYProgress, [0, 1], [-5, 20]);
  const scrollRotate = useSpring(rawRotate, { stiffness: 90, damping: 22 });

  // Scientific annotations coordinates (for connecting lines)
  const annotations = [
    {
      id: "ann-1",
      title: "MOSS DENSITY",
      value: "82.4%",
      dotX: "32%",
      dotY: "28%",
      labelX: "-40%",
      labelY: "-20%",
      align: "right",
    },
    {
      id: "ann-2",
      title: "MOISTURE RETENTION",
      value: "64.8%",
      dotX: "68%",
      dotY: "34%",
      labelX: "115%",
      labelY: "-10%",
      align: "left",
    },
    {
      id: "ann-3",
      title: "CARBON STORAGE",
      value: "ACTIVE",
      dotX: "42%",
      dotY: "72%",
      labelX: "-42%",
      labelY: "110%",
      align: "right",
    },
    {
      id: "ann-4",
      title: "GROWTH MATRIX",
      value: "07 / 12",
      dotX: "72%",
      dotY: "64%",
      labelX: "110%",
      labelY: "105%",
      align: "left",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[110vh] bg-[#292D27] py-32 px-[clamp(32px,3.4vw,68px)] overflow-hidden flex flex-col justify-between"
    >
      {/* Top section label */}
      <div className="w-full text-left relative z-10 mb-12">
        <span className="font-mono text-[11px] tracking-[0.25em] text-white/42 uppercase">
          03 / NATURE LAB
        </span>
      </div>

      {/* Main Content Splitting */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full my-auto relative z-10">
        
        {/* Left Area - Large Vertical Words */}
        <div className="col-span-1 lg:col-span-5 flex flex-col text-left justify-center">
          <h2 className="font-display font-light text-[clamp(54px,7.8vw,125px)] leading-[0.9] tracking-[-0.055em] text-[#F3F3EE] flex flex-col gap-2">
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Observe.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
              className="text-[#8FAE53]"
            >
              Understand.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            >
              Regenerate.
            </motion.span>
          </h2>
        </div>

        {/* Right Area - Interactive 3D biological object with dynamic annotations */}
        <div className="col-span-1 lg:col-span-7 flex justify-center items-center relative h-[600px]">
          
          <motion.div
            style={{
              scale: zoom,
              rotate: scrollRotate,
              x: lerpedMouse.x * 20,
              y: lerpedMouse.y * 14,
            }}
            className="relative w-[340px] md:w-[420px] h-[340px] md:h-[420px] flex items-center justify-center rounded-full"
          >
            {/* Soft inner radial spotlight background */}
            <div className="absolute inset-[-40px] bg-radial-gradient from-[#8FAE53]/10 to-transparent pointer-events-none rounded-full" />

            {/* Micro circular tech ring frames around object */}
            <div className="absolute inset-[-20px] rounded-full border border-white/5 pointer-events-none" />
            <div className="absolute inset-[-50px] rounded-full border border-white/[0.03] border-dashed pointer-events-none" />

            {/* Central biological ecosystem wood/moss object (using generated image) */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className="w-full h-full rounded-full overflow-hidden border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)] z-10"
              data-cursor="DRAG"
            >
              <img
                src={ASSETS.NATURE_LAB_OBJECT}
                alt="Biological circular tree-ring ecosystem cross-section"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full select-none"
              />
            </motion.div>

            {/* --------------------------------------------------
                ELEGANT SCIENTIFIC ANNOTATIONS & IVORY CONNECTING LINES
                -------------------------------------------------- */}
            {annotations.map((ann, idx) => {
              // Mouse depth shift for labels
              const shiftX = lerpedMouse.x * (idx % 2 === 0 ? -12 : 12);
              const shiftY = lerpedMouse.y * (idx < 2 ? -8 : 8);

              return (
                <div
                  key={ann.id}
                  className="absolute inset-0 pointer-events-none z-20"
                >
                  {/* Anchor point dot on the 3D object */}
                  <div
                    style={{ left: ann.dotX, top: ann.dotY }}
                    className="absolute w-2 h-2 bg-[#8FAE53] rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_8px_#8FAE53] flex items-center justify-center"
                  >
                    <span className="absolute w-4 h-4 rounded-full border border-[#8FAE53]/40 animate-ping" />
                  </div>

                  {/* Connect Line (Using SVG with absolute positioning) */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                    {/* Render a clean, technical, high-contrast ivory hairline from dot to label */}
                    <line
                      x1={ann.dotX}
                      y1={ann.dotY}
                      x2={`calc(${ann.dotX} + ${ann.labelX})`}
                      y2={`calc(${ann.dotY} + ${ann.labelY})`}
                      stroke="rgba(243, 243, 238, 0.18)"
                      strokeWidth="1"
                      strokeDasharray="4 2"
                    />
                  </svg>

                  {/* Floating Metric Card Label */}
                  <motion.div
                    style={{
                      left: `calc(${ann.dotX} + ${ann.labelX})`,
                      top: `calc(${ann.dotY} + ${ann.labelY})`,
                      x: shiftX,
                      y: shiftY,
                    }}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col ${
                      ann.align === "right" ? "items-end text-right" : "items-start text-left"
                    }`}
                  >
                    <span className="font-mono text-[9px] tracking-widest text-[#F3F3EE]/42 uppercase">
                      {ann.title}
                    </span>
                    <span className="font-mono text-[13px] font-bold text-[#F3F3EE]/90 mt-0.5">
                      {ann.value}
                    </span>
                  </motion.div>
                </div>
              );
            })}

          </motion.div>
        </div>

      </div>
    </section>
  );
}
