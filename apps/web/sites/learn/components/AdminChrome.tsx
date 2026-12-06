import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export function AdminHeading({
  title,
  meta,
  actions,
}: {
  title: string;
  meta?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0 space-y-1">
        <h1 className="break-words text-[26px] font-semibold leading-tight sm:text-[29px]">
          {title}
        </h1>
        {meta && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-learn-muted">
            {meta}
          </div>
        )}
      </div>
      {actions && (
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}

export function AdminTabs({
  label,
  items,
  active,
}: {
  label: string;
  items: readonly { id: string; label: ReactNode; href: string }[];
  active: string;
}) {
  return (
    <nav aria-label={label} className="border-b border-learn-border">
      <ul className="flex flex-wrap gap-x-4 gap-y-0.5">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              aria-current={active === item.id ? "page" : undefined}
              className={`learn-action -mb-px inline-flex min-h-10 items-center border-b-2 py-2 text-sm ${active === item.id ? "border-learn-accent font-semibold text-learn-text" : "border-transparent text-learn-muted hover:text-learn-text"}`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function AdminDisclosure({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <details className="group rounded-lg border border-learn-border bg-learn-panel">
      <summary className="learn-action flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm font-semibold hover:bg-learn-hover sm:px-4 [&::-webkit-details-marker]:hidden">
        <span>{label}</span>
        <ChevronDown
          className="size-4 shrink-0 text-learn-muted transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="space-y-4 border-t border-learn-border p-3 sm:p-4">
        {children}
      </div>
    </details>
  );
}

export function AdminBadge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "success" | "review";
}) {
  const color =
    tone === "success"
      ? "border-[color:var(--learn-success)] bg-[var(--learn-success-bg)] text-[color:var(--learn-success)]"
      : tone === "review"
        ? "learn-error"
        : "border-learn-border bg-learn-raised text-learn-muted";
  return (
    <span
      className={`inline-flex rounded-md border px-1.5 py-0.5 text-xs font-medium ${color}`}
    >
      {children}
    </span>
  );
}
