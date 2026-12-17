"use client";

import { useEffect, useRef, useState } from "react";
import { Headphones, Play, Timer } from "lucide-react";

type Phase = "ready" | "reading" | "loading" | "playing" | "interrupted" | "error";

export function AptisAudio({
  src,
  limit,
  prepSeconds = 0,
  plays,
  onPlayed,
  vi,
}: {
  src: string;
  limit: number;
  prepSeconds?: number;
  plays: number;
  onPlayed: () => void;
  vi: boolean;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const started = useRef(false);
  const [phase, setPhase] = useState<Phase>("ready");
  const [seconds, setSeconds] = useState(0);
  const [fraction, setFraction] = useState(0);

  useEffect(() => {
    const player = audio.current;
    return () => {
      window.clearInterval(timer.current);
      player?.pause();
    };
  }, []);

  function fail() {
    window.clearInterval(timer.current);
    setPhase("error");
  }

  function play() {
    const player = audio.current;
    if (!player) return;
    setPhase("loading");
    if (player.error) player.load();
    void player.play().catch(() => {
      if (audio.current === player) fail();
    });
  }

  const busy = phase === "reading" || phase === "loading" || phase === "playing";
  const exhausted = plays >= limit && phase === "ready";
  const prepare = prepSeconds > 0 && phase === "ready";
  function start() {
    if (busy || exhausted) return;
    if (phase === "ready") setFraction(0);
    // After a blocked autoplay attempt, retry directly from the user gesture.
    if (!prepare) return play();
    setPhase("reading");
    setSeconds(prepSeconds);
    const deadline = Date.now() + prepSeconds * 1000;
    timer.current = window.setInterval(() => {
      const left = Math.ceil((deadline - Date.now()) / 1000);
      if (left > 0) return setSeconds(left);
      window.clearInterval(timer.current);
      play();
    }, 250);
  }

  function readyLabel() {
    if (exhausted) return vi ? "Hết lượt nghe" : "No plays left";
    if (prepare) return vi ? `Đọc ${prepSeconds} giây rồi nghe` : `Read for ${prepSeconds}s, then play`;
    if (plays) return vi ? "Nghe lại" : "Play again";
    return vi ? "Nghe" : "Play recording";
  }
  const labels = {
    ready: readyLabel(),
    reading: vi ? "Sắp phát" : "Starts in",
    loading: vi ? "Đang tải…" : "Loading…",
    playing: vi ? "Đang phát" : "Playing",
    interrupted: vi ? "Nghe tiếp" : "Resume",
    error: vi ? "Thử lại" : "Try again",
  };
  const Icon = phase === "reading" ? Timer : busy || exhausted ? Headphones : Play;

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-learn-border bg-learn-panel p-3 text-[14px]">
      <audio
        hidden
        ref={audio}
        src={src}
        preload="none"
        onError={fail}
        onPlaying={() => {
          setPhase("playing");
          // The browser also fires playing after buffering or an interruption.
          if (!started.current) {
            started.current = true;
            onPlayed();
          }
        }}
        onPause={({ currentTarget }) => {
          if (started.current && !currentTarget.ended && !currentTarget.error) setPhase("interrupted");
        }}
        onEnded={() => {
          started.current = false;
          setPhase("ready");
          setFraction(1);
        }}
        onTimeUpdate={({ currentTarget }) => {
          if (currentTarget.duration > 0) setFraction(currentTarget.currentTime / currentTarget.duration);
        }}
      />
      <button
        type="button"
        className="learn-action learn-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 font-semibold disabled:cursor-default disabled:opacity-80"
        onClick={start}
        disabled={busy || exhausted}
      >
        <Icon aria-hidden="true" className="size-4" />
        {labels[phase]}
        {phase === "reading" && (
          <span role="timer" className="tabular-nums">
            {seconds}s
          </span>
        )}
      </button>
      <span role="status" className="text-learn-muted tabular-nums">
        <span className="sr-only">{labels[phase]}. </span>
        {vi ? "Lượt đã nghe" : "Plays used"} {plays}/{limit}
      </span>
      <progress
        className="h-1.5 min-w-24 flex-1 accent-learn-accent"
        aria-label={vi ? "Tiến độ nghe" : "Playback progress"}
        value={fraction}
      />
      {phase === "error" && (
        <p role="alert" className="w-full text-[var(--learn-error)]">
          {vi
            ? "Không thể phát âm thanh. Hãy kiểm tra kết nối và thử lại."
            : "Audio could not play. Check your connection and try again."}
        </p>
      )}
    </div>
  );
}
