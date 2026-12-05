"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { sessionMedia } from "../lib/sessionMedia";
import {
  continuousPlayedRange,
  mergePlayedRanges,
  playbackFraction,
  playbackThreshold,
  type PlaybackUpdate,
  type SavedPlayback,
} from "../lib/completionRules";
import { saveProgress } from "../lib/progressClient";
import { useLearnTranslator } from "./LearnLanguageToggle";

export function LearnMediaPlayer({
  sessionId,
  title,
  media,
  saved,
  completed,
}: {
  sessionId: string;
  title: string;
  media: NonNullable<ReturnType<typeof sessionMedia>>;
  saved: SavedPlayback | null;
  completed: boolean;
}) {
  const t = useLearnTranslator();
  const router = useRouter();
  const resumeAt = useRef(saved?.position ?? 0);
  const titleRef = useRef(title);
  const latest = useRef(saved);
  const host = useRef<HTMLDivElement>(null);
  const [coverage, setCoverage] = useState(saved ? playbackFraction(saved) : 0);
  const [saveError, setSaveError] = useState(false);
  const lastSaved = useRef(0);
  const pending = useRef(false);
  const dirty = useRef(false);
  const finished = useRef(completed);

  useEffect(() => {
    titleRef.current = title;
    const iframe = host.current?.querySelector("iframe");
    if (iframe) iframe.title = title;
  }, [title]);

  const flush = useCallback(
    async (keepalive = false) => {
      const snapshot = latest.current;
      if (!snapshot || !dirty.current || (pending.current && !keepalive))
        return;
      if (!keepalive) pending.current = true;
      dirty.current = false;
      lastSaved.current = Date.now();
      try {
        const result = await saveProgress(
          sessionId,
          { action: "playback", ...snapshot },
          keepalive,
        );
        if (keepalive) return;
        setSaveError(false);
        if (result.playback && latest.current) {
          const duration = Math.max(
            latest.current.duration,
            result.playback.duration,
          );
          latest.current = {
            ...latest.current,
            duration,
            ranges: mergePlayedRanges(
              [...latest.current.ranges, ...result.playback.ranges],
              duration,
            ),
          };
          setCoverage(playbackFraction(latest.current));
        }
        if (result.completion && !finished.current) {
          finished.current = true;
          router.refresh();
        }
      } catch {
        dirty.current = true;
        if (!keepalive) setSaveError(true);
      } finally {
        if (!keepalive) pending.current = false;
      }
    },
    [router, sessionId],
  );

  const sample = useCallback(
    ({ duration, position, ranges }: PlaybackUpdate, force = false) => {
      if (
        !Number.isFinite(duration) ||
        duration <= 0 ||
        duration > 86400 ||
        !Number.isFinite(position)
      )
        return;
      if (!ranges.length && !latest.current) return;
      const next = {
        source: media.source,
        duration,
        position: Math.max(0, position),
        ranges: mergePlayedRanges(
          [...(latest.current?.ranges ?? []), ...ranges],
          duration,
        ),
      };
      const fraction = playbackFraction(next);
      if (
        latest.current?.position === next.position &&
        playbackFraction(latest.current) === fraction
      ) {
        if (force) void flush();
        return;
      }
      latest.current = next;
      dirty.current = true;
      setCoverage(fraction);
      if (
        force ||
        (!finished.current && fraction >= playbackThreshold) ||
        Date.now() - lastSaved.current >= 8000
      ) {
        void flush();
      }
    },
    [flush, media.source],
  );

  useEffect(() => {
    const hide = () => {
      void flush(true);
    };
    window.addEventListener("pagehide", hide);
    return () => {
      hide();
      window.removeEventListener("pagehide", hide);
    };
  }, [flush]);

  useEffect(() => {
    const container = host.current;
    if (!container || (media.player !== "youtube" && media.player !== "vimeo"))
      return;
    let disposed = false;
    let interval: number | undefined;
    let cleanup: (() => void) | undefined;
    const iframe = document.createElement("iframe");
    const url = new URL(media.source);
    iframe.title = titleRef.current;
    iframe.className = "h-full w-full";
    iframe.allow = "encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    if (media.player === "youtube") {
      url.searchParams.set("enablejsapi", "1");
      url.searchParams.set("origin", window.location.origin);
      if (resumeAt.current > 1)
        url.searchParams.set("start", String(Math.floor(resumeAt.current)));
    } else {
      url.searchParams.set("dnt", "1");
      if (resumeAt.current > 1) url.hash = `t=${Math.floor(resumeAt.current)}s`;
    }
    iframe.src = url.href;
    container.appendChild(iframe);

    async function connect() {
      if (media.player === "vimeo") {
        const { default: Vimeo } = await import("@vimeo/player");
        if (disposed) return;
        const player = new Vimeo(iframe);
        cleanup = () => {
          void player.destroy().catch(() => {});
        };
        let reading = false;
        const update = async (force = false) => {
          if (reading || disposed) return;
          reading = true;
          try {
            const [duration, position, played] = await Promise.all([
              player.getDuration(),
              player.getCurrentTime(),
              player.getPlayed(),
            ]);
            if (!disposed) {
              // Vimeo SDK versions describe the same played ranges in two shapes.
              const ranges = played.map((range): [number, number] =>
                Array.isArray(range)
                  ? [range[0], range[1]]
                  : [range.start, range.end],
              );
              sample({ duration, position, ranges }, force);
            }
          } catch {
            /* An unavailable embed can still offer a transcript. */
          } finally {
            reading = false;
          }
        };
        player.on("pause", () => {
          void update(true);
        });
        player.on("ended", () => {
          void update(true);
        });
        interval = window.setInterval(() => {
          void update();
        }, 1000);
        return;
      }
      const { default: youtubePlayer } = await import("youtube-player");
      if (disposed) return;
      const player = youtubePlayer(iframe);
      cleanup = () => {
        void player.destroy().catch(() => {});
      };
      let previous:
        | { position: number; at: number; rate: number; playing: boolean }
        | undefined;
      let reading = false;
      interval = window.setInterval(async () => {
        if (reading || disposed) return;
        reading = true;
        try {
          const [duration, position, rate, state] = await Promise.all([
            player.getDuration(),
            player.getCurrentTime(),
            player.getPlaybackRate(),
            player.getPlayerState(),
          ]);
          if (disposed) return;
          const at = performance.now();
          const playing = state === 1;
          const range =
            previous?.playing && (playing || state === 0 || state === 2)
              ? continuousPlayedRange(
                  previous.position,
                  position,
                  (at - previous.at) / 1000,
                  previous.rate,
                )
              : null;
          if (playing || previous?.playing)
            sample(
              { duration, position, ranges: range ? [range] : [] },
              !playing,
            );
          previous = { position, at, rate, playing };
        } catch {
          /* An unavailable embed can still offer a transcript. */
        } finally {
          reading = false;
        }
      }, 1000);
    }
    void connect().catch(() => setSaveError(true));
    return () => {
      disposed = true;
      window.clearInterval(interval);
      cleanup?.();
      iframe.remove();
    };
  }, [media.player, media.source, sample]);

  function syncNative(node: HTMLMediaElement, force = false) {
    sample(
      {
        duration: node.duration,
        position: node.currentTime,
        ranges: Array.from({ length: node.played.length }, (_, i) => [
          node.played.start(i),
          node.played.end(i),
        ]),
      },
      force,
    );
  }

  const nativeProps = {
    src: media.source,
    controls: true,
    preload: "metadata",
    "aria-label": title,
    onLoadedMetadata: ({
      currentTarget,
    }: React.SyntheticEvent<HTMLMediaElement>) => {
      if (resumeAt.current > 0 && resumeAt.current < currentTarget.duration)
        currentTarget.currentTime = resumeAt.current;
    },
    onTimeUpdate: ({ currentTarget }: React.SyntheticEvent<HTMLMediaElement>) =>
      syncNative(currentTarget),
    onPause: ({ currentTarget }: React.SyntheticEvent<HTMLMediaElement>) =>
      syncNative(currentTarget, true),
    onEnded: ({ currentTarget }: React.SyntheticEvent<HTMLMediaElement>) =>
      syncNative(currentTarget, true),
  };
  const percent = Math.min(100, Math.floor(coverage * 100));
  return (
    <section className="space-y-2">
      {media.player === "audio" ? (
        <audio {...nativeProps} className="w-full" />
      ) : media.player === "video" ? (
        <video
          {...nativeProps}
          playsInline
          className="w-full rounded-lg bg-learn-raised"
        />
      ) : (
        <div
          ref={host}
          className="aspect-video overflow-hidden rounded-lg border border-learn-border bg-learn-raised"
        />
      )}
      {!completed && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-learn-muted">
          <progress
            value={percent}
            max={100}
            aria-label={t("Playback progress")}
            className="h-2 w-28 accent-learn-accent"
          />
          <span>
            {t("Playback progress")}: {percent}%
          </span>
          <span>{t("Complete at 90% played.")}</span>
        </div>
      )}
      {saveError && (
        <p role="status" className="text-[14px] text-learn-accent">
          {t("Could not save session progress. Try again.")}
        </p>
      )}
    </section>
  );
}
