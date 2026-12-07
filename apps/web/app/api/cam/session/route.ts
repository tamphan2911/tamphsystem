import bcrypt from "bcrypt";
import { prisma } from "@repo/db";
import { NextRequest, NextResponse } from "next/server";
import {
  camAuthIsConfigured,
  clearCamSession,
  createCamSession,
  hasCamSession,
} from "@/sites/cam/server/auth";
import { camReportsEnabled } from "@/sites/cam/server/report-feature";

export const dynamic = "force-dynamic";

const noStoreHeaders = { "Cache-Control": "no-store" };
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;
const DUMMY_PASSWORD_HASH =
  "$2b$12$glAfJAYlg9kZDAxG76vSN.8Fu8qRpjn0DgjeIbDYDXX/TjcYcYmDi";
const OBSERVER_PASSWORD_HASH =
  "$2b$12$LA9GpTlY44LsWfLAr7LQL.A26aKBIU0skwy5SIoLprEi4BCti02nG";

type AttemptRecord = { count: number; resetAt: number };
const globalForCamAccess = globalThis as unknown as {
  camAccessAttempts?: Map<string, AttemptRecord>;
};
const camAccessAttempts =
  globalForCamAccess.camAccessAttempts ?? new Map<string, AttemptRecord>();
globalForCamAccess.camAccessAttempts = camAccessAttempts;

function clientKey(request: NextRequest) {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

function activeAttemptRecord(key: string) {
  const current = camAccessAttempts.get(key);
  if (!current || current.resetAt <= Date.now()) {
    camAccessAttempts.delete(key);
    return null;
  }
  return current;
}

export async function GET() {
  const session = await hasCamSession({ allowObserverNonPhone: true });
  const user = session
    ? await prisma.camCareUser.findUnique({
        where: { id: session.userId },
        select: {
          id: true,
          username: true,
          displayName: true,
          avatarUrl: true,
        },
      })
    : null;

  return NextResponse.json(
    {
      authenticated: Boolean(user),
      configured: camAuthIsConfigured(),
      reportsEnabled: camReportsEnabled(),
      user,
      role: user ? session?.role : null,
    },
    { headers: noStoreHeaders },
  );
}

export async function POST(request: NextRequest) {
  if (!camAuthIsConfigured()) {
    return NextResponse.json(
      { error: "LittleLog authentication has not been configured." },
      { status: 503, headers: noStoreHeaders },
    );
  }

  const attemptKey = clientKey(request);
  const currentAttempts = activeAttemptRecord(attemptKey);
  if (currentAttempts && currentAttempts.count >= MAX_ATTEMPTS) {
    return NextResponse.json(
      { error: "Too many attempts. Try again in a few minutes." },
      { status: 429, headers: noStoreHeaders },
    );
  }

  const body = (await request.json().catch(() => null)) as {
    username?: unknown;
    password?: unknown;
  } | null;
  const username =
    typeof body?.username === "string"
      ? body.username.trim().toLowerCase().slice(0, 100)
      : "";
  const password =
    typeof body?.password === "string" ? body.password.slice(0, 200) : "";
  const user = username
    ? await prisma.camCareUser.findUnique({ where: { username } })
    : null;
  const [parentMatches, observerMatches] = await Promise.all([
    bcrypt.compare(password, user?.passwordHash ?? DUMMY_PASSWORD_HASH),
    bcrypt.compare(password, OBSERVER_PASSWORD_HASH),
  ]);

  if (!user || (!parentMatches && !observerMatches)) {
    camAccessAttempts.set(attemptKey, {
      count: (currentAttempts?.count ?? 0) + 1,
      resetAt: currentAttempts?.resetAt ?? Date.now() + ATTEMPT_WINDOW_MS,
    });
    return NextResponse.json(
      { error: "The LittleLog ID or password is not correct." },
      { status: 401, headers: noStoreHeaders },
    );
  }

  const role = parentMatches ? "parent" : "observer";
  camAccessAttempts.delete(attemptKey);
  await Promise.all([
    createCamSession(user.id, role),
    prisma.camCareUser.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    }),
  ]);
  return NextResponse.json(
    {
      authenticated: true,
      configured: true,
      reportsEnabled: camReportsEnabled(),
      role,
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        avatarUrl: user.avatarUrl,
      },
    },
    { headers: noStoreHeaders },
  );
}

export async function DELETE() {
  await clearCamSession();
  return NextResponse.json(
    { authenticated: false, configured: camAuthIsConfigured(), user: null },
    { headers: noStoreHeaders },
  );
}
