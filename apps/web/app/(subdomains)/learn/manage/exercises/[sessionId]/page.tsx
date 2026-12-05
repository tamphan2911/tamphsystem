import { localized, translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@repo/db";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import {
  kindLabels,
  slotCounts,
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
  searchParams: Promise<{
    kind?: string;
    difficulty?: string;
    pool?: string;
    page?: string;
  }>;
}) {
  const language = await getLearnLanguage();
  const t = translator(language);
  await requireLearnAdmin();
  const [{ sessionId }, filters] = await Promise.all([params, searchParams]);
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: {
      module: {
        select: {
          id: true,
          title: true,
          course: {
            select: {
              id: true,
              title: true,
              modules: {
                orderBy: [{ order: "asc" }, { id: "asc" }],
                select: { id: true, title: true, titleVi: true },
              },
            },
          },
        },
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
  const pools = !session.assessmentKind
    ? []
    : module.course.modules
        .filter((item, index, modules) =>
          session.assessmentKind === "SECTION_REVIEW"
            ? item.id === module.id
            : session.assessmentKind === "FINAL" ||
              index <= modules.findIndex(({ id }) => id === module.id),
        )
        .map((item) => ({
          key: item.id,
          title: localized(language, item.title, item.titleVi),
        }));
  const questions = (bank?.questions ?? []) as unknown as BankQuestion[];
  const matching = questions.filter(
    (question) =>
      (!filters.kind || question.kind === filters.kind) &&
      (!filters.difficulty || question.difficulty === filters.difficulty) &&
      (!filters.pool || question.poolKey === filters.pool),
  );
  const options = slotCounts(questions, () => 1);
  const rules = validRules(exercise?.blueprint) ? exercise.blueprint : [];
  const locked = Boolean(
    session.assessmentKind && (exercise?._count.attempts ?? 0) > 0,
  );
  const perPage = 20;
  const pages = Math.max(1, Math.ceil(matching.length / perPage));
  const requested = Number(filters.page);
  const page = Number.isSafeInteger(requested)
    ? Math.min(pages, Math.max(1, requested))
    : 1;
  const pageHref = (target: number) => {
    const params = new URLSearchParams({ page: String(target) });
    for (const filter of ["kind", "difficulty", "pool"] as const) {
      const value = filters[filter];
      if (typeof value === "string" && value) params.set(filter, value);
    }
    return `/manage/exercises/${sessionId}?${params}`;
  };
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
                  <QuestionFields pools={pools} />
                </ManageForm>
              </div>
            </details>
            <form className="grid items-end gap-2 sm:grid-cols-2 xl:grid-cols-[repeat(3,minmax(0,1fr))_auto]">
              {!!pools.length && (
                <AdminField label={t("Section question pool")}>
                  <select
                    name="pool"
                    className={adminInput}
                    defaultValue={filters.pool ?? ""}
                  >
                    <option value="">{t("All sections")}</option>
                    {pools.map((pool) => (
                      <option key={pool.key} value={pool.key}>
                        {pool.title}
                      </option>
                    ))}
                  </select>
                </AdminField>
              )}
              <AdminField label={t("Filter by type")}>
                <select
                  name="kind"
                  className={adminInput}
                  defaultValue={filters.kind ?? ""}
                >
                  <option value="">{t("All types")}</option>
                  {Object.entries(kindLabels).map(([kind, label]) => (
                    <option key={kind} value={kind}>
                      {t(label)}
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
              {matching
                .slice((page - 1) * perPage, page * perPage)
                .map((question) => (
                  <li key={question.id} className="py-3">
                    <details>
                      <summary className="break-words text-[14px] font-medium">
                        <span>{question.prompt}</span>
                        <span className="ml-2 text-[12px] text-learn-muted">
                          {t(kindLabels[question.kind])} ·{" "}
                          {question.difficulty.toLowerCase()}
                          {question.poolKey &&
                            ` · ${pools.find((pool) => pool.key === question.poolKey)?.title ?? question.poolKey}`}
                        </span>
                      </summary>
                      <div className="mt-3 space-y-3">
                        <ManageForm
                          operation="question"
                          parent={bank.id}
                          id={question.id}
                          label={t("Save question")}
                        >
                          <QuestionFields question={question} pools={pools} />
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
            {pages > 1 && (
              <nav
                aria-label={t("Question bank pages")}
                className="flex flex-wrap items-center justify-between gap-2 border-t border-learn-border pt-3 text-[14px]"
              >
                <span>
                  {page} / {pages}
                </span>
                <div className="flex flex-wrap gap-3 text-learn-accent">
                  {page > 1 && (
                    <Link
                      className="learn-action hover:underline"
                      href={pageHref(page - 1)}
                    >
                      {t("Previous page")}
                    </Link>
                  )}
                  {page < pages && (
                    <Link
                      className="learn-action hover:underline"
                      href={pageHref(page + 1)}
                    >
                      {t("Next page")}
                    </Link>
                  )}
                </div>
              </nav>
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
        {locked ? (
          <>
            <p className="text-[14px] text-learn-muted">
              {t(
                "The assessment structure and timer are locked after the first attempt.",
              )}
            </p>
            <p className="text-[14px]">
              {t("Time limit (minutes)")}: {Math.ceil(exercise!.seconds / 60)}
            </p>
            <BlueprintFields
              initial={rules}
              options={options}
              pools={pools}
              locked
            />
          </>
        ) : (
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
                  defaultValue={
                    exercise ? Math.ceil(exercise.seconds / 60) : 12
                  }
                  required
                />
              </AdminField>
            </div>
            <BlueprintFields initial={rules} options={options} pools={pools} />
          </ManageForm>
        )}
        {exercise && (
          <p className="text-[14px] text-learn-muted">
            {exercise._count.attempts} {t("recorded attempts") + " "}
          </p>
        )}
      </section>
    </>
  );
}
