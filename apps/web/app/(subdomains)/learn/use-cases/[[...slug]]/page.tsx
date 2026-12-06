import {
  AlertThreshold,
  EvidenceReview,
  ResearchDesk,
  RuleTrace,
  SalesAudit,
  SavingsModel,
  TaxMarket,
} from "@/sites/learn/components/CaseLabs";
import { ReadingCodeBlock } from "@/sites/learn/components/ReadingCodeBlock";
import { translator, type LearnLanguage } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { learnCaseItems } from "@/sites/learn/lib/navigation";
import { rehypeLearnCode } from "@/sites/learn/lib/rehypeLearnCode";
import { getStudyCase, type CaseSlug } from "@/sites/learn/lib/useCases";
import { paymentCode } from "@/sites/learn/lib/useCaseModels";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";

type Props = { params: Promise<{ slug?: string[] }> };

function findCase(slug?: string[]) {
  if (!slug?.length) return undefined;
  const item =
    slug.length === 1 && learnCaseItems.find((entry) => entry.slug === slug[0]);
  if (!item) notFound();
  return item;
}

const caseWorkspaces = {
  "data-analysis": SalesAudit,
  "research-writing": ResearchDesk,
  "python-practice": PythonWorkspace,
  "academic-ai": EvidenceReview,
  "finance-modeling": SavingsModel,
  "economics-and-policy": TaxMarket,
  "predictive-modeling": AlertThreshold,
} satisfies Record<
  CaseSlug,
  (props: { language: LearnLanguage }) => React.ReactNode
>;

function PythonWorkspace({ language }: { language: LearnLanguage }) {
  return (
    <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <h2 className="mb-3 text-[17px] font-semibold">
          {language === "vi" ? "Quy tắc bằng Python" : "The rule in Python"}
        </h2>
        <div className="learn-reading min-w-0 [&_pre]:max-w-full [&_pre]:overflow-x-auto">
          <Markdown
            skipHtml
            rehypePlugins={[rehypeLearnCode]}
            components={{
              pre: ({ children }) => (
                <ReadingCodeBlock>{children}</ReadingCodeBlock>
              ),
            }}
          >
            {`\`\`\`python\n${paymentCode}\`\`\``}
          </Markdown>
        </div>
      </div>
      <RuleTrace language={language} />
    </div>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findCase((await params).slug);
  const language = await getLearnLanguage();
  const lang = language === "vi" ? 1 : 0;
  const study = item && getStudyCase(item.slug);
  return {
    title: `${study?.headline[lang] ?? translator(language)("Use cases")} | Learning Hub`,
    description: study?.brief[lang],
  };
}

export default async function UseCasesPage({ params }: Props) {
  const item = findCase((await params).slug);
  const language = await getLearnLanguage();
  const lang = language === "vi" ? 1 : 0;
  const t = translator(language);
  const l = (en: string, vi: string) => (language === "vi" ? vi : en);

  if (!item) {
    return (
      <div lang={language} className="mx-auto max-w-6xl pb-14 pt-5 sm:pt-10">
        <header className="border-b border-learn-border pb-6">
          <h1 className="text-[34px] font-semibold leading-tight sm:text-[44px]">
            {t("Use cases")}
          </h1>
          <p className="mt-3 max-w-2xl text-[16px] leading-7 text-learn-muted">
            {l(
              "Explore how course concepts apply to everyday decisions in data, finance, research, and policy.",
              "Khám phá cách vận dụng kiến thức từ các khóa học vào những quyết định thực tế về dữ liệu, tài chính, nghiên cứu và chính sách.",
            )}
          </p>
        </header>
        <ul className="grid gap-x-8 md:grid-cols-2">
          {learnCaseItems.map(({ href, title, slug, icon: Icon }) => {
            const study = getStudyCase(slug);
            return (
              <li key={slug} className="border-b border-learn-border">
                <Link
                  href={href}
                  className="learn-action group grid h-full grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-md px-2 py-5 hover:bg-learn-hover sm:gap-4 sm:px-3"
                >
                  <span className="grid size-10 place-items-center rounded-md border border-learn-border bg-learn-raised text-learn-accent">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium leading-5 text-learn-accent">
                      {t(title)}
                    </p>
                    <h2 className="mt-1 text-[19px] font-semibold leading-snug">
                      {study.headline[lang]}
                    </h2>
                    <p className="mt-2 text-[14px] leading-6 text-learn-muted">
                      {study.brief[lang]}
                    </p>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-3 size-4 text-learn-muted group-hover:text-learn-accent"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  const study = getStudyCase(item.slug);
  const Workspace = caseWorkspaces[item.slug];
  const Icon = item.icon;
  return (
    <article
      lang={language}
      data-study-case={item.slug}
      className="mx-auto max-w-6xl pb-14 pt-5 sm:pt-8"
    >
      <nav
        aria-label={l("Case navigation", "Điều hướng tình huống")}
        className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px]"
      >
        <Link
          href="/use-cases"
          className="learn-action inline-flex min-h-9 items-center gap-2 rounded-md text-learn-muted hover:text-learn-accent"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t("All use cases")}
        </Link>
        <span className="inline-flex items-center gap-2 text-learn-accent">
          <Icon aria-hidden="true" className="size-4" />
          {t(item.title)}
        </span>
      </nav>
      <header className="mt-5 max-w-3xl">
        <h1 className="text-[31px] font-semibold leading-tight sm:text-[42px]">
          {study.headline[lang]}
        </h1>
        <p className="mt-3 text-[16px] leading-7 text-learn-muted">
          {study.brief[lang]}
        </p>
      </header>
      <div className="mt-5 border-l-2 border-learn-accent pl-4">
        <h2 className="text-[13px] font-semibold text-learn-accent">
          {l("Case question", "Câu hỏi tình huống")}
        </h2>
        <p className="mt-1 text-[15px] leading-6">{study.question[lang]}</p>
      </div>
      <div className="mt-6 min-w-0">
        <Workspace language={language} />
      </div>
      <details className="mt-5 rounded-lg border border-learn-border bg-learn-panel">
        <summary className="learn-action cursor-pointer rounded-lg px-4 py-3 text-[15px] font-semibold hover:bg-learn-hover">
          {l("Check your reasoning", "Đối chiếu lập luận")}
        </summary>
        <p className="border-t border-learn-border px-4 py-4 text-[15px] leading-7 text-learn-muted">
          {study.resolution[lang]}
        </p>
      </details>
      <section
        aria-labelledby="case-takeaway"
        className="mt-7 border-b border-learn-border pb-6"
      >
        <h2 id="case-takeaway" className="text-[20px] font-semibold">
          {l("What this shows", "Bài học từ tình huống")}
        </h2>
        <p className="mt-2 max-w-3xl text-[15px] leading-7 text-learn-muted">
          {study.takeaway[lang]}
        </p>
        {study.reference && (
          <a
            href={study.reference.href}
            lang="en"
            className="learn-action mt-3 inline-flex items-start gap-2 rounded-sm text-[14px] leading-6 text-learn-accent hover:underline"
          >
            {study.reference.label}
            <ExternalLink
              aria-hidden="true"
              className="mt-1 size-3.5 shrink-0"
            />
          </a>
        )}
      </section>
      <section aria-labelledby="case-applications" className="mt-6">
        <h2 id="case-applications" className="text-[20px] font-semibold">
          {l("Where else you can use this", "Vận dụng vào tình huống khác")}
        </h2>
        <ul className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {study.applications.map(({ title, body }) => (
            <li key={title[0]} className="border-l border-learn-border pl-4">
              <h3 className="text-[16px] font-semibold">{title[lang]}</h3>
              <p className="mt-1 text-[14px] leading-6 text-learn-muted">
                {body[lang]}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <section
        aria-labelledby="case-courses"
        className="mt-7 border-t border-learn-border pt-6"
      >
        <h2 id="case-courses" className="text-[20px] font-semibold">
          {l("Learn the underlying skills", "Học những kỹ năng liên quan")}
        </h2>
        <ul className="mt-3 flex flex-wrap gap-3">
          {study.courses.map(({ id, label }) => (
            <li key={id} className="max-w-full">
              <Link
                href={`/courses/${id}`}
                className="learn-action inline-flex min-h-11 max-w-full items-center gap-2 rounded-md border border-learn-border px-3 py-2 text-[14px] leading-5 hover:bg-learn-hover hover:text-learn-accent"
              >
                <BookOpen
                  aria-hidden="true"
                  className="size-4 shrink-0 text-learn-accent"
                />
                <span className="min-w-0">{label[lang]}</span>
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
