"use client";

import { Mic, MicOff, NotebookPen } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Block } from "@repo/db/prisma/learning-content/aptis/types";

const photoPositions: Record<string, string> = {
  solo: "0% 0%",
  team: "100% 0%",
  cycle: "0% 50%",
  train: "100% 50%",
  market: "0% 100%",
  aisle: "100% 100%",
};

export function AptisPhotos({ images }: { images: NonNullable<Block["images"]> }) {
  return (
    <div lang="en" className="grid grid-cols-2 gap-2 sm:gap-4">
      {images.map(({ src, alt }) => (
        <div
          key={src}
          role="img"
          aria-label={alt}
          className="aspect-[3/2] rounded-md bg-learn-raised"
          style={{
            backgroundImage: "url(/api/learn/aptis/speaking.webp)",
            backgroundSize: "200% 300%",
            backgroundPosition: photoPositions[src],
          }}
        />
      ))}
    </div>
  );
}

export function AptisSpeaking({
  blocks,
  stream,
  vi,
  onFinish,
}: {
  blocks: Block[];
  stream: MediaStream | null;
  vi: boolean;
  onFinish: (recordings: Record<number, Blob>) => void;
}) {
  const [index, setIndex] = useState(0);
  const block = blocks[index]!;
  const task = block.responses![0]!;
  const next = blocks[index + 1]?.responses?.[0];
  const [preparing, setPreparing] = useState(!!task.prepSeconds);
  const duration = preparing ? task.prepSeconds! : task.speakSeconds!;
  const [seconds, setSeconds] = useState(duration);
  const [saving, setSaving] = useState(false);
  const [failedTurn, setFailedTurn] = useState(-1);
  const failed = failedTurn === index;
  const panel = useRef<HTMLElement>(null);
  const recordings = useRef<Record<number, Blob>>({});
  const advance = useRef<() => void>(() => {});
  const finish = useRef(onFinish);
  useEffect(() => {
    finish.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    // The previous answer may have left the next prompt above a phone's viewport.
    panel.current?.scrollIntoView({ block: "start" });
  }, [index, preparing]);

  useEffect(() => {
    let disposed = false;
    let ending = false;
    let recorder: MediaRecorder | undefined;
    let fallback: number | undefined;
    const chunks: Blob[] = [];

    function complete() {
      if (disposed) return;
      disposed = true;
      window.clearTimeout(fallback);
      setSaving(false);
      if (preparing) {
        setPreparing(false);
        setSeconds(task.speakSeconds!);
        return;
      }
      if (chunks.length) {
        recordings.current[index] = new Blob(chunks, { type: chunks[0]!.type || recorder?.mimeType });
      }
      if (next?.speakSeconds) {
        setIndex(index + 1);
        setPreparing(!!next.prepSeconds);
        setSeconds(next.prepSeconds ?? next.speakSeconds);
      } else {
        stream?.getTracks().forEach((track) => track.stop());
        finish.current(recordings.current);
      }
    }

    if (!preparing && stream) {
      try {
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = ({ data }) => {
          if (data.size) chunks.push(data);
        };
        recorder.onerror = () => {
          if (!disposed) setFailedTurn(index);
        };
        recorder.onstop = () => {
          if (ending) complete();
          else if (!disposed) setFailedTurn(index);
        };
        recorder.start();
      } catch {
        setFailedTurn(index);
      }
    }

    const deadline = Date.now() + duration * 1000;
    const interval = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(left);
      if (!left) advance.current();
    }, 200);
    advance.current = () => {
      if (ending || disposed) return;
      ending = true;
      window.clearInterval(interval);
      if (recorder && recorder.state !== "inactive") {
        // The final dataavailable event arrives asynchronously before stop.
        try {
          recorder.stop();
          setSaving(true);
          fallback = window.setTimeout(complete, 1500);
          return;
        } catch {
          setFailedTurn(index);
        }
      }
      complete();
    };
    return () => {
      disposed = true;
      window.clearInterval(interval);
      window.clearTimeout(fallback);
      if (recorder && recorder.state !== "inactive") {
        try {
          recorder.stop();
        } catch {
          stream?.getTracks().forEach((track) => track.stop());
        }
      }
    };
  }, [duration, index, next?.prepSeconds, next?.speakSeconds, preparing, stream, task.speakSeconds]);

  const recording = stream && !failed;
  const Icon = preparing ? NotebookPen : recording ? Mic : MicOff;
  const label = preparing
    ? vi
      ? "Chuẩn bị"
      : "Prepare"
    : recording
      ? vi
        ? "Đang ghi âm"
        : "Recording"
      : vi
        ? "Nói không ghi âm"
        : "Speak without recording";
  return (
    <section
      ref={panel}
      className="min-w-0 scroll-mt-24 space-y-4 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 lang="en" className="font-semibold">
          {block.title}
        </h2>
        <div className="flex items-center gap-2 rounded-md bg-learn-hover px-3 py-1.5 font-semibold text-learn-accent">
          <Icon className="size-4" aria-hidden="true" />
          <span role="status" className="text-[14px]">
            {label}
          </span>
          <span role="timer" className="tabular-nums" aria-label={vi ? "Thời gian còn lại" : "Time remaining"}>
            {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
          </span>
        </div>
      </div>
      {failed && (
        <p role="alert" className="text-[14px] text-[var(--learn-error)]">
          {vi
            ? "Ghi âm bị gián đoạn. Hãy tiếp tục nói theo đồng hồ."
            : "Recording interrupted. Keep speaking to the timer."}
        </p>
      )}
      {block.images && <AptisPhotos images={block.images} />}
      <div lang="en" aria-live="polite" aria-atomic="true" className="space-y-3 leading-relaxed">
        {block.text && <p className="whitespace-pre-line">{block.text}</p>}
        <p className="text-[17px] font-medium">{task.prompt}</p>
      </div>
      {task.prepSeconds && (
        <label className="grid gap-1.5 text-[14px] text-learn-muted">
          {vi ? "Ghi chú riêng cho câu này" : "Private notes for this question"}
          <textarea
            key={index}
            className="learn-input w-full resize-y rounded-md px-3 py-2 text-[16px]"
            rows={3}
            readOnly={!preparing}
            spellCheck={false}
          />
        </label>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3 text-[14px]">
        <span className="text-learn-muted">
          {vi ? "Tự chuyển khi hết giờ." : "Advances automatically when time runs out."}
        </span>
        <button
          type="button"
          className="learn-action learn-primary min-h-11 rounded-md px-4 py-2 font-semibold disabled:opacity-70"
          disabled={saving}
          onClick={() => advance.current()}
        >
          {preparing ? (vi ? "Bắt đầu nói" : "Start speaking") : vi ? "Kết thúc câu trả lời" : "Finish answer"}
        </button>
      </div>
    </section>
  );
}
