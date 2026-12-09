"use client";

import { useLearnTranslator } from "@/sites/learn/components/LearnLanguageToggle";
import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import Editor, { type OnMount } from "@monaco-editor/react";
import { useLearnTheme } from "./LearnThemeToggle";
import { useRouter } from "next/navigation";
import {
  Ban,
  CircleAlert,
  CircleCheck,
  CircleX,
  ListChecks,
  Play,
  Square,
} from "lucide-react";
import { maxTestOutput } from "../lib/completionRules";
import { saveProgress } from "../lib/progressClient";

const clipboardNotice =
  "Copying, cutting, and pasting are disabled in the code editor.";
const dropNotice = "Dropping text into the code editor is disabled.";

const protectSelection: OnMount = (editor) => {
  const listener = editor.onDidChangeCursorSelection(({ selection }) => {
    if (!selection.isEmpty()) editor.setPosition(selection.getPosition());
  });
  editor.onDidDispose(() => listener.dispose());
};

type ConsoleResult = { kind: "passed" | "failed" | "error"; text: string };
const resultIcons = {
  passed: CircleCheck,
  failed: CircleX,
  error: CircleAlert,
};

export function CodingExercise({
  sessionId,
  initialCode = "",
  language = "python",
  testInputs,
  pythonPractice,
  quickCheck = false,
  exploration = false,
}: {
  sessionId: string;
  initialCode?: string;
  language?: "python" | "r";
  testInputs: string[];
  pythonPractice?: { packages: readonly ("numpy" | "pandas")[] };
  quickCheck?: boolean;
  exploration?: boolean;
}) {
  const t = useLearnTranslator();
  const router = useRouter();
  const theme = useLearnTheme();
  const [code, setCode] = useState(initialCode);
  const [input, setInput] = useState(() =>
    pythonPractice ? (testInputs[0] ?? "") : "",
  );
  const [output, setOutput] = useState("");
  const [plots, setPlots] = useState<Blob[]>([]);
  const [result, setResult] = useState<ConsoleResult | null>(null);
  const [message, setMessage] = useState("");
  const [running, setRunning] = useState(false);
  const [editorNotice, setEditorNotice] = useState("");
  const noticeTimer = useRef<number | undefined>(undefined);
  const worker = useRef<Worker | null>(null);
  const execution = useRef<AbortController | null>(null);
  const ResultIcon = result && resultIcons[result.kind];

  useEffect(
    () => () => {
      worker.current?.terminate();
      execution.current?.abort();
      window.clearTimeout(noticeTimer.current);
    },
    [],
  );

  function blockClipboard(event: SyntheticEvent, notice = clipboardNotice) {
    event.preventDefault();
    event.stopPropagation();
    setEditorNotice(notice);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setEditorNotice(""), 4500);
  }

  async function run(check: boolean) {
    if (execution.current || !code.trim() || (check && !testInputs.length))
      return;
    const controller = new AbortController();
    execution.current = controller;
    setRunning(true);
    setOutput("");
    setPlots([]);
    setMessage(check ? "Running tests..." : "Running code...");
    setResult(null);
    const timer = window.setTimeout(
      () =>
        controller.abort(
          "Execution timed out. Check for an infinite loop or try again.",
        ),
      75_000,
    );
    try {
      const runner =
        worker.current ??
        new Worker("/learn-runtime/runner.js", { type: "module" });
      worker.current = runner;
      const outputs: (string | null)[] = [];
      const runInput = language === "r" ? (testInputs[0] ?? "") : input;
      for (const stdin of check ? testInputs : [runInput]) {
        const { text, hasError, images } = await new Promise<{
          text: string;
          hasError: boolean;
          images?: Blob[];
        }>((resolve, reject) => {
          controller.signal.throwIfAborted();
          const abort = () => reject(controller.signal.reason);
          controller.signal.addEventListener("abort", abort, { once: true });
          runner.onmessage = (event) => {
            controller.signal.removeEventListener("abort", abort);
            resolve(event.data);
          };
          runner.onerror = () => {
            controller.signal.removeEventListener("abort", abort);
            reject("The code runner could not start. Try again.");
          };
          runner.postMessage({
            language,
            code,
            input: stdin,
            pythonPackages: pythonPractice?.packages,
            showPlots: language === "r",
          });
        });
        setOutput(text);
        setPlots(images ?? []);
        setMessage(text ? "" : "The program completed without output.");
        if (hasError) setResult({ kind: "error", text: "Execution error" });
        outputs.push(hasError || text.length > maxTestOutput ? null : text);
        if (check && hasError) return;
      }
      if (check) {
        window.clearTimeout(timer);
        const response = await saveProgress(sessionId, {
          action: "coding",
          outputs,
        });
        setResult(
          response.passed
            ? {
                kind: "passed",
                text: quickCheck
                  ? "Correct. Nicely done! Your progress has been saved."
                  : "All tests passed",
              }
            : {
                kind: "failed",
                text: "Some tests did not pass. Check your solution and try again.",
              },
        );
        if (response.completedNow) router.refresh();
      }
    } catch (error) {
      runnerReset();
      const text =
        typeof error === "string"
          ? error
          : error instanceof Error && error.name !== "AbortError"
            ? error.message
            : "This browser could not start the code runner.";
      setMessage(text);
      if (text !== "Execution stopped.") setResult({ kind: "error", text });
    } finally {
      execution.current = null;
      window.clearTimeout(timer);
      setRunning(false);
    }
  }

  function runnerReset() {
    worker.current?.terminate();
    worker.current = null;
  }

  return (
    <section className="min-w-0 overflow-hidden rounded-lg border border-learn-border bg-learn-panel">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-learn-border px-4 py-3">
        <h2 className="text-[16px] font-semibold">
          {t(
            quickCheck
              ? "Quick coding check"
              : language === "r"
                ? "R editor"
                : "Python editor",
          )}
        </h2>
        {running ? (
          <button
            type="button"
            onClick={() => execution.current?.abort("Execution stopped.")}
            className="learn-action inline-flex min-h-9 items-center gap-2 rounded-lg border border-learn-border px-3 text-[14px] hover:bg-learn-hover"
          >
            <Square aria-hidden="true" className="size-4" /> {t("Stop") + " "}
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!code.trim()}
              onClick={() => void run(false)}
              className="learn-action inline-flex min-h-9 items-center gap-2 rounded-lg border border-learn-border px-3 text-[14px] hover:bg-learn-hover disabled:opacity-60"
            >
              <Play aria-hidden="true" className="size-4" /> {t("Run code")}
            </button>
            {!!testInputs.length && (
              <button
                type="button"
                disabled={!code.trim()}
                onClick={() => void run(true)}
                className="learn-action learn-primary inline-flex min-h-9 items-center gap-2 rounded-lg px-3 text-[14px] font-semibold disabled:opacity-60"
              >
                <ListChecks aria-hidden="true" className="size-4" />{" "}
                {t("Check solution")}
              </button>
            )}
          </div>
        )}
      </div>
      <div
        className="relative isolate"
        onCopyCapture={blockClipboard}
        onCutCapture={blockClipboard}
        onPasteCapture={blockClipboard}
        onDropCapture={(event) => blockClipboard(event, dropNotice)}
        onContextMenuCapture={blockClipboard}
        onKeyDownCapture={(event) => {
          if (
            ((event.metaKey || event.ctrlKey) &&
              ["c", "x", "v", "insert"].includes(event.key.toLowerCase())) ||
            (event.shiftKey && ["Insert", "Delete"].includes(event.key))
          )
            blockClipboard(event);
        }}
      >
        <Editor
          height={exploration ? "14rem" : "22rem"}
          language={language}
          theme={theme === "light" ? "vs" : "vs-dark"}
          value={code}
          onChange={(value) => setCode(value ?? "")}
          onMount={protectSelection}
          options={{
            ariaLabel: `${language} code editor`,
            contextmenu: false,
            dragAndDrop: false,
            minimap: { enabled: false },
            fontSize: 15,
            padding: { top: 12, bottom: exploration ? 12 : 60 },
            scrollBeyondLastLine: false,
            wordWrap: "on",
          }}
        />
        <div
          role="status"
          className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex justify-center"
        >
          {editorNotice && (
            <p className="learn-warning flex max-w-full items-start gap-2 rounded-md border px-3 py-2 text-[14px] font-medium">
              <Ban className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0 break-words">{t(editorNotice)}</span>
            </p>
          )}
        </div>
      </div>
      {language === "python" && (
        <details className="border-t border-learn-border px-4 py-3">
          <summary className="text-[14px] font-medium">
            {t("Program input")}
          </summary>
          <textarea
            className="learn-input mt-2 w-full rounded-lg p-3 text-[14px]"
            rows={2}
            aria-label={t("Program input, one value per line")}
            placeholder={t("One input value per line")}
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
        </details>
      )}
      <div
        data-result={result?.kind}
        className="learn-console border-t border-s-[3px] px-4 py-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[14px] font-semibold">{t("Console output")}</h3>
          <span
            role="status"
            className="learn-console-result inline-flex min-w-0 items-start gap-1.5 text-[14px] font-medium"
          >
            {ResultIcon && (
              <ResultIcon
                className="mt-0.5 size-4 shrink-0"
                aria-hidden="true"
              />
            )}
            {result && (
              <span className="min-w-0 break-words">{t(result.text)}</span>
            )}
          </span>
        </div>
        <pre className="mt-2 max-h-52 overflow-auto whitespace-pre-wrap break-words text-[14px] leading-6 text-learn-text">
          {output ||
            (result?.text === message
              ? null
              : t(message || "Run your code to see its output."))}
        </pre>
        {!exploration && !testInputs.length && (
          <p className="mt-2 text-[14px] text-learn-muted">
            {t("Completion tests are not available yet.")}
          </p>
        )}
      </div>
      {!!plots.length && (
        <div className="space-y-3 border-t border-learn-border p-4">
          <h3 className="text-sm font-semibold">{t("Plots")}</h3>
          {plots.map((plot, index) => (
            <CodingPlot
              key={index}
              plot={plot}
              label={`${t("Plot")} ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function CodingPlot({ plot, label }: { plot: Blob; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let active = true;
    void createImageBitmap(plot).then(
      (bitmap) => {
        if (active) {
          element.width = bitmap.width;
          element.height = bitmap.height;
          element.getContext("2d")?.drawImage(bitmap, 0, 0);
        }
        bitmap.close();
      },
      (error) => {
        if (active) console.error("Could not render the R plot.", error);
      },
    );
    return () => {
      active = false;
    };
  }, [plot]);
  return (
    <canvas
      ref={canvas}
      role="img"
      aria-label={label}
      className="block aspect-[18/11] w-full max-w-[720px] rounded-md border border-learn-border bg-white"
    />
  );
}
