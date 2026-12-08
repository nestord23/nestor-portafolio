import { useEffect, useState } from "react";

interface CountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
}

export const CountUp = ({ value, prefix = "", suffix = "" }: CountUpProps) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 400;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(value * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span className="tabular">
      {prefix}
      {display}
      {suffix}
    </span>
  );
};
