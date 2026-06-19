import { useEffect, useState } from "react";

export default function useScrollProgress(ref, options = {}) {
  const { start = 0, end = 1, smooth = 0.08 } = options;

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0; // eased value
    let target = 0;  // real scroll value
    let raf;

    const calculate = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;

      const total = rect.height - vh;
      if (total <= 0) return;

      const raw = Math.min(Math.max(-rect.top, 0), total) / total;

      // normalize between start & end
      target = Math.min(Math.max((raw - start) / (end - start), 0), 1);
    };

    const animate = () => {
      // LERP SMOOTHING (magic line ✨)
      current += (target - current) * smooth;

      setProgress(current);
      raf = requestAnimationFrame(animate);
    };

    const onScroll = () => calculate();
    const onResize = () => calculate();

    calculate();
    animate();

    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [ref, start, end, smooth]);

  return progress;
}
