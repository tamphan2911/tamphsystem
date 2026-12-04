import { auth } from "../../../auth";
import { HeroSearchBox } from "@/sites/learn/components/HeroSearchBox";
import { LearnHeader } from "@/sites/learn/components/LearnHeader";

export const dynamic = "force-dynamic";

export default async function LearnLandingPage() {
  const session = await auth();

  return (
    <div className="flex min-h-svh flex-col bg-[#090611] font-[var(--font-geist-sans)] text-white">
      <LearnHeader signedIn={Boolean(session?.user)} />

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
