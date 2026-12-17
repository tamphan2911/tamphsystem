import { SessionResearch } from "@/sites/learn/components/StudyCourses";
import { localized, translator } from "@/sites/learn/lib/language";
import { sessionDuration } from "@/sites/learn/lib/sessionDuration";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronDown, Clock3, Download, FileText } from "lucide-react";
import { prisma } from "@repo/db";
import { learnCourseWhere } from "@/sites/learn/lib/courseAccess";
import { isAptisCourse } from "@repo/db/prisma/learning-content/aptis/access";
import { aptisSession } from "@repo/db/prisma/learning-content/aptis";
import { AptisPractice } from "@/sites/learn/components/AptisPractice";
import { auth } from "../../../../../../../auth";
import { CodingExercise } from "@/sites/learn/components/CodingExercise";
import { LessonMarkdown } from "@/sites/learn/components/LessonMarkdown";
import { TextbookExcerpts } from "@/sites/learn/components/TextbookExcerpts";
import { withAuditedEconomicsReading } from "@repo/db/prisma/learning-content/economics-assigned-readings";
import { financialInvestmentId } from "@repo/db/prisma/learning-content/financial-investment/textbook";
import { withInvestmentRemaster } from "@repo/db/prisma/learning-content/financial-investment/remaster";
import { securitiesValuationFigureBySession } from "@repo/db/prisma/learning-content/securities-analysis/valuation-figures";
import { mlEvaluationFigureBySession } from "@repo/db/prisma/learning-content/uel/ml-evaluation-figures";
import { withCodingLessonSupport } from "@repo/db/prisma/learning-content/coding-lesson-support";
import {
  rFinanceManualBook,
  rFinanceOnlineBook,
  rFinanceSupportForSession,
} from "@repo/db/prisma/learning-content/uel/r-finance-readings";
import { ReadingFigure } from "@/sites/learn/components/ReadingFigure";
import { SectionOverview } from "@/sites/learn/components/SectionOverview";
import { openingOrientation, sectionOverview } from "@/sites/learn/lib/sectionOverview";
import { SecuritiesMarketLab } from "@/sites/learn/components/SecuritiesMarketLab";
import { ModelClinicLab } from "@/sites/learn/components/ModelClinicLab";
import { MiningVizLab } from "@/sites/learn/components/MiningVizLab";
import { isClinicLab } from "@repo/db/prisma/learning-content/model-clinics/calculations";
import { VietnamOrderBook } from "@/sites/learn/components/VietnamOrderBook";
import { EconomicsLab } from "@/sites/learn/components/EconomicsLab";
import { ResearchMixLab } from "@/sites/learn/components/ResearchMixLab";
import { StudioLab } from "@/sites/learn/components/StudioLab";
import { studyLab } from "@repo/db/prisma/learning-content/studios";
import { readingFigure } from "@repo/db/prisma/learning-content/lesson-figures";
import {
  pythonFinanceCourseId,
  pythonFinanceExcerptBook,
  pythonFinanceExcerptHeading,
  pythonFinanceExcerptsForSession,
  pythonFinanceReadingBook,
  pythonFinanceReadingsForSession,
  pythonTextbookForSession,
} from "@repo/db/prisma/learning-content/uel/python-finance-readings";
import { pythonPracticePackages, pythonPracticeSession } from "@repo/db/prisma/learning-content/uel/python-finance-practice";
import { rMarketExample, rMarketFigure } from "@repo/db/prisma/learning-content/uel/r-market-examples";
import {
  rVisualizationReadingBook,
  rVisualizationReadingsForSession,
  rVisualizationModuleId,
  withoutLegacyVisualizationReferences,
} from "@repo/db/prisma/learning-content/uel/r-visualization-section";
import { economicsModelKey } from "@/sites/learn/lib/economicsModels";
import { TimedExercise } from "@/sites/learn/components/TimedExercise";
import { StudentProject } from "@/sites/learn/components/StudentProject";
import { TaxMockWorkspace } from "@/sites/learn/components/TaxMockWorkspace";
import { taxMockMinutes, taxMockQuestions, taxMockSessionId } from "@repo/db/prisma/learning-content/taxation-in-vietnam/mock-final";
import { accessExercise } from "@/sites/learn/lib/attemptStore";
import { sessionTypes } from "@/sites/learn/lib/sessionTypes";
import { assessmentLabels } from "@/sites/learn/lib/assessmentStructure";
import { safeResourceUrl } from "@/sites/learn/lib/resources";
import { readingBlocks } from "@/sites/learn/lib/readingBlocks";
import {
  hasMediaLessonNotes,
  isMedia,
  isReading,
  nextRequirement,
  requiredReadingSeconds,
  sessionCodingTests,
  readCompletionCheck,
  readPlayback,
  selfCheckFeedback,
} from "@/sites/learn/lib/completionRules";
import { sessionMedia } from "@/sites/learn/lib/sessionMedia";
import { SessionStart } from "@/sites/learn/components/SessionStart";
import { SessionSelfCheck } from "@/sites/learn/components/SessionSelfCheck";
import {
  SessionStatus,
  completionMethods,
} from "@/sites/learn/components/SessionStatus";
import { LearnMediaPlayer } from "@/sites/learn/components/LearnMediaPlayer";
import { LearnLanguageProvider } from "@/sites/learn/components/LearnLanguageToggle";
import { ActiveSessionTime, SessionAdvance } from "@/sites/learn/components/SessionAdvance";

export const dynamic = "force-dynamic";

export default async function SessionPage({
  params,
}: {
  params: Promise<{ courseId: string; sessionId: string }>;
}) {
  const language = await getLearnLanguage();
  const t = translator(language);
  const [{ courseId, sessionId }, authSession] = await Promise.all([
    params,
    auth(),
  ]);
  const userId = (authSession?.user as { id?: string } | undefined)?.id;
  const courseHref = `/courses/${courseId}`;
  if (!userId)
    redirect(
      `/login?callbackUrl=${encodeURIComponent(`${courseHref}/sessions/${sessionId}`)}`,
    );

  const where = await learnCourseWhere(courseId, userId);
  const [session, course, enrollment] = await Promise.all([
    prisma.session.findFirst({
      where: {
        id: sessionId,
        module: { course: where },
      },
      include: {
        learnExercise: { select: { seconds: true } },
        module: { select: { title: true, titleVi: true } },
      },
    }),
    prisma.course.findFirst({
      where,
      select: {
        modules: {
          orderBy: { order: "asc" },
          select: {
            id: true,
            sessions: {
              orderBy: { order: "asc" },
              select: { id: true, title: true, titleVi: true, type: true, assessmentKind: true },
            },
          },
        },
      },
    }),
    prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
      select: { id: true },
    }),
  ]);
  if (!session || !course) notFound();
  if (!enrollment) redirect(courseHref);

  const ordered = course.modules.flatMap((module) => module.sessions);
  const index = ordered.findIndex(({ id }) => id === sessionId);
  const next = ordered[index + 1];
  if (isAptisCourse(courseId)) {
    const practice = aptisSession(courseId, sessionId);
    if (!practice) notFound();
    return <AptisPractice key={sessionId} {...practice} language={language}
      courseHref={courseHref} sessionId={sessionId}
      next={next && { href: `${courseHref}/sessions/${next.id}`, title: localized(language, next.title, next.titleVi) }} />;
  }
  const timed =
    session.type === "EXERCISE_QUIZ" || session.type === "EXERCISE_ESSAY";
  const exercise =
    timed && session.learnExercise
      ? await accessExercise(userId, sessionId, { action: "read" })
      : null;
  const scope = { userId_sessionId: { userId, sessionId } };
  const [progress, completion] = await Promise.all([
    prisma.learnSessionProgress.findUnique({
      where: scope,
      select: { startedAt: true, playback: true, readingSeconds: true, selfCheckAnswer: true },
    }),
    prisma.sessionCompletion.findUnique({
      where: scope,
      select: { completedAt: true, method: true },
    }),
  ]);
  const resource = safeResourceUrl(session.resourceUrl);
  const media = sessionMedia(session);
  const playback = readPlayback(progress?.playback);
  const transcriptEn = safeResourceUrl(session.transcriptUrl);
  const transcriptVi = safeResourceUrl(session.transcriptUrlVi);
  const transcript =
    localized(language, transcriptEn, transcriptVi) ?? transcriptVi;
  const transcriptLabel =
    language === "vi" && !transcriptVi
      ? "Open transcript (English)"
      : language === "en" && !transcriptEn
        ? "Open transcript (Vietnamese)"
        : "Open transcript";
  const intro = session.type === "LESSON_INTRODUCTION";
  const outline = !timed && sectionOverview(
    course.modules.find(({ id }) => id === session.moduleId)?.sessions ?? [], session.id,
  );
  const exploration = session.type === "LESSON_EXPLORATION";
  const isTaxMock = sessionId === taxMockSessionId;
  const check = readCompletionCheck(session.completionCheck);
  const lessonNotes = hasMediaLessonNotes(session, check);
  const localizedCheck = check && {
    prompt:
      language === "vi" && check.promptVi && check.optionsVi
        ? check.promptVi
        : check.prompt,
    options:
      language === "vi" && check.promptVi && check.optionsVi
        ? check.optionsVi
        : check.options,
  };
  const savedFeedback = check
    ? selfCheckFeedback(check, progress?.selfCheckAnswer ?? (
        completion?.method === "READING_CHECK" || completion?.method === "TRANSCRIPT_CHECK"
          ? check.correct
          : null
      ))
    : undefined;
  const nextHref = next ? `${courseHref}/sessions/${next.id}` : undefined;
  const { label: typeLabel, icon: Icon } = sessionTypes[session.type];
  const label = session.assessmentKind
    ? assessmentLabels[session.assessmentKind]
    : typeLabel;
  const title = localized(language, session.title, session.titleVi);
  const lang = language === "vi" ? 1 : 0;
  const storedContent = localized(language, session.content, session.contentVi);
  const rawContent = storedContent && courseId === financialInvestmentId
    ? withInvestmentRemaster(session.moduleId, session.id, storedContent, lang)
    : storedContent;
  const localizedContent = session.moduleId === rVisualizationModuleId && rawContent
    ? withoutLegacyVisualizationReferences(rawContent, lang)
    : withAuditedEconomicsReading(courseId, session.moduleId, session.id, rawContent, lang);
  const content = withCodingLessonSupport(courseId, session.moduleId, session.id, session.initialCode, localizedContent, lang);
  const orientation = outline ? openingOrientation(content) : undefined;
  const modelFigureKey = securitiesValuationFigureBySession.get(session.id) ?? mlEvaluationFigureBySession.get(session.id);
  const modelFigure = modelFigureKey ? readingFigure(modelFigureKey) : undefined;
  const duration = sessionDuration(session, language);
  const codingTests = sessionCodingTests(session);
  const mode = nextRequirement({
    type: session.type,
    hasCheck: !!check,
    hasCodingTests: !!codingTests.length,
    hasMedia: !!media,
    hasTranscript: !!(transcriptEn || transcriptVi),
    hasLessonNotes: lessonNotes,
  });
  const required = requiredReadingSeconds(duration.seconds);
  const isPythonFinance = courseId === pythonFinanceCourseId;
  const pythonModule = session.moduleId.slice(pythonFinanceCourseId.length + 1);
  const pythonKey = sessionId.startsWith(`${session.moduleId}-`)
    ? sessionId.slice(session.moduleId.length + 1)
    : sessionId.slice(pythonFinanceCourseId.length + 1);
  const pythonPractice = isPythonFinance && session.initialCode?.includes("print(json.dumps(normalize(solve(data))")
    ? pythonPracticeSession(pythonModule, pythonKey)
    : undefined;
  const supportingReadings = isPythonFinance
    ? pythonFinanceReadingsForSession(session.moduleId, session.id)
    : rVisualizationReadingsForSession(session.id);
  const rSupport = rFinanceSupportForSession(session.moduleId, session.id);
  const readingClass = ["financial-software-r-r-basics", "financial-software-r-r-structures"].includes(session.moduleId)
    ? "learn-reading learn-foundations-reading px-3 sm:px-4"
    : "learn-reading px-4 sm:px-6";

  return (
    <article className="min-w-0 space-y-5 pb-8">
      <SessionAdvance key={sessionId} sessionId={sessionId} mode={mode} language={language}
        required={required} qualified={(progress?.readingSeconds ?? 0) >= required}
        completed={!!completion} optional={exploration} selfPaced={isTaxMock} playbackAlternative={!!media && mode === "check"} href={nextHref} courseHref={courseHref}
        back={<Link href={courseHref} className="learn-action text-[14px] font-semibold text-learn-muted hover:text-learn-accent">{t("Back to course")}</Link>}>
      {!isTaxMock && !timed && mode !== "timer" && !progress && !completion && (
        <SessionStart sessionId={sessionId} />
      )}
      <header className="border-b border-learn-border pb-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] font-medium text-learn-muted">
          <span>
            {localized(language, session.module.title, session.module.titleVi)}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {language === "vi"
              ? `Buổi ${index + 1}/${ordered.length}`
              : `Session ${index + 1} of ${ordered.length}`}
          </span>
        </div>
        <h1 className="mt-2 break-words text-[28px] font-semibold leading-tight sm:text-[38px]">
          {title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-learn-muted">
            <span className="inline-flex items-center gap-2">
              <Icon aria-hidden="true" className="size-4 text-learn-accent" />{" "}
              {`${t(label)}${exploration ? ` · ${t("Optional")}` : ""}${session.year ? ` · ${session.year}` : ""}`}
            </span>
            <time
              dateTime={duration.dateTime}
              className="inline-flex items-center gap-1.5"
            >
              <Clock3 aria-hidden="true" className="size-4" /> {duration.label}
            </time>
            <ActiveSessionTime language={language} />
          </div>
          {!isTaxMock && <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-learn-muted">
            <SessionStatus
              started={!!progress}
              completed={!!completion}
              t={t}
            />
            {completion && (
              <span>
                {t(intro ? "Introduction read" : exploration ? "Exploration read" : completionMethods[completion.method])} ·{" "}
                <time dateTime={completion.completedAt.toISOString()}>
                  {new Intl.DateTimeFormat(language === "vi" ? "vi-VN" : "en", {
                    dateStyle: "medium",
                    timeStyle: "short",
                    timeZone: "Asia/Ho_Chi_Minh",
                  }).format(completion.completedAt)}
                </time>
              </span>
            )}
          </div>}
        </div>
      </header>

      {outline && <SectionOverview
        overview={outline} title={localized(language, session.module.title, session.module.titleVi)}
        base={courseHref + "/sessions"} language={language} orientation={orientation?.highlights ?? []}
      />}

      <TextbookExcerpts
        book={isPythonFinance ? pythonFinanceReadingBook : rVisualizationReadingBook}
        language={language}
        readings={supportingReadings}
      />
      {isPythonFinance && (
        <>
          <TextbookExcerpts
            book={{ ...pythonFinanceReadingBook, kind: "online" }}
            readings={pythonTextbookForSession(pythonModule, pythonKey)}
            language={language}
          />
          <TextbookExcerpts
            book={pythonFinanceExcerptBook}
            readings={pythonFinanceExcerptsForSession(pythonModule, pythonKey)}
            language={language}
            headingId="python-docs-excerpts"
            headingText={pythonFinanceExcerptHeading}
          />
        </>
      )}
      <TextbookExcerpts
        book={rFinanceOnlineBook}
        readings={rSupport.main}
        language={language}
      />
      <TextbookExcerpts
        book={rFinanceManualBook}
        readings={rSupport.excerpts}
        language={language}
        headingId="r-manual-excerpts"
        headingText={["Assigned R manual excerpts", "Trích đoạn hướng dẫn R theo bài học"]}
      />
      {rSupport.other.length > 0 && (
        <section aria-labelledby="r-companion-reading" className="border-t border-learn-border pt-4">
          <h2 id="r-companion-reading" className="text-[17px] font-semibold">
            {language === "vi" ? "Đọc thêm (tiếng Anh)" : "Further reading (English)"}
          </h2>
          <ul className="mt-2 space-y-2 text-[14px]">
            {rSupport.other.map(({ label, source }) => (
              <li key={source}><a href={source} target="_blank" rel="noreferrer" className="learn-action text-learn-accent hover:underline">{label[language === "vi" ? 1 : 0]}</a></li>
            ))}
          </ul>
        </section>
      )}

      {readingBlocks(orientation?.body ?? content).map(({ kind, content: part }, i) => {
        if (kind === "answer") {
          const mockHeading = isTaxMock
            ? /^## (.+)\n\n/.exec(part.trimStart())
            : null;
          return (
            <details
              key={i}
              className="group rounded-lg border border-learn-border bg-learn-panel"
            >
              <summary className="learn-action flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 py-3 text-[15px] font-semibold text-learn-accent hover:bg-learn-hover sm:px-6 [&::-webkit-details-marker]:hidden">
                {mockHeading
                  ? mockHeading[1] + (lang ? " và thang điểm" : " and marking rubric")
                  : t("Practice solution")}
                <ChevronDown className="size-4 shrink-0 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div
                className={`${readingClass} border-t border-learn-border py-5`}
              >
                {!mockHeading && (
                  <p className="mb-3 text-[14px] text-learn-muted">
                    {t("Try the task first. Open this solution only if you get stuck or want to check your work.")}
                  </p>
                )}
                <LessonMarkdown language={language} scrollWideTables={courseId === "data-mining"}>{mockHeading ? part.trimStart().slice(mockHeading[0].length) : part}</LessonMarkdown>
              </div>
            </details>
          );
        }
        if (kind === "directive") {
          if (part === "::tax-mock-workspace" && isTaxMock)
            return <TaxMockWorkspace key={i} storageKey={`learn:${sessionId}:${userId}:v1`} minutes={taxMockMinutes} questions={taxMockQuestions.map(({ id, title }) => ({ id, title: title[lang] }))} vi={lang === 1} />;
          const miningViz = /^::mining-viz (histogram|scatter)$/.exec(part)?.[1];
          if (miningViz === "histogram" || miningViz === "scatter")
            return <MiningVizLab key={i} mode={miningViz} lang={lang} />;
          const clinicLab = /^::model-clinic-lab ([a-z-]+)$/.exec(part)?.[1];
          if (clinicLab && isClinicLab(clinicLab))
            return <ModelClinicLab key={i} lab={clinicLab} vi={language === "vi"} />;
          if (part === "::vietnam-order-book")
            return <VietnamOrderBook key={i} language={language} />;
          const securitiesChart = /^::securities-market-lab (candles|trend|volatility|momentum|bond|valuation)$/.exec(part)?.[1];
          if (securitiesChart === "candles" || securitiesChart === "trend" || securitiesChart === "volatility" ||
              securitiesChart === "momentum" || securitiesChart === "bond" || securitiesChart === "valuation") {
            return <SecuritiesMarketLab key={i} lab={securitiesChart} vi={language === "vi"} />;
          }
          const marketKey = /^::r-market-example ([a-z-]+)$/.exec(part)?.[1];
          const market = marketKey && rMarketExample(marketKey, language === "vi" ? 1 : 0);
          if (market) return (
            <div key={i} className="space-y-5">
              <div className={`${readingClass} rounded-lg border border-learn-border bg-learn-panel py-5`}>
                <LessonMarkdown language={language}>{market}</LessonMarkdown>
              </div>
              {marketKey === "chart" && <ReadingFigure data={rMarketFigure()} lang={language === "vi" ? 1 : 0} />}
            </div>
          );
          if (part === "::research-mix") return <ResearchMixLab key={i} />;
          const key = /^::economics-lab ([a-z-]+)$/.exec(part)?.[1];
          if (key && economicsModelKey(key))
            return <EconomicsLab key={i} modelKey={key} />;
          const studyKey = /^::study-lab ([a-z0-9-]+)$/.exec(part)?.[1];
          const study = studyKey ? studyLab(studyKey) : undefined;
          if (study)
            return <StudioLab key={i} data={study} vi={language === "vi"} />;
          const figureKey = /^::reading-figure ([a-z0-9-]+)$/.exec(part)?.[1];
          const figure = figureKey ? readingFigure(figureKey) : undefined;
          if (figure)
            return (
              <ReadingFigure
                key={i}
                data={figure}
                lang={language === "vi" ? 1 : 0}
              />
            );
        }
        return (
          <div
            key={i}
            className={`${readingClass} rounded-lg border border-learn-border bg-learn-panel py-5`}
          >
            <LessonMarkdown language={language} scrollWideTables={courseId === "data-mining"}>{part}</LessonMarkdown>
          </div>
        );
      })}
      {modelFigure && <ReadingFigure data={modelFigure} lang={lang} />}
      {session.type === "PROJECT" && (
        <StudentProject
          sessionId={sessionId}
          userId={userId}
          language={language}
        />
      )}
      {lessonNotes && mode === "check" && localizedCheck && (
        <SessionSelfCheck
          key={sessionId}
          sessionId={sessionId}
          check={localizedCheck}
          completed={!!completion}
          language={language}
          savedFeedback={savedFeedback}
        />
      )}
      {isMedia(session.type) && (
        <>
          {media ? (
            <LearnMediaPlayer
              key={media.source}
              media={media}
              sessionId={sessionId}
              title={title}
              saved={playback?.source === media.source ? playback : null}
              completed={!!completion}
            />
          ) : (
            <p className="text-[15px] text-learn-muted">
              {t(
                session.type === "LESSON_VIDEO"
                  ? "This video is not available yet."
                  : "This audio is not available yet.",
              )}
            </p>
          )}
          {transcript && (
            <details className="rounded-lg border border-learn-border bg-learn-panel p-4">
              <summary className="cursor-pointer text-[15px] font-medium">
                {t("Transcript")}
              </summary>
              <a
                href={transcript}
                target="_blank"
                rel="noreferrer"
                className="my-3 inline-flex items-center gap-2 text-[15px] text-learn-accent hover:underline"
              >
                <FileText className="size-4" aria-hidden="true" />
                {t(transcriptLabel)}
              </a>
              {!lessonNotes && mode === "check" && localizedCheck && (
                <SessionSelfCheck
                  key={sessionId}
                  sessionId={sessionId}
                  check={localizedCheck}
                  completed={!!completion}
                  language={language}
                  savedFeedback={savedFeedback}
                />
              )}
            </details>
          )}
        </>
      )}

      {session.type === "LESSON_DOCUMENT" &&
        (resource ? (
          <a
            href={resource}
            target="_blank"
            rel="noreferrer"
            className="learn-action inline-flex min-h-11 items-center gap-2 rounded-lg border border-learn-border bg-learn-panel px-4 text-[15px] hover:bg-learn-hover"
          >
            <FileText aria-hidden="true" className="size-4 text-learn-accent" />
            {t("Open supporting document") + " "}
            <Download aria-hidden="true" className="size-4 text-learn-muted" />
          </a>
        ) : (
          !content && (
            <p className="text-[15px] text-learn-muted">
              {t("This document is not available yet.")}
            </p>
          )
        ))}

      {(session.type === "EXERCISE_CODING" || !!codingTests.length ||
        (exploration && !!session.initialCode)) && (
        <CodingExercise
          key={`editor-${sessionId}`}
          sessionId={sessionId}
          initialCode={session.initialCode ?? ""}
          language={session.codingLanguage === "r" ? "r" : "python"}
          testInputs={codingTests.map(({ input }) => input)}
          pythonPractice={pythonPractice && { packages: pythonPracticePackages(pythonPractice) }}
          quickCheck={!exploration && session.type !== "EXERCISE_CODING"}
          exploration={exploration}
        />
      )}

      {timed &&
        (exercise ? (
          <LearnLanguageProvider language={language}>
            <TimedExercise
              orderedResults={courseId === "financial-software-r"}
              key={sessionId}
              sessionId={sessionId}
              initial={exercise}
            />
          </LearnLanguageProvider>
        ) : (
          <p className="rounded-lg border border-learn-border bg-learn-panel p-5 text-[15px] text-learn-muted">
            {t("This exercise is not available yet.")}
          </p>
        ))}

      {isReading(session.type) && mode === "check" && localizedCheck && (
        <SessionSelfCheck
          key={sessionId}
          sessionId={sessionId}
          check={localizedCheck}
          completed={!!completion}
          language={language}
          savedFeedback={savedFeedback}
        />
      )}

      {isReading(session.type)&&!timed&&<SessionResearch course={courseId} title={session.title} l={lang}/>}
      </SessionAdvance>
    </article>
  );
}
