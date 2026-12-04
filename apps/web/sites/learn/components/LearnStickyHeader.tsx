"use client";

import { useEffect, useState, type ReactNode } from "react";

export function LearnStickyHeader({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="learn-sticky-header sticky top-0 z-50 px-4 pt-[9px] sm:px-6 lg:px-10"
    >
      {children}
    </header>
  );
}
