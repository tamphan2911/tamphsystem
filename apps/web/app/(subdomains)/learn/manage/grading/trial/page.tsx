import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@repo/db";
import { TimedExercise } from "@/sites/learn/components/TimedExercise";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { accessExercise } from "@/sites/learn/lib/attemptStore";
import {
  gradingTrialCourse,
  gradingTrialSession,
  gradingTrialTitle,
} from "@/sites/learn/lib/gradingTrial";
import { translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";

export const dynamic = "force-dynamic";

export default async function GradingTrial() {
  const ownerId = await requireLearnAdmin();
  const trial = await prisma.course.findFirst({
    where: {
      id: gradingTrialCourse,
      authorId: ownerId,
      isPublished: false,
      enrollments: { some: { userId: ownerId } },
    },
    select: { id: true },
  });
  if (!trial) notFound();
  const state = await accessExercise(ownerId, gradingTrialSession, {
    action: "read",
  });
  const t = translator(await getLearnLanguage());

  return (
    <div className="mx-auto w-full max-w-3xl space-y-4">
      <Link
        href="/manage/grading"
        className="text-sm text-learn-accent hover:underline"
      >
        {t("Grading queue")}
      </Link>
      <h1 className="text-[26px] font-semibold">{t(gradingTrialTitle)}</h1>
      <TimedExercise sessionId={gradingTrialSession} initial={state} />
    </div>
  );
}
