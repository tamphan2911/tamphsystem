import { localized, translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Pencil, Search } from "lucide-react";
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
import {
  AdminBadge,
  AdminDisclosure,
  AdminHeading,
  AdminTabs,
} from "@/sites/learn/components/AdminChrome";
import {
  adminInput,
  adminList,
  adminSecondary,
} from "@/sites/learn/lib/adminStyles";
import {
  adminHref,
  adminSearchKey,
  adminValue,
  type AdminSearchParams,
} from "@/sites/learn/lib/adminFilters";
import { gradingTrialSession } from "@/sites/learn/lib/gradingTrial";
import { splitExercisePrompt } from "@/sites/learn/lib/exercisePrompt";

export const dynamic = "force-dynamic";

export default async function ManageExercisePage({
  params,
  searchParams,
}: {
  params: Promise<{ sessionId: string }>;
  searchParams: Promise<AdminSearchParams>;
}) {
  const language = await getLearnLanguage();
  const t = translator(language);
  await requireLearnAdmin();
  const [{ sessionId }, filters] = await Promise.all([params, searchParams]);
  if (sessionId === gradingTrialSession) notFound();
  const root = `/manage/exercises/${sessionId}`;
  const view = filters.view === "rules" ? "rules" : "questions";
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: {
      module: {
        select: {
          id: true,
          title: true,
          titleVi: true,
          course: {
            select: {
              id: true,
              title: true,
              titleVi: true,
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
  const query = adminValue(filters.q);
  const needle = adminSearchKey(query);
  const questionEdit =
    typeof filters.question === "string"
      ? questions.find(({ id }) => id === filters.question)
      : undefined;
  const matching = questions.filter(
    (question) =>
      (!filters.kind || question.kind === filters.kind) &&
      (!filters.difficulty || question.difficulty === filters.difficulty) &&
      (!filters.pool || question.poolKey === filters.pool) &&
      (!needle ||
        [question.prompt, question.promptVi ?? ""].some((value) =>
          adminSearchKey(value).includes(needle),
        )),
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
  const pageHref = (target: number, question?: string) =>
    adminHref(root, {
      page: target > 1 ? target : undefined,
      q: query,
      question,
      kind: adminValue(filters.kind),
      difficulty: adminValue(filters.difficulty),
      pool: adminValue(filters.pool),
    });
  const difficulties = {
    EASY: "Easy",
    MEDIUM: "Medium",
    HARD: "Hard",
  } as const;
  return (
    <>
      <Link
        href={adminHref(`/manage/courses/${module.course.id}`, {
          view: "assessments",
        })}
        className="learn-action inline-flex items-center gap-1.5 break-words text-sm text-learn-muted hover:text-learn-accent"
      >
        <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
        {localized(language, module.course.title, module.course.titleVi)} /{" "}
        {localized(language, module.title, module.titleVi)}
      </Link>
      <AdminHeading
        title={localized(language, session.title, session.titleVi)}
        meta={
          <>
            <span>
              {t("Questions")}: {questions.length}
            </span>
            {exercise && (
              <span>
                · {exercise._count.attempts} {t("recorded attempts")}
              </span>
            )}
          </>
        }
      />
      <AdminTabs
        label={t("Test bank and exercise rules")}
        active={view}
        items={[
          { id: "questions", label: t("Test bank"), href: pageHref(page) },
          {
            id: "rules",
            label: t("Exercise rules"),
            href: adminHref(root, { view: "rules" }),
          },
        ]}
      />
      {view === "questions" && (
        <section className="space-y-4">
          {questionEdit && bank ? (
            <section className="space-y-4 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold">
                  {t("Edit question")}
                </h2>
                <Link href={pageHref(page)} className={adminSecondary}>
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  {t("Back to questions")}
                </Link>
              </div>
              <ManageForm
                key={questionEdit.id}
                operation="question"
                parent={bank.id}
                id={questionEdit.id}
                label={t("Save question")}
              >
                <QuestionFields question={questionEdit} pools={pools} />
              </ManageForm>
              <div className="border-t border-learn-border pt-4">
                <ManageForm
                  operation="question-delete"
                  parent={bank.id}
                  id={questionEdit.id}
                  label={t("Delete question")}
                  confirm="Delete this question from future draws? Existing attempts keep their question copy."
                />
              </div>
            </section>
          ) : (
            <>
              <AdminDisclosure
                label={t(bank ? "Test bank settings" : "Create test bank")}
              >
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
                  <ManageForm
                    operation="bank-delete"
                    id={bank.id}
                    label={t("Delete test bank")}
                    confirm="Delete this test bank and its questions? Existing attempt history stays available."
                  />
                )}
              </AdminDisclosure>
              {bank && (
                <>
                  <AdminDisclosure label={t("Add question")}>
                    <ManageForm
                      operation="question"
                      parent={bank.id}
                      label={t("Create question")}
                    >
                      <QuestionFields pools={pools} />
                    </ManageForm>
                  </AdminDisclosure>
                  <form
                    action={root}
                    className="grid items-end gap-2 sm:grid-cols-2 xl:grid-cols-4"
                  >
                    <AdminField label={t("Find question")}>
                      <input
                        type="search"
                        name="q"
                        className={adminInput}
                        defaultValue={query}
                      />
                    </AdminField>
                    {!!pools.length && (
                      <AdminField label={t("Section question pool")}>
                        <select
                          name="pool"
                          className={adminInput}
                          defaultValue={adminValue(filters.pool)}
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
                        defaultValue={adminValue(filters.kind)}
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
                        defaultValue={adminValue(filters.difficulty)}
                      >
                        <option value="">{t("All levels")}</option>
                        <option value="EASY">{t("Easy")}</option>
                        <option value="MEDIUM">{t("Medium")}</option>
                        <option value="HARD">{t("Hard")}</option>
                      </select>
                    </AdminField>
                    <div className="flex flex-wrap items-center gap-2">
                      <button className={adminSecondary}>
                        <Search className="size-4" aria-hidden="true" />
                        {t("Filter")}
                      </button>
                      {(query ||
                        filters.kind ||
                        filters.difficulty ||
                        filters.pool) && (
                        <Link className={adminSecondary} href={root}>
                          {t("Clear filters")}
                        </Link>
                      )}
                    </div>
                  </form>
                  <ul className={adminList}>
                    {matching
                      .slice((page - 1) * perPage, page * perPage)
                      .map((question) => {
                        const prompt = localized(
                          language,
                          question.prompt,
                          question.promptVi,
                        );
                        const preview =
                          splitExercisePrompt(prompt).find(
                            (part) => part.kind === "text",
                          )?.text ?? prompt;
                        const href = pageHref(page, question.id);
                        const pool = pools.find(
                          ({ key }) => key === question.poolKey,
                        );
                        return (
                          <li
                            key={question.id}
                            className="flex items-center gap-3 px-3 py-2.5 hover:bg-learn-hover sm:px-4"
                          >
                            <div className="min-w-0 flex-1 space-y-1.5">
                              <Link
                                href={href}
                                prefetch={false}
                                className="learn-action line-clamp-2 break-words text-sm font-medium hover:text-learn-accent"
                              >
                                {preview}
                              </Link>
                              <div className="flex flex-wrap items-center gap-1.5 text-xs text-learn-muted">
                                <AdminBadge>
                                  {t(kindLabels[question.kind])}
                                </AdminBadge>
                                <span>
                                  {t(difficulties[question.difficulty])}
                                </span>
                                {pool && (
                                  <span className="break-words">
                                    · {pool.title}
                                  </span>
                                )}
                              </div>
                            </div>
                            <Link
                              href={href}
                              prefetch={false}
                              title={t("Edit question")}
                              aria-label={`${t("Edit question")}: ${preview.slice(0, 100)}`}
                              className={`${adminSecondary} size-9 shrink-0 justify-center px-0`}
                            >
                              <Pencil className="size-4" aria-hidden="true" />
                            </Link>
                          </li>
                        );
                      })}
                    {!matching.length && (
                      <li className="p-4 text-sm text-learn-muted">
                        {t("No matching questions.")}
                      </li>
                    )}
                  </ul>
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
                </>
              )}
            </>
          )}
        </section>
      )}
      {view === "rules" && (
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
              <BlueprintFields
                initial={rules}
                options={options}
                pools={pools}
              />
            </ManageForm>
          )}
          {exercise && (
            <p className="text-[14px] text-learn-muted">
              {exercise._count.attempts} {t("recorded attempts") + " "}
            </p>
          )}
        </section>
      )}
    </>
  );
}
