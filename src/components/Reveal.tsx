"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** stagger direct children instead of the wrapper itself */
  stagger?: boolean;
  as?: "div" | "section" | "ul" | "header";
  threshold?: number;
};

/**
 * Adds `is-visible` when the element scrolls into view. Pairs with the
 * `.reveal` / `.reveal-stagger` utilities in globals.css.
 */
export default function Reveal({
  children,
  className = "",
  stagger = false,
  as = "div",
  threshold = 0.15,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  const base = stagger ? "reveal-stagger" : "reveal";
  const Tag = as as "div";
  return (
    <Tag ref={ref as React.Ref<HTMLDivElement>} className={`${base} ${className}`}>
      {children}
    </Tag>
  );
}
