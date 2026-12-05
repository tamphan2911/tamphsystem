import { auth } from "../../../../../auth";
import {
  accessExercise,
  AttemptProblem,
  type AttemptCommand,
} from "@/sites/learn/lib/attemptStore";

export const runtime = "nodejs";

function parseCommand(input: unknown): AttemptCommand | null {
  if (!input || typeof input !== "object" || !("action" in input)) return null;
  if (input.action === "read" || input.action === "start")
    return { action: input.action };
  if (
    !("attemptId" in input) ||
    typeof input.attemptId !== "string" ||
    input.attemptId.length > 50
  )
    return null;
  if (input.action === "submit")
    return { action: "submit", attemptId: input.attemptId };
  if (
    input.action === "save" &&
    "questionId" in input &&
    typeof input.questionId === "string" &&
    input.questionId.length <= 120 &&
    "answer" in input
  ) {
    return {
      action: "save",
      attemptId: input.attemptId,
      questionId: input.questionId,
      answer: input.answer,
    };
  }
  return null;
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ sessionId: string }> },
) {
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const origin = request.headers.get("origin");
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== host)) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }
  const user = (await auth())?.user as { id?: string } | undefined;
  if (!user?.id)
    return Response.json(
      { error: "Sign in again to continue." },
      { status: 401 },
    );
  try {
    const body = await request.text();
    const command =
      body.length <= 20_000 ? parseCommand(JSON.parse(body)) : null;
    if (!command)
      return Response.json(
        { error: "Invalid exercise request." },
        { status: 400 },
      );
    return Response.json(
      await accessExercise(user.id, (await params).sessionId, command),
      {
        headers: { "Cache-Control": "no-store" },
      },
    );
  } catch (error) {
    if (error instanceof AttemptProblem) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    if (error instanceof SyntaxError)
      return Response.json(
        { error: "Invalid exercise request." },
        { status: 400 },
      );
    console.error("Learning Hub exercise request failed", error);
    return Response.json(
      { error: "The exercise could not be updated. Try again." },
      { status: 500 },
    );
  }
}
