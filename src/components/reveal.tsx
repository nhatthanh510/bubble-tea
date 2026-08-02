"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/* DESIGN.md §6 — staggered cascade reveal. Isolated as a leaf client component
   so page bodies stay server-rendered. Animates transform + opacity only. */

type RevealProps = {
  children: ReactNode;
  /** Cascade position; each step adds 70ms of delay. */
  index?: number;
  as?: ElementType;
  className?: string;
};

export function Reveal({
  children,
  index = 0,
  as: Tag = "div",
  className,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      // Disarm the CSS gate rather than setting state: without an observer
      // nothing would ever flip data-visible, and every .reveal would stay at
      // opacity 0. Dropping the class makes the whole page render plainly.
      document.documentElement.removeAttribute("data-js-reveal");
      return;
    }

    // Anything already on screen at mount should not wait for a scroll event.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-visible={visible}
      style={{ "--reveal-index": index } as React.CSSProperties}
      className={["reveal", className].filter(Boolean).join(" ")}
    >
      {children}
    </Tag>
  );
}
