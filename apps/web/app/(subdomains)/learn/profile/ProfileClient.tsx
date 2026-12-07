"use client";

import {
  useLearnLanguage,
  useLearnTranslator,
} from "@/sites/learn/components/LearnLanguageToggle";
import { useLearnTheme } from "@/sites/learn/components/LearnThemeToggle";
import type { LearnDisplayPreferences } from "@/sites/learn/lib/displayPreferences";
import {
  BadgeCheck,
  GraduationCap,
  Languages,
  Moon,
  Save,
  SlidersHorizontal,
  Sun,
  UserRound,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useActionState, useState, type ReactNode } from "react";
import {
  applyForLecturer,
  updateDisplayPreferences,
  updateProfile,
} from "./actions";

type Profile = {
  name: string | null;
  email: string;
  emailVerified: boolean;
  affiliation: string;
  roles: string[];
};

type Feedback = { type: "success" | "error"; text: string };

const roleNames: Readonly<Record<string, string>> = {
  USER: "Member",
  ADMIN: "Administrator",
  MODERATOR: "Moderator",
  LECTURER: "Instructor",
  STUDENT: "Student",
  RESEARCHER: "Researcher",
  ASSISTANT: "Assistant",
  CHIEF_ASSISTANT: "Chief assistant",
};

const inputClass =
  "learn-input block min-h-11 w-full rounded-lg px-3 py-2.5 text-[16px] sm:text-[14px]";
const buttonClass =
  "learn-action learn-primary inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-[14px] font-semibold disabled:opacity-50";

function FormFeedback({ feedback }: { feedback: Feedback | null }) {
  const t = useLearnTranslator();
  return (
    <span
      role={feedback?.type === "error" ? "alert" : "status"}
      className={`min-w-0 text-[13px] leading-5 ${feedback?.type === "error" ? "text-[var(--learn-error)]" : "text-[var(--learn-success)]"}`}
    >
      {feedback && t(feedback.text)}
    </span>
  );
}

function PreferenceOption({
  name,
  value,
  checked,
  onChange,
  children,
}: {
  name: "language" | "theme";
  value: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
}) {
  return (
    <label className="relative min-w-0 cursor-pointer">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span className="learn-action flex min-h-10 items-center justify-center gap-2 rounded-md border border-transparent px-2 py-1.5 text-center text-[14px] text-learn-muted hover:text-learn-text peer-checked:border-learn-border peer-checked:bg-learn-panel peer-checked:font-semibold peer-checked:text-learn-accent peer-focus-visible:ring-2 peer-focus-visible:ring-learn-accent peer-disabled:opacity-60">
        {children}
      </span>
    </label>
  );
}

export default function ProfilePage({
  user,
  preferences,
}: {
  user: Profile;
  preferences: LearnDisplayPreferences;
}) {
  const t = useLearnTranslator();
  const router = useRouter();
  const activeLanguage = useLearnLanguage();
  const activeTheme = useLearnTheme();
  const [name, setName] = useState(user.name ?? "");
  const [affiliation, setAffiliation] = useState(user.affiliation);
  const [draft, setDraft] = useState(preferences);
  const [saved, setSaved] = useState(preferences);

  const [profileFeedback, saveProfile, savingProfile] = useActionState(
    async (_previous: Feedback | null, form: FormData): Promise<Feedback> => {
      const result = await updateProfile(form);
      if (result.error) return { type: "error", text: result.error };
      router.refresh();
      return { type: "success", text: "Profile saved." };
    },
    null,
  );
  const [displayFeedback, saveDisplay, savingDisplay] = useActionState(
    async (_previous: Feedback | null, form: FormData): Promise<Feedback> => {
      const result = await updateDisplayPreferences(form);
      if (!result.preferences) return { type: "error", text: result.error };
      setSaved(result.preferences);
      router.refresh();
      return { type: "success", text: "Display defaults saved." };
    },
    null,
  );
  const [lecturerFeedback, submitLecturer, applying] = useActionState(
    async (_previous: Feedback | null): Promise<Feedback> => {
      const result = await applyForLecturer();
      if (!result.message)
        return { type: "error", text: "Please sign in again." };
      return { type: "success", text: result.message };
    },
    null,
  );

  const savedChanged =
    draft.language !== saved.language || draft.theme !== saved.theme;
  const appearanceChanged =
    draft.language !== activeLanguage || draft.theme !== activeTheme;
  const displayName = user.name || t("Learning Hub member");
  const initials = (
    user.name
      ?.trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => Array.from(part)[0])
      .join("") ||
    Array.from(user.email)[0] ||
    "U"
  ).toUpperCase();
  const student =
    user.roles.includes("STUDENT") &&
    !user.roles.includes("LECTURER") &&
    !user.roles.includes("ADMIN");

  return (
    <div className="mx-auto w-full max-w-[1040px] space-y-7 pb-10 pt-4 sm:pt-7">
      <header className="space-y-5 border-b border-learn-border pb-6">
        <h1 className="text-[30px] font-semibold leading-tight text-learn-text">
          {t("My profile")}
        </h1>
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              className="grid size-14 shrink-0 place-items-center rounded-lg border border-learn-border bg-learn-hover text-[19px] font-semibold text-learn-accent sm:size-16"
            >
              {initials}
            </span>
            <div className="min-w-0">
              <p className="break-words text-[19px] font-semibold text-learn-text">
                {displayName}
              </p>
              <p className="break-all text-[14px] text-learn-muted">
                {user.email}
              </p>
            </div>
          </div>
          <ul
            aria-label={t("Account roles")}
            className="flex flex-wrap gap-1.5"
          >
            {user.roles.map((role) => (
              <li
                key={role}
                className="rounded-md border border-learn-border bg-learn-raised px-2.5 py-1 text-[12px] font-medium text-learn-muted"
              >
                {t(roleNames[role] ?? role)}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="grid min-w-0 gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-10">
        <section aria-labelledby="profile-details-title" className="min-w-0">
          <h2
            id="profile-details-title"
            className="mb-5 flex items-center gap-2 text-[18px] font-semibold"
          >
            <UserRound
              aria-hidden="true"
              className="size-5 shrink-0 text-learn-accent"
            />
            {t("Account Details")}
          </h2>
          <form action={saveProfile} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="learn-profile-name"
                className="block text-[14px] font-medium"
              >
                {t("Display Name")}
              </label>
              <input
                id="learn-profile-name"
                type="text"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                maxLength={120}
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="learn-profile-affiliation"
                className="block text-[14px] font-medium"
              >
                {t("Affiliation")}
              </label>
              <input
                id="learn-profile-affiliation"
                name="affiliation"
                autoComplete="organization"
                value={affiliation}
                onChange={(event) => setAffiliation(event.target.value)}
                required
                maxLength={180}
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                <label
                  htmlFor="learn-profile-email"
                  className="text-[14px] font-medium"
                >
                  {t("Email Address")}
                </label>
                {user.emailVerified && (
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--learn-success)]">
                    <BadgeCheck aria-hidden="true" className="size-4" />
                    {t("Verified")}
                  </span>
                )}
              </div>
              <input
                id="learn-profile-email"
                type="email"
                readOnly
                value={user.email}
                className="block min-h-11 w-full rounded-lg border border-learn-border bg-learn-raised px-3 py-2.5 text-[16px] text-learn-muted sm:text-[14px]"
              />
            </div>
            <div className="flex min-h-10 flex-wrap items-center gap-x-3 gap-y-2 pt-1">
              <button
                type="submit"
                disabled={
                  savingProfile ||
                  (name === (user.name ?? "") &&
                    affiliation === user.affiliation)
                }
                className={buttonClass}
              >
                <Save aria-hidden="true" className="size-4 shrink-0" />
                {savingProfile ? t("Saving...") : t("Save Changes")}
              </button>
              <FormFeedback feedback={profileFeedback} />
            </div>
          </form>
        </section>

        <section
          aria-labelledby="profile-display-title"
          className="min-w-0 border-t border-learn-border pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0"
        >
          <h2
            id="profile-display-title"
            className="flex items-center gap-2 text-[18px] font-semibold"
          >
            <SlidersHorizontal
              aria-hidden="true"
              className="size-5 shrink-0 text-learn-accent"
            />
            {t("Display preferences")}
          </h2>
          <p className="mb-5 mt-1 text-[13px] text-learn-muted">
            {t("Defaults at sign-in")}
          </p>
          <form action={saveDisplay} className="space-y-4">
            <fieldset disabled={savingDisplay}>
              <legend className="mb-1.5 flex items-center gap-2 text-[14px] font-medium">
                <Languages
                  aria-hidden="true"
                  className="size-4 text-learn-muted"
                />
                {t("Language")}
              </legend>
              <div className="grid grid-cols-2 gap-1 rounded-lg border border-learn-border bg-learn-raised p-1">
                <PreferenceOption
                  name="language"
                  value="en"
                  checked={draft.language === "en"}
                  onChange={() =>
                    setDraft((current) => ({ ...current, language: "en" }))
                  }
                >
                  <span lang="en">English</span>
                </PreferenceOption>
                <PreferenceOption
                  name="language"
                  value="vi"
                  checked={draft.language === "vi"}
                  onChange={() =>
                    setDraft((current) => ({ ...current, language: "vi" }))
                  }
                >
                  <span lang="vi">Tiếng Việt</span>
                </PreferenceOption>
              </div>
            </fieldset>
            <fieldset disabled={savingDisplay}>
              <legend className="mb-1.5 text-[14px] font-medium">
                {t("Theme")}
              </legend>
              <div className="grid grid-cols-2 gap-1 rounded-lg border border-learn-border bg-learn-raised p-1">
                <PreferenceOption
                  name="theme"
                  value="light"
                  checked={draft.theme === "light"}
                  onChange={() =>
                    setDraft((current) => ({ ...current, theme: "light" }))
                  }
                >
                  <Sun aria-hidden="true" className="size-4 shrink-0" />
                  {t("Light")}
                </PreferenceOption>
                <PreferenceOption
                  name="theme"
                  value="dark"
                  checked={draft.theme === "dark"}
                  onChange={() =>
                    setDraft((current) => ({ ...current, theme: "dark" }))
                  }
                >
                  <Moon aria-hidden="true" className="size-4 shrink-0" />
                  {t("Dark")}
                </PreferenceOption>
              </div>
            </fieldset>
            <div className="flex min-h-10 flex-wrap items-center gap-x-3 gap-y-2 pt-1">
              <button
                type="submit"
                disabled={
                  savingDisplay || (!savedChanged && !appearanceChanged)
                }
                className={buttonClass}
              >
                <Save aria-hidden="true" className="size-4 shrink-0" />
                {savingDisplay ? t("Saving...") : t("Save defaults")}
              </button>
              <FormFeedback feedback={displayFeedback} />
            </div>
          </form>
        </section>
      </div>

      {student && (
        <section className="flex flex-wrap items-center justify-between gap-4 border-t border-learn-border pt-6">
          <h2 className="flex items-center gap-2 text-[17px] font-semibold">
            <GraduationCap
              aria-hidden="true"
              className="size-5 shrink-0 text-learn-accent"
            />
            {t("Become an Instructor")}
          </h2>
          <form
            action={submitLecturer}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              type="submit"
              disabled={applying}
              className="learn-action min-h-10 rounded-lg border border-learn-border px-3 py-2 text-[14px] font-medium hover:bg-learn-hover disabled:opacity-50"
            >
              {t(applying ? "Submitting..." : "Apply for Lecturer Status")}
            </button>
            <FormFeedback feedback={lecturerFeedback} />
          </form>
        </section>
      )}
    </div>
  );
}
