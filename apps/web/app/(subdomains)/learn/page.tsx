import Link from "next/link";
import { Workflow } from "lucide-react";
import { auth } from "../../../auth";
import { HeroSearchBox } from "@/sites/learn/components/HeroSearchBox";
import { LearnTopicsMenu } from "@/sites/learn/components/LearnTopicsMenu";

export const dynamic = "force-dynamic";

export default async function LearnLandingPage() {
  const session = await auth();

  return (
    <div className="flex min-h-svh flex-col bg-[#090611] font-[var(--font-geist-sans)] text-white">
      <header className="sticky top-0 z-50 px-4 pt-[9px] sm:px-6 lg:px-10">
        <nav
          aria-label="Learn"
          className="mx-auto grid h-[58px] w-full max-w-[1360px] grid-cols-[1fr_auto_auto] items-center gap-2 rounded-2xl border border-[#3a3345] bg-[#111019]/90 px-2.5 text-[15px] leading-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:grid-cols-[1fr_auto_1fr] sm:gap-4 sm:px-4"
        >
          <Link href="/" className="flex w-fit items-center gap-2 sm:gap-2.5">
            <span className="flex h-7 w-7 flex-none items-center justify-center rounded-lg border border-[#51495d] bg-[#1f1a2a] text-[#ff8a3d]">
              <Workflow aria-hidden="true" className="h-4 w-4" />
            </span>
            <span className="font-semibold">Tamph Learn</span>
          </Link>

          <div className="flex items-center gap-6 text-[#c7c0cf]">
            <Link href="/courses" className="py-2 hover:text-white">
              Courses
            </Link>
            <LearnTopicsMenu />
          </div>

          <Link
            href={session?.user ? "/profile" : "/login"}
            className="inline-flex h-8 items-center justify-self-end whitespace-nowrap rounded-lg bg-gradient-to-r from-[#ff8a3d] to-[#ff3f2e] px-2.5 text-sm font-semibold text-white shadow-lg shadow-[#ff8a3d]/20 hover:-translate-y-0.5 sm:px-4 sm:text-[15px]"
          >
            {session?.user ? "My profile" : "Sign in"}
          </Link>
        </nav>
      </header>

      <main className="grid flex-1 place-items-center px-4 py-12 sm:px-6">
        <section className="w-full max-w-3xl text-center">
          <h1 className="text-[2.25rem] font-light leading-tight sm:text-5xl lg:text-6xl">
            Find your next course
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-7 text-[#b9b3c2] sm:text-lg">
            Browse courses and preview lessons. Sign in when you&apos;re ready
            to enroll.
          </p>
          <div className="mt-8 sm:mt-10">
            <HeroSearchBox />
          </div>
        </section>
      </main>
    </div>
  );
}
