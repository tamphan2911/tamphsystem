import { prisma } from "@repo/db";
import { auth } from "../../../../../../../auth";
import { isLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { projectAccess } from "@/sites/learn/lib/projectStore";
import { isPolicyMemo, projectSlotsFor } from "@/sites/learn/lib/projectRules";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ sessionId: string; fileId: string }> },
) {
  const { sessionId, fileId } = await params;
  const userId = ((await auth())?.user as { id?: string } | undefined)?.id;
  if (!userId) return new Response(null, { status: 401 });
  const admin = await isLearnAdmin(userId);
  if (!admin && !(await projectAccess(prisma, sessionId, userId)))
    return new Response(null, { status: 404 });
  const file = await prisma.learnProjectFile.findFirst({
    where: { id: fileId, submission: { sessionId, ...(!admin && { userId }) } },
    select: { data: true, kind: true },
  });
  if (!file) return new Response(null, { status: 404 });
  const slot = projectSlotsFor(sessionId).find(
    ({ kind }) => kind === file.kind,
  );
  if (!slot) return new Response(null, { status: 404 });
  const basename = isPolicyMemo(sessionId)
    ? slot.kind === "PROPOSAL"
      ? "policy-memo"
      : "calculation-appendix"
    : slot.kind.toLowerCase().replaceAll("_", "-");
  return new Response(new Uint8Array(file.data), {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${basename}.${slot.extension}"`,
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "sandbox",
      "Cache-Control": "private, no-store",
    },
  });
}
