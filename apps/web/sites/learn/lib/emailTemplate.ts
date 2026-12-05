import { escapeEmailHtml as escape } from "@/sites/shared/lib/emailTemplates";

export function learnAccountEmail({
  title,
  intro,
  url,
  action,
  expiry,
}: {
  title: string;
  intro: string;
  url: string;
  action: string;
  expiry: string;
}) {
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f5f5f8;color:#221d2b;font:16px Arial,sans-serif;">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#fff;border:1px solid #d8d4df;border-radius:8px;">
        <tr><td style="padding:28px 28px 24px;border-top:4px solid #a74430;">
          <strong style="color:#9e3c28;">Learning Hub</strong>
          <h1 style="font-size:25px;line-height:1.3;margin:15px 0 10px;">${escape(title)}</h1>
          <p style="color:#645b6d;line-height:1.6;margin:0 0 22px;">${escape(intro)}</p>
          <a href="${escape(url)}" style="display:inline-block;background:#a74430;color:#fff;padding:13px 18px;border-radius:7px;text-decoration:none;font-weight:bold;">${escape(action)}</a>
          <p style="color:#645b6d;font-size:14px;line-height:1.6;margin:22px 0 8px;">This link expires in ${escape(expiry)}. If the button does not work, use this link:</p>
          <a href="${escape(url)}" style="font-size:12px;color:#9e3c28;word-break:break-all;">${escape(url)}</a>
        </td></tr>
        <tr><td style="padding:16px 28px;border-top:1px solid #d8d4df;color:#645b6d;font-size:13px;">If you did not request this email, you can ignore it.</td></tr>
      </table>
    </td></tr>
  </table>`;
}
