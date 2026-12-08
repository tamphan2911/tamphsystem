import { prisma, type Prisma } from "@repo/db";
import { auth } from "../../../../../auth";
import {
  isAcknowledgment,
  isMedia,
  isReading,
  maxTestCases,
  maxTestOutput,
  mergePlayedRanges,
  passesCodingTests,
  playbackFraction,
  playbackThreshold,
  sessionCodingTests,
  readCompletionCheck,
  readPlayback,
  type ProgressCommand,
  type ProgressResponse,
} from "@/sites/learn/lib/completionRules";
import {
  recordSessionCompletion,
  recordSessionStarted,
} from "@/sites/learn/lib/progress";
import { safeResourceUrl } from "@/sites/learn/lib/resources";
import { sessionMedia } from "@/sites/learn/lib/sessionMedia";

function commandFrom(body: unknown): ProgressCommand | null {
  if (!body || typeof body !== "object" || !("action" in body)) return null;
  if (body.action === "start") return { action: "start" };
  if (
    body.action === "check" &&
    "answer" in body &&
    (body.answer === "self" ||
      (typeof body.answer === "number" && Number.isInteger(body.answer)))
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
        const check = isAcknowledgment(session.type)
          ? null
          : readCompletionCheck(session.completionCheck);
        const codingTests = sessionCodingTests(session);
        const started = await recordSessionStarted(tx, userId, sessionId);
        let completedNow = false;
        let passed: boolean | undefined;
        let playback: ProgressResponse["playback"];

        if (command.action === "check") {
          if (codingTests.length)
            throw new ProgressError("Run the coding check to complete this session.", 409);
          const hasReading =
            isReading(session.type) &&
            (session.content ||
              session.contentVi ||
              safeResourceUrl(session.resourceUrl));
          if (!hasReading && !(isMedia(session.type) && transcript)) {
            throw new ProgressError(
              "A self-check is not available for this session.",
              409,
            );
          }
          passed = check
            ? command.answer === check.correct
            : command.answer === "self";
          if (passed)
            completedNow = await recordSessionCompletion(
              tx,
              userId,
              courseId,
              sessionId,
              isMedia(session.type) ? "TRANSCRIPT_CHECK" : "READING_CHECK",
            );
        } else if (command.action === "coding") {
          if (!codingTests.length)
            throw new ProgressError("A coding check is not available for this session.", 409);
          passed = passesCodingTests(
            codingTests,
            command.outputs,
          );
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
          if (playbackFraction(playback) >= playbackThreshold) {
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
          ...(passed && {
            explanation: check?.explanation,
            explanationVi: check?.explanationVi,
          }),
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
