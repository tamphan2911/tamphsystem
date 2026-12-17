import { LearnHeader } from "@/sites/learn/components/LearnHeader";
import { LearnProfileMenu } from "@/sites/learn/components/LearnProfileMenu";
import { isPublicLearnPath } from "@/sites/learn/lib/publicRoutes";
import { isAptisCourse } from "@repo/db/prisma/learning-content/aptis/access";
import { auth } from "../../../auth";
import { prisma } from "@repo/db";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import "katex/dist/katex.min.css";

export default async function LearnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const sitePathname = (await headers()).get("x-site-pathname") ?? "";
  const isHomepage = sitePathname === "/";
  const user = userId
    ? await prisma.user.findUnique({
        where: { id: userId },
        select: {
          activeSites: true,
          canManageLearn: true,
          roles: true,
          name: true,
        },
      })
    : null;
  const canManage = Boolean(
    user?.canManageLearn || user?.roles.includes("ADMIN"),
  );
  if (
    userId &&
    !user?.activeSites.includes("learn") &&
    !isPublicLearnPath(sitePathname) &&
    sitePathname !== "/activate" &&
    !(canManage && (/^\/manage(?:\/|$)/.test(sitePathname) ||
      isAptisCourse(/^\/courses\/([^/]+)\/sessions\//.exec(sitePathname)?.[1] ?? "")))
  )
    redirect("/activate");

  return (
    <div className="learn-site-root flex min-h-svh flex-col">
      <LearnHeader
        accountMenu={
          session?.user ? (
            <LearnProfileMenu
              email={session.user.email}
              name={user?.name ?? session.user.name}
              showAdminConsole={canManage}
            />
          ) : undefined
        }
      />
      {isHomepage ? (
        children
      ) : (
        <main className="mx-auto w-full max-w-[1360px] min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10">
          {children}
        </main>
      )}
    </div>
  );
}
