import { createHash } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

const ipRequests = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const GENERIC_ERROR = 'Unable to send your message right now. Please try again.';

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function isRateLimited(ip: string, now: number): boolean {
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function isDuplicateSubmission(
  email: string,
  subject: string,
  message: string,
  now: number
): boolean {
  for (const [hash, ts] of recentSubmissions.entries()) {
    if (now - ts >= DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(hash);
    }
  }

  const fingerprint = createHash('sha256')
    .update(`${email.toLowerCase()}|${subject}|${message}`)
    .digest('hex');

  const lastSeen = recentSubmissions.get(fingerprint);
  if (lastSeen && now - lastSeen < DUPLICATE_WINDOW_MS) {
    return true;
  }
  recentSubmissions.set(fingerprint, now);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hasHeaderInjection(value: string): boolean {
  return /[\r\n]/.test(value);
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 400 });
  }

  // Honeypot check: bots often fill hidden fields
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 400 });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (
    !name ||
    !email ||
    !subject ||
    !message ||
    name.length > 120 ||
    email.length > 254 ||
    subject.length > 200 ||
    message.length > 5000 ||
    !EMAIL_REGEX.test(email) ||
    hasHeaderInjection(name) ||
    hasHeaderInjection(email) ||
    hasHeaderInjection(subject)
  ) {
    return NextResponse.json(
      { ok: false, error: 'Please provide a valid name, email, subject, and message.' },
      { status: 400 }
    );
  }

  const now = Date.now();
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp, now)) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please wait a few minutes and try again.' },
      { status: 429 }
    );
  }

  if (isDuplicateSubmission(email, subject, message, now)) {
    return NextResponse.json(
      { ok: false, error: 'This message was already submitted recently.' },
      { status: 429 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'arihantjain7106@gmail.com';

  if (!resendApiKey || !fromEmail) {
    console.error('Contact form email service is not configured (missing RESEND_API_KEY or CONTACT_FROM_EMAIL).');
    return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 503 });
  }

  const submittedAtUtc = new Date(now).toISOString();
  const submittedAtIst = new Date(now).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'medium',
  });

  const textBody = [
    'New Portfolio Contact Submission',
    '--------------------------------',
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    `Submitted (IST): ${submittedAtIst}`,
    `Submitted (UTC): ${submittedAtUtc}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111827; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px;">
      <h2 style="margin: 0 0 16px; color: #ea580c; font-size: 20px;">New Portfolio Contact Message</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
        <tr><td style="padding: 6px 0; color: #6b7280; width: 120px;"><strong>Name</strong></td><td style="padding: 6px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 6px 0; color: #6b7280;"><strong>Email</strong></td><td style="padding: 6px 0;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 6px 0; color: #6b7280;"><strong>Subject</strong></td><td style="padding: 6px 0;">${escapeHtml(subject)}</td></tr>
        <tr><td style="padding: 6px 0; color: #6b7280;"><strong>Submitted (IST)</strong></td><td style="padding: 6px 0;">${escapeHtml(submittedAtIst)}</td></tr>
        <tr><td style="padding: 6px 0; color: #6b7280;"><strong>Submitted (UTC)</strong></td><td style="padding: 6px 0;">${escapeHtml(submittedAtUtc)}</td></tr>
      </table>
      <div style="background: #f9fafb; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #6b7280; margin-bottom: 8px;">Message</div>
        <div style="white-space: pre-wrap; line-height: 1.6; font-size: 14px;">${escapeHtml(message)}</div>
      </div>
    </div>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => 'Unknown error');
      console.error('Resend API rejected contact email:', response.status, errorText);
      return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 502 });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error('Failed to send contact email via Resend:', err);
    return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 502 });
  }
}

