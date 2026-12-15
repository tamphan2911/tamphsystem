import type { LearnProgram } from "@repo/db";
import Link from "next/link";
import { catalogHref, programOrder, programs } from "../lib/courseCatalog";
import { translator, type LearnLanguage } from "../lib/language";

export function CourseProgramTags({ ids, language, href }: { ids: LearnProgram[]; language: LearnLanguage; href?: (program: LearnProgram) => string }) {
  if (!ids.length) return null;
  return (
    <ul aria-label={translator(language)("Training programs")} className="flex flex-wrap gap-1.5">
      {programOrder.filter((id) => ids.includes(id)).map((id) => (
        <li key={id}>
          <Link href={href?.(id) ?? catalogHref("all", "", undefined, "grid", { program: id })} className="learn-action inline-flex rounded border border-learn-border bg-learn-raised px-2 py-0.5 text-[12px] leading-4 text-learn-muted hover:border-learn-accent hover:text-learn-accent">
            {programs[id][language]}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CourseProgramFields({ ids = [], language }: { ids?: LearnProgram[]; language: LearnLanguage }) {
  return (
    <fieldset className="flex flex-wrap gap-x-4 gap-y-2 rounded-lg border border-learn-border px-3 pb-3">
      <legend className="px-1 text-[13px] font-semibold">{translator(language)("Training programs")}</legend>
      <input type="hidden" name="programs-present" value="1" />
      {programOrder.map((id) => (
        <label key={id} className="flex items-center gap-2 text-[14px]">
          <input type="checkbox" name="program" value={programs[id].slug} defaultChecked={ids.includes(id)} className="accent-learn-accent" />
          {programs[id][language]}
        </label>
      ))}
    </fieldset>
  );
}
