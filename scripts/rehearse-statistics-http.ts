import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import type {
  FrozenQuestion,
  PublicQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";

async function main() {
  const base = new URL(
    process.env.STATISTICS_REHEARSAL_URL ?? "http://learn.localhost:3314",
  );
  assert.equal(base.hostname, "learn.localhost");
  assert.equal(base.protocol, "http:");
  assert.equal(base.port, "3314");
  const transport = new URL(base.href);
  transport.hostname = "localhost";
  const database = new URL(process.env.STATISTICS_TEST_DATABASE_URL!);
  assert.equal(database.hostname, "127.0.0.1");
  assert.equal(database.pathname, "/statistics_release_rehearsal");
  const prisma = new PrismaClient({ datasourceUrl: database.href });
  const cookies = new Map<string, string>();
  const email = `statistics-http-${randomBytes(8).toString("hex")}@example.test`;
  const password = randomBytes(24).toString("hex");
  const courseId = "statistics";
  const courseUrl = `/courses/${courseId}`;
  const finalId = "statistics-final";
  const finalUrl = `/api/learn/exercises/${finalId}`;
  const workshop = "statistics-data-and-study-design-workshop-booking-cohort";
  const request = async (path: string, options?: RequestInit) => {
    const headers = new Headers(options?.headers);
    headers.set("host", base.host);
    headers.set("x-forwarded-host", base.host);
    headers.set(
      "cookie",
      [...cookies].map(([key, value]) => `${key}=${value}`).join("; "),
    );
    const response = await fetch(new URL(path, transport), {
      ...options,
      headers,
      redirect: "manual",
      signal: AbortSignal.timeout(90_000),
    });
    for (const header of response.headers.getSetCookie()) {
      const [cookie] = header.split(";", 1);
      const separator = cookie!.indexOf("=");
      cookies.set(cookie!.slice(0, separator), cookie!.slice(separator + 1));
    }
    return response;
  };
  const exercise = (command: Record<string, unknown>) =>
    request(finalUrl, {
      method: "POST",
      headers: { "content-type": "application/json", origin: base.origin },
      body: JSON.stringify(command),
    });
  type AttemptState = {
    seconds: number;
    active: { id: string; questions: PublicQuestion[] } | null;
    history: { score: number | null }[];
  };
  try {
    const learner = await prisma.user.create({
      data: {
        email,
        emailVerified: new Date(),
        passwordHash: await bcrypt.hash(password, 10),
      },
    });
    for (const filename of [
      "workshop-booking-cohort.csv",
      "workshop-service-times.csv",
    ]) {
      const path = `/course-materials/practice/statistics/${filename}`;
      const response = await request(path);
      assert.equal(response.status, 200, path);
      assert.match(response.headers.get("content-type") ?? "", /text\/csv/i);
      const expected = await readFile(
        new URL(`../apps/web/public${path}`, import.meta.url),
        "utf8",
      );
      assert.equal(await response.text(), expected);
    }
    assert.equal((await exercise({ action: "read" })).status, 401);
    const csrfResponse = await request("/api/auth/csrf");
    assert.equal(csrfResponse.status, 200);
    const { csrfToken } = (await csrfResponse.json()) as { csrfToken: string };
    const loggedIn = await request("/api/auth/callback/credentials", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        csrfToken,
        email,
        password,
        callbackUrl: new URL(courseUrl, base).href,
      }),
    });
    assert.ok(loggedIn.status >= 200 && loggedIn.status < 400);
    const authResponse = await request("/api/auth/session");
    assert.equal(
      ((await authResponse.json()) as { user: { id: string } }).user?.id,
      learner.id,
    );
    const overview = await request(courseUrl);
    assert.equal(overview.status, 200, overview.headers.get("location") ?? "");
    assert.match(await overview.text(), /OpenIntro Statistics/);
    assert.equal((await exercise({ action: "start" })).status, 403);

    const { code } = await prisma.learnEnrollmentCode.findFirstOrThrow({
      where: { courseId },
    });
    await prisma.$transaction((tx) =>
      redeemEnrollmentCode(tx, learner.id, courseId, code),
    );
    cookies.set("learn-language", "vi");
    const enrolledOverview = await request(courseUrl);
    assert.equal(enrolledOverview.status, 200);
    assert.ok((await enrolledOverview.text()).includes(workshop));
    const lesson = await request(`${courseUrl}/sessions/${workshop}`);
    const html = await lesson.text();
    assert.equal(
      lesson.status,
      200,
      `Workshop route: ${lesson.headers.get("location") ?? lesson.headers.get("x-middleware-rewrite") ?? "no rewrite"}; ${html.match(/<title>(.*?)<\/title>/)?.[1] ?? "no title"}`,
    );
    assert.match(html, /Tải tệp CSV của bài tập/);
    assert.match(
      html,
      /<a[^>]+href="\/course-materials\/practice\/statistics\/workshop-booking-cohort\.csv"/,
    );
    assert.match(html, /<details\b[^>]*>[^]*?Lời giải/);

    const started = await exercise({ action: "start" });
    assert.equal(started.status, 200);
    const state = (await started.json()) as AttemptState;
    assert.equal(state.seconds, 64 * 60);
    const active = state.active!;
    assert.equal(active.questions.length, 24);
    assert.ok(
      active.questions.every(
        (q) => q.vi && !("definition" in q) && !("matchIds" in q),
      ),
    );
    const persisted = await prisma.learnExerciseAttempt.findUniqueOrThrow({
      where: { id: active.id },
      select: { questions: true },
    });
    for (const q of persisted.questions as unknown as FrozenQuestion[]) {
      const answer =
        q.kind === "MATCHING"
          ? Object.fromEntries(
              q.matchIds.map((id, index) => [String(index), id]),
            )
          : q.kind === "SINGLE_CHOICE"
            ? String(q.definition.correct![0])
            : q.definition.correct!.map(String);
      assert.equal(
        (
          await exercise({
            action: "save",
            attemptId: active.id,
            questionId: q.id,
            answer,
          })
        ).status,
        200,
      );
    }
    const submitted = await exercise({
      action: "submit",
      attemptId: active.id,
    });
    assert.equal(submitted.status, 200);
    assert.equal(
      ((await submitted.json()) as AttemptState).history[0]?.score,
      10,
    );
    const finished = await prisma.sessionCompletion.findUniqueOrThrow({
      where: { userId_sessionId: { userId: learner.id, sessionId: finalId } },
    });
    assert.equal(finished.method, "TIMED_EXERCISE");
    const retryResponse = await exercise({ action: "start" });
    assert.equal(retryResponse.status, 200);
    const retry = ((await retryResponse.json()) as AttemptState).active!;
    assert.equal(retry.questions.length, 24);
    const firstIds = new Set(active.questions.map(({ id }) => id));
    assert.ok(retry.questions.every(({ id }) => !firstIds.has(id)));
    console.log(
      "Statistics HTTP rehearsal passed: downloads, credentials, enrollment guard, bilingual workshop, exam submission and retry.",
    );
  } finally {
    await prisma.user.deleteMany({ where: { email } });
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.stack : error);
  process.exitCode = 1;
});
