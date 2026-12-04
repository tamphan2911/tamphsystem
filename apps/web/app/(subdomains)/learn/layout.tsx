import Link from "next/link";
import {
  BookOpen,
  BriefcaseBusiness,
  FolderGit2,
  LayoutDashboard,
  SlidersHorizontal,
  UserCircle,
} from "lucide-react";
import { LearnHeader } from "@/sites/learn/components/LearnHeader";
import { ProfileMenu } from "@/sites/shared/components/ProfileMenu";
import { auth } from "../../../auth";
import { prisma } from "@repo/db";
import { Role } from "@repo/db";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/courses", label: "Courses", icon: BookOpen },
  { href: "/profile", label: "Profile", icon: UserCircle },
];

const hubLinks = [
  { href: "https://tamph.com", label: "Portfolio", icon: BriefcaseBusiness },
  { href: "https://research.tamph.com", label: "Research", icon: FolderGit2 },
  { href: "https://admin.tamph.com", label: "Admin", icon: SlidersHorizontal },
];

export default async function LearnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const roles = ((session?.user as { roles?: Role[] } | undefined)?.roles ??
    []) as Role[];
  const sitePathname = (await headers()).get("x-site-pathname") ?? "";
  const isHomepage = sitePathname === "/";
  const isPublicCourseRoute =
    sitePathname === "/courses" || /^\/courses\/[^/]+$/.test(sitePathname);

  if (userId) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { activeSites: true },
    });
    if (
      !user?.activeSites.includes("learn") &&
      sitePathname !== "/activate" &&
      !isHomepage &&
      !isPublicCourseRoute
    ) {
      redirect("/activate");
    }
  }

  return (
    <div className="learn-site-root flex min-h-svh flex-col">
      <LearnHeader
        accountMenu={
          session?.user ? (
            <ProfileMenu
              email={session.user.email}
              name={session.user.name}
              profileHref="/profile"
              adminHref="https://admin.tamph.com"
              showAdminConsole={roles.includes(Role.ADMIN)}
              variant="learn"
            />
          ) : undefined
        }
      />
      {isHomepage ? (
        children
      ) : (
        <div className="mx-auto flex w-full max-w-[1360px] flex-1 gap-6 px-4 py-6 sm:px-6 lg:px-10">
          {!isPublicCourseRoute && (
            <aside className="hidden w-52 flex-none lg:block">
              <nav aria-label="Workspace" className="sticky top-24 space-y-1.5">
                {navItems.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className="learn-action flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-learn-muted hover:bg-learn-hover hover:text-learn-accent"
                  >
                    <Icon aria-hidden="true" className="size-4" />
                    {label}
                  </Link>
                ))}
                <div className="my-4 border-t border-learn-border" />
                {hubLinks.map(({ href, label, icon: Icon }) => (
                  <a
                    key={href}
                    href={href}
                    className="learn-action flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-learn-muted hover:bg-learn-hover hover:text-learn-accent"
                  >
                    <Icon aria-hidden="true" className="size-4" />
                    {label}
                  </a>
                ))}
              </nav>
            </aside>
          )}
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      )}
    </div>
  );
}
