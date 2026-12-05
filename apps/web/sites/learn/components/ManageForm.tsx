"use client";

import { useActionState, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { manageLearn } from "../../../app/(subdomains)/learn/manage/actions";
import {
  difficulties,
  kindLabels,
  questionKinds,
  type BankQuestion,
  type Rule,
} from "../lib/exerciseRules";

import { adminInput, adminSecondary } from "../lib/adminStyles";

export function ManageForm({
  operation,
  id,
  parent,
  children,
  label = "Save",
  confirm,
}: {
  operation: string;
  id?: string;
  parent?: string;
  children?: ReactNode;
  label?: string;
  confirm?: string;
}) {
  const [result, action, pending] = useActionState(manageLearn, {});
  const router = useRouter();
  useEffect(() => {
    if (result.message) router.refresh();
  }, [result, router]);
  return (
    <form
      action={action}
      className="space-y-3"
      onSubmit={(event) => {
        if (confirm && !window.confirm(confirm)) event.preventDefault();
      }}
    >
      <input type="hidden" name="operation" value={operation} />
      {id && <input type="hidden" name="id" value={id} />}
      {parent && <input type="hidden" name="parent" value={parent} />}
      {children}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className={
            confirm
              ? adminSecondary
              : "learn-action learn-primary min-h-9 rounded-lg px-3 py-1 text-[14px] font-semibold disabled:opacity-50"
          }
        >
          {pending ? "Saving..." : label}
        </button>
        {result.error ? (
          <p
            role="alert"
            className="learn-error rounded-md border px-3 py-1 text-[13px]"
          >
            {result.error}
          </p>
        ) : result.message ? (
          <p role="status" className="text-[13px] text-learn-muted">
            {result.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}

export function AdminField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block min-w-0 space-y-1 text-[14px] text-learn-muted">
      <span>{label}</span>
      {children}
    </label>
  );
}

export function QuestionFields({ question }: { question?: BankQuestion }) {
  const [kind, setKind] = useState<BankQuestion["kind"]>(
    question?.kind ?? "SINGLE_CHOICE",
  );
  const definition = question?.definition;
  return (
    <>
      <AdminField label="Question">
        <textarea
          name="prompt"
          className={adminInput}
          rows={3}
          maxLength={8000}
          defaultValue={question?.prompt}
          required
        />
      </AdminField>
      <div className="grid gap-3 sm:grid-cols-2">
        <AdminField label="Question type">
          <select
            className={adminInput}
            name="kind"
            value={kind}
            onChange={(event) =>
              setKind(event.target.value as BankQuestion["kind"])
            }
          >
            {questionKinds.map((item) => (
              <option key={item} value={item}>
                {kindLabels[item]}
              </option>
            ))}
          </select>
        </AdminField>
        <AdminField label="Difficulty">
          <select
            className={adminInput}
            name="difficulty"
            defaultValue={question?.difficulty ?? "EASY"}
          >
            {difficulties.map((item) => (
              <option key={item} value={item}>
                {item.toLowerCase()}
              </option>
            ))}
          </select>
        </AdminField>
      </div>
      {kind === "SHORT_ANSWER" ? (
        <AdminField label="Accepted answers, one per line">
          <textarea
            name="accepted"
            className={adminInput}
            rows={3}
            defaultValue={definition?.accepted?.join("\n")}
            required
          />
        </AdminField>
      ) : kind === "ESSAY" ? (
        <AdminField label="Rubric terms, one criterion per line (separate alternatives with |)">
          <textarea
            name="rubric"
            className={adminInput}
            rows={4}
            defaultValue={definition?.rubric
              ?.map((row) => row.join(" | "))
              .join("\n")}
            required
          />
        </AdminField>
      ) : kind === "MATCHING" ? (
        <AdminField label="Matches, one left | right pair per line">
          <textarea
            name="pairs"
            className={adminInput}
            rows={4}
            defaultValue={definition?.pairs
              ?.map(({ left, right }) => `${left} | ${right}`)
              .join("\n")}
            required
          />
        </AdminField>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {kind !== "TRUE_FALSE" && (
            <AdminField label="Options, one per line">
              <textarea
                name="options"
                className={adminInput}
                rows={4}
                defaultValue={definition?.options?.join("\n")}
                required
              />
            </AdminField>
          )}
          <AdminField
            label={
              kind === "TRUE_FALSE"
                ? "Correct value"
                : "Correct option numbers, starting at 1"
            }
          >
            {kind === "TRUE_FALSE" ? (
              <select
                name="correct"
                className={adminInput}
                defaultValue={String((definition?.correct?.[0] ?? 0) + 1)}
              >
                <option value="1">True</option>
                <option value="2">False</option>
              </select>
            ) : (
              <input
                name="correct"
                className={adminInput}
                defaultValue={definition?.correct
                  ?.map((index) => index + 1)
                  .join(", ")}
                required
              />
            )}
          </AdminField>
        </div>
      )}
    </>
  );
}

export function BlueprintFields({
  initial,
  options,
}: {
  initial: Rule[];
  options: Record<string, number>;
}) {
  const [rules, setRules] = useState(initial);
  const update = (index: number, rule: Partial<Rule>) =>
    setRules((items) =>
      items.map((item, offset) =>
        offset === index ? { ...item, ...rule } : item,
      ),
    );
  const move = (index: number, step: number) => {
    const updated = [...rules];
    [updated[index], updated[index + step]] = [
      updated[index + step]!,
      updated[index]!,
    ];
    setRules(updated);
  };
  return (
    <div className="space-y-2">
      <input type="hidden" name="blueprint" value={JSON.stringify(rules)} />
      {rules.map((rule, index) => (
        <div
          key={index}
          className="grid items-end gap-2 rounded-lg border border-learn-border p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_4rem_4rem_auto]"
        >
          <AdminField label={`Rule ${index + 1} type`}>
            <select
              className={adminInput}
              value={rule.kind}
              onChange={(event) =>
                update(index, { kind: event.target.value as Rule["kind"] })
              }
            >
              {questionKinds.map((kind) => (
                <option value={kind} key={kind}>
                  {kindLabels[kind]}
                </option>
              ))}
            </select>
          </AdminField>
          <AdminField label="Difficulty">
            <select
              className={adminInput}
              value={rule.difficulty}
              onChange={(event) =>
                update(index, {
                  difficulty: event.target.value as Rule["difficulty"],
                })
              }
            >
              {difficulties.map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {difficulty.toLowerCase()}
                </option>
              ))}
            </select>
          </AdminField>
          <AdminField label="Count">
            <input
              className={adminInput}
              type="number"
              min={1}
              max={20}
              value={rule.count}
              onChange={(event) =>
                update(index, { count: Number(event.target.value) })
              }
            />
          </AdminField>
          <AdminField label="Points">
            <input
              className={adminInput}
              type="number"
              min={1}
              max={20}
              value={rule.points}
              onChange={(event) =>
                update(index, { points: Number(event.target.value) })
              }
            />
          </AdminField>
          <div className="flex gap-1">
            <button
              aria-label="Move rule up"
              title="Move rule up"
              className={adminSecondary}
              type="button"
              disabled={!index}
              onClick={() => move(index, -1)}
            >
              <ArrowUp className="size-4" />
            </button>
            <button
              aria-label="Move rule down"
              title="Move rule down"
              className={adminSecondary}
              type="button"
              disabled={index === rules.length - 1}
              onClick={() => move(index, 1)}
            >
              <ArrowDown className="size-4" />
            </button>
            <button
              aria-label="Remove rule"
              title="Remove rule"
              className={adminSecondary}
              type="button"
              onClick={() =>
                setRules((items) =>
                  items.filter((_, offset) => offset !== index),
                )
              }
            >
              <Trash2 className="size-4" />
            </button>
          </div>
          <p className="text-[13px] text-learn-muted sm:col-span-full">
            {options[`${rule.kind}:${rule.difficulty}`] ?? 0} matching questions
            in bank
          </p>
        </div>
      ))}
      <button
        type="button"
        className={adminSecondary}
        onClick={() =>
          setRules([
            ...rules,
            { kind: "SINGLE_CHOICE", difficulty: "EASY", count: 1, points: 1 },
          ])
        }
      >
        <Plus aria-hidden="true" className="size-4" /> Add rule
      </button>
    </div>
  );
}
