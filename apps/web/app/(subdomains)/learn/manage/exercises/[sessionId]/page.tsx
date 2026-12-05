import { translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@repo/db";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import {
  kindLabels,
  validRules,
  type BankQuestion,
} from "@/sites/learn/lib/exerciseRules";
import {
  AdminField,
  BlueprintFields,
  ManageForm,
  QuestionFields,
} from "@/sites/learn/components/ManageForm";
import { adminInput } from "@/sites/learn/lib/adminStyles";

export const dynamic = "force-dynamic";

export default async function ManageExercisePage({
  params,
  searchParams,
}: {
  params: Promise<{ sessionId: string }>;
  searchParams: Promise<{ kind?: string; difficulty?: string }>;
}) {
  const t = translator(await getLearnLanguage());
  await requireLearnAdmin();
  const [{ sessionId }, filters] = await Promise.all([params, searchParams]);
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: {
      module: {
        select: { title: true, course: { select: { id: true, title: true } } },
      },
      learnBank: {
        include: {
          questions: {
            orderBy: [
              { kind: "asc" },
              { difficulty: "asc" },
              { prompt: "asc" },
            ],
          },
        },
      },
      learnExercise: { include: { _count: { select: { attempts: true } } } },
    },
  });
  if (
    !session ||
    (session.type !== "EXERCISE_QUIZ" && session.type !== "EXERCISE_ESSAY")
  )
    notFound();
  const { learnBank: bank, learnExercise: exercise, module } = session;
  const questions = (bank?.questions ?? []) as unknown as BankQuestion[];
  const matching = questions.filter(
    (question) =>
      (!filters.kind || question.kind === filters.kind) &&
      (!filters.difficulty || question.difficulty === filters.difficulty),
  );
  const options: Record<string, number> = {};
  for (const question of questions) {
    const key = `${question.kind}:${question.difficulty}`;
    options[key] = (options[key] ?? 0) + 1;
  }
  const rules = validRules(exercise?.blueprint) ? exercise.blueprint : [];
  return (
    <>
      <Link
        href={`/manage/courses/${module.course.id}`}
        className="learn-action text-[14px] text-learn-muted hover:text-learn-accent"
      >
        {module.course.title} / {module.title}
      </Link>
      <h1 className="break-words text-[28px] font-semibold">{session.title}</h1>
      <section className="space-y-4 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5">
        <div className="flex flex-wrap justify-between gap-2">
          <h2 className="text-[19px] font-semibold">{t("Test bank")}</h2>
          <p className="text-[14px] text-learn-muted">
            {questions.length} questions
          </p>
        </div>
        <ManageForm
          operation="bank"
          parent={sessionId}
          label={bank ? t("Rename bank") : t("Create test bank")}
        >
          <AdminField label={t("Test bank name")}>
            <input
              name="title"
              className={adminInput}
              defaultValue={bank?.title ?? `${session.title} bank`}
              required
            />
          </AdminField>
          <AdminField label={t("Vietnamese test bank name")}>
            <input
              name="titleVi"
              maxLength={200}
              className={adminInput}
              defaultValue={bank?.titleVi ?? ""}
              lang="vi"
            />
          </AdminField>
        </ManageForm>
        {bank && (
          <>
            <details className="rounded-lg border border-learn-border p-3">
              <summary className="text-[15px] font-semibold">
                {t("Add question") + " "}
              </summary>
              <div className="mt-3">
                <ManageForm
                  operation="question"
                  parent={bank.id}
                  label={t("Create question")}
                >
                  <QuestionFields />
                </ManageForm>
              </div>
            </details>
            <form className="grid items-end gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
              <AdminField label={t("Filter by type")}>
                <select
                  name="kind"
                  className={adminInput}
                  defaultValue={filters.kind ?? ""}
                >
                  <option value="">{t("All types")}</option>
                  {Object.entries(kindLabels).map(([kind, label]) => (
                    <option key={kind} value={kind}>
                      {label}
                    </option>
                  ))}
                </select>
              </AdminField>
              <AdminField label={t("Filter by difficulty")}>
                <select
                  name="difficulty"
                  className={adminInput}
                  defaultValue={filters.difficulty ?? ""}
                >
                  <option value="">{t("All levels")}</option>
                  <option value="EASY">{t("Easy")}</option>
                  <option value="MEDIUM">{t("Medium")}</option>
                  <option value="HARD">{t("Hard")}</option>
                </select>
              </AdminField>
              <button className="learn-action min-h-10 rounded-lg border border-learn-border px-4 text-[14px] hover:bg-learn-hover">
                {t("Filter") + " "}
              </button>
            </form>
            <ul className="divide-y divide-learn-border">
              {matching.map((question) => (
                <li key={question.id} className="py-3">
                  <details>
                    <summary className="break-words text-[14px] font-medium">
                      <span>{question.prompt}</span>
                      <span className="ml-2 text-[12px] text-learn-muted">
                        {kindLabels[question.kind]} ·{" "}
                        {question.difficulty.toLowerCase()}
                      </span>
                    </summary>
                    <div className="mt-3 space-y-3">
                      <ManageForm
                        operation="question"
                        parent={bank.id}
                        id={question.id}
                        label={t("Save question")}
                      >
                        <QuestionFields question={question} />
                      </ManageForm>
                      <ManageForm
                        operation="question-delete"
                        parent={bank.id}
                        id={question.id}
                        label={t("Delete question")}
                        confirm="Delete this question from future draws? Existing attempts keep their question copy."
                      />
                    </div>
                  </details>
                </li>
              ))}
            </ul>
            {!matching.length && (
              <p className="text-[14px] text-learn-muted">
                {t("No matching questions.") + " "}
              </p>
            )}
            <ManageForm
              operation="bank-delete"
              id={bank.id}
              label={t("Delete test bank")}
              confirm="Delete this test bank and its questions? Existing attempt history stays available."
            />
          </>
        )}
      </section>
      <section className="space-y-4 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5">
        <h2 className="text-[19px] font-semibold">{t("Exercise rules")}</h2>
        <ManageForm
          operation="blueprint"
          parent={sessionId}
          label={t("Save exercise rules")}
        >
          <div className="max-w-48">
            <AdminField label={t("Time limit (minutes)")}>
              <input
                className={adminInput}
                name="minutes"
                type="number"
                min={1}
                max={180}
                defaultValue={exercise ? Math.ceil(exercise.seconds / 60) : 12}
                required
              />
            </AdminField>
          </div>
          <BlueprintFields initial={rules} options={options} />
        </ManageForm>
        {exercise && (
          <p className="text-[14px] text-learn-muted">
            {exercise._count.attempts} {t("recorded attempts") + " "}
          </p>
        )}
      </section>
    </>
  );
}
