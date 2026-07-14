import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    // Check if the user prefers reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.3, // Heavy, calm, cinematic scroll duration
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Beautiful exponential ease-out
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Make lenis globally accessible for other parallax components to bind if needed
    (window as any).lenisInstance = lenis;

    return () => {
      lenis.destroy();
      delete (window as any).lenisInstance;
    };
  }, []);

  return null;
}
