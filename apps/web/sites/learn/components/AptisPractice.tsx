"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronLeft, Clock3, Mic, RotateCcw } from "lucide-react";
import type { Paper, Skill } from "@repo/db/prisma/learning-content/aptis/types";
import { saveAptisProgress } from "../lib/aptisProgress";
import { AptisAudio } from "./AptisAudio";
import { AptisSpeaking } from "./AptisSpeaking";
import { AptisQuestions, AptisReview, itemCount, type Answers } from "./AptisQuestions";

const button =
  "learn-action inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-[14px] font-semibold disabled:opacity-60";
const primary = button + " learn-primary";
const secondary = button + " border border-learn-border bg-learn-panel hover:bg-learn-hover";
const media = "/api/learn/aptis/";

function Clock({ deadline, onEnd }: { deadline: number; onEnd: () => void }) {
  const [seconds, setSeconds] = useState(() => Math.ceil((deadline - Date.now()) / 1000));
  useEffect(() => {
    const timer = window.setInterval(() => {
      const left = Math.ceil((deadline - Date.now()) / 1000);
      if (left <= 0) {
        window.clearInterval(timer);
        onEnd();
      } else setSeconds(left);
    }, 250);
    return () => window.clearInterval(timer);
  }, [deadline, onEnd]);
  return (
    <span
      role="timer"
      className={`inline-flex items-center gap-2 font-semibold tabular-nums ${seconds <= 60 ? "text-[var(--learn-error)]" : ""}`}
    >
      <Clock3 size={17} aria-hidden />
      {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
    </span>
  );
}

export function AptisPractice({
  paper,
  skill,
  mock,
  language,
  sessionId,
  next,
  courseHref,
}: {
  paper: Paper;
  skill: Skill;
  mock: boolean;
  language: "en" | "vi";
  sessionId: string;
  next?: { href: string; title: string };
  courseHref: string;
}) {
  const vi = language === "vi";
  const speaking = skill === "speaking";
  const listening = skill === "listening";
  const router = useRouter();
  const [phase, setPhase] = useState<"ready" | "active" | "review">("ready");
  const [deadline, setDeadline] = useState(0);
  const [index, setIndex] = useState(0);
  const [plays, setPlays] = useState<Record<number, number>>({});
  const [answers, setAnswers] = useState<Answers>({});
  const [mic, setMic] = useState<"off" | "asking" | "failed">("off");
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [recordings, setRecordings] = useState<Record<number, string>>({});
  const [save, setSave] = useState<"saving" | "saved" | "failed">("saved");
  const [expired, setExpired] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const article = useRef<HTMLElement>(null);
  const { blocks } = paper;
  const block = blocks[index]!;
  const offset = blocks.slice(0, index).reduce((n, b) => n + itemCount(b), 0);
  const total = blocks.reduce((n, b) => n + itemCount(b), 0);
  const done = Object.values(answers).filter((s) => s.trim()).length;
  const reviewing = phase === "review";
  const audioSrc = listening ? `${media}${mock ? "mock" : paper.id}-${index + 1}.mp3` : undefined;
  const questions = blocks.flatMap((b) => b.questions ?? []);
  const correct = questions.filter((q, i) => answers[i] === String(q.correct)).length;

  useEffect(() => () => stream?.getTracks().forEach((track) => track.stop()), [stream]);
  useEffect(() => () => Object.values(recordings).forEach((url) => URL.revokeObjectURL(url)), [recordings]);
  useEffect(() => {
    if (phase !== "active") return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  function go(i: number) {
    setIndex(i);
    setConfirm(false);
    article.current?.scrollIntoView({ block: "start" });
  }

  async function start(record: boolean) {
    if (record) {
      setMic("asking");
      try {
        const input = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!article.current) {
          input.getTracks().forEach((track) => track.stop());
          return;
        }
        setStream(input);
        setMic("off");
      } catch {
        setMic("failed");
        return;
      }
    }
    setPhase("active");
    setDeadline(Date.now() + paper.minutes * 60000);
    go(0);
    void saveAptisProgress(sessionId, false).catch(() => false);
  }

  const saveCompletion = useCallback(async () => {
    setSave("saving");
    const saved = await saveAptisProgress(sessionId, true).catch(() => false);
    setSave(saved ? "saved" : "failed");
    if (saved) router.refresh();
  }, [router, sessionId]);

  const finish = useCallback(
    (clips?: Record<number, Blob>, timedOut = false) => {
      if (clips)
        setRecordings(
          Object.fromEntries(Object.entries(clips).map(([i, blob]) => [i, URL.createObjectURL(blob)])),
        );
      setStream(null);
      setExpired(timedOut);
      setPhase("review");
      go(0);
      void saveCompletion();
    },
    [saveCompletion],
  );
  const timeout = useCallback(() => finish(undefined, true), [finish]);

  function reset() {
    setAnswers({});
    setPlays({});
    setRecordings({});
    setPhase("ready");
    go(0);
  }

  const nextLink = (
    <Link href={next?.href ?? courseHref} className={primary}>
      {next ? (vi ? "Tiếp theo" : "Next") + " · " + next.title : vi ? "Trở về khóa học" : "Back to course"}
      <ArrowRight size={16} className="shrink-0" aria-hidden />
    </Link>
  );
  return (
    <article ref={article} className="min-w-0 scroll-mt-24 space-y-5 pb-12">
      <header className="space-y-2">
        <p className="text-[14px] font-semibold text-learn-accent">
          Aptis ESOL Advanced · {mock ? (vi ? "Thi thử" : "Mock exam") : vi ? "Luyện tập" : "Practice"}
        </p>
        <h1 className="text-balance text-[26px] font-semibold leading-tight sm:text-[32px]">
          {vi ? paper.titleVi : paper.title}
        </h1>
      </header>

      {phase === "ready" ? (
        <section className="space-y-5 rounded-xl border border-learn-border bg-learn-panel p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-[14px] font-semibold">
            <Clock3 aria-hidden size={18} className="text-learn-accent" />
            {paper.minutes} {vi ? "phút" : "min"} · {total}{" "}
            {questions.length ? (vi ? "câu hỏi" : "questions") : vi ? "lượt trả lời" : "responses"}
          </div>
          <div className="max-w-2xl space-y-3 leading-7">
            {speaking ? (
              <>
                <p>
                  {vi
                    ? "Đồng hồ tự chuyển từ chuẩn bị sang nói và tiếp tục qua từng câu. Chỉ ghi âm trong thời gian trả lời."
                    : "Each prompt starts automatically, including any preparation time. Recording runs only during your speaking time."}
                </p>
                <p>
                  {vi
                    ? "Bản ghi chỉ phát lại được trên trang này. Bạn cũng có thể luyện nói không ghi âm."
                    : "Your recordings stay in this tab for playback during review. You can also practise without recording."}
                </p>
              </>
            ) : (
              <>
                <p>
                  {vi
                    ? "Đồng hồ chạy liên tục. Bạn có thể đổi đáp án trước khi nộp. Khi hết giờ, bài sẽ tự nộp."
                    : "The timer runs continuously. You can revise answers until you submit or time runs out."}
                </p>
                {listening && (
                  <>
                    <p>
                      {vi
                        ? "Nghe thử trước khi bắt đầu. Phần 1 và 2 cho nghe hai lần, phần 3 và 4 chỉ một lần. Chuyển câu sẽ dừng bản ghi."
                        : "Check your headphones first. Parts 1 and 2 allow two plays. Parts 3 and 4 allow one. Changing tasks stops the recording."}
                    </p>
                    <audio
                      aria-label={vi ? "Nghe thử" : "Sound check"}
                      src={media + "check.mp3"}
                      controls
                      preload="none"
                      className="max-w-full"
                    />
                  </>
                )}
                {skill === "writing" && (
                  <p>
                    {vi
                      ? "Viết bằng tiếng Anh. Đối chiếu với bài mẫu và tiêu chí sau khi nộp."
                      : "Write in English. After submission, compare each response with the model and review criteria."}
                  </p>
                )}
                <p className="text-[14px] text-learn-muted">
                  {vi
                    ? "Hệ thống lưu tiến độ. Câu trả lời chỉ hiển thị trong lượt này."
                    : "Learn saves completion. Answers and feedback are available during this attempt only."}
                </p>
              </>
            )}
          </div>
          {mic === "failed" && (
            <p role="alert" className="text-[var(--learn-error)]">
              {vi
                ? "Không thể mở micrô. Kiểm tra quyền truy cập hoặc luyện không ghi âm."
                : "Microphone unavailable. Check permissions or practise without recording."}
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className={primary}
              disabled={mic === "asking"}
              onClick={() => void start(speaking)}
            >
              {speaking && <Mic aria-hidden size={17} />}
              {mic === "asking"
                ? vi
                  ? "Đang chờ micrô…"
                  : "Waiting for microphone…"
                : speaking
                  ? vi
                    ? "Bắt đầu có ghi âm"
                    : "Start with microphone"
                  : vi
                    ? "Bắt đầu làm bài"
                    : "Start timed practice"}
              <ArrowRight size={16} aria-hidden />
            </button>
            {speaking && (
              <button
                type="button"
                className={secondary}
                disabled={mic === "asking"}
                onClick={() => void start(false)}
              >
                {vi ? "Luyện không ghi âm" : "Practise without recording"}
              </button>
            )}
          </div>
        </section>
      ) : speaking && !reviewing ? (
        <AptisSpeaking blocks={blocks} stream={stream} vi={vi} onFinish={finish} />
      ) : (
        <>
          {reviewing ? (
            <section className="space-y-3 rounded-lg border border-learn-border bg-learn-panel p-4">
              <h2 className="text-[20px] font-semibold">
                {expired && (vi ? "Hết giờ · " : "Time up · ")}
                {questions.length
                  ? `${correct} / ${total} ${vi ? "câu đúng" : "correct"}`
                  : vi
                    ? "Tự đánh giá"
                    : "Review your responses"}
              </h2>
              {questions.length > 0 && (
                <p className="text-[14px] text-learn-muted">
                  {vi
                    ? "Điểm luyện tập không quy đổi sang bậc CEFR."
                    : "Raw practice marks do not convert to a CEFR level."}
                </p>
              )}
              <p role="status" className="text-[14px] text-learn-muted">
                {save === "saving" ? (
                  vi ? (
                    "Đang lưu…"
                  ) : (
                    "Saving…"
                  )
                ) : save === "saved" ? (
                  vi ? (
                    "Đã lưu tiến độ"
                  ) : (
                    "Completion saved"
                  )
                ) : (
                  <button
                    className="font-semibold text-learn-accent underline"
                    onClick={() => void saveCompletion()}
                  >
                    {vi ? "Chưa lưu được. Thử lại" : "Couldn’t save progress. Retry"}
                  </button>
                )}
              </p>
              {mock && next && nextLink}
            </section>
          ) : (
            <div className="sticky top-[74px] z-10 flex justify-between gap-2 rounded-lg border border-learn-border bg-learn-panel px-4 py-3">
              <span className="text-[14px] text-learn-muted">
                {done} / {total} {vi ? "đã trả lời" : "answered"}
              </span>
              <Clock deadline={deadline} onEnd={timeout} />
            </div>
          )}
          {blocks.length > 1 && (
            <nav aria-label={vi ? "Chọn bài" : "Tasks"} className="flex flex-wrap gap-2">
              {blocks.map((b, n) => {
                const start = blocks.slice(0, n).reduce((sum, v) => sum + itemCount(v), 0);
                const complete = Array.from({ length: itemCount(b) }, (_, i) =>
                  answers[start + i]?.trim(),
                ).every(Boolean);
                const accurate = b.questions?.every((q, i) => answers[start + i] === String(q.correct));
                return (
                  <button
                    key={n}
                    type="button"
                    className={`min-h-10 min-w-10 rounded-md border px-2 text-[14px] font-medium ${
                      index === n
                        ? "border-learn-accent bg-learn-hover text-learn-accent"
                        : "border-learn-border hover:bg-learn-raised"
                    }`}
                    title={b.title}
                    aria-label={b.title}
                    aria-current={index === n ? "step" : undefined}
                    onClick={() => go(n)}
                  >
                    {n + 1}
                    {reviewing && b.questions ? (accurate ? " ✓" : " ×") : complete ? " ✓" : ""}
                  </button>
                );
              })}
            </nav>
          )}
          <h2 className="text-[20px] font-semibold" lang="en">
            {block.title}
          </h2>
          {reviewing ? (
            <AptisReview
              key={index}
              block={block}
              offset={offset}
              answers={answers}
              vi={vi}
              recording={recordings[index]}
              audio={audioSrc}
            />
          ) : (
            <>
              {block.audio && audioSrc && (
                <AptisAudio
                  key={index}
                  src={audioSrc}
                  limit={block.audio.plays}
                  prepSeconds={block.audio.prepSeconds}
                  plays={plays[index] ?? 0}
                  vi={vi}
                  onPlayed={() => setPlays((p) => ({ ...p, [index]: (p[index] ?? 0) + 1 }))}
                />
              )}
              <AptisQuestions
                key={index}
                block={block}
                offset={offset}
                answers={answers}
                vi={vi}
                reading={skill === "reading"}
                set={(key, value) => {
                  setConfirm(false);
                  setAnswers((a) => ({ ...a, [key]: value }));
                }}
              />
            </>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-learn-border pt-4">
            {index > 0 && (
              <button className={secondary} onClick={() => go(index - 1)}>
                <ChevronLeft size={16} aria-hidden />
                {vi ? "Bài trước" : "Previous task"}
              </button>
            )}
            {index < blocks.length - 1 && (
              <button className={primary} onClick={() => go(index + 1)}>
                {vi ? "Bài tiếp" : "Next task"}
                <ArrowRight size={16} aria-hidden />
              </button>
            )}
            {reviewing ? (
              <>
                <button className={secondary} onClick={reset}>
                  <RotateCcw size={16} aria-hidden />
                  {vi ? "Làm lại" : "Try again"}
                </button>
                {index === blocks.length - 1 && nextLink}
              </>
            ) : (
              <button
                className={index === blocks.length - 1 ? primary : secondary}
                onClick={() => (done < total && !confirm ? setConfirm(true) : finish())}
              >
                {confirm ? (vi ? "Vẫn nộp" : "Submit anyway") : vi ? "Nộp bài" : "Submit answers"}
              </button>
            )}
          </div>
          {confirm && (
            <p role="alert" className="text-[14px] text-[var(--learn-warning)]">
              {vi
                ? `Còn ${total - done} câu chưa trả lời. Kiểm tra lại hoặc xác nhận nộp bài.`
                : `${total - done} unanswered. Check your work or confirm submission.`}
            </p>
          )}
        </>
      )}
    </article>
  );
}
