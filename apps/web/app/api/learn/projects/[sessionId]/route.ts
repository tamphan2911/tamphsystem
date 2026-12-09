import { prisma, type Prisma } from "@repo/db";
import { auth } from "../../../../../auth";
import {
  projectFileMatches,
  projectSlotsFor,
  projectUploadErrorFor,
} from "@/sites/learn/lib/projectRules";
import {
  ProjectProblem,
  projectAccess,
  submitProject,
} from "@/sites/learn/lib/projectStore";

export const runtime = "nodejs";

const megabyte = 1024 * 1024;
async function readUploads(request: Request, sessionId: string) {
  const slots = projectSlotsFor(sessionId);
  const error = projectUploadErrorFor(sessionId);
  const maxBody = slots.reduce(
    (sum, slot) => sum + slot.maxMB * megabyte,
    64 * 1024,
  );
  const type = request.headers.get("content-type");
  if (!request.body || !type?.startsWith("multipart/form-data;"))
    throw new ProjectProblem(error, 400);
  if (Number(request.headers.get("content-length")) > maxBody)
    throw new ProjectProblem(error, 413);
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBody) {
        await reader.cancel();
        throw new ProjectProblem(error, 413);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const raw = Buffer.concat(chunks, total);
  let form: FormData;
  try {
    form = await new Response(new Uint8Array(raw), {
      headers: { "content-type": type },
    }).formData();
  } catch {
    throw new ProjectProblem(error, 400);
  }
  return Promise.all(
    slots.map(
      async ({
        kind,
        maxMB,
        extension,
      }): Promise<Prisma.LearnProjectFileCreateWithoutSubmissionInput> => {
        const uploads = form.getAll(kind);
        const upload = uploads[0];
        if (
          uploads.length !== 1 ||
          typeof upload === "string" ||
          !upload?.size ||
          upload.size > maxMB * megabyte ||
          !upload.name.toLowerCase().endsWith(`.${extension}`)
        )
          throw new ProjectProblem(error, 400);
        const data = Buffer.from(await upload.arrayBuffer());
        if (!projectFileMatches(extension, data))
          throw new ProjectProblem(error, 400);
        const filename = upload.name
          .normalize("NFC")
          .replace(/[\p{Cc}\p{Cf}\/\\]/gu, "")
          .slice(-160);
        return { kind, data, filename };
      },
    ),
  );
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ sessionId: string }> },
) {
  const origin = request.headers.get("origin");
  const host = (
    request.headers.get("x-forwarded-host") ?? request.headers.get("host")
  )
    ?.split(",")[0]
    ?.trim();
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host)
    return Response.json(
      { error: "Invalid project request." },
      { status: 403 },
    );

  const { sessionId } = await params;
  const userId = ((await auth())?.user as { id?: string } | undefined)?.id;
  if (!userId)
    return Response.json(
      { error: "Sign in to submit your project." },
      { status: 401 },
    );
  if (!(await projectAccess(prisma, sessionId, userId)))
    return Response.json(
      { error: "Only enrolled students can submit this project." },
      { status: 403 },
    );
  try {
    const files = await readUploads(request, sessionId);
    await prisma.$transaction(
      (tx) => submitProject(tx, sessionId, userId, files),
      { timeout: 20000 },
    );
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error instanceof ProjectProblem)
      return Response.json({ error: error.message }, { status: error.status });
    return Response.json(
      { error: "Could not submit the project. Try again." },
      { status: 500 },
    );
  }
}
