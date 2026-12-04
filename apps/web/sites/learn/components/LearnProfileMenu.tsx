"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { BookOpen, LogOut, Settings, UserCircle } from "lucide-react";
import { LearnMenuDropdown } from "./LearnMenuDropdown";

const itemClass =
  "learn-action learn-menu-item flex min-h-10 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-learn-text hover:text-learn-accent";

export function LearnProfileMenu({
  name,
  email,
  showAdminConsole,
}: {
  name?: string | null;
  email?: string | null;
  showAdminConsole: boolean;
}) {
  return (
    <LearnMenuDropdown
      label="Open profile menu"
      placement="account"
      trigger={<UserCircle aria-hidden="true" className="size-5" />}
    >
      <li className="min-w-0 border-b border-learn-border px-3 pb-3 pt-2">
        <p className="truncate font-semibold text-learn-text">
          {name || "Account"}
        </p>
        {email && (
          <p className="truncate text-[12px] text-learn-muted">{email}</p>
        )}
      </li>
      <li>
        <Link href="/profile" className={itemClass}>
          <UserCircle aria-hidden="true" className="size-4 shrink-0" /> My
          profile
        </Link>
      </li>
      <li>
        <Link href="/courses?view=mine" className={itemClass}>
          <BookOpen aria-hidden="true" className="size-4 shrink-0" /> My courses
        </Link>
      </li>
      {showAdminConsole && (
        <li>
          <a href="https://admin.tamph.com" className={itemClass}>
            <Settings aria-hidden="true" className="size-4 shrink-0" /> Admin
            console
          </a>
        </li>
      )}
      <li className="border-t border-learn-border pt-1">
        <button
          type="button"
          className={itemClass}
          onClick={() =>
            void signOut({ callbackUrl: `${window.location.origin}/login` })
          }
        >
          <LogOut aria-hidden="true" className="size-4 shrink-0" /> Sign out
        </button>
      </li>
    </LearnMenuDropdown>
  );
}
