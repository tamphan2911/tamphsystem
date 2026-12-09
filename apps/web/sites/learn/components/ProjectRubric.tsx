import {
  projectSlotsFor,
  projectRubricFor,
  readProjectScores,
} from "../lib/projectRules";
import { translator, type LearnLanguage } from "../lib/language";
import { Download } from "lucide-react";

export function ProjectRubric({
  sessionId,
  language,
  scores,
}: {
  sessionId: string;
  language: LearnLanguage;
  scores?: unknown;
}) {
  const t = translator(language);
  const parsed = readProjectScores(scores);
  return (
    <dl className="divide-y divide-learn-border border-y border-learn-border">
      {projectRubricFor(sessionId).map(({ key, label, detail }) => (
        <div
          key={key}
          className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 py-3"
        >
          <dt className="min-w-0 font-medium">{t(label)}</dt>
          <dd className="tabular-nums text-learn-accent">
            {parsed ? `${parsed[key]} / 2` : "2"}
          </dd>
          <dd className="col-span-full text-sm text-learn-muted">
            {t(detail)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ProjectDownloads({
  language,
  sessionId,
  files,
}: {
  language: LearnLanguage;
  sessionId: string;
  files: { id: string; kind: string; filename: string }[];
}) {
  const t = translator(language);
  return (
    <ul className="space-y-2 text-sm">
      {projectSlotsFor(sessionId).flatMap((slot) => {
        const file = files.find((item) => item.kind === slot.kind);
        return file
          ? [
              <li key={file.id}>
                <a
                  href={`/api/learn/projects/${encodeURIComponent(sessionId)}/files/${encodeURIComponent(file.id)}`}
                  className="learn-action inline-flex max-w-full items-start gap-2 rounded px-1 text-learn-accent hover:underline"
                >
                  <Download
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0"
                  />
                  <span className="min-w-0 break-words">
                    {t(slot.label)}: {file.filename}
                  </span>
                </a>
              </li>,
            ]
          : [];
      })}
    </ul>
  );
}
