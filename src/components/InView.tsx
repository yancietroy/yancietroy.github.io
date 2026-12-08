"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Sets data-inview="true" the first time the element scrolls into view, so CSS can play its entrance. */
export function InView({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={className} data-inview={seen}>{children}</div>;
}
