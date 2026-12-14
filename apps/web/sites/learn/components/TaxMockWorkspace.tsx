"use client";

import { Timer } from "lucide-react";
import { useEffect, useState } from "react";

type Saved = { end: number | null; drafts: Record<string, string> };
const initial: Saved = { end: null, drafts: {} };
const maxLength = 12000;

function readSaved(key: string, ids: readonly string[]): Saved {
  const parsed = JSON.parse(
    localStorage.getItem(key) ?? "null",
  ) as Partial<Saved> | null;
  if (!parsed || typeof parsed !== "object") return initial;
  const end =
    typeof parsed.end === "number" &&
    Number.isFinite(parsed.end) &&
    parsed.end > 0
      ? parsed.end
      : null;
  const drafts = Object.fromEntries(
    ids.flatMap((id) => {
      const value = parsed.drafts?.[id];
      return typeof value === "string" ? [[id, value.slice(0, maxLength)]] : [];
    }),
  );
  return { end, drafts };
}

export function TaxMockWorkspace({
  storageKey,
  minutes,
  questions,
  vi,
}: {
  storageKey: string;
  minutes: number;
  questions: readonly { id: string; title: string }[];
  vi: boolean;
}) {
  const [saved, setSaved] = useState<Saved>(initial);
  const [ready, setReady] = useState(false);
  const [canSave, setCanSave] = useState(true);
  const [now, setNow] = useState(0);
  useEffect(() => {
    try {
      setSaved(
        readSaved(
          storageKey,
          questions.map(({ id }) => id),
        ),
      );
    } catch {
      setCanSave(false);
    }
    setNow(Date.now());
    setReady(true);
  }, [storageKey, questions]);
  useEffect(() => {
    if (!saved.end) return;
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [saved.end]);
  const change = (next: Saved) => {
    setSaved(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setCanSave(true);
    } catch {
      setCanSave(false);
    }
  };
  const start = () => {
    const current = Date.now();
    setNow(current);
    change({ ...saved, end: current + minutes * 60_000 });
  };
  const remaining = saved.end
    ? Math.max(0, Math.ceil((saved.end - now) / 1000))
    : minutes * 60;
  const countdown = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
  const expired = !!saved.end && remaining === 0;
  return (
    <section className="min-w-0 rounded-lg border border-learn-border bg-learn-panel px-4 py-4 sm:px-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 className="flex items-center gap-2 font-semibold">
          <Timer
            className="size-4 shrink-0 text-learn-accent"
            aria-hidden="true"
          />
          {vi ? "Đồng hồ thi thử" : "Mock exam timer"}
        </h2>
        <span
          role="timer"
          aria-label={vi ? "Thời gian còn lại" : "Time remaining"}
          className="font-mono text-[17px] tabular-nums"
        >
          {countdown}
        </span>
        {(!saved.end || expired) && (
          <button
            type="button"
            disabled={!ready}
            onClick={start}
            className="learn-action ml-auto rounded-md border border-learn-border px-3 py-2 text-[14px] font-semibold text-learn-accent hover:bg-learn-hover disabled:opacity-50"
          >
            {expired
              ? vi
                ? "Bắt đầu lại 75 phút"
                : "Restart 75-minute timer"
              : vi
                ? "Bắt đầu 75 phút"
                : "Start 75-minute timer"}
          </button>
        )}
        {expired && (
          <span role="status" className="text-sm">
            {vi
              ? "Hết giờ. Bài nháp vẫn còn."
              : "Time is up. Your drafts are still available."}
          </span>
        )}
      </div>
      <details className="mt-3 border-t border-learn-border pt-3">
        <summary className="learn-action cursor-pointer text-[14px] font-semibold text-learn-accent">
          {vi ? "Bài làm nháp" : "Draft answers and workings"}
        </summary>
        <p className="mb-3 mt-2 text-[13px] text-learn-muted" role="status">
          {!ready || canSave
            ? vi
              ? "Chỉ lưu trong trình duyệt này, không gửi bài. Không nhập thông tin cá nhân."
              : "Saved only in this browser, not submitted. Do not enter personal information."
            : vi
              ? "Không lưu được trong trình duyệt. Giữ bản nháp ở nơi khác trước khi rời trang."
              : "Browser storage is unavailable. Keep a copy before leaving this page."}
        </p>
        <div className="grid gap-3">
          {questions.map(({ id, title }, i) => (
            <label key={id} className="grid gap-1 text-[14px] font-medium">
              {vi ? "Câu" : "Question"} {i + 1}: {title}
              <textarea
                className="learn-input min-h-24 w-full resize-y rounded-md px-3 py-2 font-normal"
                rows={i === 2 ? 8 : 4}
                disabled={!ready}
                maxLength={maxLength}
                value={saved.drafts[id] ?? ""}
                onChange={(event) =>
                  change({
                    ...saved,
                    drafts: { ...saved.drafts, [id]: event.target.value },
                  })
                }
              />
            </label>
          ))}
        </div>
      </details>
    </section>
  );
}
