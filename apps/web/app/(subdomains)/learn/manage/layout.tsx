import Link from "next/link";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";

export default async function LearnManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireLearnAdmin();
  return (
    <div className="mx-auto max-w-[68rem] space-y-6 pb-12">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-learn-border pb-4">
        <p className="text-[14px] font-semibold text-learn-accent">
          Learning Hub administration
        </p>
        <nav aria-label="Administration" className="flex gap-2">
          <Link
            href="/manage"
            className="learn-action rounded-md px-3 py-2 text-[14px] hover:bg-learn-hover"
          >
            Courses
          </Link>
          <Link
            href="/manage/students"
            className="learn-action rounded-md px-3 py-2 text-[14px] hover:bg-learn-hover"
          >
            Students
          </Link>
        </nav>
      </header>
      {children}
    </div>
  );
}
