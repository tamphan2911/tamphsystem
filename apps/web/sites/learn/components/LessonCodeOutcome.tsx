import type { LearnLanguage } from "../lib/language";
import type { LessonCodeOutcome as Recorded } from "../lib/lessonCodeOutcomes";

export function LessonCodeOutcome({
  language,
  outcome,
}: {
  language: LearnLanguage;
  outcome: Recorded;
}) {
  const vi = language === "vi";
  const label =
    outcome.kind === "error"
      ? vi
        ? "Lỗi khi chạy"
        : "Runtime error"
      : outcome.kind === "visual"
        ? vi
          ? "Kết quả hiển thị"
          : "Visual result"
        : outcome.kind === "none"
          ? vi
            ? "Không có nội dung in ra"
            : "No console output"
          : vi
            ? "Kết quả khi chạy"
            : "Console output";
  return (
    <figure
      className="learn-console learn-code-outcome min-w-0 overflow-hidden rounded-lg border border-s-2"
      data-result={outcome.kind === "error" ? "failed" : undefined}
    >
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 px-3 py-2 text-[13px] font-semibold text-learn-text">
        <span>{label}</span>
        {outcome.runtime && (
          <span className="font-normal text-learn-muted">
            {outcome.runtime}
          </span>
        )}
      </figcaption>
      {outcome.input && (
        <div className="border-t border-learn-border px-3 pt-2">
          <p className="text-[13px] font-medium text-learn-muted">
            {vi ? "Dữ liệu nhập mẫu" : "Sample input"}
          </p>
          <pre className="learn-code-stream">
            <code>{outcome.input}</code>
          </pre>
        </div>
      )}
      {outcome.output && (
        <pre className="learn-code-stream">
          <code>{outcome.output}</code>
        </pre>
      )}
      {outcome.error && (
        <pre className="learn-code-stream learn-code-diagnostic learn-console-result">
          <code>{outcome.error}</code>
        </pre>
      )}
      {outcome.warning && (
        <div className="border-t border-learn-border">
          <p className="px-3 pt-2 text-[13px] font-medium text-learn-muted">
            {vi ? "Cảnh báo khi chạy" : "Runtime warning"}
          </p>
          <pre className="learn-code-stream learn-code-diagnostic">
            <code>{outcome.warning}</code>
          </pre>
        </div>
      )}
      {outcome.figures?.map((file, index) => (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          key={file}
          src={`/course-materials/code-output/${file}`}
          alt={
            vi ? `Biểu đồ kết quả ${index + 1}` : `Output figure ${index + 1}`
          }
          loading="lazy"
        />
      ))}
      {outcome.note[vi ? 1 : 0] && (
        <p className="border-t border-learn-border px-3 py-2 text-[14px] leading-6 text-learn-muted">
          {outcome.note[vi ? 1 : 0]}
        </p>
      )}
    </figure>
  );
}
