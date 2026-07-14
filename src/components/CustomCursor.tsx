import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs for high-end lag-free interpolation feel
  const springConfig = { damping: 40, stiffness: 450, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if device supports hover/fine pointer
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) {
      setIsVisible(false);
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Setup hover listeners for interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Check closest elements with custom interactive attributes
      const clickable = target.closest("a, button, [role='button'], input, select");
      const cursorTextAttr = target.closest("[data-cursor]")?.getAttribute("data-cursor");

      if (cursorTextAttr) {
        setCursorText(cursorTextAttr);
        setIsHovered(true);
      } else if (clickable) {
        setCursorText("");
        setIsHovered(true);
      } else {
        setCursorText("");
        setIsHovered(false);
      }
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  const size = cursorText ? 68 : isHovered ? 34 : 10;

  return (
    <>
      {/* Outer Glow / Follower ring */}
      <motion.div
        id="custom-cursor-follower"
        className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center rounded-full bg-transparent border border-white/20 select-none"
        style={{
          x: smoothX,
          y: smoothY,
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
        }}
        animate={{
          scale: isHovered ? 1.15 : 1,
          borderColor: cursorText ? "rgba(243, 243, 238, 0.45)" : isHovered ? "rgba(243, 243, 238, 0.8)" : "rgba(243, 243, 238, 0.25)",
          backgroundColor: cursorText ? "rgba(61, 64, 57, 0.35)" : "transparent",
          backdropFilter: cursorText ? "blur(2px)" : "none",
        }}
        transition={{ type: "spring", stiffness: 450, damping: 40 }}
      >
        {cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[9px] font-mono tracking-widest text-[#F3F3EE] font-bold"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>

      {/* Center Pin */}
      <motion.div
        id="custom-cursor-dot"
        className="fixed top-0 left-0 pointer-events-none z-[9999] w-2 h-2 rounded-full bg-[#F3F3EE] mix-blend-difference"
        style={{
          x: smoothX,
          y: smoothY,
          marginLeft: -4,
          marginTop: -4,
        }}
        animate={{
          scale: isHovered ? 0.3 : 1,
          opacity: cursorText ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
