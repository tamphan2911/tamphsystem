import { auth } from "../../../auth";
import { prisma } from "@repo/db";
import { notFound, redirect } from "next/navigation";

export async function requireLearnAdmin() {
  const userId = ((await auth())?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/login?callbackUrl=%2Fmanage");
  if (!(await isLearnAdmin(userId))) notFound();
  return userId;
}

export async function isLearnAdmin(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, canManageLearn: true, roles: true },
  });
  return Boolean(user?.canManageLearn || user?.roles.includes("ADMIN"));
}
