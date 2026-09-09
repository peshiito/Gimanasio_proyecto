import { useEffect, useRef, useState } from "react";

function parseValue(raw) {
  const match = String(raw).trim().match(/^(\D*)([\d.,]+)(\D*)$/);
  if (!match) return null;
  const [, prefix, core, suffix] = match;
  const isDecimal = /\.\d{1,2}$/.test(core);
  const numeric = isDecimal ? parseFloat(core) : parseInt(core.replace(/[.,]/g, ""), 10);
  if (Number.isNaN(numeric)) return null;
  return { prefix, suffix, numeric, isDecimal };
}

function format(n, isDecimal) {
  if (isDecimal) return n.toFixed(1);
  return Math.round(n).toLocaleString("es-AR");
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function CountUp({ value, duration = 1200 }) {
  const parsed = parseValue(value);
  const ref = useRef(null);
  const started = useRef(!parsed || prefersReducedMotion());
  const [display, setDisplay] = useState(() => {
    if (!parsed) return value;
    return format(prefersReducedMotion() ? parsed.numeric : 0, parsed.isDecimal);
  });

  useEffect(() => {
    if (!parsed || started.current) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || started.current) return;
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - (1 - progress) ** 3;
            setDisplay(format(parsed.numeric * eased, parsed.isDecimal));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [parsed, duration]);

  if (!parsed) {
    return <span ref={ref}>{value}</span>;
  }

  return (
    <span ref={ref} className="mono">
      {parsed.prefix}
      {display}
      {parsed.suffix}
    </span>
  );
}
