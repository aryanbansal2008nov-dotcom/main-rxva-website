import { useEffect, useRef, useState } from "react";

interface AnimatedStatProps {
  value: string;
}

const AnimatedStat = ({ value }: AnimatedStatProps) => {
  const elementRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const match = value.match(/^(\d+)(.*)$/);
    const element = elementRef.current;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!match || !element || prefersReducedMotion || !("IntersectionObserver" in window)) return;

    const target = Number(match[1]);
    const suffix = match[2];
    const duration = 1050;
    let startTime: number | undefined;
    let frame = 0;
    let observer: IntersectionObserver;

    try {
      observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        const tick = (timestamp: number) => {
          startTime ??= timestamp;
          const progress = Math.min(1, (timestamp - startTime) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(`${Math.round(target * eased)}${suffix}`);

          if (progress < 1) frame = window.requestAnimationFrame(tick);
        };

        frame = window.requestAnimationFrame(tick);
      }, { threshold: 0.5 });

      observer.observe(element);
    } catch {
      return;
    }

    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={elementRef} aria-label={value}>{displayValue}</span>;
};

export default AnimatedStat;