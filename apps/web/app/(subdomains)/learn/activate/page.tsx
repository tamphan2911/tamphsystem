import { translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { redirect } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { auth } from "../../../../auth";
import { activateLearnSite } from "./actions";

export default async function ActivateLearnPage() {
  const t = translator(await getLearnLanguage());
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="px-4 py-12">
      <div className="mx-auto max-w-lg rounded-2xl border border-learn-border bg-learn-panel p-6 text-center shadow-xl">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-learn-hover text-learn-accent ring-1 ring-learn-border">
          <GraduationCap className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-xl font-semibold">
          {t("Activate Learning Hub access") + " "}
        </h1>
        <p className="mt-2 text-sm leading-6 text-learn-muted">
          {t(
            "Your account is already signed in. Confirm once to activate it for the learning workspace.",
          ) + " "}
        </p>
        <form action={activateLearnSite} className="mt-6">
          <button className="learn-action learn-primary inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold">
            {t("Activate access") + " "}
          </button>
        </form>
      </div>
    </div>
  );
}
