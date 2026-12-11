"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";
import { projectSlotsFor, projectUploadErrorFor } from "../lib/projectRules";
import { translator, type LearnLanguage } from "../lib/language";

export function ProjectUpload({
  sessionId,
  revision,
  language,
}: {
  sessionId: string;
  revision: boolean;
  language: LearnLanguage;
}) {
  const t = translator(language);
  const projectFileSlots = projectSlotsFor(sessionId);
  const projectUploadError = projectUploadErrorFor(sessionId);
  const router = useRouter();
  const busy = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const unavailable = "Could not submit the project. Try again.";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = new FormData(event.currentTarget);
    if (
      projectFileSlots.some(({ kind, maxMB }) => {
        const file = form.get(kind);
        return (
          !(file instanceof File) ||
          !file.size ||
          file.size > maxMB * 1024 * 1024
        );
      })
    ) {
      setError(projectUploadError);
      return;
    }
    busy.current = true;
    setPending(true);
    setError("");
    try {
      const response = await fetch(
        `/api/learn/projects/${encodeURIComponent(sessionId)}`,
        { method: "POST", body: form },
      );
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        setError(
          response.status === 413
            ? projectUploadError
            : (result?.error ?? unavailable),
        );
        if (response.status === 409) router.refresh();
        return;
      }
      setSent(true);
      router.refresh();
    } catch {
      setError(unavailable);
    } finally {
      busy.current = false;
      setPending(false);
    }
  }
  if (sent) return <p role="status">{t("Project submitted.")}</p>;
  return (
    <form onSubmit={submit} className="space-y-3">
      <fieldset className="grid gap-3 sm:grid-cols-2" disabled={pending}>
        {projectFileSlots.map(({ kind, label, extension, maxMB }) => (
          <label key={kind} className="block min-w-0 text-sm font-medium">
            {t(label)}{" "}
            <span className="font-normal text-learn-muted">
              (.{extension}, {maxMB} MB)
            </span>
            <input
              name={kind}
              type="file"
              accept={`.${extension}`}
              required
              className="learn-input mt-1 block w-full min-w-0 rounded-md px-2 py-2 text-sm file:mr-2 file:rounded file:border-0 file:bg-learn-hover file:px-2 file:py-1 file:text-learn-text"
            />
          </label>
        ))}
      </fieldset>
      {error && (
        <p
          role="alert"
          className="learn-error rounded-md border px-3 py-2 text-sm"
        >
          {t(error)}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="learn-action learn-primary inline-flex min-h-10 items-center gap-2 rounded-md px-4 text-sm font-semibold disabled:opacity-50"
      >
        <Upload aria-hidden="true" className="size-4" />
        {t(
          pending
            ? "Uploading..."
            : revision
              ? "Submit revision"
              : "Submit project",
        )}
      </button>
    </form>
  );
}
