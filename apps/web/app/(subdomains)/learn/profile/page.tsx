import { auth } from "../../../../auth";
import { prisma } from "@repo/db";
import { redirect } from "next/navigation";
import { accountLearnPreferences } from "@/sites/learn/lib/displayPreferences";
import ProfileClient from "./ProfileClient";

export const dynamic = "force-dynamic";

export default async function ProfileServerPage() {
  const session = await auth();

  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/login?callbackUrl=%2Fprofile");

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      name: true,
      email: true,
      emailVerified: true,
      affiliation: true,
      roles: true,
      learnLanguagePreference: true,
      learnThemePreference: true,
    },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <ProfileClient
      user={{
        name: user.name,
        email: user.email,
        emailVerified: Boolean(user.emailVerified),
        affiliation: user.affiliation,
        roles: user.roles,
      }}
      preferences={accountLearnPreferences(user)}
    />
  );
}
