"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function LearnMenuDropdown({
  label,
  wide = false,
  children,
}: {
  label: string;
  wide?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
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
      className="relative py-[18px]"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (
          event.pointerType === "mouse" &&
          (!event.currentTarget.contains(document.activeElement) ||
            document.activeElement === triggerRef.current)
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
        aria-controls={panelId}
        className="flex cursor-pointer items-center gap-1.5 hover:text-white aria-expanded:text-white"
        onClick={(event) =>
          setOpen((current) =>
            event.detail > 0 &&
            event.nativeEvent instanceof PointerEvent &&
            event.nativeEvent.pointerType === "mouse"
              ? true
              : !current,
          )
        }
      >
        {label} <ChevronDown aria-hidden="true" className="h-3.5 w-3.5" />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-[15px] ${wide ? "w-[520px]" : "w-[320px]"}`}
      >
        <ul
          className={`grid gap-1.5 rounded-2xl border border-[#494152] bg-[linear-gradient(135deg,rgba(21,17,30,0.98),rgba(25,20,35,0.96))] p-2 shadow-2xl shadow-black/50 backdrop-blur-xl ${wide ? "grid-cols-2" : ""}`}
        >
          {children}
        </ul>
      </div>
    </div>
  );
}
