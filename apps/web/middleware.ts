import { NextResponse } from "next/server";
import NextAuth from "next-auth";
import { authConfig } from "./auth.config";
import { isPublicLearnPath, isPublicResearchGalleryFile } from "./sites/learn/lib/publicRoutes";
import {
  isLessonPracticeFigure,
  isLessonPracticeFile,
} from "./sites/learn/lib/lessonDownloads";
import { isPublicResearchQuestionnaire } from "./sites/research/lib/publicQuestionnaire";

const { auth } = NextAuth(authConfig);

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|fonts|images|course-materials/further-reading/|course-materials/code-output/).*)",
  ],
};

export default auth((req) => {
  const url = req.nextUrl;
  const hostname =
    req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
  const isLoggedIn = !!req.auth?.user;
  const normalizedHostname = hostname.split(",")[0]?.trim().split(":")[0] ?? "";
  const currentHost = normalizedHostname
    .replace(`.tamph.com`, "")
    .replace(`.localhost`, "")
    .replace(`.localhost:3000`, "");

  if (
    url.pathname === "/favicon.ico" &&
    (currentHost === "research" || currentHost === "learn")
  ) {
    return NextResponse.rewrite(
      new URL("/research-favicon.png?v=20260531a1", req.url),
    );
  }

  if (
    url.pathname === "/research-favicon.png" ||
    url.pathname === "/learn-runtime/runner.js" ||
    isLessonPracticeFile(url.pathname) ||
    (currentHost === "learn" && isPublicResearchGalleryFile(url.pathname)) ||
    (currentHost === "learn" && isLessonPracticeFigure(url.pathname)) ||
    (currentHost === "learn" &&
      url.pathname.startsWith("/course-materials/python-finance/")) ||
    (currentHost === "learn" &&
      url.pathname.startsWith("/course-materials/research-methods/")) ||
    (currentHost === "learn" &&
      url.pathname ===
        "/course-materials/basic-data-analysis/appointments.arff") ||
    url.pathname === "/research-logo.png" ||
    url.pathname === "/research-favicon.svg" ||
    url.pathname === "/icon.svg"
  ) {
    return NextResponse.next();
  }

  if (
    normalizedHostname === "tamph.com" ||
    normalizedHostname === "www.tamph.com"
  ) {
    const redirectUrl = new URL(url.pathname + url.search, req.url);
    redirectUrl.protocol = "https:";
    redirectUrl.hostname = "research.tamph.com";
    redirectUrl.port = "";
    return NextResponse.redirect(redirectUrl);
  }

  // 1. Shared Global Routes (do not prefix with subdomains)
  const isAuthRoute =
    url.pathname.startsWith("/login") ||
    url.pathname.startsWith("/register") ||
    url.pathname.startsWith("/verify-email") ||
    url.pathname.startsWith("/forgot-password") ||
    url.pathname.startsWith("/reset-password");
  if (isAuthRoute) {
    const redirectLoggedIn =
      url.pathname.startsWith("/login") || url.pathname.startsWith("/register");
    if (isLoggedIn && redirectLoggedIn) {
      return NextResponse.redirect(
        new URL(currentHost === "research" ? "/projects" : "/", req.url),
      );
    }
    return NextResponse.next();
  }

  // 2. Root Domain Routing
  if (normalizedHostname === "localhost") {
    // Block direct access to subdomains from the root URL path
    if (
      url.pathname.startsWith("/admin") ||
      url.pathname.startsWith("/learn") ||
      url.pathname.startsWith("/research")
    ) {
      return NextResponse.redirect(new URL("/", req.url));
    }
    return NextResponse.next();
  }

  // 3. Subdomain Route Protection & Rewriting
  if (currentHost === "admin") {
    // Protect Admin Subdomain
    if (!isLoggedIn) {
      return NextResponse.redirect(
        new URL(
          `/login?callbackUrl=${encodeURIComponent(url.pathname + url.search)}`,
          req.url,
        ),
      );
    }
    const roles =
      (req.auth?.user as { roles?: string[] } | undefined)?.roles ?? [];
    if (!roles.includes("ADMIN") && !roles.includes("MODERATOR")) {
      // If logged in but not an admin/moderator, send them to unauthorized page
      return NextResponse.redirect(new URL("https://tamph.com/401", req.url));
    }
    return NextResponse.rewrite(
      new URL(`/admin${url.pathname}${url.search}`, req.url),
    );
  }

  if (currentHost === "learn") {
    if (!isLoggedIn && !isPublicLearnPath(url.pathname)) {
      return NextResponse.redirect(
        new URL(
          `/login?callbackUrl=${encodeURIComponent(url.pathname + url.search)}`,
          req.url,
        ),
      );
    }

    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("x-site-pathname", url.pathname);
    return NextResponse.rewrite(
      new URL(`/learn${url.pathname}${url.search}`, req.url),
      {
        request: { headers: requestHeaders },
      },
    );
  }

  if (currentHost === "research") {
    // Public assets and questionnaires never require a research account.
    if (
      url.pathname.startsWith("/cam-app/") ||
      isPublicResearchQuestionnaire(url.pathname)
    ) {
      return NextResponse.next();
    }

    if (url.pathname === "/") {
      return NextResponse.redirect(new URL("/login?callbackUrl=%2F", req.url));
    }

    const isPublicConstructionRoute =
      url.pathname === "/portfolio" ||
      url.pathname === "/learn" ||
      url.pathname === "/cam";
    if (isPublicConstructionRoute) {
      const requestHeaders = new Headers(req.headers);
      requestHeaders.set("x-site-pathname", url.pathname);
      return NextResponse.rewrite(
        new URL(`/research${url.pathname}${url.search}`, req.url),
        {
          request: { headers: requestHeaders },
        },
      );
    }

    if (!isLoggedIn) {
      return NextResponse.redirect(
        new URL(
          `/login?callbackUrl=${encodeURIComponent(url.pathname + url.search)}`,
          req.url,
        ),
      );
    }
    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("x-site-pathname", url.pathname);
    return NextResponse.rewrite(
      new URL(`/research${url.pathname}${url.search}`, req.url),
      {
        request: { headers: requestHeaders },
      },
    );
  }

  return NextResponse.next();
});
