"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function LearnMenuDropdown({
  label,
  wide = false,
  placement = "center",
  trigger,
  children,
}: {
  label: string;
  wide?: boolean;
  placement?: "center" | "mobile" | "account";
  trigger?: ReactNode;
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
      className={
        placement === "mobile"
          ? "lg:hidden"
          : placement === "account"
            ? "relative py-3"
            : "relative py-[18px]"
      }
      onPointerEnter={(event) => {
        if (placement !== "mobile" && event.pointerType === "mouse")
          setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (
          placement !== "mobile" &&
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
        aria-label={trigger ? label : undefined}
        aria-expanded={open}
        aria-controls={panelId}
        className={
          trigger
            ? "learn-action flex size-8 items-center justify-center rounded-lg border border-learn-border bg-learn-raised text-learn-muted hover:bg-learn-hover hover:text-learn-accent aria-expanded:text-learn-accent"
            : "learn-action flex items-center gap-1.5 hover:text-learn-accent aria-expanded:text-learn-accent"
        }
        onClick={(event) =>
          setOpen((current) =>
            placement !== "mobile" &&
            event.detail > 0 &&
            event.nativeEvent instanceof PointerEvent &&
            event.nativeEvent.pointerType === "mouse"
              ? true
              : !current,
          )
        }
      >
        {trigger ?? (
          <>
            {label} <ChevronDown aria-hidden="true" className="size-3.5" />
          </>
        )}
      </button>

      <div
        id={panelId}
        hidden={!open}
        onClick={(event) => {
          if (
            event.target instanceof Element &&
            event.target.closest("a[href]")
          ) {
            setOpen(false);
          }
        }}
        className={`absolute top-full z-50 pt-[15px] ${placement === "mobile" ? "inset-x-0" : placement === "account" ? "right-0 w-64" : `left-1/2 -translate-x-1/2 ${wide ? "w-[520px]" : "w-[320px]"}`}`}
      >
        <ul
          className={`learn-menu-panel learn-glass-panel grid gap-1.5 rounded-2xl border border-learn-border p-2 ${wide ? "grid-cols-2" : ""} ${placement === "mobile" ? "max-h-[min(65svh,27rem)] overflow-y-auto overscroll-contain" : ""}`}
        >
          {children}
        </ul>
      </div>
    </div>
  );
}
