"use client";

import { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { useTheme } from "next-themes";
import { Play, Loader2 } from "lucide-react";

type PythonRuntime = {
  runPython: (code: string) => unknown;
  runPythonAsync: (code: string) => Promise<unknown>;
};

declare global {
  interface Window {
    loadPyodide?: () => Promise<PythonRuntime>;
  }
}

export function CodingExercise({
  initialCode = "",
  language = "python",
}: {
  initialCode?: string;
  language?: string;
  expectedOutput?: string;
}) {
  const { resolvedTheme } = useTheme();
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [pyodide, setPyodide] = useState<PythonRuntime | null>(null);
  const [isLoadingPyodide, setIsLoadingPyodide] = useState(false);

  // Initialize Pyodide on mount if language is python
  useEffect(() => {
    if (language !== "python" || pyodide || isLoadingPyodide) return;

    const initPyodide = async () => {
      setIsLoadingPyodide(true);

      if (!document.getElementById("pyodide-script")) {
        const script = document.createElement("script");
        script.id = "pyodide-script";
        script.src = "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js";
        document.head.appendChild(script);

        script.onload = async () => {
          try {
            if (!window.loadPyodide)
              throw new Error("Python runtime unavailable.");
            const py = await window.loadPyodide();
            setPyodide(py);
          } catch (e) {
            console.error("Failed to load Pyodide", e);
          } finally {
            setIsLoadingPyodide(false);
          }
        };
      }
    };

    initPyodide();
  }, [language, pyodide, isLoadingPyodide]);

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput("Executing...\n");

    if (language === "python") {
      if (!pyodide) {
        setOutput(
          "Error: Python runtime not fully loaded yet. Please wait a moment.",
        );
        setIsRunning(false);
        return;
      }

      try {
        // Redirect Python stdout to our React state
        pyodide.runPython(`
          import sys
          from js import document
          
          class JSLogger:
              def write(self, text):
                  # We use a global JS function we'll define briefly
                  document.getElementById('python-stdout-bridge').value += text
                  document.getElementById('python-stdout-bridge').dispatchEvent(new Event('change'))
                  
          sys.stdout = JSLogger()
          sys.stderr = JSLogger()
        `);

        // Clear bridge
        const bridge = document.getElementById(
          "python-stdout-bridge",
        ) as HTMLInputElement;
        if (bridge) bridge.value = "";

        // Run user code
        await pyodide.runPythonAsync(code);

        // Grab output from bridge
        if (bridge) {
          setOutput(
            bridge.value || "Code executed successfully with no output.\n",
          );
        }
      } catch (err) {
        // Grab error trace
        setOutput(
          `Error:\n${err instanceof Error ? err.message : String(err)}\n`,
        );
      } finally {
        setIsRunning(false);
      }
    } else {
      // Simulate execution for other languages
      setTimeout(() => {
        setOutput("Execution engine for this language is not yet connected.\n");
        setIsRunning(false);
      }, 500);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-16rem)] min-h-[500px] border border-learn-border rounded-xl overflow-hidden shadow-sm">
      {/* Hidden input bridge for stdout */}
      <input type="hidden" id="python-stdout-bridge" />

      {/* Editor Toolbar */}
      <div className="flex items-center justify-between bg-learn-raised px-4 py-2 border-b border-learn-border">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-learn-text uppercase tracking-wider">
            {language}
          </span>
          {isLoadingPyodide && (
            <span className="flex items-center gap-1 text-xs text-learn-muted">
              <Loader2 className="w-3 h-3 animate-spin" /> Loading runtime...
            </span>
          )}
        </div>
        <button
          onClick={handleRunCode}
          disabled={isRunning || isLoadingPyodide}
          className="learn-action learn-primary flex items-center gap-2 disabled:opacity-50 px-4 py-1.5 rounded-md text-sm font-medium transition-colors shadow-sm"
        >
          {isRunning ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Play className="w-4 h-4 fill-current" />
          )}
          {isRunning ? "Running..." : "Run Code"}
        </button>
      </div>

      {/* Editor Area */}
      <div className="relative flex-1 bg-learn-bg">
        <Editor
          height="100%"
          language={language}
          theme={resolvedTheme === "light" ? "vs" : "vs-dark"}
          value={code}
          onChange={(value) => setCode(value || "")}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            padding: { top: 16 },
            scrollBeyondLastLine: false,
            roundedSelection: false,
          }}
        />
      </div>

      {/* Output Console */}
      <div className="h-48 bg-learn-bg border-t border-learn-border flex flex-col">
        <div className="border-b border-learn-border bg-learn-panel px-4 py-1.5">
          <span className="text-xs font-semibold text-learn-muted uppercase tracking-wider">
            Console Output
          </span>
        </div>
        <div className="flex-1 p-4 overflow-y-auto font-mono text-sm text-learn-muted whitespace-pre-wrap">
          {output || (
            <span className="text-learn-muted italic">
              Run your code to see output here...
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
