"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function CurriculumSidebar({
  sessionId,
  children,
}: {
  sessionId: string;
  children: ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const scroller = panel.current;
    const list = content.current;
    const spacer = end.current;
    if (!scroller || !list || !spacer) return;
    let aligned = false;

    function fit() {
      if (!scroller || !list || !spacer || !scroller.clientHeight) return;
      const active = list.querySelector('[aria-current="page"]');
      if (!active?.getClientRects().length) return;
      const activeTop = active.getBoundingClientRect().top;
      const remaining = list.getBoundingClientRect().bottom - activeTop;
      // Leave enough scroll range to align even the last session.
      spacer.style.height = `${Math.max(0, Math.ceil(scroller.clientHeight - remaining))}px`;
      if (!aligned) {
        scroller.scrollTop +=
          activeTop - scroller.getBoundingClientRect().top - scroller.clientTop;
        aligned = true;
      }
    }

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(scroller);
    observer.observe(list);
    return () => observer.disconnect();
  }, [sessionId]);

  return (
    <div
      ref={panel}
      className="hidden rounded-lg border border-learn-border bg-learn-panel lg:sticky lg:top-24 lg:block lg:h-[calc(100svh-7rem)] lg:overflow-y-auto lg:[overflow-anchor:none]"
    >
      <div ref={content}>{children}</div>
      <div ref={end} aria-hidden="true" />
    </div>
  );
}
