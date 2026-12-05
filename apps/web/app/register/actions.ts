"use server";

import { learnAccountEmail } from "@/sites/learn/lib/emailTemplate";
import bcrypt from "bcrypt";
import crypto from "crypto";
import nodemailer from "nodemailer";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@repo/db";
import {
  researchEmailButton,
  researchEmailInfoTable,
  researchEmailLink,
  researchEmailParagraph,
  researchLightEmail,
} from "@/sites/shared/lib/emailTemplates";
import { requestIp, verifyTurnstileToken } from "@/sites/shared/lib/turnstile";

function siteFromHost(host: string | null) {
  if (!host) return "portfolio";
  if (host.startsWith("research.")) return "research";
  if (host.startsWith("learn.")) return "learn";
  if (host.startsWith("admin.")) return "admin";
  return "portfolio";
}

function siteLabel(site: string) {
  if (site === "research") return "Research Hub";
  if (site === "learn") return "Learning Hub";
  if (site === "admin") return "Tamph Admin";
  return "TamphSystem";
}

function extractMailbox(value: string | null | undefined) {
  const text = value?.trim();
  if (!text) return "";
  const match = text.match(/<([^<>@\s]+@[^<>@\s]+)>/);
  return match?.[1] ?? text;
}

function mailFromForSite(site: string) {
  const from = process.env.SMTP_FROM?.trim() ?? "";
  if (site !== "research") return from;
  const mailbox = extractMailbox(from);
  return mailbox ? `"Tamph Research Hub" <${mailbox}>` : from;
}

function appBaseUrl(host: string | null) {
  if (host) {
    const protocol = host.includes("localhost") ? "http" : "https";
    return `${protocol}://${host}`;
  }
  return process.env.NEXT_PUBLIC_APP_URL || "https://tamph.com";
}

function hostFromHeaders(requestHeaders: Headers) {
  const forwardedHost = requestHeaders.get("x-forwarded-host");
  if (forwardedHost) return forwardedHost.split(",")[0]?.trim() ?? null;

  const host = requestHeaders.get("host");
  if (host) return host;

  const referer = requestHeaders.get("referer");
  if (!referer) return null;

  try {
    return new URL(referer).host;
  } catch {
    return null;
  }
}

function baseUrlFromHeaders(requestHeaders: Headers) {
  const host = hostFromHeaders(requestHeaders);
  const forwardedProto =
    requestHeaders.get("x-forwarded-proto")?.split(",")[0]?.trim() || null;

  if (!host) return appBaseUrl(null);

  const protocol =
    forwardedProto ||
    (host.includes("localhost") || host.startsWith("127.0.0.1")
      ? "http"
      : "https");
  return `${protocol}://${host}`;
}

function smtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_FROM);
}

function createTransporter() {
  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth:
      process.env.SMTP_USER && process.env.SMTP_PASSWORD
        ? {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD,
          }
        : undefined,
  });
}

function verificationEmailHtml({
  name,
  email,
  site,
  verifyUrl,
}: {
  name: string;
  email: string;
  site: string;
  verifyUrl: string;
}) {
  if (site === "learn") {
    return learnAccountEmail({ title: "Verify your email address", intro: `Hello ${name}, confirm your email to get started with Learning Hub.`, url: verifyUrl, action: "Verify account", expiry: "24 hours" });
  }
  const label = siteLabel(site);
  return researchLightEmail({
    eyebrow: label,
    title: "Verify your email address",
    intro: `Hello ${name}, thanks for registering an account for ${label}. Please verify this email address before signing in.`,
    children: `
      ${researchEmailInfoTable([{ label: "Account email", value: email }])}
      ${researchEmailButton(verifyUrl, "Verify account")}
      ${researchEmailParagraph("This verification link expires in 24 hours. If the button does not work, copy and paste this link into your browser.")}
      ${researchEmailLink(verifyUrl)}
    `,
    footer: "If you did not create this account, you can ignore this email.",
  });
}

async function sendVerificationEmail({
  name,
  email,
  site,
  verifyUrl,
}: {
  name: string;
  email: string;
  site: string;
  verifyUrl: string;
}) {
  if (!smtpConfigured()) {
    console.info(`[email verification] ${email}: ${verifyUrl}`);
    return;
  }

  const label = siteLabel(site);
  await createTransporter().sendMail({
    from: mailFromForSite(site),
    to: email,
    subject: `Verify your ${label} account`,
    text: `Hello ${name},\n\nPlease verify your ${label} account before logging in:\n${verifyUrl}\n\nThis link expires in 24 hours.\n\nIf you did not create this account, you can ignore this email.`,
    html: verificationEmailHtml({ name, email, site, verifyUrl }),
  });
}

function safeCallbackUrl(value: FormDataEntryValue | null) {
  const text = typeof value === "string" ? value : "";
  return text && text.startsWith("/") && !text.startsWith("//") ? text : "";
}

export async function registerUser(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const affiliation = String(formData.get("affiliation") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");
  const callbackUrl = safeCallbackUrl(formData.get("callbackUrl"));
  const requestHeaders = await headers();
  const host = hostFromHeaders(requestHeaders);
  const activeSite = siteFromHost(host);

  if (!name) return { error: "Enter your full name to create the account." };
  if (!email)
    return { error: "Enter your email address to create the account." };
  if (!affiliation) {
    return { error: "Enter your university or institution." };
  }
  if (!password) return { error: "Create a password for this account." };
  if (!confirmPassword) {
    return { error: "Retype the password to confirm it." };
  }
  if (password.length < 6) {
    return { error: "Password must have at least 6 characters." };
  }
  if (password !== confirmPassword) {
    return { error: "Confirm password does not match the password." };
  }
  const turnstileResult = await verifyTurnstileToken(
    formData.get("cf-turnstile-response"),
    requestIp(requestHeaders),
  );
  if (!turnstileResult.ok) {
    return {
      error:
        turnstileResult.reason === "config"
          ? "Cloudflare security check is not configured. Add NEXT_PUBLIC_TURNSTILE_SITE_KEY in Railway and redeploy."
          : "Cloudflare verification was not completed. Wait for the checkbox to load, complete it, then register again.",
    };
  }

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      return { error: "User already exists with this email." };
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await prisma.user.create({
      data: {
        name,
        email,
        affiliation,
        passwordHash,
        adminVisiblePassword: activeSite === "research" ? password : null,
        emailVerified: null,
        emailVerificationToken: token,
        emailVerificationTokenExpires: expiresAt,
        roles: activeSite === "research" ? ["USER"] : ["STUDENT"],
        activeSites: [activeSite],
      },
    });

    const verifyUrl = `${baseUrlFromHeaders(requestHeaders)}/verify-email?token=${token}`;
    await sendVerificationEmail({
      name,
      email,
      site: activeSite,
      verifyUrl,
    });
  } catch (error) {
    console.error(error);
    return { error: "Something went wrong. Please try again." };
  }

  const params = new URLSearchParams({ email });
  if (callbackUrl) params.set("callbackUrl", callbackUrl);
  redirect(`/register/check-email?${params.toString()}`);
}
