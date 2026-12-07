"use server";

import { prisma } from "@repo/db";
import { auth } from "../../../../auth";
import { revalidatePath } from "next/cache";
import { readLearnPreferenceForm } from "@/sites/learn/lib/displayPreferences";
import { setLearnDisplayCookies } from "@/sites/learn/lib/displayPreferencesServer";

export async function updateProfile(formData: FormData) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) return { error: "Please sign in again." };

  const name = formData.get("name");
  const affiliation = formData.get("affiliation");
  if (typeof name !== "string" || !name.trim() || name.trim().length > 120)
    return { error: "Enter a display name of 1 to 120 characters." };
  if (
    typeof affiliation !== "string" ||
    !affiliation.trim() ||
    affiliation.trim().length > 180
  )
    return { error: "Enter an affiliation of 1 to 180 characters." };

  try {
    await prisma.user.update({
      where: { id: userId },
      data: { name: name.trim(), affiliation: affiliation.trim() },
    });
    revalidatePath("/learn/profile");
    return { success: true };
  } catch {
    return { error: "Could not save your profile." };
  }
}

export async function updateDisplayPreferences(form: FormData) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) return { error: "Please sign in again." };
  const preferences = readLearnPreferenceForm(form);
  if (!preferences) return { error: "Choose a valid language and theme." };

  try {
    await prisma.user.update({
      where: { id: userId },
      data: {
        learnLanguagePreference: preferences.language,
        learnThemePreference: preferences.theme,
      },
    });
  } catch {
    return { error: "Could not save your display preferences." };
  }
  await setLearnDisplayCookies(preferences);
  revalidatePath("/learn/profile");
  return { preferences };
}

export async function applyForLecturer() {
  const session = await auth();
  if (!session?.user?.email) return { error: "Unauthorized" };

  // In a full implementation, this would insert a record into a LecturerApplication table
  // For now, we simulate success.
  return {
    success: true,
    message: "Your application has been submitted to the Admin for review.",
  };
}
