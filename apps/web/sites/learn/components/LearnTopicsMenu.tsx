"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  ChevronDown,
  Code2,
  FileText,
  GraduationCap,
  LineChart,
  Sparkles,
} from "lucide-react";

const topics = [
  { label: "Data analysis", icon: BarChart3 },
  { label: "Python", icon: Code2 },
  { label: "Research", icon: GraduationCap },
  { label: "Writing", icon: FileText },
  { label: "Finance", icon: LineChart },
  { label: "Artificial intelligence", icon: Sparkles },
];

export function LearnTopicsMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const dismissOnOutsidePress = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (menuRef.current?.contains(document.activeElement)) {
        triggerRef.current?.focus();
      }
      setOpen(false);
    };

    document.addEventListener("pointerdown", dismissOnOutsidePress);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOnOutsidePress);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  return (
    <div
      ref={menuRef}
      className="relative hidden py-[18px] sm:block"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (
          event.pointerType === "mouse" &&
          !event.currentTarget.contains(document.activeElement)
        ) {
          setOpen(false);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="learn-topics"
        className="flex items-center gap-1.5 hover:text-white aria-expanded:text-white"
        onClick={() => setOpen(!open)}
      >
        Topics <ChevronDown aria-hidden="true" className="h-3.5 w-3.5" />
      </button>

      <div
        id="learn-topics"
        hidden={!open}
        className="absolute left-1/2 top-full z-50 w-[320px] -translate-x-1/2 pt-[15px]"
      >
        <ul className="grid gap-1.5 rounded-2xl border border-[#494152] bg-[linear-gradient(135deg,rgba(21,17,30,0.98),rgba(25,20,35,0.96))] p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
          {topics.map(({ label, icon: Icon }) => (
            <li key={label}>
              <Link
                href={`/courses?q=${encodeURIComponent(label)}`}
                className="flex min-h-[44px] items-center gap-3 rounded-lg border border-transparent px-3 py-2 transition duration-200 hover:border-[#5a4050] hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,70,76,0.16))] hover:text-white focus-visible:text-white"
              >
                <Icon aria-hidden="true" className="h-4 w-4 flex-none" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
