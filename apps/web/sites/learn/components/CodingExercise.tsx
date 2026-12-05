"use client";

import { useLearnTranslator } from "@/sites/learn/components/LearnLanguageToggle";
import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import Editor from "@monaco-editor/react";
import { useTheme } from "next-themes";
import { Play, Square } from "lucide-react";

const blockClipboard = (event: SyntheticEvent) => {
  event.preventDefault();
  event.stopPropagation();
};

export function CodingExercise({
  initialCode = "",
  language = "python",
  expectedOutput = "",
}: {
  initialCode?: string;
  language?: "python" | "r";
  expectedOutput?: string;
}) {
  const t = useLearnTranslator();
  const { resolvedTheme } = useTheme();
  const [code, setCode] = useState(initialCode);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [result, setResult] = useState<"match" | "different" | "error" | null>(
    null,
  );
  const [running, setRunning] = useState(false);
  const worker = useRef<Worker | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      worker.current?.terminate();
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  function stop(message: string) {
    worker.current?.terminate();
    worker.current = null;
    if (timer.current !== null) window.clearTimeout(timer.current);
    setRunning(false);
    setOutput(message);
    setResult(null);
  }

  function run() {
    if (running || !code.trim()) return;
    setRunning(true);
    setOutput("Running code...");
    setResult(null);
    try {
      const runner =
        worker.current ??
        new Worker("/learn-runtime/runner.js", { type: "module" });
      worker.current = runner;
      runner.onmessage = (
        event: MessageEvent<{ text: string; hasError: boolean }>,
      ) => {
        if (timer.current !== null) window.clearTimeout(timer.current);
        setOutput(event.data.text || "The program completed without output.");
        setRunning(false);
        setResult(
          event.data.hasError
            ? "error"
            : expectedOutput
              ? event.data.text.trim() === expectedOutput.trim()
                ? "match"
                : "different"
              : null,
        );
      };
      runner.onerror = () =>
        stop("The code runner could not start. Try again.");
      timer.current = window.setTimeout(
        () =>
          stop("Execution timed out. Check for an infinite loop or try again."),
        75_000,
      );
      runner.postMessage({ language, code, input });
    } catch {
      stop("This browser could not start the code runner.");
    }
  }

  return (
    <section className="min-w-0 overflow-hidden rounded-lg border border-learn-border bg-learn-panel">
      <div className="flex items-center justify-between gap-2 border-b border-learn-border px-4 py-3">
        <h2 className="text-[16px] font-semibold">
          {t(language === "r" ? "R editor" : "Python editor")}
        </h2>
        {running ? (
          <button
            type="button"
            onClick={() => stop("Execution stopped.")}
            className="learn-action inline-flex min-h-9 items-center gap-2 rounded-lg border border-learn-border px-3 text-[14px] hover:bg-learn-hover"
          >
            <Square aria-hidden="true" className="size-4" /> {t("Stop") + " "}
          </button>
        ) : (
          <button
            type="button"
            disabled={!code.trim()}
            onClick={run}
            className="learn-action learn-primary inline-flex min-h-9 items-center gap-2 rounded-lg px-3 text-[14px] font-semibold disabled:opacity-60"
          >
            <Play aria-hidden="true" className="size-4" /> {t("Run code") + " "}
          </button>
        )}
      </div>
      <div
        onCopyCapture={blockClipboard}
        onCutCapture={blockClipboard}
        onPasteCapture={blockClipboard}
        onDropCapture={blockClipboard}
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
          height="22rem"
          language={language}
          theme={resolvedTheme === "light" ? "vs" : "vs-dark"}
          value={code}
          onChange={(value) => setCode(value ?? "")}
          options={{
            ariaLabel: `${language} code editor`,
            contextmenu: false,
            dragAndDrop: false,
            minimap: { enabled: false },
            fontSize: 15,
            padding: { top: 12 },
            scrollBeyondLastLine: false,
            wordWrap: "on",
          }}
        />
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
      <div className="border-t border-learn-border bg-learn-raised px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[14px] font-semibold">{t("Console output")}</h3>
          <span role="status" className="text-[13px] text-learn-muted">
            {result === "match"
              ? t("Matches expected output")
              : result === "different"
                ? t("Output differs from the expected result")
                : result === "error"
                  ? t("Execution error")
                  : ""}
          </span>
        </div>
        <pre className="mt-2 max-h-52 overflow-auto whitespace-pre-wrap break-words text-[14px] leading-6 text-learn-muted">
          {output || t("Run your code to see its output.")}
        </pre>
      </div>
    </section>
  );
}
