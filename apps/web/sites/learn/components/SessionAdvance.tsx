"use client";

import { ArrowRight, CircleCheck, Timer } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useState,
  type ReactNode,
} from "react";
import { saveProgress } from "../lib/progressClient";
import type { nextRequirement } from "../lib/completionRules";
import { translator, type LearnLanguage } from "../lib/language";

const Clock = createContext({ elapsed: 0, required: 0, ready: false });
const format = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export function ActiveSessionTime({ language }: { language: LearnLanguage }) {
  const { elapsed, required, ready } = useContext(Clock);
  const t = translator(language);
  const id = useId();
  if (!required) return null;
  const Icon = ready ? CircleCheck : Timer;
  return (
    <span className="group relative inline-flex items-center">
      <span
        tabIndex={0}
        aria-label={t("Active study time")}
        aria-describedby={id}
        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-learn-border px-2 text-sm tabular-nums"
      >
        <Icon
          aria-hidden="true"
          className={`size-4 ${ready ? "text-learn-accent" : ""}`}
        />
        {format(elapsed)} / {format(required)}
      </span>
      <span
        id={id}
        role="tooltip"
        className="pointer-events-none absolute right-0 top-full z-10 mt-1 hidden w-52 max-w-[65vw] rounded-lg border border-learn-border bg-learn-raised p-2 text-xs shadow-lg group-focus-within:block group-hover:block"
      >
        {t(
          "Counts while this session is in focus. Reach half the estimated time to continue. Leaving early resets the timer.",
        )}
      </span>
    </span>
  );
}

const gatedMessage = {
  check: "Answer the quick self-check correctly to continue.",
  timer:
    "Keep this session open and in focus until the required time is reached.",
  assessment: "Pass this assessment to continue.",
  coding: "Pass the coding check to continue.",
  media: "Complete the media playback to continue.",
};

export function SessionAdvance({
  children,
  back,
  href,
  courseHref,
  sessionId,
  language,
  mode,
  required,
  qualified,
  completed,
  optional = false,
  selfPaced = false,
  playbackAlternative = false,
}: {
  children: ReactNode;
  back: ReactNode;
  href?: string;
  courseHref: string;
  sessionId: string;
  language: LearnLanguage;
  mode: ReturnType<typeof nextRequirement>;
  required: number;
  qualified: boolean;
  completed: boolean;
  optional?: boolean;
  selfPaced?: boolean;
  playbackAlternative?: boolean;
}) {
  const t = translator(language);
  const router = useRouter();
  const running = !selfPaced && mode === "timer" && !qualified && !completed;
  const [elapsed, setElapsed] = useState(0);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const messageId = useId();

  useEffect(() => {
    if (!running) return;
    let live = true;
    let pageActive = true;
    let request = false;
    let tried = -Infinity;
    let accumulated = 0;
    let since: number | null = null;
    let saved = false;
    let ticket: string | undefined;
    let visit = 0;

    function tick() {
      if (!live || !pageActive || saved) return;
      const now = performance.now();
      const foreground =
        document.visibilityState === "visible" && document.hasFocus();
      if (since !== null) accumulated += now - since;
      since = foreground && ticket ? now : null;
      const seconds = Math.min(required, Math.floor(accumulated / 1000));
      setElapsed(seconds);
      if (request || now - tried < 2000) return;
      const command =
        ticket && seconds >= required
          ? { action: "reading-ready" as const, ticket, seconds }
          : !ticket && foreground
            ? { action: "reading-open" as const }
            : null;
      if (!command) return;
      const requestVisit = visit;
      request = true;
      tried = now;
      void saveProgress(sessionId, command, command.action === "reading-ready")
        .then((response) => {
          if (!live || requestVisit !== visit) return;
          if (response.readingTicket) {
            ticket = response.readingTicket;
            tick();
            if (response.started) router.refresh();
          } else {
            saved = true;
            setReady(true);
            setMessage("");
          }
        })
        .catch(() => {})
        .finally(() => {
          if (requestVisit === visit) request = false;
        });
    }
    function leave() {
      tick();
      pageActive = false;
      since = null;
    }
    function restore(event: PageTransitionEvent) {
      if (!event.persisted) return;
      pageActive = true;
      if (!saved && accumulated < required * 1000) {
        visit++;
        request = false;
        tried = -Infinity;
        ticket = undefined;
        accumulated = 0;
        setElapsed(0);
        setMessage("");
      }
      tick();
    }
    const interval = window.setInterval(tick, 250);
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("focus", tick);
    window.addEventListener("blur", tick);
    window.addEventListener("pagehide", leave);
    window.addEventListener("pageshow", restore);
    tick();
    return () => {
      live = false;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("focus", tick);
      window.removeEventListener("blur", tick);
      window.removeEventListener("pagehide", leave);
      window.removeEventListener("pageshow", restore);
    };
  }, [required, router, running, sessionId]);

  const canAdvance = completed || (mode === "timer" && (ready || qualified));
  async function advance() {
    if (!canAdvance) {
      setMessage(
        playbackAlternative && mode === "check"
          ? "Finish the playback or answer the quick self-check correctly to continue."
          : gatedMessage[mode],
      );
      return;
    }
    if (!completed && mode === "timer") {
      setPending(true);
      try {
        await saveProgress(sessionId, { action: "reading-next" });
      } catch {
        setMessage("Could not save session progress. Try again.");
        setPending(false);
        return;
      }
    }
    router.push(href ?? courseHref);
  }

  return (
    <Clock.Provider
      value={{
        elapsed: canAdvance ? required : elapsed,
        required: !selfPaced && mode === "timer" && !completed ? required : 0,
        ready: canAdvance,
      }}
    >
      <div className="space-y-5">{children}</div>
      <footer className="border-t border-learn-border pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {back}
          {!selfPaced && optional && href && !completed && (
            <Link
              href={href}
              className="learn-action ml-auto text-[14px] font-semibold text-learn-muted hover:text-learn-accent"
            >
              {t("Skip optional session")}
            </Link>
          )}
          {!selfPaced && (href || !completed) && (
            <button
              type="button"
              disabled={pending}
              aria-disabled={!canAdvance || pending}
              aria-describedby={message ? messageId : undefined}
              onClick={() => void advance()}
              className={`learn-action learn-primary inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-[14px] font-semibold ${canAdvance ? "" : "opacity-70"}`}
            >
              {t(
                pending
                  ? "Saving..."
                  : href
                    ? "Next session"
                    : "Finish session",
              )}
              <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
        {message && !canAdvance && (
          <p
            id={messageId}
            role="status"
            className="mt-2 text-right text-sm text-learn-muted"
          >
            {t(message)}
          </p>
        )}
        {message && canAdvance && (
          <p
            id={messageId}
            role="alert"
            className="mt-2 text-right text-sm text-learn-muted"
          >
            {t(message)}
          </p>
        )}
      </footer>
    </Clock.Provider>
  );
}
