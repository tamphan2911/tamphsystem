import { translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, ArrowRight, Construction } from "lucide-react";
import { findLearnMenuItem, retiredLearnTopics } from "@/sites/learn/lib/navigation";

export default async function LearnComingSoonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const t = translator(await getLearnLanguage());
  const { slug } = await params;
  const moved = retiredLearnTopics.get(slug);
  if (moved) permanentRedirect(moved);
  const item = findLearnMenuItem(slug);
  if (!item) notFound();
  if (item.href) permanentRedirect(item.href);
  const TopicIcon = item.icon;

  return (
    <div className="mx-auto grid min-h-[calc(100svh-120px)] max-w-3xl content-center justify-items-center px-3 pb-12 pt-4 text-center">
      <div
        aria-hidden="true"
        className="relative grid h-44 w-full max-w-lg place-items-center sm:h-52"
      >
        <div className="learn-blueprint absolute inset-0" />
        <div className="relative grid size-26 rotate-[-8deg] place-items-center rounded-lg border border-dashed border-learn-accent bg-learn-hover text-learn-accent">
          <div className="absolute inset-2 rounded-md border border-learn-accent/30" />
          <Construction className="size-13" strokeWidth={1.25} />
          <div className="absolute -bottom-3 -right-4 grid size-11 rotate-[8deg] place-items-center rounded-lg border border-learn-border bg-learn-panel shadow-[var(--learn-shadow)]">
            <TopicIcon className="size-5" />
          </div>
        </div>
      </div>
      <div className="text-[13px] font-medium text-learn-accent">
        {t("Under construction") + " "}
      </div>
      <h1 className="mt-3 text-[34px] font-light leading-tight sm:text-[52px]">
        {t(item.title)}
      </h1>
      <p className="mt-4 max-w-sm text-[15px] leading-6 text-learn-muted">
        {t(
          "This page is in the works. In the meantime, explore the courses already available in Learning Hub.",
        ) + " "}
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/courses"
          className="learn-action learn-primary inline-flex min-h-10 items-center gap-2 rounded-lg px-4 text-[14px] font-semibold"
        >
          {t("Browse courses") + " "}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
        <Link
          href="/"
          className="learn-action inline-flex min-h-10 items-center gap-2 rounded-lg border border-learn-border px-4 text-[14px] font-medium hover:bg-learn-hover"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />{" "}
          {t("Back to home") + " "}
        </Link>
      </div>
    </div>
  );
}
