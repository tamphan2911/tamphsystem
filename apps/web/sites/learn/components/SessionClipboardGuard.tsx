"use client";

import { useEffect, useRef, type ReactNode, type SyntheticEvent } from "react";

function prevent(event: SyntheticEvent) {
  event.preventDefault();
}

export function SessionClipboardGuard({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const surface = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = surface.current;
    if (!element) return;
    const select = (event: Event) => event.preventDefault();
    const beforeInput = (event: InputEvent) => {
      if (/^(insertFrom(?:Paste|Drop|Yank)|deleteByCut)/.test(event.inputType))
        event.preventDefault();
    };
    element.addEventListener("selectstart", select);
    element.addEventListener("beforeinput", beforeInput);
    return () => {
      element.removeEventListener("selectstart", select);
      element.removeEventListener("beforeinput", beforeInput);
    };
  }, []);

  return (
    <div
      ref={surface}
      className={`learn-session-surface ${className}`}
      onCopy={prevent}
      onCut={prevent}
      onPaste={prevent}
      onKeyDownCapture={(event) => {
        if (
          !event.altKey &&
          (event.metaKey || event.ctrlKey) &&
          event.key.toLowerCase() === "a"
        )
          event.preventDefault();
      }}
      onSelect={(event) => {
        const field = event.target;
        if (
          (field instanceof HTMLInputElement ||
            field instanceof HTMLTextAreaElement) &&
          field.selectionStart !== null &&
          field.selectionEnd !== null &&
          field.selectionStart !== field.selectionEnd
        ) {
          const caret =
            field.selectionDirection === "backward"
              ? field.selectionStart
              : field.selectionEnd;
          field.setSelectionRange(caret, caret);
        }
      }}
    >
      {children}
    </div>
  );
}
