import { localized, translator } from "@/sites/learn/lib/language";
import { sessionDuration } from "@/sites/learn/lib/sessionDuration";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import Markdown from "react-markdown";
import { notFound, redirect } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Download,
  FileText,
} from "lucide-react";
import { prisma } from "@repo/db";
import { auth } from "../../../../../../../auth";
import { CodingExercise } from "@/sites/learn/components/CodingExercise";
import { ReadingCodeBlock } from "@/sites/learn/components/ReadingCodeBlock";
import { TimedExercise } from "@/sites/learn/components/TimedExercise";
import { accessExercise } from "@/sites/learn/lib/attemptStore";
import { sessionTypes } from "@/sites/learn/lib/sessionTypes";
import { safeResourceUrl, videoEmbedUrl } from "@/sites/learn/lib/resources";
import { rehypeLearnCode } from "@/sites/learn/lib/rehypeLearnCode";
import { completeSession } from "../../../../actions";

export const dynamic = "force-dynamic";

const primary =
  "learn-action learn-primary inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-[14px] font-semibold";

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

  const [session, course, enrollment, completion] = await Promise.all([
    prisma.session.findFirst({
      where: {
        id: sessionId,
        module: { courseId, course: { isPublished: true } },
      },
      include: {
        learnExercise: { select: { seconds: true } },
        module: { select: { title: true, titleVi: true } },
      },
    }),
    prisma.course.findFirst({
      where: { id: courseId, isPublished: true },
      select: {
        modules: {
          orderBy: { order: "asc" },
          select: {
            sessions: { orderBy: { order: "asc" }, select: { id: true } },
          },
        },
      },
    }),
    prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
      select: { id: true },
    }),
    prisma.sessionCompletion.findUnique({
      where: { userId_sessionId: { userId, sessionId } },
      select: { id: true },
    }),
  ]);
  if (!session || !course) notFound();
  if (!enrollment) redirect(courseHref);

  const ordered = course.modules.flatMap((module) => module.sessions);
  const index = ordered.findIndex(({ id }) => id === sessionId);
  const next = ordered[index + 1];
  const timed =
    session.type === "EXERCISE_QUIZ" || session.type === "EXERCISE_ESSAY";
  const exercise =
    timed && session.learnExercise
      ? await accessExercise(userId, sessionId, { action: "read" })
      : null;
  const resource = safeResourceUrl(session.resourceUrl);
  const video = safeResourceUrl(session.videoUrl);
  const embed = videoEmbedUrl(video);
  const { label, icon: Icon } = sessionTypes[session.type];
  const title = localized(language, session.title, session.titleVi);
  const content = localized(language, session.content, session.contentVi);
  const duration = sessionDuration(session, language);

  return (
    <article className="min-w-0 space-y-5 pb-8">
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
              {t(label)}
              {session.year ? ` · ${session.year}` : ""}
            </span>
            <time
              dateTime={duration.dateTime}
              className="inline-flex items-center gap-1.5"
            >
              <Clock3 aria-hidden="true" className="size-4" /> {duration.label}
            </time>
          </div>
          {completion ? (
            <span className="inline-flex items-center gap-2 text-[14px] text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 aria-hidden="true" className="size-4" />{" "}
              {t("Completed") + " "}
            </span>
          ) : (
            !timed && (
              <form action={completeSession.bind(null, courseId, sessionId)}>
                <button type="submit" className={primary}>
                  {t("Mark complete")}
                </button>
              </form>
            )
          )}
        </div>
      </header>

      {content && (
        <div className="learn-reading rounded-lg border border-learn-border bg-learn-panel px-4 py-5 sm:px-6">
          <Markdown
            skipHtml
            rehypePlugins={[rehypeLearnCode]}
            components={{
              pre: ({ children }) => (
                <ReadingCodeBlock>{children}</ReadingCodeBlock>
              ),
            }}
          >
            {content}
          </Markdown>
        </div>
      )}
      {session.type === "LESSON_VIDEO" &&
        (embed ? (
          <iframe
            title={title}
            src={embed}
            className="aspect-video w-full rounded-lg border border-learn-border bg-learn-raised"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : video ? (
          <video
            controls
            playsInline
            preload="metadata"
            className="w-full rounded-lg bg-learn-raised"
            src={video}
          />
        ) : (
          <p className="text-[15px] text-learn-muted">
            {t("This video is not available yet.")}
          </p>
        ))}

      {session.type === "LESSON_AUDIO" &&
        (resource ? (
          <audio
            controls
            preload="metadata"
            src={resource}
            className="w-full"
          />
        ) : (
          <p className="text-[15px] text-learn-muted">
            {t("This audio is not available yet.")}
          </p>
        ))}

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

      {session.type === "EXERCISE_CODING" && (
        <CodingExercise
          key={sessionId}
          initialCode={session.initialCode ?? ""}
          language={session.codingLanguage === "r" ? "r" : "python"}
          expectedOutput={session.expectedOutput ?? ""}
        />
      )}

      {timed &&
        (exercise ? (
          <TimedExercise
            key={sessionId}
            sessionId={sessionId}
            initial={exercise}
          />
        ) : (
          <p className="rounded-lg border border-learn-border bg-learn-panel p-5 text-[15px] text-learn-muted">
            {t("This exercise is not available yet.")}
          </p>
        ))}

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-learn-border pt-5">
        <Link
          href={courseHref}
          className="learn-action text-[14px] font-semibold text-learn-muted hover:text-learn-accent"
        >
          {t("Back to course")}
        </Link>
        {next && (
          <Link href={`${courseHref}/sessions/${next.id}`} className={primary}>
            {t("Next session") + " "}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        )}
      </footer>
    </article>
  );
}
