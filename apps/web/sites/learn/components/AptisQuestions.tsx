import type { Block, Choice } from "@repo/db/prisma/learning-content/aptis/types";
import { AptisPhotos } from "./AptisSpeaking";

export type Answers = Record<number, string>;
export const itemCount = (block: Block) => (block.questions ?? block.responses).length;

function ChoiceInput({
  item,
  value,
  set,
  vi,
}: {
  item: Choice;
  value: string;
  set: (value: string) => void;
  vi: boolean;
}) {
  if (item.options.length > 3)
    return (
      <label className="block">
        <span className="font-medium">{item.prompt}</span>
        <select
          className="learn-input mt-2 min-h-11 w-full rounded-md px-3 text-[14px]"
          value={value}
          onChange={(event) => set(event.target.value)}
        >
          <option value="">{vi ? "Chọn đáp án" : "Choose an answer"}</option>
          {item.options.map((option, i) => (
            <option key={i} value={i}>
              {option}
            </option>
          ))}
        </select>
        {value && item.options[Number(value)]!.length > 35 && (
          <span className="mt-1 block text-[14px] text-learn-muted">{item.options[Number(value)]}</span>
        )}
      </label>
    );
  return (
    <fieldset>
      <legend className="mb-2 font-medium">{item.prompt}</legend>
      <div className="flex flex-wrap gap-2">
        {item.options.map((option, i) => (
          <label
            key={i}
            className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-[14px] ${
              value === String(i)
                ? "border-learn-accent bg-learn-hover"
                : "border-learn-border hover:bg-learn-raised"
            }`}
          >
            <input
              type="radio"
              name={item.prompt}
              className="accent-learn-accent"
              checked={value === String(i)}
              onChange={() => set(String(i))}
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function AptisQuestions({
  block,
  offset,
  answers,
  set,
  reading,
  vi,
}: {
  block: Block;
  offset: number;
  answers: Answers;
  set: (key: number, value: string) => void;
  reading: boolean;
  vi: boolean;
}) {
  return (
    <div lang="en" className={reading ? "grid items-start gap-5 lg:grid-cols-[1.1fr_1fr]" : "space-y-4"}>
      {block.text && (
        <div
          tabIndex={reading ? 0 : undefined}
          className={`whitespace-pre-line rounded-lg border border-learn-border bg-learn-panel p-4 text-[15px] leading-7 ${
            reading ? "max-h-[44svh] overflow-auto lg:sticky lg:top-40 lg:max-h-[calc(100svh-12rem)]" : ""
          }`}
        >
          {block.text}
        </div>
      )}
      <div className="min-w-0 divide-y divide-learn-border">
        {block.questions?.map((item, i) => (
          <div key={i} className="py-4 first:pt-0">
            <ChoiceInput
              item={item}
              value={answers[offset + i] ?? ""}
              set={(v) => set(offset + i, v)}
              vi={vi}
            />
          </div>
        ))}
        {block.responses?.map((task, i) => {
          const value = answers[offset + i] ?? "";
          const count = value.match(/\S+/g)?.length ?? 0;
          const [min, max] = task.words!;
          return (
            <label key={i} className="block py-4 first:pt-0">
              <span className="whitespace-pre-line font-medium">{task.prompt}</span>
              <textarea
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="off"
                className="learn-input mt-3 block w-full resize-y rounded-lg p-3 leading-7"
                rows={max < 50 ? 4 : 12}
                value={value}
                onChange={(e) => set(offset + i, e.target.value)}
              />
              <span
                className={`mt-2 block text-right text-[14px] tabular-nums ${
                  count > max
                    ? "text-[var(--learn-error)]"
                    : count >= min
                      ? "text-[var(--learn-success)]"
                      : "text-learn-muted"
                }`}
              >
                {count} / {min}–{max} {vi ? "từ" : "words"}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export function AptisReview({
  block,
  offset,
  answers,
  audio,
  recording,
  vi,
}: {
  block: Block;
  offset: number;
  answers: Answers;
  audio?: string;
  recording?: string;
  vi: boolean;
}) {
  return (
    <div lang="en" className="space-y-5">
      {block.images && <AptisPhotos images={block.images} />}
      {block.audio && (
        <div className="space-y-3">
          <audio src={audio} controls preload="none" className="w-full" />
          <details className="rounded-lg border border-learn-border bg-learn-panel p-4">
            <summary className="cursor-pointer font-medium">{vi ? "Lời thoại" : "Transcript"}</summary>
            {block.audio.lines.map((line, i) => (
              <p key={i} className="mt-3 leading-7">
                {line.text}
              </p>
            ))}
          </details>
        </div>
      )}
      {block.text && !block.audio && (
        <details className="rounded-lg border border-learn-border bg-learn-panel p-4">
          <summary className="cursor-pointer font-medium">{vi ? "Xem lại đề" : "View original task"}</summary>
          <p className="mt-3 whitespace-pre-line leading-7">{block.text}</p>
        </details>
      )}
      {block.questions?.map((item, i) => {
        const answer = answers[offset + i];
        const correct = answer === String(item.correct);
        return (
          <div key={i} className="space-y-2 border-t border-learn-border pt-4">
            <p className="font-semibold">
              {offset + i + 1}. {item.prompt}
            </p>
            {!correct && (
              <p className="text-[var(--learn-error)]">
                {vi ? "Bạn chọn" : "Your answer"} ·{" "}
                {answer ? item.options[Number(answer)] : vi ? "Chưa trả lời" : "Unanswered"}
              </p>
            )}
            <p className="font-medium text-[var(--learn-success)]">
              {vi ? "Đáp án đúng" : "Correct answer"} · {item.options[item.correct]}
            </p>
            <p className="text-[15px] leading-6 text-learn-muted">{item.explanation}</p>
          </div>
        );
      })}
      {block.responses?.map((task, i) => (
        <div key={i} className="space-y-3 border-t border-learn-border pt-4">
          <p className="whitespace-pre-line font-medium">{task.prompt}</p>
          {recording && <audio src={recording} className="w-full" controls />}
          {task.words && (
            <div className="whitespace-pre-line rounded-lg border border-learn-border bg-learn-panel p-4 leading-7">
              {answers[offset + i] || (vi ? "Chưa trả lời" : "Unanswered")}
            </div>
          )}
          <p className="text-[14px] font-semibold text-learn-accent">{vi ? "Tự đánh giá" : "Self-review"}</p>
          <p className="leading-7">{task.review}</p>
          <details className="rounded-lg border border-learn-border bg-learn-panel p-4">
            <summary className="cursor-pointer font-semibold">{vi ? "Bài mẫu" : "Model response"}</summary>
            <p className="mt-3 whitespace-pre-line leading-7">{task.model}</p>
          </details>
        </div>
      ))}
    </div>
  );
}
