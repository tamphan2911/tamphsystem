import { HeroSearchBox } from "@/sites/learn/components/HeroSearchBox";

export const dynamic = "force-dynamic";

export default function LearnLandingPage() {
  return (
    <main className="grid flex-1 place-items-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-3xl">
        <h1 className="sr-only">Learning Hub</h1>
        <HeroSearchBox />
      </div>
    </main>
  );
}
