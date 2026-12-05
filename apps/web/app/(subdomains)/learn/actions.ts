"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "../../../auth";
import { prisma } from "@repo/db";
import {
  invalidCode,
  redeemEnrollmentCode,
} from "@/sites/learn/lib/enrollmentCodes";

async function requireUserId(callbackUrl: string) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;

  if (!userId) {
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }

  return userId;
}

export async function enrollInCourse(
  courseId: string,
  _previous: { error?: string },
  formData: FormData,
): Promise<{ error?: string }> {
  const userId = await requireUserId(
    `/courses/${encodeURIComponent(courseId)}`,
  );

  try {
    await prisma.$transaction((tx) =>
      redeemEnrollmentCode(tx, userId, courseId, formData.get("code")),
    );
  } catch (error) {
    if (
      error instanceof Error &&
      [invalidCode, "Course is not available."].includes(error.message)
    )
      return { error: error.message };
    return { error: "Enrollment could not be completed. Try again." };
  }

  revalidatePath("/learn/courses");
  revalidatePath(`/learn/courses/${courseId}`);
  return {};
}
