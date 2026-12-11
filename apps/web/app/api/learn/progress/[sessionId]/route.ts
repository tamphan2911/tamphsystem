import { prisma, type Prisma } from "@repo/db";
import { auth } from "../../../../../auth";
import {
  isMedia,
  isReading,
  hasMediaLessonNotes,
  nextRequirement,
  permitsPlaybackCompletion,
  requiredReadingSeconds,
  maxTestCases,
  maxTestOutput,
  mergePlayedRanges,
  passesCodingTests,
  playbackFraction,
  playbackThreshold,
  sessionCodingTests,
  readCompletionCheck,
  readPlayback,
  selfCheckFeedback,
  type ProgressCommand,
  type ProgressResponse,
} from "@/sites/learn/lib/completionRules";
import {
  recordSessionCompletion,
  recordSessionStarted,
} from "@/sites/learn/lib/progress";
import { safeResourceUrl } from "@/sites/learn/lib/resources";
import { sessionMedia } from "@/sites/learn/lib/sessionMedia";
import { sessionDuration } from "@/sites/learn/lib/sessionDuration";
import {
  canQualifyReading,
  openReadingTicket,
} from "@/sites/learn/lib/readingTicket";

function commandFrom(body: unknown): ProgressCommand | null {
  if (!body || typeof body !== "object" || !("action" in body)) return null;
  if (body.action === "start") return { action: "start" };
  if (body.action === "reading-open") return { action: "reading-open" };
  if (body.action === "reading-ready" || body.action === "reading-next") {
    if (
      "ticket" in body &&
      (typeof body.ticket !== "string" || body.ticket.length > 100)
    )
      return null;
    if (
      "seconds" in body &&
      (typeof body.seconds !== "number" ||
        !Number.isInteger(body.seconds) ||
        body.seconds < 0)
    )
      return null;
    return {
      action: body.action,
      ticket: "ticket" in body ? (body.ticket as string) : undefined,
      seconds: "seconds" in body ? (body.seconds as number) : undefined,
    };
  }
  if (
    body.action === "check" &&
    "answer" in body &&
    typeof body.answer === "number" &&
    Number.isInteger(body.answer)
  ) {
    return { action: "check", answer: body.answer };
  }
  if (body.action === "playback") {
    const playback = readPlayback(body);
    return playback ? { action: "playback", ...playback } : null;
  }
  if (
    body.action === "coding" &&
    "outputs" in body &&
    Array.isArray(body.outputs) &&
    body.outputs.length > 0 &&
    body.outputs.length <= maxTestCases &&
    body.outputs.every(
      (output) =>
        output === null ||
        (typeof output === "string" && output.length <= maxTestOutput),
    )
  ) {
    return { action: "coding", outputs: body.outputs };
  }
  return null;
}

class ProgressError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ sessionId: string }> },
) {
  const host = (
    request.headers.get("x-forwarded-host") ?? request.headers.get("host")
  )
    ?.split(",")[0]
    ?.trim();
  const origin = request.headers.get("origin");
  if (
    (origin && (!URL.canParse(origin) || new URL(origin).host !== host)) ||
    !request.headers.get("content-type")?.startsWith("application/json")
  ) {
    return Response.json(
      { error: "Invalid progress request." },
      { status: 403 },
    );
  }
  const userId = ((await auth())?.user as { id?: string } | undefined)?.id;
  if (!userId)
    return Response.json(
      { error: "Sign in again to continue." },
      { status: 401 },
    );
  const { sessionId } = await params;
  try {
    const text = await request.text();
    const command =
      text.length <= 90_000 ? commandFrom(JSON.parse(text)) : null;
    if (!command) throw new ProgressError("Invalid progress request.", 400);

    const result = await prisma.$transaction(
      async (tx): Promise<ProgressResponse> => {
        const session = await tx.session.findUnique({
          where: { id: sessionId },
          select: {
            type: true,
            completionCheck: true,
            completionTests: true,
            expectedOutput: true,
            estimatedMinutes: true,
            content: true,
            contentVi: true,
            transcriptUrl: true,
            transcriptUrlVi: true,
            videoUrl: true,
            resourceUrl: true,
            module: {
              select: {
                courseId: true,
                course: { select: { isPublished: true } },
              },
            },
          },
        });
        if (!session?.module.course.isPublished)
          throw new ProgressError("Session not found.", 404);
        const { courseId } = session.module;
        const enrollment = await tx.enrollment.findUnique({
          where: { userId_courseId: { userId, courseId } },
          select: { id: true },
        });
        if (!enrollment)
          throw new ProgressError("Enroll to open sessions", 403);
        if (
          session.type === "EXERCISE_QUIZ" ||
          session.type === "EXERCISE_ESSAY"
        ) {
          throw new ProgressError(
            "Timed exercises complete when you pass.",
            409,
          );
        }

        const scope = { userId, sessionId };
        const transcript =
          safeResourceUrl(session.transcriptUrl) ||
          safeResourceUrl(session.transcriptUrlVi);
        const check = readCompletionCheck(session.completionCheck);
        const lessonNotes = hasMediaLessonNotes(session, check);
        const codingTests = sessionCodingTests(session);
        const requirement = nextRequirement({
          type: session.type,
          hasCheck: !!check,
          hasCodingTests: !!codingTests.length,
          hasMedia: !!sessionMedia(session),
          hasTranscript: !!transcript,
          hasLessonNotes: lessonNotes,
        });
        const started = await recordSessionStarted(tx, userId, sessionId);
        let completedNow = false;
        let passed: boolean | undefined;
        let playback: ProgressResponse["playback"];
        let selfCheck: ProgressResponse["selfCheck"];

        if (
          command.action === "reading-open" ||
          command.action === "reading-ready" ||
          command.action === "reading-next"
        ) {
          if (requirement !== "timer")
            throw new ProgressError(
              "This session has a different completion requirement.",
              409,
            );
          const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
          const ticketScope = [userId, sessionId];
          if (command.action === "reading-open") {
            if (!secret)
              throw new ProgressError("Reading timer is unavailable.", 503);
            return {
              started,
              completedNow: false,
              completion: null,
              readingTicket: openReadingTicket(secret, ticketScope, Date.now()),
            };
          }
          const row = await tx.learnSessionProgress.findUniqueOrThrow({
            where: { userId_sessionId: scope },
            select: { readingSeconds: true },
          });
          const required = requiredReadingSeconds(
            sessionDuration(session, "en").seconds,
          );
          if (row.readingSeconds < required) {
            if (
              !secret ||
              !command.ticket ||
              !canQualifyReading(
                secret,
                ticketScope,
                command.ticket,
                Date.now(),
                command.seconds ?? 0,
                required,
              )
            )
              throw new ProgressError(
                "More active reading time is needed.",
                409,
              );
            await tx.learnSessionProgress.updateMany({
              where: { ...scope, readingSeconds: { lt: required } },
              data: { readingSeconds: required },
            });
          }
          if (command.action === "reading-next")
            completedNow = await recordSessionCompletion(
              tx,
              userId,
              courseId,
              sessionId,
              "READING_TIME",
            );
        } else if (command.action === "check") {
          if (codingTests.length)
            throw new ProgressError(
              "Run the coding check to complete this session.",
              409,
            );
          const hasReading = isReading(session.type);
          if (
            !check ||
            requirement !== "check" ||
            (!hasReading &&
              !lessonNotes &&
              !(isMedia(session.type) && transcript))
          ) {
            throw new ProgressError(
              "A self-check is not available for this session.",
              409,
            );
          }
          selfCheck = selfCheckFeedback(check, command.answer);
          if (!selfCheck)
            throw new ProgressError("Invalid progress request.", 400);
          passed = selfCheck.passed;
          await tx.learnSessionProgress.update({
            where: { userId_sessionId: scope },
            data: { selfCheckAnswer: selfCheck.answer },
          });
          if (passed)
            completedNow = await recordSessionCompletion(
              tx,
              userId,
              courseId,
              sessionId,
              isMedia(session.type) && !lessonNotes
                ? "TRANSCRIPT_CHECK"
                : "READING_CHECK",
            );
        } else if (command.action === "coding") {
          if (!codingTests.length)
            throw new ProgressError(
              "A coding check is not available for this session.",
              409,
            );
          passed = passesCodingTests(codingTests, command.outputs);
          if (passed)
            completedNow = await recordSessionCompletion(
              tx,
              userId,
              courseId,
              sessionId,
              "CODING_TESTS",
            );
        } else if (command.action === "playback") {
          if (sessionMedia(session)?.source !== command.source)
            throw new ProgressError("Media changed. Reload this session.", 409);
          const key = `learn-playback:${userId}:${sessionId}`;
          await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${key}))`;
          const row = await tx.learnSessionProgress.findUniqueOrThrow({
            where: { userId_sessionId: scope },
            select: { playback: true },
          });
          const previous = readPlayback(row.playback);
          const duration = Math.max(
            command.duration,
            previous?.source === command.source ? previous.duration : 0,
          );
          playback = {
            source: command.source,
            duration,
            position: command.position,
            ranges: mergePlayedRanges(
              [
                ...(previous?.source === command.source ? previous.ranges : []),
                ...command.ranges,
              ],
              duration,
            ),
          };
          await tx.learnSessionProgress.update({
            where: { userId_sessionId: scope },
            data: { playback: playback as Prisma.InputJsonValue },
          });
          if (
            permitsPlaybackCompletion(session.type, requirement) &&
            playbackFraction(playback) >= playbackThreshold
          ) {
            completedNow = await recordSessionCompletion(
              tx,
              userId,
              courseId,
              sessionId,
              "PLAYBACK",
            );
          }
        }
        const completion = await tx.sessionCompletion.findUnique({
          where: { userId_sessionId: scope },
          select: { completedAt: true, method: true },
        });
        return {
          started,
          completedNow,
          passed,
          selfCheck,
          playback,
          completion: completion
            ? {
                completedAt: completion.completedAt.toISOString(),
                method: completion.method,
              }
            : null,
        };
      },
    );
    return Response.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof ProgressError)
      return Response.json({ error: error.message }, { status: error.status });
    if (error instanceof SyntaxError)
      return Response.json(
        { error: "Invalid progress request." },
        { status: 400 },
      );
    console.error("Learning Hub progress request failed", error);
    return Response.json(
      { error: "Could not save session progress. Try again." },
      { status: 500 },
    );
  }
}
