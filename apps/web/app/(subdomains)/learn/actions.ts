"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "../../../auth";
import { prisma } from "@repo/db";
import { recordSessionCompletion } from "@/sites/learn/lib/progress";

function safeRedirectPath(
  value: FormDataEntryValue | null | undefined,
  fallback = "/",
) {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//")
  ) {
    return fallback;
  }

  return value;
}

async function requireUserId(callbackUrl?: string) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;

  if (!userId) {
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl ?? "/")}`);
  }

  return userId;
}

export async function enrollInCourse(courseId: string, formData?: FormData) {
  const userId = await requireUserId(
    safeRedirectPath(formData?.get("callbackUrl"), `/courses/${courseId}`),
  );

  const published = await prisma.course.findFirst({ where: { id: courseId, isPublished: true }, select: { id: true } });
  if (!published) throw new Error("Course is not available.");

  await prisma.user.updateMany({
    where: {
      id: userId,
      NOT: { activeSites: { has: "learn" } },
    },
    data: {
      activeSites: { push: "learn" },
    },
  });

  await prisma.enrollment.upsert({
    where: {
      userId_courseId: {
        userId,
        courseId,
      },
    },
    update: {},
    create: {
      userId,
      courseId,
    },
  });

  revalidatePath("/");
  revalidatePath("/courses");
  revalidatePath(`/courses/${courseId}`);
}

export async function completeSession(courseId: string, sessionId: string) {
  const userId = await requireUserId(`/courses/${courseId}/sessions/${sessionId}`);
  await prisma.$transaction(async (tx) => {
    const [session, enrollment] = await Promise.all([
      tx.session.findFirst({
        where: { id: sessionId, module: { courseId, course: { isPublished: true } } },
        select: { type: true },
      }),
      tx.enrollment.findUnique({
        where: { userId_courseId: { userId, courseId } }, select: { id: true },
      }),
    ]);
    if (!session || !enrollment || session.type === "EXERCISE_QUIZ" || session.type === "EXERCISE_ESSAY") {
      throw new Error("This session cannot be completed manually.");
    }
    await recordSessionCompletion(tx, userId, courseId, sessionId);
  });
  revalidatePath(`/courses/${courseId}`);
  revalidatePath(`/courses/${courseId}/sessions/${sessionId}`);
}
