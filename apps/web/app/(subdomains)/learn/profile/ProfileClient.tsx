"use client";

import { useLearnTranslator } from "@/sites/learn/components/LearnLanguageToggle";
import { useState } from "react";
import { updateProfile, applyForLecturer } from "./actions";

type Profile = {
  name: string | null;
  email: string | null;
  affiliation: string | null;
  roles: string[];
};

export default function ProfilePage({ user }: { user: Profile }) {
  const t = useLearnTranslator();
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleUpdate = async (formData: FormData) => {
    setIsUpdating(true);
    setMessage(null);
    const result = await updateProfile(formData);

    if (result.error) {
      setMessage({ type: "error", text: result.error });
    } else {
      setMessage({ type: "success", text: "Profile updated successfully!" });
    }
    setIsUpdating(false);
  };

  const handleApply = async () => {
    setMessage(null);
    const result = await applyForLecturer();
    if (result.error) {
      setMessage({ type: "error", text: result.error });
    } else {
      setMessage({
        type: "success",
        text: result.message || "Applied successfully.",
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 w-full">
      <h1 className="text-3xl font-bold text-learn-text mb-8">
        {t("Your Profile")}
      </h1>

      {message && (
        <div
          className={`mb-6 p-4 rounded-lg text-sm border ${
            message.type === "success"
              ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800"
              : "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="bg-learn-panel border border-learn-border rounded-2xl shadow-sm overflow-hidden">
        {/* Profile Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-learn-border bg-learn-raised px-5 py-6 sm:px-8">
          <div className="flex min-w-0 items-center gap-4">
            <div className="size-12 shrink-0 rounded-full bg-learn-hover flex items-center justify-center text-learn-accent text-2xl font-bold">
              {user.name?.charAt(0) || user.email?.charAt(0) || "U"}
            </div>
            <div>
              <h2 className="text-xl font-bold text-learn-text">
                {user.name || "Anonymous User"}
              </h2>
              <p className="break-all text-learn-muted">{user.email}</p>
              <p className="text-sm text-learn-muted">{user.affiliation}</p>
            </div>
          </div>
          <div className="flex gap-2">
            {user.roles?.map((role: string) => (
              <span
                key={role}
                className="px-3 py-1 bg-learn-raised text-learn-text text-xs font-bold rounded-full"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        {/* Update Form */}
        <div className="p-8">
          <h3 className="text-lg font-semibold text-learn-text mb-4">
            {t("Account Details") + " "}
          </h3>
          <form action={handleUpdate} className="space-y-6 max-w-md">
            <div>
              <label
                htmlFor="learn-profile-name"
                className="block text-sm font-medium text-learn-text mb-2"
              >
                {t("Display Name") + " "}
              </label>
              <input
                id="learn-profile-name"
                type="text"
                name="name"
                defaultValue={user.name || ""}
                className="learn-input w-full rounded-lg px-4 py-2.5 text-[16px]"
                required
              />
            </div>

            <div>
              <label
                htmlFor="learn-profile-email"
                className="block text-sm font-medium text-learn-text mb-2"
              >
                {t("Email Address") + " "}
              </label>
              <input
                id="learn-profile-email"
                type="email"
                defaultValue={user.email || ""}
                disabled
                className="w-full bg-learn-raised border border-learn-border rounded-lg px-4 py-2.5 text-learn-muted cursor-not-allowed"
              />
              <p className="text-xs text-learn-muted mt-1">
                {t("Email cannot be changed.") + " "}
              </p>
            </div>

            <div>
              <label
                htmlFor="learn-profile-affiliation"
                className="block text-sm font-medium text-learn-text mb-2"
              >
                {t("Affiliation") + " "}
              </label>
              <input
                id="learn-profile-affiliation"
                type="text"
                name="affiliation"
                defaultValue={user.affiliation || ""}
                className="learn-input w-full rounded-lg px-4 py-2.5 text-[16px]"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isUpdating}
              className="learn-action learn-primary disabled:opacity-50 font-medium px-6 py-2.5 rounded-lg transition-colors shadow-sm"
            >
              {isUpdating ? t("Saving...") : t("Save Changes")}
            </button>
          </form>
        </div>

        {/* Lecturer Application */}
        {user.roles?.includes("STUDENT") &&
          !user.roles?.includes("LECTURER") &&
          !user.roles?.includes("ADMIN") && (
            <div className="p-8 bg-learn-raised border-t border-learn-border">
              <h3 className="text-lg font-semibold text-learn-text mb-2">
                {t("Become an Instructor") + " "}
              </h3>
              <p className="text-learn-muted mb-4 text-sm max-w-xl">
                {t(
                  "Want to share your knowledge? Apply to become a Lecturer on TamphSystem to start creating courses, uploading videos, and managing your own students.",
                ) + " "}
              </p>
              <button
                onClick={handleApply}
                className="learn-action border border-learn-border bg-learn-raised hover:bg-learn-hover text-learn-text font-medium px-6 py-2.5 rounded-lg transition-colors shadow-sm"
              >
                {t("Apply for Lecturer Status") + " "}
              </button>
            </div>
          )}
      </div>
    </div>
  );
}
