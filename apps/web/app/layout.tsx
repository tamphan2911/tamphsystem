import type { Metadata } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import "@fontsource-variable/inter";
import "./globals.css";
import { ThemeProvider } from "@/sites/shared/components/ThemeProvider";
import { LearnLanguageProvider } from "@/sites/learn/components/LearnLanguageToggle";
import { getLearnDisplayPreferences } from "@/sites/learn/lib/displayPreferencesServer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

const SHARED_SITE_FAVICON = "/research-favicon.png?v=20260622a1";

async function requestHost() {
  const requestHeaders = await headers();
  return (
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? ""
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const host = await requestHost();
  const isResearchHost =
    host === "research.tamph.com" ||
    host.startsWith("research.") ||
    host.startsWith("research.localhost");
  const isLearnHost =
    host === "learn.tamph.com" ||
    host.startsWith("learn.") ||
    host.startsWith("learn.localhost");
  const icon =
    isResearchHost || isLearnHost ? SHARED_SITE_FAVICON : "/icon.svg";
  const title = isResearchHost
    ? "Tam's Research Hub"
    : isLearnHost
      ? "Learning Hub"
      : "Tamph LMS & Research Portal";

  return {
    title,
    description: "A comprehensive platform for learning and research.",
    icons: {
      icon,
      shortcut: icon,
      apple: icon,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isLearnHost = (await requestHost()).startsWith("learn.");
  const display = isLearnHost ? await getLearnDisplayPreferences() : null;
  const language = display?.language ?? "en";

  return (
    <html
      lang={language}
      className={display?.theme}
      style={display ? { colorScheme: display.theme } : undefined}
      suppressHydrationWarning
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased ${isLearnHost ? "learn-theme" : "bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 transition-colors duration-200"}`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme={display?.theme}
          enableSystem={false}
          disableTransitionOnChange
        >
          <LearnLanguageProvider language={language}>
            {children}
          </LearnLanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
