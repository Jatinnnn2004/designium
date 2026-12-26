import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import nodemailer from 'nodemailer';
import { getPersistentStorageRoot } from '@/lib/cms-server';

export const dynamic = 'force-dynamic';

export interface EstimateData {
  service: string;
  propertyType: string;
  areaSqFt: number;
  finishQuality: string;
  scope: string;
  location: string;
  timeline: string;
  formattedRange: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  budget?: string;
  message: string;
  estimate?: EstimateData;
  emailSent?: boolean;
  createdAt: string;
}

function isAuthorized(request: NextRequest): boolean {
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured) return true;
  const headerPass = request.headers.get('x-admin-password');
  const cookiePass = request.cookies.get('designium_admin_auth')?.value;
  return headerPass === configured || cookiePass === configured;
}

function getEnquiriesFilePath(): string {
  const persistentRoot = getPersistentStorageRoot();
  const dataDir = persistentRoot || path.join(process.cwd(), 'src', 'data');
  if (!fs.existsSync(/*turbopackIgnore: true*/ dataDir)) {
    fs.mkdirSync(/*turbopackIgnore: true*/ dataDir, { recursive: true });
  }
  return path.join(dataDir, 'enquiries.json');
}

function readEnquiries(): ContactSubmission[] {
  try {
    const filePath = getEnquiriesFilePath();
    if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
      return [];
    }
    const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContactSubmission[]) : [];
  } catch {
    return [];
  }
}

function writeEnquiries(enquiries: ContactSubmission[]): boolean {
  try {
    const filePath = getEnquiriesFilePath();
    fs.writeFileSync(/*turbopackIgnore: true*/ filePath, JSON.stringify(enquiries, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.warn('Enquiry file write skipped:', err);
    return false;
  }
}

function buildWhatsappUrl(submission: ContactSubmission): string {
  const lines = [
    `*New DESIGNIUM Website ${submission.estimate ? 'Estimate & ' : ''}Enquiry*`,
    `Name: ${submission.name}`,
    `Phone: ${submission.phone}`,
    `Email: ${submission.email}`,
    `Discipline: ${submission.service}`,
    `Location: ${submission.location}`,
  ];
  if (submission.budget && submission.budget !== 'Undisclosed') {
    lines.push(`Estimated Budget: ${submission.budget}`);
  }
  if (submission.estimate) {
    lines.push(
      `Specs: ${submission.estimate.areaSqFt} sq ft | ${submission.estimate.propertyType} | ${submission.estimate.finishQuality}`
    );
  }
  lines.push(`Brief: ${submission.message}`);
  return `https://wa.me/918383848430?text=${encodeURIComponent(lines.join('\n'))}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const enquiries = readEnquiries();
  return NextResponse.json(
    { enquiries },
    { headers: { 'Cache-Control': 'no-store, max-age=0' } }
  );
}

export async function DELETE(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const id = request.nextUrl.searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing enquiry id' }, { status: 400 });
  }
  const existing = readEnquiries();
  const next = existing.filter((item) => item.id !== id);
  writeEnquiries(next);
  return NextResponse.json({ success: true, enquiries: next });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Honeypot Anti-Spam Check
    if (body.website_trap || body.company_fax) {
      return NextResponse.json({ success: true, message: 'Enquiry processed' }, { status: 200 });
    }

    const { name, email, phone, service, location, budget, message, estimate } = body;

    // 2. Server-side validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json({ success: false, error: 'Please provide a valid name.' }, { status: 400 });
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: 'Please provide a valid email address.' }, { status: 400 });
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 8) {
      return NextResponse.json({ success: false, error: 'Please provide a valid phone number.' }, { status: 400 });
    }

    const resolvedService = service ? String(service).trim() : (estimate ? 'Price Calculator Estimate' : 'General Enquiry');

    // If estimate is attached, message is optional
    let finalMessage = message?.trim() || '';
    if (!finalMessage && estimate) {
      finalMessage = `Price Calculator Estimate: ${estimate.formattedRange || 'Indicative quotation'} for ${estimate.areaSqFt} sq ft (${estimate.propertyType}, ${estimate.finishQuality} finish).`;
    } else if (!finalMessage || finalMessage.length < 5) {
      return NextResponse.json({ success: false, error: 'Please share at least 5 characters detailing your project requirements.' }, { status: 400 });
    }

    const submission: ContactSubmission = {
      id: `enq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service: resolvedService,
      location: location?.trim() || (estimate?.location === 'delhi_ncr' ? 'Delhi NCR' : 'Other city in India') || 'Not specified',
      budget: budget?.trim() || (estimate?.formattedRange ? estimate.formattedRange : 'Undisclosed'),
      message: finalMessage,
      estimate: estimate || undefined,
      emailSent: false,
      createdAt: new Date().toISOString()
    };

    // 3. Optional SMTP dispatch via nodemailer
    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    if (smtpHost && smtpUser && smtpPass && !smtpPass.includes('your-secure-app-password')) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_SECURE === 'true',
          auth: { user: smtpUser, pass: smtpPass },
        });
        const recipient = process.env.SMTP_TO?.trim() || 'Connect@Designium.in';
        const fromAddress = process.env.SMTP_FROM?.trim() || `DESIGNIUM Enquiries <${smtpUser}>`;

        const textLines = [
          `New DESIGNIUM Website Enquiry (${submission.id})`,
          `Name: ${submission.name}`,
          `Email: ${submission.email}`,
          `Phone: ${submission.phone}`,
          `Service: ${submission.service}`,
          `Location: ${submission.location}`,
          `Budget / Estimate: ${submission.budget || 'Undisclosed'}`,
          submission.estimate
            ? `Estimate Breakdown: ${submission.estimate.areaSqFt} sq ft | ${submission.estimate.propertyType} | ${submission.estimate.finishQuality} | ${submission.estimate.timeline}`
            : '',
          `Message:\n${submission.message}`,
        ]
          .filter(Boolean)
          .join('\n');

        const htmlBody = `
          <div style="font-family: sans-serif; color: #2E1A0E; max-width: 600px;">
            <h2 style="margin: 0 0 12px;">New DESIGNIUM Website Enquiry</h2>
            <p style="color: #63483A; font-size: 13px; margin: 0 0 16px;">Submission ID: ${escapeHtml(submission.id)}</p>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 6px 0; font-weight: 600;">Name</td><td>${escapeHtml(submission.name)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: 600;">Email</td><td>${escapeHtml(submission.email)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: 600;">Phone</td><td>${escapeHtml(submission.phone)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: 600;">Service</td><td>${escapeHtml(submission.service)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: 600;">Location</td><td>${escapeHtml(submission.location)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: 600;">Budget / Estimate</td><td>${escapeHtml(submission.budget || 'Undisclosed')}</td></tr>
            </table>
            <div style="margin-top: 16px; padding: 12px; background: #FAF8F5; border: 1px solid #E5DFDA; border-radius: 8px;">
              <strong>Project Brief:</strong>
              <p style="margin: 6px 0 0; white-space: pre-wrap;">${escapeHtml(submission.message)}</p>
            </div>
          </div>
        `;

        await transporter.sendMail({
          from: fromAddress,
          to: recipient,
          replyTo: submission.email,
          subject: `[DESIGNIUM] ${submission.service} Enquiry — ${submission.name}`,
          text: textLines,
          html: htmlBody,
        });
        submission.emailSent = true;
      } catch (smtpErr) {
        console.error('SMTP email dispatch error:', smtpErr);
      }
    }

    // 4. Webhook dispatch (e.g. Google Sheets / CRM webhook for production)
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submission),
        });
      } catch (webhookErr) {
        console.error('Webhook dispatch error:', webhookErr);
      }
    }

    // 5. Persist locally / in CMS_STORAGE_DIR so enquiries always appear in /admin
    const existing = readEnquiries();
    existing.unshift(submission);
    writeEnquiries(existing);

    const whatsappUrl = buildWhatsappUrl(submission);

    return NextResponse.json({
      success: true,
      message: 'Thank you for contacting DESIGNIUM. Our team will review your brief and get back to you within 24 hours.',
      submissionId: submission.id,
      emailSent: submission.emailSent,
      whatsappUrl,
    });
  } catch (error) {
    console.error('API Contact route error:', error);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred while processing your enquiry. Please call us directly.' },
      { status: 500 }
    );
  }
}
