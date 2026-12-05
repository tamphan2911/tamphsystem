"use client";

import { useActionState } from "react";
import { KeyRound } from "lucide-react";
import { enrollInCourse } from "../../../app/(subdomains)/learn/actions";
import { useLearnTranslator } from "./LearnLanguageToggle";

export function EnrollmentCodeForm({
  courseId,
  buttonClass,
}: {
  courseId: string;
  buttonClass: string;
}) {
  const t = useLearnTranslator();
  const [state, submit, pending] = useActionState(
    enrollInCourse.bind(null, courseId),
    {},
  );
  return (
    <form action={submit} className="space-y-2">
      <label className="block text-[14px] font-medium">
        {t("Enrollment code")}
        <input
          name="code"
          required
          maxLength={40}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="XXXX-XXXX-XXXX-XXXX"
          className="learn-input mt-1 block min-h-11 w-full rounded-lg px-3 font-mono text-[15px] uppercase"
          aria-invalid={!!state.error}
        />
      </label>
      {state.error && (
        <p
          role="alert"
          className="learn-error rounded-md border px-3 py-2 text-[13px]"
        >
          {t(state.error)}
        </p>
      )}
      <button type="submit" className={buttonClass} disabled={pending}>
        <KeyRound aria-hidden="true" className="size-4" />
        {t(pending ? "Enrolling..." : "Enroll in course")}
      </button>
    </form>
  );
}
